// OEW 回饋儲存 Worker。
//   POST /        接收網站 /api/feedback 轉來的 JSON，存進 KV（binding: FEEDBACK_KV）
//   GET  /export  需 Authorization: Bearer <EXPORT_TOKEN>，回傳全部回饋 JSON
// 只存老師填的內容與收到時間，不記錄 IP、不做分析。
const MAX_BODY_BYTES = 8 * 1024;          // 表單欄位上限加總約 6.5KB，留餘裕
const RETENTION_SECONDS = 180 * 24 * 3600; // 保留 180 天後 KV 自動刪除
const RL_WINDOW_SECONDS = 3600;
const RL_PER_CLIENT = 5;                  // 每個（雜湊後）來源每小時
const RL_GLOBAL = 200;                    // 全站每小時總量，防止換 IP 灌爆
const LIMITS = { unclear: 2000, unnatural: 2000, stay: 2000, subject: 100, contact: 200, locale: 10 };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// 以 KV 計數；KV 非原子，極端並行下可能略多放行，但跨實例持續有效。
async function overLimit(kv, name, max) {
  const key = `rl:${name}:${Math.floor(Date.now() / 1000 / RL_WINDOW_SECONDS)}`;
  const count = parseInt((await kv.get(key)) ?? "0", 10) || 0;
  if (count >= max) return true;
  await kv.put(key, String(count + 1), { expirationTtl: RL_WINDOW_SECONDS * 2 });
  return false;
}

function clean(body) {
  if (typeof body !== "object" || body === null) return null;
  const out = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = body[field];
    if (value === undefined || value === null) { out[field] = ""; continue; }
    if (typeof value !== "string" || value.length > limit) return null;
    out[field] = value.trim();
  }
  if (!out.unclear && !out.unnatural && !out.stay) return null;
  return out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/") {
      const secret = env.FEEDBACK_SECRET;
      if (!secret) return json({ error: "not-configured" }, 503);
      if (!safeEqual(request.headers.get("x-oew-feedback-secret") ?? "", secret)) {
        return json({ error: "unauthorized" }, 401);
      }
      const declared = Number(request.headers.get("content-length") ?? 0);
      if (declared > MAX_BODY_BYTES) return json({ error: "too-large" }, 413);
      const text = await request.text();
      if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) return json({ error: "too-large" }, 413);
      const client = request.headers.get("x-oew-client");
      if (client && /^[0-9a-f]{64}$/.test(client) && await overLimit(env.FEEDBACK_KV, client, RL_PER_CLIENT)) {
        return json({ error: "rate-limited" }, 429);
      }
      if (await overLimit(env.FEEDBACK_KV, "global", RL_GLOBAL)) return json({ error: "rate-limited" }, 429);
      let body;
      try { body = JSON.parse(text); } catch { return json({ error: "bad-request" }, 400); }
      const value = clean(body);
      if (!value) return json({ error: "bad-request" }, 400);
      const receivedAt = typeof body.receivedAt === "string" ? body.receivedAt : new Date().toISOString();
      const id = `${receivedAt}-${crypto.randomUUID()}`;
      await env.FEEDBACK_KV.put(id, JSON.stringify({ ...value, receivedAt }), { expirationTtl: RETENTION_SECONDS });
      return json({ ok: true, id }, 201);
    }

    if (request.method === "GET" && url.pathname === "/export") {
      const token = env.EXPORT_TOKEN;
      if (!token) return json({ error: "export-not-configured" }, 503);
      if (request.headers.get("authorization") !== `Bearer ${token}`) {
        return json({ error: "unauthorized" }, 401);
      }
      const items = [];
      let cursor;
      do {
        const page = await env.FEEDBACK_KV.list({ cursor, limit: 1000 });
        for (const key of page.keys) {
          if (key.name.startsWith("rl:")) continue;
          const raw = await env.FEEDBACK_KV.get(key.name);
          if (raw) { try { items.push(JSON.parse(raw)); } catch { /* 跳過壞資料 */ } }
        }
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
      items.sort((a, b) => String(a.receivedAt).localeCompare(String(b.receivedAt)));
      return json({ count: items.length, feedback: items });
    }

    return json({ error: "not-found" }, 404);
  },
};
