import { installDefaultMode } from "./default-mode.js";
import { boot } from "./runtime/index.js";
const base = new URL("./", import.meta.url).href;
const manifest = await (await fetch(`${base}agent-manifest.json`)).json();
installDefaultMode({
  router: manifest.llm_router.base_url,
  onScripted: ({ message }) => {
    document.querySelector("#mode").textContent = message;
    document.querySelector("#scripted").hidden = false;
  },
});
const { engine } = await boot("#agent-app", { originUrl: base, sandboxWorkerUrl: `${base}runtime/sandbox-worker.js` });
const card = engine.onConsent;
engine.onConsent = (info) => {
  const answer = card(info);
  const box = [...document.querySelectorAll("#ns-msgs .ns-consent")].at(-1);
  // 官方的同意卡只顯示前 140 字。老師要看到完整的送出內容，所以換成全文。
  const request = box?.querySelector(".ns-consent-req");
  if (request) { request.textContent = info.requestText; request.style.whiteSpace = "pre-wrap"; }
  const note = document.createElement("p");
  note.className = "oew-disclosure";
  note.textContent = "同意後，上面的內容會經 OEW 的 Cloudflare Worker 送到 Ollama Cloud 的 AI 模型。請不要寫學生、學校或班級名稱。";
  box?.append(note);
  return answer;
};
window.oewEngine = engine; // 只給測試讀取執行紀錄
document.querySelector("#mode").textContent = "AI 模式：內容會經 OEW 的 Cloudflare Worker 送到 Ollama Cloud。";
