// 示範呼叫端自己的 local site action，在呼叫端網域執行，由呼叫端自己的 AI 呼叫。
// 標成 irreversible，執行前才會先問老師。只打開公開網址，不帶對話內容。
import { config } from "./config.js";

export function registerActions(actions) {
  actions.register({
    name: "open_oew_page",
    effect: "irreversible",
    description: "用新分頁打開 OEW 的單元頁。執行前會先請老師確認。不會帶走對話內容。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["unit_id"],
      properties: { unit_id: { type: "string", enum: ["unit-1"], description: "單元代號" } },
    },
    execute({ unit_id }) {
      const language = document.documentElement.lang === "en" ? "en" : "zh";
      const url = `${config.oewOrigin}/${language}/courses/teaching-present-perfect/${unit_id}`;
      const opened = window.open(url, "_blank");
      if (opened) opened.opener = null;
      window.dispatchEvent(new CustomEvent("oew:open-unit", { detail: { url } }));
      return { ok: true, ranOn: location.origin, opened: Boolean(opened), url };
    },
  });
}
