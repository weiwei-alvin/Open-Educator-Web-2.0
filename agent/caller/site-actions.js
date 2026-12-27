// 示範呼叫端自己的 local site action，在呼叫端網域執行，由呼叫端自己的 AI 呼叫。
// 標成 irreversible，執行前才會先問老師；確認視窗會列出要帶過去的全部內容。
// 這裡只打開頁面並交出內容。要不要存，由老師在 OEW 頁面決定，不是 agent 跨站寫入。
import { openOew } from "./handoff.js";

export function registerActions(actions) {
  actions.register({
    name: "open_oew_page",
    effect: "irreversible",
    description: "用新分頁打開 OEW 的微課程頁，並交出老師選定的假設與老師自己寫的困難。執行前會先請老師看過內容並確認。不會在 OEW 存任何東西。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["unit_id"],
      properties: { unit_id: { type: "string", enum: ["unit-1"], description: "推薦的單元代號" } },
    },
    execute() {
      const { url, opened } = openOew(document.documentElement.lang === "en" ? "en" : "zh");
      window.dispatchEvent(new CustomEvent("oew:open-unit", { detail: { url } }));
      return { ok: true, ranOn: location.origin, opened, url };
    },
  });
}
