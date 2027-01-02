// OPT-06 BYOK：老師自己的金鑰只留在這個分頁（sessionStorage），
// 只送到老師自己填的 provider 網址，永不送到本站伺服器、預設 Worker、
// URL、manifest、prompt 或 peer。關掉分頁就消失。
export const BYOK_STORAGE_KEY = "oew-byok-v1";

/**
 * 檢查 BYOK 設定。router 必須是 https、不能是本站或預設模式 Worker 的網域，
 * 否則金鑰會送到本站伺服器，直接拒絕。
 * 回傳 { ok: true, value: { key, router, model } } 或 { ok: false, reason }。
 */
export function validateByok(input = {}, { siteOrigin = "", defaultRouter = "" } = {}) {
  const key = typeof input.key === "string" ? input.key.trim() : "";
  const router = typeof input.router === "string" ? input.router.trim().replace(/\/$/, "") : "";
  const model = typeof input.model === "string" ? input.model.trim() : "";
  if (!key) return { ok: false, reason: "key-missing" };
  if (!model) return { ok: false, reason: "model-missing" };
  let url;
  try {
    url = new URL(router);
  } catch {
    return { ok: false, reason: "router-invalid" };
  }
  const local = ["localhost", "127.0.0.1"].includes(url.hostname);
  if (url.protocol !== "https:" && !local) return { ok: false, reason: "router-not-https" };
  if (url.username || url.password || url.search) return { ok: false, reason: "router-invalid" };
  const banned = [siteOrigin, defaultRouter]
    .filter(Boolean)
    .map((value) => {
      try { return new URL(value).origin; } catch { return ""; }
    });
  if (banned.includes(url.origin)) return { ok: false, reason: "router-is-site" };
  return { ok: true, value: { key, router: url.href.replace(/\/$/, ""), model } };
}

export function loadByok(storage, context) {
  try {
    const raw = storage?.getItem(BYOK_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const checked = validateByok(parsed, context);
    return checked.ok ? checked.value : null;
  } catch {
    return null;
  }
}

export function saveByok(storage, value) {
  try {
    storage?.setItem(BYOK_STORAGE_KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function clearByok(storage) {
  try {
    storage?.removeItem(BYOK_STORAGE_KEY);
  } catch { /* 瀏覽器不讓存 */ }
}
