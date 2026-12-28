// OEW 回饋儲存 Worker。
//   POST /        接收網站 /api/feedback 轉來的 JSON，存進 KV（binding: FEEDBACK_KV）
//   GET  /export  需 Authorization: Bearer <EXPORT_TOKEN>，回傳全部回饋 JSON
// 只存老師填的內容與收到時間，不記錄 IP、不做分析。
const LIMITS = { unclear: 2000, unnatural: 2000, stay: 2000, subject: 100, contact: 200, locale: 10 };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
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
      let body;
      try { body = await request.json(); } catch { return json({ error: "bad-request" }, 400); }
      const value = clean(body);
      if (!value) return json({ error: "bad-request" }, 400);
      const receivedAt = typeof body.receivedAt === "string" ? body.receivedAt : new Date().toISOString();
      const id = `${receivedAt}-${crypto.randomUUID()}`;
      await env.FEEDBACK_KV.put(id, JSON.stringify({ ...value, receivedAt }));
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
