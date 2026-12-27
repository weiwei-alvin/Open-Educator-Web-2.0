// 假的 Ollama：照劇本回覆，不是 AI。只驗證管線，不能用來判斷模型品質。
// 老師的話裡放暗號可以觸發狀況：BADONCE、BADTWICE、NODIAGNOSIS、FAIL500、SLOW、BIGUSAGE、AGAIN。
import http from "node:http";

export const FAKE_KEY = "server-side-test-key";
export const seen = [];

const GOOD = { hypotheses: [
  { text: "學生會選不會用", support: "選擇題對，造句錯", counter_evidence: "選擇題也錯", missing: "沒有提示的句子" },
  { text: "兩個字的主詞沒有分清楚", support: "該用 take 卻用 cost", counter_evidence: "主詞都對", missing: "錯句的主詞" },
] };

function script(body, everything) {
  const system = body.messages[0].content;
  const tools = (body.tools || []).map((t) => t.function.name);
  const results = body.messages.filter((m) => m.role === "tool");
  const done = new Set(results.map((m) => m.name));
  const last = body.messages.findLast((m) => m.role === "user").content;
  if (system.includes("卡點診斷員。")) {
    const retry = body.messages.some((m) => m.role === "user" && m.content.startsWith("格式不符"));
    if (everything.includes("BADTWICE") || (everything.includes("BADONCE") && !retry)) return { text: '{"hypotheses":[{"text":"只有一個"}]}' };
    return { text: JSON.stringify(GOOD) };
  }
  if (system.includes("教學導師。")) return { text: "這堂課用現在完成式示範怎麼比對目標、證據和練習。試行草稿，方法附有出處。" };
  if (system.includes("成長夥伴，陪老師")) {
    if (last.startsWith("我選定的假設") && tools.includes("website_open_unit")) {
      return done.has("website_open_unit") ? { text: "單元一已經放在畫面上。" } : { call: ["website_open_unit", { unit_id: "unit-1" }] };
    }
    if (everything.includes("NODIAGNOSIS")) return { text: "（劇本）沒有請診斷員。" };
    if (!done.has("challenge_diagnoser")) return { call: ["challenge_diagnoser", { request: last }] };
    if (!done.has("learning_tutor")) return { call: ["learning_tutor", { request: last }] };
    return { text: "（劇本）兩個假設和一堂課都整理好了，請選一個。" };
  }
  // 示範呼叫端
  if (last.startsWith("OEW 交回了一份摘要")) return { text: `（劇本）收到交回的摘要：${JSON.parse(last.slice(last.indexOf("{"))).next_step}` };
  if (last.startsWith("我選定的假設")) {
    return done.has("website_open_oew_page") ? { text: `（劇本）結果：${results.at(-1).content}` } : { call: ["website_open_oew_page", { unit_id: "unit-1" }] };
  }
  // 票 19 之後，同意前的追問由頁面的固定問題負責，呼叫端的 AI 只處理選定假設與交回。
  return { text: "（劇本）呼叫端的 AI 收到了。" };
}

export function startFakeOllama(port) {
  const server = http.createServer(async (req, res) => {
    let raw = "";
    for await (const c of req) raw += c;
    const body = JSON.parse(raw);
    const everything = body.messages.map((m) => m.content).join("\n");
    const entry = { keyOk: req.headers.authorization === `Bearer ${FAKE_KEY}`, headers: Object.keys(req.headers), body, closedEarly: false };
    seen.push(entry);
    if (everything.includes("FAIL500")) { res.writeHead(500).end("upstream secret detail"); return; }
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    const write = (o) => res.write(`data: ${JSON.stringify({ id: "x", object: "chat.completion.chunk", model: body.model, ...o })}\n\n`);
    if (everything.includes("SLOW")) {
      res.on("close", () => { entry.closedEarly = !res.writableEnded; });
      for (let i = 0; i < 100 && !res.destroyed; i++) { write({ choices: [{ index: 0, delta: { content: "慢" } }] }); await new Promise((r) => setTimeout(r, 100)); }
      res.end();
      return;
    }
    const step = script(body, everything);
    if (step.call) {
      const [name, args] = step.call;
      write({ choices: [{ index: 0, delta: { tool_calls: [{ index: 0, id: `call_${seen.length}`, type: "function", function: { name, arguments: JSON.stringify(args) } }] }, finish_reason: "tool_calls" }] });
    } else {
      for (const part of step.text.match(/[\s\S]{1,12}/gu)) write({ choices: [{ index: 0, delta: { content: part } }] });
      write({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] });
    }
    const big = everything.includes("BIGUSAGE");
    write({ choices: [], usage: { prompt_tokens: big ? 100_000 : 1000, completion_tokens: 100 } });
    res.end("data: [DONE]\n\n");
  });
  return new Promise((r) => server.listen(port, "127.0.0.1", () => r(server)));
}

/** 這次請求是哪個 agent 送的。 */
export function agentOf({ body }) {
  const system = body.messages[0].content;
  return system.includes("卡點診斷員。") ? "challenge_diagnoser" : system.includes("教學導師。") ? "learning_tutor"
    : system.includes("成長夥伴，陪老師") ? "growth_companion" : system.includes("老師自己的 AI") ? "teacher_ai" : "other";
}
