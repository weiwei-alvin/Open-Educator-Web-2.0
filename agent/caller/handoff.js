// 示範呼叫端這一側的跨頁交接：打開 OEW、把老師確認過的內容交過去、收回摘要。
// site-actions.js 與 site.js 匯入同一份，所以狀態只有一份。
import { FROM_CALLER, handbackErrors, message, readMessage, startErrors } from "./agent/handoff.js";
import { config } from "./config.js";

const { oewOrigin } = config;
let prepared = null; // { id, start }：老師選定假設後才有
let opened = null;
let onHandback = () => {};

/** 老師選定假設後，把要帶過去的內容準備好。打開前會先在確認視窗顯示全文。 */
export function prepare(start) {
  const errors = startErrors(start);
  if (errors.length) console.error("這份內容不能帶去 OEW", errors);
  prepared = errors.length ? null : { id: crypto.randomUUID(), start };
}

/** 確認視窗要顯示的內容，和實際送出的是同一份。 */
export const preparedStart = () => prepared?.start ?? null;

export function openOew(language) {
  const url = `${oewOrigin}/${language}/micro-course${prepared ? `?from=${FROM_CALLER}` : ""}`;
  // 要留著視窗關係才能交接，所以不能用 noopener；對方是固定的 OEW 網域。
  opened = window.open(url, "_blank");
  return { url, opened: Boolean(opened) };
}

export const receiveHandback = (listener) => { onHandback = listener; };

window.addEventListener("message", (event) => {
  const data = readMessage(event, { origin: oewOrigin, source: opened });
  if (!data || !prepared) return;
  if (data.type === "ready") {
    event.source.postMessage(message("start", { id: prepared.id, start: prepared.start }), oewOrigin);
  } else if (data.type === "handback" && data.id === prepared.id) {
    const errors = handbackErrors(data.handback, oewOrigin);
    if (errors.length) console.warn("交回的摘要格式不符，沒有採用", errors);
    event.source.postMessage(message("handback-received", { id: prepared.id, ok: errors.length === 0 }), oewOrigin);
    if (!errors.length) onHandback(data.handback);
  }
});
