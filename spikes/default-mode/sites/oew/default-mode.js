// 預設模式的頁面端：替送往 Worker 的請求加上 session 代號，並在 Worker 拒絕時切到固定規則模式。
// 參考 runtime 不會自己帶 session，也不讀回應標頭，所以包住 fetch。runtime 檔案不用改。
export function installDefaultMode({ router, onScripted }) {
  const KEY = "oew-default-session";
  let session = sessionStorage.getItem(KEY);
  if (!session) sessionStorage.setItem(KEY, session = crypto.randomUUID());
  const original = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const url = typeof input === "string" ? input : input.url || String(input);
    if (!url.startsWith(`${router}/`)) return original(input, init);
    const headers = new Headers(init.headers);
    headers.set("X-OEW-Session", session);
    const response = await original(input, { ...init, headers });
    if (response.headers.get("X-OEW-Mode") === "scripted") {
      onScripted({ reason: response.headers.get("X-OEW-Reason"), resetsAt: response.headers.get("X-OEW-Resets-At"), message: await response.clone().text() });
    }
    return response;
  };
}
