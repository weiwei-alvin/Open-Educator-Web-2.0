// OEW 預設模式 Worker 入口：Durable Object 帳本＋handler（邏輯在 handler.js，可 mock 測試）。
import { DurableObject } from "cloudflare:workers";
import { Ledger } from "./ledger.js";
import { handleFetch } from "./handler.js";
import { limitsFrom } from "./policy.js";

export class BudgetLedger extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ledger = new Ledger(
      (query, ...params) => ctx.storage.sql.exec(query, ...params).toArray(),
      (fn) => ctx.storage.transactionSync(fn),
    );
  }
  status() {
    return this.ledger.status(limitsFrom(this.env), Date.now());
  }
  reserve(call) {
    return this.ledger.reserve({ ...call, limits: limitsFrom(this.env), now: Date.now() });
  }
  settle(id, nano) {
    for (const alert of this.ledger.settle({ id, nano, limits: limitsFrom(this.env), now: Date.now() })) {
      console.warn(JSON.stringify({ event: "budget_alert", ...alert }));
    }
  }
  claimNonce(nonce, exp) {
    return this.ledger.claimNonce(nonce, exp);
  }
}

const worker = { fetch: handleFetch };
export default worker;
