// 補測：釐清 bench.mjs 裡兩個 0 分是模型的問題，還是評分方式的問題；並用單獨時段對帳。
// 呼叫方式與 bench.mjs 相同。金鑰只從環境變數讀。
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { MAX_OUTPUT_TOKENS, NANO, actualCost } from "../worker/src/policy.js";
import { BENCH_MODELS as MODELS } from "./models.mjs";
import { HYPOTHESES_SCHEMA, TEACHER_CASES, validHypotheses } from "./cases.mjs";
const KEY = process.env.OLLAMA_API_KEY; if (!KEY) throw new Error("缺少 OLLAMA_API_KEY");
const H = { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` };
const N = 10, CAP = 0.15 * NANO; let spent = 0;
const used = {};
async function chat(model, body) {
  if (spent > CAP) throw new Error("到達花費上限");
  const r = await fetch("https://ollama.com/v1/chat/completions", { method: "POST", headers: H, body: JSON.stringify({ model, ...body, max_tokens: MAX_OUTPUT_TOKENS, reasoning_effort: MODELS[model].reasoningEffort }) });
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`);
  const j = await r.json(); const c = actualCost(model, j.usage, MODELS); spent += c;
  const u = used[model] ||= { requests: 0, input: 0, cached: 0, output: 0, listUsd: 0 };
  u.requests++; u.input += j.usage.prompt_tokens; u.cached += j.usage.prompt_tokens_details?.cached_tokens || 0; u.output += j.usage.completion_tokens; u.listUsd += c / NANO;
  const m = j.choices[0].message;
  return { text: m.content || "", tools: (m.tool_calls || []).map((t) => ({ id: t.id, name: t.function.name, args: t.function.arguments })) };
}
async function pool(jobs, size = 3) { const out = Array(jobs.length); let i = 0; await Promise.all(Array.from({ length: size }, async () => { while (i < jobs.length) { const k = i++; out[k] = await jobs[k](); } })); return out; }
const parse = (s) => { try { return JSON.parse(s); } catch { return null; } };
const usage = async () => (await (await fetch("https://ollama.com/api/usage?range=24h&group_by=model", { headers: H })).json()).totals.groups;
const hocon = readFileSync(new URL("../sites/oew/oew_spike.hocon", import.meta.url), "utf8");
const [COMPANION, DIAGNOSER] = [...hocon.matchAll(/"instructions": """\n([\s\S]*?)"""/g)].map((m) => m[1].trim());
const fn = (name, description, parameters) => ({ type: "function", function: { name, description, parameters } });
const TOOLS = [
  fn("challenge_diagnoser", "根據老師的描述，提出 2 到 3 個可能的原因，各附還缺什麼證據。", { type: "object", properties: { request: { type: "string", description: "老師的困難，要寫完整。" } }, required: ["request"] }),
  fn("website_get_story", "讀取一則公開故事。目前只有測試用假資料。", { type: "object", additionalProperties: false, required: ["story_id"], properties: { story_id: { type: "string", enum: ["test-story"] } } })];
const RESULT = { challenge_diagnoser: "假設一：練習都有選項可猜。假設二：學生只記中文意思。還缺：學生自己寫的句子。", website_get_story: '{"ok":true,"label":"測試用假資料","text":"學生選擇題全對，自己說句子時卻用反。"}' };
const SUBMIT = fn("submit_hypotheses", "交出假設。一定要用這個工具回覆。", HYPOTHESES_SCHEMA);
const before = await usage(); const report = { startedAt: new Date().toISOString(), models: {} };
for (const model of Object.keys(MODELS)) {
  const out = report.models[model] = {};
  // A. 工具迴圈：不限定一步一個工具，最後看兩個工具是否都用正確參數叫過、有沒有收尾。
  const loops = await pool(Array.from({ length: N }, (_, i) => async () => {
    const messages = [{ role: "system", content: COMPANION }, { role: "user", content: TEACHER_CASES[i % 6] }]; const steps = []; const ok = new Set(); let final = "";
    for (let s = 0; s < 6; s++) {
      const a = await chat(model, { messages, tools: TOOLS, tool_choice: "auto" });
      steps.push(a.tools.map((t) => t.name).join("+") || "回覆");
      if (!a.tools.length) { final = a.text; break; }
      messages.push({ role: "assistant", content: a.text, tool_calls: a.tools.map((t) => ({ id: t.id, type: "function", function: { name: t.name, arguments: t.args } })) });
      for (const t of a.tools) { const args = parse(t.args); if (t.name === "website_get_story" ? args?.story_id === "test-story" : args?.request?.length > 5) ok.add(t.name); messages.push({ role: "tool", tool_call_id: t.id, name: t.name, content: RESULT[t.name] || "沒有這個工具" }); }
    }
    return { steps: steps.join(" → "), complete: ok.size === 2 && final.length > 20 };
  }));
  out.loop = { complete: loops.filter((l) => l.complete).length, patterns: loops.reduce((o, l) => ({ ...o, [l.steps]: (o[l.steps] || 0) + 1 }), {}) };
  // B. 用工具交結構化結果：原本的寫法，與在指示裡明說的寫法。
  out.submit = {};
  for (const [name, sys] of [["原本的指示", DIAGNOSER], ["指示明說要呼叫工具", `${DIAGNOSER}\n最後一定要呼叫 submit_hypotheses 交出結果，不要用文字回覆。`]]) {
    const rs = await pool(Array.from({ length: N }, (_, i) => () => chat(model, { messages: [{ role: "system", content: sys }, { role: "user", content: TEACHER_CASES[i % 6] }], tools: [SUBMIT], tool_choice: "auto" })));
    out.submit[name] = { valid: rs.filter((r) => validHypotheses(parse(r.tools[0]?.args))).length, calledTool: rs.filter((r) => r.tools.length).length, textOnly: rs.filter((r) => !r.tools.length && r.text).length, invalidSample: rs.find((r) => r.tools.length && !validHypotheses(parse(r.tools[0].args)))?.tools[0].args.slice(0, 500) };
  }
}
report.used = used; await new Promise((r) => setTimeout(r, 45000));
const after = await usage(); report.billed = after.map((g) => { const b = before.find((x) => x.model === g.model) || {}; const d = (k) => g[k] - (b[k] || 0); return { model: g.model, requests: d("request_count"), usd: +d("usage_usd").toFixed(5), input: d("input_tokens"), cached: d("cached_input_tokens"), output: d("output_tokens") }; }).filter((g) => g.requests);
mkdirSync("results", { recursive: true }); writeFileSync("results/補測.json", JSON.stringify(report, null, 2)); console.log(JSON.stringify(report, null, 1));
