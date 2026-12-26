import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { Ledger } from "../../workers/default-mode/src/ledger.js";
import { HARD, NANO, PER_CALL, actualCost, limitsFrom } from "../../workers/default-mode/src/policy.js";

const at = (taipei) => Date.parse(`${taipei}+08:00`);
// 測時、日、月上限時，把 session 與 IP 的上限拿掉，才不會先被它們擋下。
function setup({ perVisitor = false } = {}) {
  const db = new DatabaseSync(":memory:");
  const ledger = new Ledger((q, ...p) => db.prepare(q).all(...p));
  const limits = limitsFrom();
  if (!perVisitor) Object.assign(limits, { session: Infinity, sessionsPerIpPerDay: Infinity });
  let n = 0;
  const call = (now, usd, { session = "s", ip = "ip", actual = usd } = {}) => {
    const id = `h${n++}`;
    const r = ledger.reserve({ id, session, ip, nano: Math.round(usd * NANO), limits, now });
    const alerts = r.ok ? ledger.settle({ id, nano: actual === null ? null : Math.round(actual * NANO), limits, now }) : [];
    return { ...r, alerts };
  };
  return { ledger, limits, call, db };
}

test("環境變數只能調低上限", () => {
  assert.equal(limitsFrom({ LIMIT_MONTH_USD: "500" }).month, HARD.monthUsd * NANO);
  assert.equal(limitsFrom({ LIMIT_MONTH_USD: "5" }).month, 5 * NANO);
  assert.equal(limitsFrom({ LIMIT_SESSION_USD: "oops" }).session, 0.05 * NANO);
});

test("每小時 US$1，下個整點恢復", () => {
  const { call } = setup();
  assert.equal(call(at("2026-12-26T10:05:00"), 0.9).ok, true);
  const no = call(at("2026-12-26T10:59:59"), 0.2);
  assert.deepEqual([no.reason, no.resetsAt], ["budget_hour", "2026-12-26T03:00:00.000Z"]);
  assert.equal(call(at("2026-12-26T11:00:00"), 0.2).ok, true);
});

test("每日 US$3，台灣時間換日恢復", () => {
  const { call } = setup();
  for (const h of ["01", "02", "03"]) assert.equal(call(at(`2026-12-26T${h}:00:00`), 1).ok, true);
  const no = call(at("2026-12-26T23:59:59"), 0.01);
  assert.deepEqual([no.reason, no.resetsAt], ["budget_day", "2026-12-26T16:00:00.000Z"]);
  assert.equal(call(at("2026-12-27T00:00:00"), 0.01).ok, true);
});

test("每月 US$20 停用，50% 與 80% 各警示一次，次月自動恢復", () => {
  const { call, ledger, limits } = setup();
  const alerts = [];
  let spent = 0;
  for (let d = 1; spent < 20; d++) for (let h = 1; h <= 3 && spent < 20; h++, spent++) {
    const r = call(at(`2026-12-${String(d).padStart(2, "0")}T0${h}:00:00`), 1, { session: `s${d}` });
    assert.equal(r.ok, true);
    alerts.push(...r.alerts.map((a) => [a.level, a.spentUsd]));
  }
  assert.deepEqual(alerts, [[50, 10], [80, 16]]);
  const late = at("2026-12-31T23:00:00");
  assert.equal(call(late, 0.001).reason, "budget_month");
  assert.deepEqual(ledger.status(limits, late), { reason: "budget_month", resetsAt: "2026-12-31T16:00:00.000Z" });
  assert.equal(ledger.status(limits, at("2027-01-01T00:00:00")).reason, null);
  assert.equal(call(at("2027-01-01T00:00:00"), 0.001).ok, true);
});

test("並行請求以預扣計算，不會一起衝過上限", () => {
  const { ledger, limits } = setup();
  const now = at("2026-12-26T10:00:00");
  let ok = 0;
  for (let i = 0; i < 20; i++) if (ledger.reserve({ id: `c${i}`, session: "s", ip: "a", nano: 0.3 * NANO, limits, now }).ok) ok++;
  assert.equal(ok, 3);
});

test("結算退回多扣的錢；用量不明就保留預扣；重複結算無效", () => {
  const { ledger, limits, call } = setup();
  const now = at("2026-12-26T10:00:00");
  call(now, 0.5, { actual: 0.1 });
  assert.equal(ledger.spent("2026-12"), 0.1 * NANO);
  call(now, 0.5, { actual: null });
  assert.equal(ledger.spent("2026-12"), 0.6 * NANO);
  ledger.settle({ id: "h0", nano: 0, limits, now });
  assert.equal(ledger.spent("2026-12"), 0.6 * NANO);
});

test("跨整點的結算記回原本的小時", () => {
  const { ledger, limits } = setup();
  ledger.reserve({ id: "x", session: "s", ip: "a", nano: NANO, limits, now: at("2026-12-26T10:59:59") });
  ledger.settle({ id: "x", nano: 1000, limits, now: at("2026-12-26T11:00:05") });
  assert.equal(ledger.spent("2026-12-26T10"), 1000);
  assert.equal(ledger.spent("2026-12-26T11"), 0);
});

test("單一 session 上限 US$0.05，以預扣計算；結算退回多扣的錢", () => {
  const { call, ledger, limits } = setup({ perVisitor: true });
  const now = at("2026-12-26T10:00:00");
  assert.equal(call(now, 0.04, { session: "a", actual: 0.001 }).ok, true);
  assert.equal(call(now, 0.04, { session: "a", actual: 0.02 }).ok, true);
  assert.equal(call(now, 0.04, { session: "a" }).reason, "session_cost");
  assert.equal(call(now, 0.029, { session: "a" }).ok, true);
  assert.equal(call(now, 0.0001, { session: "a" }).reason, "session_cost");
  assert.equal(call(now, 0.051, { session: "b" }).reason, "session_cost");
  let ok = 0;
  for (let i = 0; i < 10; i++) if (ledger.reserve({ id: `p${i}`, session: "c", ip: "x", nano: 0.02 * NANO, limits, now }).ok) ok++;
  assert.equal(ok, 2);
});

test("單一 IP 每天 10 個 session，台灣時間換日恢復", () => {
  const { call } = setup({ perVisitor: true });
  const now = at("2026-12-26T10:00:00");
  for (let i = 0; i < 10; i++) assert.equal(call(now, 0.0001, { session: `n${i}` }).ok, true);
  assert.equal(call(now, 0.0001, { session: "n10" }).reason, "ip_sessions");
  assert.equal(call(now, 0.0001, { session: "n0" }).ok, true);
  assert.equal(call(now, 0.0001, { session: "n10", ip: "other" }).ok, true);
  assert.equal(call(at("2026-12-27T00:00:00"), 0.0001, { session: "n11" }).ok, true);
});

test("成本估算：快取與輸出分開計價", () => {
  const usage = { prompt_tokens: 1_000_000, completion_tokens: 1_000_000, prompt_tokens_details: { cached_tokens: 500_000 } };
  assert.equal(actualCost("deepseek-v4.1-flash:1017", usage), 1_353_000_000 + PER_CALL);
});
