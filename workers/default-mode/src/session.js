// 短效 session token（ST-02）：伺服器簽發、綁 session 代號與 Origin、15 分鐘到期、
// nonce 一次性（帳本 claimNonce 防重放）。Origin 檢查不足以防非瀏覽器偽造，
// token 讓攻擊者至少要先走一次簽發流程，且每次呼叫都要新 token。
export const TOKEN_TTL_MS = 15 * 60 * 1000;

const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const unb64url = (text) => Uint8Array.from(atob(text.replaceAll("-", "+").replaceAll("_", "/")), (c) => c.charCodeAt(0));

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data)));
}

export async function issueToken({ session, origin, secret, now = Date.now() }) {
  const payload = { sid: session, origin, exp: now + TOKEN_TTL_MS, nonce: crypto.randomUUID() };
  const body = b64url(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = b64url(await hmac(secret, body));
  return { token: `v1.${body}.${sig}`, expiresAt: new Date(payload.exp).toISOString() };
}

// 回傳 { ok:true, payload } 或 { ok:false, reason }，reason 可直接放 X-OEW-Reason。
export async function verifyToken(token, { session, origin, secret, now = Date.now() }) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return { ok: false, reason: "session_token_invalid" };
  const expected = await hmac(secret, parts[1]);
  let given;
  try { given = unb64url(parts[2]); } catch { return { ok: false, reason: "session_token_invalid" }; }
  if (given.length !== expected.length) return { ok: false, reason: "session_token_invalid" };
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= given[i] ^ expected[i];
  if (diff !== 0) return { ok: false, reason: "session_token_invalid" };
  let payload;
  try { payload = JSON.parse(new TextDecoder().decode(unb64url(parts[1]))); }
  catch { return { ok: false, reason: "session_token_invalid" }; }
  if (payload.sid !== session || payload.origin !== origin) return { ok: false, reason: "session_token_invalid" };
  if (!(payload.exp > now)) return { ok: false, reason: "session_token_expired" };
  if (typeof payload.nonce !== "string" || !payload.nonce) return { ok: false, reason: "session_token_invalid" };
  return { ok: true, payload };
}
