// 假的 Ollama 上游：照劇本回覆，不是 AI。只用來驗證管線，不能用來判斷模型品質。
import http from "node:http";

export const seen = []; // 每次請求的摘要，給測試檢查
const KEY = "server-side-test-key";

function script(body) {
  const names = (body.tools || []).map((t) => t.function.name);
  const done = new Set(body.messages.filter((m) => m.role === "tool").map((m) => m.name));
  const pick = (name, args) => names.includes(name) && !done.has(name) ? { name, args } : null;
  const last = body.messages.at(-1).content;
  const call = pick("oew_spike", { request: "老師說 take 跟 cost 教了三次，選擇題會，自己造句就用錯。" })
    || pick("website_save_next_step", { next_step: "下一堂先讓學生說一句自己的 take 句子" })
    || pick("challenge_diagnoser", { request: "take 和 cost：選擇題會，造句錯。" })
    || pick("website_get_story", { story_id: "test-story" });
  if (call) return { call };
  const sample = { hypotheses: [1, 2].map(() => ({ text: "劇本", support: "劇本", counter_evidence: "劇本", missing: "劇本" })) };
  if (names.includes("submit_hypotheses")) return { call: { name: "submit_hypotheses", args: sample } };
  if (body.response_format) return { text: JSON.stringify(sample) };
  if (names.length === 0 || /診斷/.test(body.messages[0].content.slice(0, 60))) {
    return { text: "假設一：學生只背了公式。假設二：練習都有選項可猜。還缺：學生自己寫的句子。" };
  }
  return { text: `（劇本回覆）完成。最後讀到：${String(last).slice(0, 60)}` };
}

export function startFakeOllama(port) {
  const server = http.createServer(async (req, res) => {
    let raw = "";
    for await (const c of req) raw += c;
    const body = JSON.parse(raw);
    const user = String(body.messages.findLast((m) => m.role === "user")?.content || "");
    const entry = { keyOk: req.headers.authorization === `Bearer ${KEY}`, headers: Object.keys(req.headers), body, closedEarly: false };
    seen.push(entry);
    if (user.includes("FAIL500")) { res.writeHead(500).end("upstream secret detail"); return; }
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    const send = (o) => res.write(`data: ${JSON.stringify({ id: "x", object: "chat.completion.chunk", model: body.model, ...o })}\n\n`);
    if (user.includes("SLOW")) {
      res.on("close", () => { entry.closedEarly = !res.writableEnded; });
      for (let i = 0; i < 100 && !res.destroyed; i++) { send({ choices: [{ index: 0, delta: { content: "慢" } }] }); await new Promise((r) => setTimeout(r, 100)); }
      res.end(); return;
    }
    const step = script(body);
    send({ choices: [{ index: 0, delta: { role: "assistant", content: "", reasoning: "（思考）" } }] });
    if (step.call) {
      send({ choices: [{ index: 0, delta: { tool_calls: [{ index: 0, id: `call_${seen.length}`, type: "function", function: { name: step.call.name, arguments: JSON.stringify(step.call.args) } }] }, finish_reason: "tool_calls" }] });
    } else {
      for (const part of step.text.match(/.{1,12}/gsu)) send({ choices: [{ index: 0, delta: { content: part } }] });
      send({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] });
    }
    const big = user.includes("BIGUSAGE");
    send({ choices: [], usage: { prompt_tokens: big ? 3_000_000 : 1000, completion_tokens: 100, total_tokens: 1100 } });
    res.end("data: [DONE]\n\n");
  });
  return new Promise((r) => server.listen(port, "127.0.0.1", () => r(server)));
}
export const FAKE_KEY = KEY;
