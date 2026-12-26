// 用 workerd 跑真正的 Worker，上游是假的 Ollama。
import assert from "node:assert/strict";
import { FAKE_KEY, seen, startFakeOllama } from "../tools/fake-ollama.mjs";
import { runWorker } from "../tools/run-worker.mjs";

const ORIGIN = "http://127.0.0.1:8092";
const SECRET_TEXT = "祕密對話內容XYZ";
const fake = await startFakeOllama(8899);
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; console.log(`PASS ${name}`); };

const post = (url, { text = "hi", session = crypto.randomUUID(), body = {}, headers = {}, signal } = {}) =>
  fetch(`${url}/default/v1/chat/completions`, {
    method: "POST", signal,
    headers: { "Content-Type": "application/json", Origin: ORIGIN, "X-OEW-Session": session, ...headers },
    body: JSON.stringify({ model: "deepseek-v4.1-flash:1017", stream: true, messages: [{ role: "user", content: text }], ...body }),
  });
const status = async (url) => (await fetch(`${url}/default/status`, { headers: { Origin: ORIGIN } })).json();
const base = { port: 8791, key: FAKE_KEY, upstream: "http://127.0.0.1:8899/v1", origins: [ORIGIN] };

try {
  let w = await runWorker(base);
  const session = crypto.randomUUID();
  await check("正常請求：串流回來，上游收到伺服器端金鑰", async () => {
    const r = await post(w.url, { text: SECRET_TEXT, session, body: { max_tokens: 99999, max_completion_tokens: 99999, reasoning_effort: "high", foo: 1 } });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("x-oew-mode"), "agent");
    assert.match(await r.text(), /\[DONE\]/);
    assert.equal(seen.at(-1).keyOk, true);
  });
  await check("輸出上限與思考強度由 Worker 決定，未知欄位不轉送", () => {
    const b = seen.at(-1).body;
    assert.deepEqual([b.max_tokens, b.max_completion_tokens, b.reasoning_effort, b.foo], [1500, 1500, "none", undefined]);
  });
  await check("上游收不到訪客的 session、來源與 IP", () => {
    for (const h of ["x-oew-session", "origin", "x-forwarded-for", "x-real-ip"]) assert.equal(seen.at(-1).headers.includes(h), false, h);
  });
  const refused = async (name, opts, code, reason) => check(name, async () => {
    const before = seen.length;
    const r = await post(w.url, { session, ...opts });
    assert.deepEqual([r.status, r.headers.get("x-oew-reason")], [code, reason]);
    assert.equal(seen.length, before, "不應該碰到上游");
  });
  await refused("allowlist 以外的模型被拒", { body: { model: "gpt-oss:120b" } }, 400, "invalid_request");
  await refused("沒有鎖定版本的模型名稱被拒", { body: { model: "deepseek-v4.1-flash" } }, 400, "invalid_request");
  await refused("模型名稱不能用原型屬性繞過", { body: { model: "constructor" } }, 400, "invalid_request");
  await refused("帶著訪客金鑰的請求被拒，不混用", { headers: { Authorization: "Bearer visitor" } }, 400, "visitor_key_not_accepted");
  await refused("沒有 session 代號被拒", { session: "" }, 400, "session_required");
  await refused("圖片內容被拒", { body: { messages: [{ role: "user", content: [{ type: "image_url" }] }] } }, 400, "invalid_request");
  await refused("過大的請求被拒", { text: "a".repeat(70000) }, 413, "too_large");
  await check("其他網域被拒", async () => assert.equal((await post(w.url, { headers: { Origin: "https://evil.example" } })).status, 403));
  await check("上游失敗：降回 scripted，不洩漏上游訊息", async () => {
    const r = await post(w.url, { text: "FAIL500", session });
    const text = await r.text();
    assert.deepEqual([r.status, r.headers.get("x-oew-mode"), r.headers.get("x-oew-reason")], [503, "scripted", "model_unavailable"]);
    assert.match(text, /不是 AI/);
    assert.doesNotMatch(text, /secret/);
  });
  await check("老師中途關頁：上游連線也會停", async () => {
    const ac = new AbortController();
    const r = await post(w.url, { text: "SLOW", session, signal: ac.signal });
    await r.body.getReader().read();
    ac.abort();
    await new Promise((x) => setTimeout(x, 1500));
    assert.equal(seen.at(-1).closedEarly, true);
  });
  await check("同一 session 並行 60 次：預扣到 US$0.05 就停", async () => {
    const s = crypto.randomUUID();
    const codes = await Promise.all(Array.from({ length: 60 }, async () => { const r = await post(w.url, { session: s }); await r.text(); return r.headers.get("x-oew-reason") || "ok"; }));
    assert.ok(codes.includes("ok") && codes.includes("session_budget"), String(codes));
    assert.ok(codes.every((c) => c === "ok" || c === "session_budget"));
  });
  await check("第 11 個 session 停用，並說明原因", async () => {
    for (let i = 0; i < 8; i++) assert.equal((await post(w.url)).status, 200); // 前面已用掉 2 個
    const r = await post(w.url);
    assert.equal(r.headers.get("x-oew-reason"), "ip_sessions");
    assert.match(await r.text(), /不是 AI/);
  });
  await check("Worker 紀錄沒有對話內容與金鑰", () => {
    for (const s of [SECRET_TEXT, FAKE_KEY, session]) assert.equal(w.log().includes(s), false);
  });
  await w.stop();

  w = await runWorker({ ...base, port: 8792, vars: { LIMIT_MONTH_USD: "1.5" } });
  await check("月額度用完：status 變 scripted，下一次呼叫被拒並明說", async () => {
    assert.equal((await status(w.url)).mode, "agent");
    await (await post(w.url, { text: "BIGUSAGE", session })).text(); // 假用量約 US$0.9
    await new Promise((x) => setTimeout(x, 300));
    await (await post(w.url, { text: "BIGUSAGE" })).text(); // 超過 1.5
    await new Promise((x) => setTimeout(x, 300));
    const st = await status(w.url);
    assert.deepEqual([st.mode, st.reason], ["scripted", "budget_month"]);
    const r = await post(w.url, { session });
    assert.equal(r.status, 429);
    assert.match(await r.text(), /這個月的 AI 額度已經用完/);
    const alerts = [...w.log().matchAll(/"event":"budget_alert","level":(\d+)/g)].map((m) => m[1]);
    assert.deepEqual(alerts, ["50", "80"]);
  });
  await w.stop();

  w = await runWorker({ ...base, port: 8793, vars: { DEFAULT_MODE_ENABLED: "false" } });
  await check("手動開關關閉時，直接是 scripted", async () => {
    assert.equal((await status(w.url)).mode, "scripted");
    assert.equal((await post(w.url)).headers.get("x-oew-reason"), "model_unavailable");
  });
  await w.stop();
  console.log(`\n${passed} 項通過`);
} finally {
  fake.close();
}
process.exit(0);
