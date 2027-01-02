import { mountChat } from "./agent/chat.js";
import { handbackCard, startPreview } from "./cards.js";
import { openOew, prepare, preparedStart, receiveHandback } from "./handoff.js";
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
  const chat = await mountChat(root, {
    base: new URL("./", import.meta.url).href.replace(/\/$/, ""),
    language,
    strings: t.chat,
    openUnit: { action: "open_oew_page", run: () => openOew(language) },
    actionDetails: () => startPreview(preparedStart(), t.handoff),
    // 票 19：同意前只問固定問題，老師打的字只留在這一頁；同意卡上的全文就是唯一送出的內容。
    interview: {
      questions: t.questions,
      compose: (answers) => [t.languageLine, ...t.questions.map((q, i) => `${q.field}${t.chat.colon}${answers[i]}`)].join("\n"),
      inviteUrl: config.inviteUrl,
      peerLabel: "Open Educator Web",
    },
    onChosen({ messages, picked, text, mode }) {
      const [difficulty, ...evidence] = messages;
      prepare({
        language,
        mode,
        unit_id: "unit-1",
        difficulty: difficulty ?? "",
        evidence: evidence.join("\n"),
        hypotheses: [{
          text,
          support: picked?.support ?? "",
          counter_evidence: picked?.counter_evidence ?? "",
          missing: picked?.missing ?? "",
          edited: text !== picked?.text,
        }],
      });
    },
  });
  window.oewChat = chat;
  receiveHandback((handback) => {
    chat.add(handbackCard(handback, t.handoff));
    chat.receive(t.handoff.message.replace("{json}", () => JSON.stringify(handback)));
  });
} catch (error) {
  console.error(error);
  root.textContent = t.loadFailed;
}
