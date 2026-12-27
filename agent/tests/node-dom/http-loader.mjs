// Node 的模組載入掛鉤：讓 import("http://127.0.0.1:…/x.js") 像瀏覽器一樣從本機伺服器讀模組。只給 consent.node.mjs 用。
let port = null;
export function initialize(data) { port = data?.port ?? null; }
export async function resolve(specifier, context, next) {
  if (/^https?:\/\//.test(specifier)) return { url: specifier, shortCircuit: true };
  if (context.parentURL?.startsWith("http") && (specifier.startsWith(".") || specifier.startsWith("/"))) {
    return { url: new URL(specifier, context.parentURL).href, shortCircuit: true };
  }
  return next(specifier, context);
}
export async function load(url, context, next) {
  if (!url.startsWith("http")) return next(url, context);
  port?.postMessage(url); // 模組載入也是一個請求，回報給測試記下來
  const response = await fetch(url);
  if (!response.ok) throw new Error(`載入失敗 ${response.status} ${url}`);
  return { format: "module", source: await response.text(), shortCircuit: true };
}
