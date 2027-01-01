// Cloudflare Pages Function: same contract as app/api/feedback/route.ts
// (which serves the Vercel backup). Static export has no API routes, so on
// Cloudflare this forwards teacher feedback to the feedback Worker.
// Env: FEEDBACK_WORKER_URL, FEEDBACK_WORKER_SECRET (Pages settings, secret).
const LIMITS = { unclear: 2000, unnatural: 2000, stay: 2000, subject: 100, contact: 200 };

function validate(body) {
  if (typeof body !== "object" || body === null) return { ok: false, error: "bad-request" };
  const value = {};
  for (const field of Object.keys(LIMITS)) {
    const raw = body[field];
    if (raw === undefined || raw === null) value[field] = "";
    else if (typeof raw === "string") value[field] = raw.trim();
    else return { ok: false, error: "bad-request" };
    if (value[field].length > LIMITS[field]) return { ok: false, error: "too-long" };
  }
  if (!value.unclear && !value.unnatural && !value.stay) return { ok: false, error: "need-one" };
  value.locale = body.locale === "en" ? "en" : "zh";
  return { ok: true, value };
}

async function clientKey(address, secret) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${secret}:${address}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "bad-request" }, { status: 400 }); }
  const result = validate(body);
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });
  if (!env.FEEDBACK_WORKER_URL || !env.FEEDBACK_WORKER_SECRET) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  const headers = { "content-type": "application/json", "x-oew-feedback-secret": env.FEEDBACK_WORKER_SECRET };
  const address = request.headers.get("cf-connecting-ip");
  if (address) headers["x-oew-client"] = await clientKey(address, env.FEEDBACK_WORKER_SECRET);
  try {
    const response = await fetch(env.FEEDBACK_WORKER_URL, {
      method: "POST", headers,
      body: JSON.stringify({ ...result.value, receivedAt: new Date().toISOString() }),
    });
    if (response.status === 429) return Response.json({ error: "rate-limited" }, { status: 429 });
    if (!response.ok) return Response.json({ error: "unavailable" }, { status: 503 });
  } catch { return Response.json({ error: "unavailable" }, { status: 503 }); }
  return Response.json({ ok: true });
}
