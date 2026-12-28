// TODO（2026-12-28 改 Workers AI 後）：env.AI 無法用假上游替代，本檔待改用
// wrangler dev --remote 或 mock AI binding 後重跑；目前未驗證。
import assert from "node:assert/strict";
import { SCHEMA_LINE, checkHypotheses } from "../shared/hypotheses.js";
import { FAKE_KEY, seen, startFakeOllama } from "./fake-ollama.mjs";
import { runWorker } from "./run-worker.mjs";

const ORIGIN = "http://127.0.0.1:3001";
const SECRET_TEXT = "祕密對話內容XYZ";
const MODEL = "deepseek-v4.1-flash:1017";
const fake = await startFakeOllama(8899);
let passed = 0;
const check = async (name, fn) => { await fn(); passed++; console.log(`PASS ${name}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const post = (url, { text = "hi", session = crypto.randomUUID(), body = {}, headers = {}, signal } = {}) =>
  fetch(`${url}/default/v1/chat/completions`, {
    method: "POST", signal,
    headers: { "Content-Type": "application/json", Origin: ORIGIN, "X-OEW-Session": session, ...headers },
    body: JSON.stringify({ model: MODEL, stream: true, messages: [{ role: "user", content: text }], ...body }),
  });
const reason = (r) => r.headers.get("x-oew-reason");
const status = async (url) => (await fetch(`${url}/default/status`, { headers: { Origin: ORIGIN } })).json();
const diagnose = (url, text, session) => post(url, { session, body: { messages: [{ role: "system", content: `你是 OEW 的卡點診斷員。\n${SCHEMA_LINE}` }, { role: "user", content: text }] } });
const content = async (r) => (await r.text()).split("\n").filter((l) => l.startsWith("data: {")).map((l) => JSON.parse(l.slice(6)).choices[0]?.delta?.content || "").join("");
const base = { key: FAKE_KEY, upstream: "http://127.0.0.1:8899/v1", origins: [ORIGIN] };

const workers = await Promise.all([
  runWorker(base),
  runWorker({ ...base, vars: { LIMIT_REQUESTS_DAY: "2" } }),
  runWorker({ ...base, vars: { DEFAULT_MODE_ENABLED: "false" } }),
  runWorker({ ...base, vars: { LIMIT_REQUESTS_DAY: "0" } }),
  runWorker({ ...base, vars: { LIMIT_REQUESTS_HOUR: "0" } }),
  runWorker(base),
]);
const [main, month, off, day, hour, ipOnly] = workers;
try {
  const session = crypto.randomUUID();
  await check("正常請求：串流回來，上游收到伺服器端金鑰", async () => {
    const r = await post(main.url, { text: SECRET_TEXT, session, body: { max_tokens: 99999, max_completion_tokens: 99999, reasoning_effort: "high", foo: 1 } });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("x-oew-mode"), "agent");
    assert.match(await r.text(), /\[DONE\]/);
    assert.equal(seen.at(-1).keyOk, true);
  });
  await check("輸出上限由 Worker 決定、思考關閉，未知欄位不轉送", () => {
    const b = seen.at(-1).body;
    assert.deepEqual([b.model, b.max_tokens, b.max_completion_tokens, b.reasoning_effort, b.foo], [MODEL, 1500, 1500, "none", undefined]);
  });
  await check("上游收不到訪客的 session、來源與 IP", () => {
    for (const h of ["x-oew-session", "origin", "x-forwarded-for", "x-real-ip"]) assert.equal(seen.at(-1).headers.includes(h), false, h);
  });
  const refused = (name, opts, code, why) => check(name, async () => {
    const before = seen.length;
    const r = await post(main.url, { session, ...opts });
    assert.deepEqual([r.status, reason(r)], [code, why]);
    assert.equal(seen.length, before, "不應該碰到上游");
  });
  await refused("沒鎖版本的模型名稱被拒", { body: { model: "deepseek-v4.1-flash" } }, 400, "invalid_request");
  await refused("allowlist 以外的模型被拒", { body: { model: "gpt-oss:120b" } }, 400, "invalid_request");
  await refused("模型名稱不能用原型屬性繞過", { body: { model: "constructor" } }, 400, "invalid_request");
  await refused("帶著訪客金鑰的請求被拒，不轉送", { headers: { Authorization: "Bearer visitor" } }, 400, "visitor_key_not_accepted");
  await refused("沒有 session 代號被拒", { session: "" }, 400, "session_required");
  await refused("圖片內容被拒", { body: { messages: [{ role: "user", content: [{ type: "image_url" }] }] } }, 400, "invalid_request");
  await refused("過大的請求被拒", { text: "a".repeat(70000) }, 413, "too_large");
  await check("其他網域被拒", async () => assert.equal((await post(main.url, { headers: { Origin: "https://evil.example" } })).status, 403));

  await check("假設格式正確：一次呼叫就通過，標明 agent", async () => {
    const from = seen.length;
    const r = await diagnose(main.url, "take 和 cost", session);
    assert.deepEqual([r.headers.get("x-oew-mode"), reason(r)], ["agent", null]);
    const { value } = checkHypotheses(await content(r));
    assert.deepEqual([value.mode, value.hypotheses.length, seen.length - from], ["agent", 2, 1]);
    assert.equal(seen.at(-1).body.response_format.type, "json_schema");
  });
  await check("第一次格式不符：帶著錯誤重試一次，通過", async () => {
    const from = seen.length;
    const r = await diagnose(main.url, "BADONCE", session);
    assert.equal(r.headers.get("x-oew-mode"), "agent");
    assert.equal(checkHypotheses(await content(r)).value.mode, "agent");
    assert.equal(seen.length - from, 2);
    assert.match(seen.at(-1).body.messages.at(-1).content, /^格式不符：hypotheses 必須有 2 到 3 項/);
  });
  await check("兩次都不符：改用固定規則版本並標明，不再呼叫", async () => {
    const from = seen.length;
    const r = await diagnose(main.url, "BADTWICE 中文", session);
    assert.deepEqual([r.status, r.headers.get("x-oew-mode"), reason(r)], [200, "scripted", "schema_invalid"]);
    assert.equal(checkHypotheses(await content(r)).value.mode, "scripted");
    assert.equal(seen.length - from, 2);
  });

  await check("上游失敗：降回 scripted，不洩漏上游訊息", async () => {
    for (const r of [await post(main.url, { text: "FAIL500", session }), await diagnose(main.url, "FAIL500", session)]) {
      assert.deepEqual([r.status, r.headers.get("x-oew-mode"), reason(r)], [503, "scripted", "model_unavailable"]);
      const text = await r.text();
      assert.match(text, /不是 AI/);
      assert.doesNotMatch(text, /secret/);
    }
  });
  await check("老師中途關頁：上游連線也會停", async () => {
    const ac = new AbortController();
    const r = await post(main.url, { text: "SLOW", session: crypto.randomUUID(), signal: ac.signal });
    await r.body.getReader().read();
    ac.abort();
    await wait(1500);
    assert.equal(seen.findLast((s) => s.body.messages[0].content === "SLOW").closedEarly, true);
  });
  await check("單一 session 達 US$0.05 就停用，其他 session 不受影響", async () => {
    const s = crypto.randomUUID();
    await (await post(main.url, { text: "BIGUSAGE", session: s })).text(); // 假用量約 US$0.03
    await wait(200);
    await (await post(main.url, { text: "BIGUSAGE", session: s })).text();
    await wait(200);
    const r = await post(main.url, { session: s });
    assert.deepEqual([r.status, reason(r)], [429, "session_cost"]);
    assert.match(await r.text(), /這次對話已達 AI 使用上限/);
    assert.equal((await post(main.url, { session })).status, 200);
  });
  await check("同一 session 同時送很多次，也不會衝過 US$0.05", async () => {
    const s = crypto.randomUUID();
    const before = seen.length;
    const all = await Promise.all(Array.from({ length: 40 }, async () => { const r = await post(ipOnly.url, { session: s, text: "a".repeat(20000) }); await r.text(); return reason(r) || "ok"; }));
    // 每次最多預扣約 US$0.0081，所以同時最多 6 次
    const ok = all.filter((x) => x === "ok").length;
    assert.ok(all.includes("session_cost") && ok >= 6 && ok < 40, JSON.stringify(all));
    assert.equal(seen.length - before, ok);
  });
  await check("單一 IP 每天 10 個 session，第 11 個停用", async () => {
    for (let i = 0; i < 9; i++) assert.equal((await post(ipOnly.url)).status, 200); // 上一項用掉 1 個
    const r = await post(ipOnly.url);
    assert.deepEqual([r.status, reason(r)], [429, "ip_sessions"]);
  });
  await check("月額度用完：status 變 scripted、下一次被拒並明說；50% 與 80% 各警示一次", async () => {
    assert.equal((await status(month.url)).mode, "agent");
    for (let i = 0; i < 4; i++) { await (await post(month.url, { text: "BIGUSAGE" })).text(); await wait(200); }
    const st = await status(month.url);
    assert.deepEqual([st.mode, st.reason], ["scripted", "budget_month"]);
    const r = await post(month.url);
    assert.equal(r.status, 429);
    assert.match(await r.text(), /這個月的 AI 額度已經用完/);
    assert.deepEqual([...month.log().matchAll(/"event":"budget_alert","level":(\d+)/g)].map((m) => m[1]), ["50", "80"]);
  });
  await check("每日與每小時子上限各自生效", async () => {
    assert.equal(reason(await post(day.url)), "budget_day");
    assert.equal(reason(await post(hour.url)), "budget_hour");
  });
  await check("手動開關關閉時，直接是 scripted", async () => {
    assert.equal((await status(off.url)).mode, "scripted");
    assert.equal(reason(await post(off.url)), "model_unavailable");
  });
  await check("Worker 紀錄沒有對話內容、金鑰與 session", () => {
    for (const w of workers) for (const s of [SECRET_TEXT, "BADTWICE", FAKE_KEY, session]) assert.equal(w.log().includes(s), false);
  });
  console.log(`\n${passed} 項通過`);
} finally {
  await Promise.all(workers.map((w) => w.stop()));
  fake.close();
}
process.exit(0);
