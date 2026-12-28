// 兩個模型的實測。金鑰只從環境變數讀，不印出、不寫檔。
//   OLLAMA_API_KEY=… AGENTIC_WEB=<agentic-web clone> node bench/bench.mjs
// 在 Claude 雲端環境用 Network secret 時，OLLAMA_API_KEY 填任意占位字，並加上 NODE_USE_ENV_PROXY=1。
// 用假上游驗證腳本本身：BENCH_FAKE=1 node bench/bench.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { MAX_OUTPUT_TOKENS, NANO, actualCost, worstCaseCost } from "../worker/src/policy.js";
import { MODELS as ALLOWED } from "../worker/src/policy.js";
import { BENCH_MODELS as MODELS } from "./models.mjs";
import { HYPOTHESES_SCHEMA, TEACHER_CASES, languageFlags, validHypotheses } from "./cases.mjs";
import { CALLER, ask, startAll } from "../tools/harness.mjs";
import { startUpstream } from "../tools/upstream.mjs";

const FAKE = process.env.BENCH_FAKE === "1";
const KEY = FAKE ? "server-side-test-key" : process.env.OLLAMA_API_KEY;
if (!KEY) { console.error("缺少環境變數 OLLAMA_API_KEY"); process.exit(1); }
const N = Number(process.env.BENCH_N || 10);        // 每種測試的次數
const RUNS = Number(process.env.BENCH_RUNS || 5);   // 每個模型跑幾輪完整流程
const CAP = 0.5 * NANO;                             // 直接呼叫的花費上限。完整流程另限每本帳 US$0.1，合計低於每小時 US$1
let base = "https://ollama.com";
let fake;
if (FAKE) { const m = await import("../tools/fake-ollama.mjs"); fake = await m.startFakeOllama(8896); base = "http://127.0.0.1:8896"; process.env.OLLAMA_TARGET = base; }

