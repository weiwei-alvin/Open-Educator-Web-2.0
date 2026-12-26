import { mountChat } from "./agent/chat.js";
import { config } from "./config.js";
import { strings } from "./strings.js";

const language = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh";
const t = strings[language];
document.documentElement.lang = language === "en" ? "en" : "zh-Hant";
document.title = t.title;
document.querySelector("#title").textContent = t.title;
document.querySelector("#intro").textContent = t.intro;
const other = document.querySelector("#language");
if (language === "en") Object.assign(other, { href: "?lang=zh", lang: "zh-Hant", textContent: "中文" });

const root = document.querySelector("#chat");
try {
  window.oewChat = await mountChat(root, {
    base: new URL("./", import.meta.url).href.replace(/\/$/, ""),
    language,
    strings: t.chat,
    unitUrl: `${config.oewOrigin}/${language}/courses/teaching-present-perfect/unit-1`,
  });
} catch (error) {
  console.error(error);
  root.textContent = t.loadFailed;
}
