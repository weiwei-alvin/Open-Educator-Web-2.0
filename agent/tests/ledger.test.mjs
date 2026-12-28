import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { Ledger } from "../../workers/default-mode/src/ledger.js";
import { AI_MODEL, HARD, MODELS, limitsFrom } from "../../workers/default-mode/src/policy.js";
import { sse } from "../../workers/default-mode/src/sse.js";

const at = (taipei) => Date.parse(`${taipei}+08:00`);
function setup({ perVisitor = false, env = {} } = {}) {
  const db = new DatabaseSync(":memory:");
  const ledger = new Ledger((q, ...p) => db.prepare(q).all(...p));
  const limits = limitsFrom(env);
  if (!perVisitor) Object.assign(limits, { session: Infinity, sessionsPerIpPerDay: Infinity });
  let n = 0;
  const call = (now, { session = "s", ip = "ip", settle = 1 } = {}) => {
    const id = `h${n++}`;
    const r = ledger.reserve({ id, session, ip, nano: 1, limits, now });
    const alerts = r.ok ? ledger.settle({ id, nano: settle, limits, now }) : [];
    return { ...r, alerts };
  };
  return { ledger, limits, call };
}

test("模型是 Workers AI Llama 3.3，舊名保留相容", () => {
  assert.equal(AI_MODEL, "@cf/meta/llama-3.3-70b-instruct-fp8-fast");
  assert.ok(Object.hasOwn(MODELS, AI_MODEL));
  assert.ok(Object.hasOwn(MODELS, "deepseek-v4.1-flash:1017"));
});

test("回應 model 欄位是實際模型，不是客戶端送來的舊名", () => {
  for (const payload of [{ text: "hi" }, { text: "", toolCalls: [{ name: "f", arguments: {} }] }]) {
    const chunks = sse(payload)
      .split("\n")
      .filter((line) => line.startsWith("data: {"))
      .map((line) => JSON.parse(line.slice(6)));
    assert.ok(chunks.length >= 2);
    for (const chunk of chunks) assert.equal(chunk.model, AI_MODEL);
  }
});

test("環境變數只能調低每日請求上限", () => {
  assert.equal(limitsFrom({ LIMIT_REQUESTS_DAY: "99999" }).day, HARD.requestsPerDay);
  assert.equal(limitsFrom({ LIMIT_REQUESTS_DAY: "5" }).day, 5);
  assert.equal(limitsFrom({ LIMIT_REQUESTS_DAY: "oops" }).day, HARD.requestsPerDay);
});

test("每日請求上限，台灣時間換日恢復，50% 與 80% 各警示一次", () => {
  const { call, ledger, limits } = setup({ env: { LIMIT_REQUESTS_DAY: "10", LIMIT_REQUESTS_HOUR: "60" } });
  const alerts = [];
  for (let i = 0; i < 10; i++) {
    const r = call(at("2026-12-28T10:00:00"), { session: `s${i}` });
    assert.equal(r.ok, true);
    alerts.push(...r.alerts.map((a) => [a.level, a.requests]));
  }
  assert.deepEqual(alerts, [[50, 5], [80, 8]]);
  const no = call(at("2026-12-28T23:59:59"));
  assert.deepEqual([no.reason, no.resetsAt], ["budget_day", "2026-12-28T16:00:00.000Z"]);
  assert.equal(ledger.status(limits, at("2026-12-28T12:00:00")).reason, "budget_day");
  assert.equal(call(at("2026-12-29T00:00:00")).ok, true);
});

test("每小時請求上限，下個整點恢復", () => {
  const { call } = setup({ env: { LIMIT_REQUESTS_HOUR: "2" } });
  assert.equal(call(at("2026-12-28T10:05:00")).ok, true);
  assert.equal(call(at("2026-12-28T10:30:00")).ok, true);
  const no = call(at("2026-12-28T10:59:59"));
  assert.deepEqual([no.reason, no.resetsAt], ["budget_hour", "2026-12-28T03:00:00.000Z"]);
  assert.equal(call(at("2026-12-28T11:00:00")).ok, true);
});

test("並行請求以預扣計算，不會一起衝過上限", () => {
  const { ledger, limits } = setup({ env: { LIMIT_REQUESTS_DAY: "3" } });
  const now = at("2026-12-28T10:00:00");
  let ok = 0;
  for (let i = 0; i < 20; i++) if (ledger.reserve({ id: `c${i}`, session: "s", ip: "a", nano: 1, limits, now }).ok) ok++;
  assert.equal(ok, 3);
});

test("明確失敗退回預扣；用量不明保留；重複結算無效", () => {
  const { ledger, limits, call } = setup({ env: { LIMIT_REQUESTS_DAY: "2" } });
  const now = at("2026-12-28T10:00:00");
  call(now, { settle: 0 });
  assert.equal(ledger.spent("2026-12-28"), 0);
  call(now, { settle: null });
  assert.equal(ledger.spent("2026-12-28"), 1);
  ledger.settle({ id: "h0", nano: 0, limits, now });
  assert.equal(ledger.spent("2026-12-28"), 1);
});

test("單一 session 請求上限", () => {
  const { call } = setup({ perVisitor: true, env: { LIMIT_REQUESTS_SESSION: "2" } });
  const now = at("2026-12-28T10:00:00");
  assert.equal(call(now, { session: "a" }).ok, true);
  assert.equal(call(now, { session: "a" }).ok, true);
  assert.equal(call(now, { session: "a" }).reason, "session_cost");
  assert.equal(call(now, { session: "b" }).ok, true);
});

test("單一 IP 每天 10 個 session，台灣時間換日恢復", () => {
  const { call } = setup({ perVisitor: true });
  const now = at("2026-12-28T10:00:00");
  for (let i = 0; i < 10; i++) assert.equal(call(now, { session: `n${i}` }).ok, true);
  assert.equal(call(now, { session: "n10" }).reason, "ip_sessions");
  assert.equal(call(now, { session: "n0" }).ok, true);
  assert.equal(call(now, { session: "n10", ip: "other" }).ok, true);
  assert.equal(call(at("2026-12-29T00:00:00"), { session: "n11" }).ok, true);
});
