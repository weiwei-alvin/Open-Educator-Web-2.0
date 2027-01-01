// 免費額度保護帳本：每次上游呼叫先預扣 1 次請求，失敗明確未產生內容才退回。
// 並行請求也衝不過每日／每小時／session 上限。只存次數、雜湊 IP 與 session 代號，不存對話。
const TAIPEI_MS = 8 * 3600 * 1000;

export function periods(now) {
  const iso = new Date(now + TAIPEI_MS).toISOString();
  return { month: iso.slice(0, 7), day: iso.slice(0, 10), hour: iso.slice(0, 13) };
}

function resetAt(reason, now) {
  const t = new Date(now + TAIPEI_MS);
  const [y, m, d, h] = [t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), t.getUTCHours()];
  const at = { budget_day: Date.UTC(y, m, d + 1),
    budget_hour: Date.UTC(y, m, d, h + 1), ip_sessions: Date.UTC(y, m, d + 1) }[reason];
  return at === undefined ? null : new Date(at - TAIPEI_MS).toISOString();
}

export class Ledger {
  // sql: (query, ...params) => rows[]；transaction: (fn) => fn 的結果，失敗就整批還原
  constructor(sql, transaction = (fn) => fn()) {
    this.sql = sql;
    this.transaction = transaction;
    sql("CREATE TABLE IF NOT EXISTS spend (period TEXT PRIMARY KEY, nano INTEGER NOT NULL)");
    sql("CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, ip TEXT NOT NULL, day TEXT NOT NULL, nano INTEGER NOT NULL)");
    sql("CREATE TABLE IF NOT EXISTS holds (id TEXT PRIMARY KEY, session TEXT NOT NULL, nano INTEGER NOT NULL, month TEXT NOT NULL, day TEXT NOT NULL, hour TEXT NOT NULL)");
    sql("CREATE TABLE IF NOT EXISTS nonces (nonce TEXT PRIMARY KEY, exp INTEGER NOT NULL)");
    sql("CREATE TABLE IF NOT EXISTS alerts (month TEXT NOT NULL, level INTEGER NOT NULL, at TEXT NOT NULL, PRIMARY KEY (month, level))");
  }

  spent(period) {
    return this.sql("SELECT nano FROM spend WHERE period = ?", period)[0]?.nano || 0;
  }

  add(period, nano) {
    this.sql("INSERT INTO spend (period, nano) VALUES (?, ?) ON CONFLICT(period) DO UPDATE SET nano = nano + excluded.nano", period, nano);
  }

  budgetReason(limits, now, extra) {
    const p = periods(now);
    for (const unit of ["day", "hour"]) {
      const total = this.spent(p[unit]) + extra;
      if (extra ? total > limits[unit] : total >= limits[unit]) return `budget_${unit}`;
    }
    return null;
  }

  status(limits, now) {
    const reason = this.budgetReason(limits, now, 0);
    return { reason, resetsAt: reason && resetAt(reason, now) };
  }

  reserve({ id, session, ip, nano, limits, now }) {
    return this.transaction(() => {
      const p = periods(now);
      const refuse = (reason) => ({ ok: false, reason, resetsAt: resetAt(reason, now) });
      const budget = this.budgetReason(limits, now, nano);
      if (budget) return refuse(budget);
      const row = this.sql("SELECT nano FROM sessions WHERE id = ?", session)[0];
      if ((row?.nano || 0) + nano > limits.session) return refuse("session_cost");
      if (row) {
        this.sql("UPDATE sessions SET nano = nano + ? WHERE id = ?", nano, session);
      } else {
        const used = this.sql("SELECT COUNT(*) AS n FROM sessions WHERE ip = ? AND day = ?", ip, p.day)[0].n;
        if (used >= limits.sessionsPerIpPerDay) return refuse("ip_sessions");
        this.sweep(now);
        this.sql("INSERT INTO sessions (id, ip, day, nano) VALUES (?, ?, ?, ?)", session, ip, p.day, nano);
      }
      for (const unit of ["day", "hour"]) this.add(p[unit], nano);
      this.sql("INSERT INTO holds (id, session, nano, month, day, hour) VALUES (?, ?, ?, ?, ?, ?)", id, session, nano, p.month, p.day, p.hour);
      return { ok: true };
    });
  }

  // nano 為 null：不知道有沒有產生內容（例如中途斷線），保留預扣次數。回傳新跨過的警示門檻。
  settle({ id, nano, limits, now }) {
    return this.transaction(() => {
      const hold = this.sql("SELECT * FROM holds WHERE id = ?", id)[0];
      if (!hold) return [];
      this.sql("DELETE FROM holds WHERE id = ?", id);
      if (nano !== null) {
        for (const unit of ["day", "hour"]) this.add(hold[unit], nano - hold.nano);
        this.sql("UPDATE sessions SET nano = nano + ? WHERE id = ?", nano - hold.nano, hold.session);
      }
      const crossed = [];
      for (const level of [50, 80]) {
        if (this.spent(hold.day) * 100 < limits.day * level) continue;
        if (this.sql("SELECT 1 AS x FROM alerts WHERE month = ? AND level = ?", hold.day, level).length) continue;
        this.sql("INSERT INTO alerts (month, level, at) VALUES (?, ?, ?)", hold.day, level, new Date(now).toISOString());
        crossed.push({ level, day: hold.day, requests: this.spent(hold.day) });
      }
      return crossed;
    });
  }

  // ST-02：token nonce 一次性。用過回 false（重放），順手清過期的。
  claimNonce(nonce, exp, now = Date.now()) {
    return this.transaction(() => {
      this.sql("DELETE FROM nonces WHERE exp < ?", now);
      if (this.sql("SELECT 1 AS x FROM nonces WHERE nonce = ?", nonce).length) return false;
      this.sql("INSERT INTO nonces (nonce, exp) VALUES (?, ?)", nonce, exp);
      return true;
    });
  }

  // 清掉過期的 session（含雜湊 IP）與舊的時、日帳。
  sweep(now) {
    const old = periods(now - 2 * 86400 * 1000).day;
    this.sql("DELETE FROM sessions WHERE day < ?", old);
    this.sql("DELETE FROM spend WHERE length(period) > 7 AND period < ?", old);
  }
}