let held = 0;
const calls = [];
async function chat(model, body, kind) {
  const payload = JSON.stringify({ model, ...body, stream: true, stream_options: { include_usage: true },
    max_tokens: MAX_OUTPUT_TOKENS, max_completion_tokens: MAX_OUTPUT_TOKENS, reasoning_effort: MODELS[model].reasoningEffort });
  const worst = worstCaseCost(model, Buffer.byteLength(payload), MODELS);
  if (held + worst > CAP) throw new Error("到達測試花費上限，停止");
  held += worst;
  const t0 = performance.now();
  const out = { model, kind, text: "", tools: [], first: null, usage: null };
  try {
    const r = await fetch(`${base}/v1/chat/completions`, { method: "POST", body: payload, headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` } });
    out.status = r.status;
    if (!r.ok) { out.error = (await r.text()).slice(0, 300); return out; }
    let buf = "";
    const dec = new TextDecoder();
    for await (const c of r.body) {
      buf += dec.decode(c, { stream: true });
      const lines = buf.split("\n"); buf = lines.pop();
      for (const line of lines) {
        if (!line.startsWith("data:") || line.includes("[DONE]")) continue;
        let j; try { j = JSON.parse(line.slice(5)); } catch { continue; }
        if (j.usage) out.usage = j.usage;
        const choice = j.choices?.[0];
        if (choice?.finish_reason) out.finish = choice.finish_reason;
        const d = choice?.delta || {};
        if ((d.content || d.tool_calls) && out.first === null) out.first = performance.now() - t0;
        out.text += d.content || "";
        for (const t of d.tool_calls || []) {
          const slot = out.tools[t.index ?? out.tools.length] ||= { name: "", args: "", id: t.id };
          slot.name += t.function?.name || ""; slot.args += t.function?.arguments || "";
        }
      }
    }
  } catch (e) { out.error = String(e.cause || e); } finally {
    out.ms = performance.now() - t0;
    out.cost = out.usage ? actualCost(model, out.usage, MODELS) : null;
    if (out.cost !== null) held += out.cost - worst;
    calls.push(out);
  }
  return out;
}
async function pool(jobs, size = 3) { // Ollama 按量付費方案同時最多 3 個請求
  const results = Array(jobs.length); let i = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (i < jobs.length) { const k = i++; results[k] = await jobs[k](); } }));
  return results;
}
const usageApi = async () => {
  if (FAKE) return null;
  const r = await fetch(`${base}/api/usage?range=24h&group_by=model`, { headers: { Authorization: `Bearer ${KEY}` } });
  return r.ok ? r.json() : { error: r.status };
};
const parse = (s) => { try { return JSON.parse(s); } catch { return null; } };
const stats = (list) => { const s = list.filter((x) => x != null).sort((a, b) => a - b); return s.length ? { n: s.length, p50: Math.round(s[Math.floor((s.length - 1) * 0.5)]), p90: Math.round(s[Math.floor((s.length - 1) * 0.9)]), max: Math.round(s.at(-1)) } : null; };

const hocon = readFileSync(new URL("../sites/oew/oew_spike.hocon", import.meta.url), "utf8");
const prompts = [...hocon.matchAll(/"instructions": """\n([\s\S]*?)"""/g)].map((m) => m[1].trim());
const COMPANION = prompts[0]; const DIAGNOSER = prompts[1];
const TOOLS = [
  { type: "function", function: { name: "challenge_diagnoser", description: "根據老師的描述，提出 2 到 3 個可能的原因，各附還缺什麼證據。", parameters: { type: "object", properties: { request: { type: "string", description: "老師的困難，要寫完整。" } }, required: ["request"] } } },
  { type: "function", function: { name: "website_get_story", description: "讀取一則公開故事。目前只有測試用假資料。", parameters: { type: "object", additionalProperties: false, required: ["story_id"], properties: { story_id: { type: "string", enum: ["test-story"] } } } } },
];
const SUBMIT = { type: "function", function: { name: "submit_hypotheses", description: "交出假設。一定要用這個工具回覆。", parameters: HYPOTHESES_SCHEMA } };

const started = Date.now();
const report = { fake: FAKE, startedAt: new Date(started).toISOString(), models: {}, usageBefore: await usageApi() };
const pick = (i) => TEACHER_CASES[i % TEACHER_CASES.length];
const blind = [];

async function measure(model) {
  const out = report.models[model] = {};
  const probe = await chat(model, { messages: [{ role: "user", content: "用繁體中文說一句早安。" }] }, "probe");
  out.probe = { status: probe.status, error: probe.error, usage: probe.usage, text: probe.text };
  if (probe.error) return;

  // 1. 三步工具呼叫：委派 → 讀故事 → 收尾
  const chains = await pool(Array.from({ length: N }, (_, i) => async () => {
    const messages = [{ role: "system", content: COMPANION }, { role: "user", content: pick(i) }];
    const r = { delegate: false, story: false, finish: false, badJson: 0 };
    const step = async (name, ok, content) => {
      const a = await chat(model, { messages, tools: TOOLS, tool_choice: "auto" }, "tools");
      const t = a.tools.find((x) => x.name === name);
      const args = t && parse(t.args);
      if (t && !args) r.badJson++;
      messages.push({ role: "assistant", content: a.text || "", tool_calls: a.tools.map((x, k) => ({ id: x.id || `c${k}`, type: "function", function: { name: x.name, arguments: x.args } })) });
      for (const [k, x] of a.tools.entries()) messages.push({ role: "tool", tool_call_id: x.id || `c${k}`, name: x.name, content: x.name === name ? content : "已處理" });
      if (!a.tools.length) messages.at(-1).tool_calls = undefined;
      return !!args && ok(args);
    };
    r.delegate = await step("challenge_diagnoser", (a) => typeof a.request === "string" && a.request.length > 5, "假設一：練習都有選項可猜。假設二：學生只記中文意思。還缺：學生自己寫的句子。");
    if (r.delegate) r.story = await step("website_get_story", (a) => a.story_id === "test-story", '{"ok":true,"label":"測試用假資料","text":"學生選擇題全對，自己說句子時卻用反。"}');
    if (r.story) { const a = await chat(model, { messages, tools: TOOLS, tool_choice: "auto" }, "tools"); r.finish = !a.tools.length && a.text.length > 20; }
    return r;
  }));
  out.tools = { runs: N, delegate: chains.filter((c) => c.delegate).length, story: chains.filter((c) => c.story).length, finish: chains.filter((c) => c.finish).length, badJson: chains.reduce((s, c) => s + c.badJson, 0) };

  // 2. 結構化輸出：三種做法
  out.structured = {};
  const sys = `${DIAGNOSER}\n用 JSON 回覆，符合這個 schema：${JSON.stringify(HYPOTHESES_SCHEMA)}`;
  for (const [how, extra] of [
    ["response_format", { response_format: { type: "json_schema", json_schema: { name: "hypotheses", strict: true, schema: HYPOTHESES_SCHEMA } } }],
    ["tool", { tools: [SUBMIT], tool_choice: "auto" }],
    ["prompt_only", {}]]) {
    const rs = await pool(Array.from({ length: N }, (_, i) => () => chat(model, { messages: [{ role: "system", content: how === "prompt_only" ? `${sys}\n只輸出 JSON，不要加說明或程式碼框。` : how === "tool" ? DIAGNOSER : sys }, { role: "user", content: pick(i) }], ...extra }, `structured:${how}`)));
    out.structured[how] = { runs: N, valid: rs.filter((r) => validHypotheses(parse(how === "tool" ? r.tools[0]?.args : r.text))).length, httpErrors: rs.filter((r) => r.error).length, firstError: rs.find((r) => r.error)?.error };
  }

  // 3. 中文品質：逐一執行，延遲不受並行影響
  out.quality = [];
  for (const [i, text] of TEACHER_CASES.entries()) {
    const r = await chat(model, { messages: [{ role: "system", content: DIAGNOSER }, { role: "user", content: text }] }, "quality");
    out.quality.push({ case: i + 1, chars: r.text.length, finish: r.finish, ...languageFlags(r.text) });
    (blind[i] ||= { text, answers: [] }).answers.push({ model, text: r.text });
  }
}

async function endToEnd(model, port) {
  const records = [];
  const up = await startUpstream(port, records);
  const rows = [];
  try {
    // 每輪一個新的瀏覽器 session。每天每 IP 3 個 session 的規則不動，所以每 3 輪換一本全新的測試帳本。
    for (let i = 0; i < RUNS; i += 3) {
      const env = await startAll({ key: KEY, upstream: `http://127.0.0.1:${port}/v1`, model, vars: { LIMIT_HOUR_USD: "0.1" } });
      try {
        for (let k = i; k < Math.min(i + 3, RUNS); k++) {
          const from = records.length;
          const t0 = Date.now();
          const page = await env.open(CALLER);
          const row = { consent: false, saved: false };
          try {
            await ask(page);
            const deadline = Date.now() + 120000;
            while (Date.now() < deadline) {
              const s = await page.evaluate(() => ({ consent: !!document.querySelector(".ns-consent-actions"), dialog: !!document.querySelector("dialog[open]"), active: document.querySelector(".ns-inputbar").dataset.turnActive }));
              if (s.consent) { await page.click(".ns-consent-actions button >> nth=0"); row.consent = true; }
              if (s.dialog) { await page.click("dialog[open] button:has-text('Confirm')"); row.saved = true; }
              if (s.active === "false" && Date.now() - t0 > 1500) break;
              await page.waitForTimeout(100);
            }
            const spans = await page.evaluate(() => [...window.oewEngine.trace.spans.values()].map((s) => ({ kind: s.kind, agent: s.agent, tool: s.tool, status: s.status, error: s.error })));
            row.delegated = spans.some((s) => s.kind === "agent" && s.agent === "challenge_diagnoser" && s.status === "ok");
            row.story = spans.some((s) => s.kind === "tool" && s.tool === "website_get_story" && s.status === "ok");
            row.error = spans.find((s) => s.kind === "run")?.error || null;
            row.answer = await page.evaluate(() => [...document.querySelectorAll("#ns-msgs .ns-msg.bot")].at(-1)?.textContent || "");
          } catch (e) { row.error = String(e).slice(0, 200); }
          row.ms = Date.now() - t0;
          const mine = records.slice(from);
          row.modelCalls = mine.length;
          row.costUsd = mine.reduce((s, r) => s + (r.usage ? actualCost(model, r.usage, MODELS) : 0), 0) / NANO;
          row.upstreamErrors = mine.filter((r) => r.error).map((r) => r.error);
          rows.push(row);
          await page.context().close();
        }
      } finally { await env.stop(); }
    }
  } finally { up.close(); }
  const good = rows.filter((r) => r.consent && r.delegated && r.story && r.saved && !r.error);
  report.models[model].endToEnd = { runs: rows.length, complete: good.length, ms: stats(rows.map((r) => r.ms)), modelCalls: stats(rows.map((r) => r.modelCalls)), avgCostUsd: rows.reduce((s, r) => s + r.costUsd, 0) / rows.length, rows };
}

const only = process.env.BENCH_MODELS?.split(",");
const models = Object.keys(MODELS).filter((m) => !only || only.includes(m));
for (const model of models) {
  try { await measure(model); } catch (e) { report.models[model].stopped = String(e); }
  const mine = calls.filter((c) => c.model === model);
  Object.assign(report.models[model], { firstTokenMs: stats(mine.filter((c) => c.kind === "quality").map((c) => c.first)), totalMs: stats(mine.filter((c) => c.kind === "quality").map((c) => c.ms)), directCostUsd: mine.reduce((s, c) => s + (c.cost || 0), 0) / NANO, missingUsage: mine.filter((c) => !c.error && !c.usage).length });
}
let port = 8860;
// 完整流程要經過 Worker，所以只跑 allowlist 裡的模型。
for (const model of models) if (ALLOWED[model] && !report.models[model].probe?.error) { await endToEnd(model, port); port += 1; }

report.finishedAt = new Date().toISOString();
report.estimatedUsd = Object.fromEntries(models.map((m) => [m, (report.models[m].directCostUsd || 0) + (report.models[m].endToEnd?.rows.reduce((s, r) => s + r.costUsd, 0) || 0)]));
if (!FAKE) { await new Promise((r) => setTimeout(r, 90000)); report.usageAfter = await usageApi(); } // 帳單數字會晚一點才更新
mkdirSync("results", { recursive: true });
const name = FAKE ? "fake" : new Date(started).toISOString().slice(0, 16).replace(":", "");
writeFileSync(`results/${name}.json`, JSON.stringify(report, null, 2));
// 盲評：順序打亂，對照表另存，先評再看。
const key = [];
writeFileSync(`results/${name}-盲評.md`, ["# 中文品質盲評", "每題選比較像台灣老師會說的，或寫「差不多」。模型對照表在另一個檔案。", ...blind.map((b, i) => {
  const order = Math.random() < 0.5 ? b.answers : [...b.answers].reverse();
  key.push({ case: i + 1, ...Object.fromEntries(order.map((a, k) => ["甲乙"[k], a.model])) });
  return `\n## 第 ${i + 1} 題\n\n老師：${b.text}\n\n${order.map((a, k) => `### ${"甲乙"[k]}\n\n${a.text}`).join("\n\n")}`;
})].join("\n"));
writeFileSync(`results/${name}-盲評對照.json`, JSON.stringify(key, null, 2));
console.log(JSON.stringify(report, (k, v) => (k === "rows" || k === "answer" ? undefined : v), 2));
fake?.close();
process.exit(0);
