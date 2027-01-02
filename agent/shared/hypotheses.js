// 「2–3 個假設」的格式、檢查與固定規則版本。Worker、頁面與測試共用同一份。

export const SCHEMA_ID = "oew.hypotheses/0.1";

/** 診斷員的指示裡有這一行，Worker 才會替那次呼叫檢查格式。 */
export const SCHEMA_LINE = `輸出格式：${SCHEMA_ID}`;

export const FIELDS = ["text", "support", "counter_evidence", "missing"];
const MAX_LENGTH = 400;

/** 給模型的 JSON Schema。mode 由程式填，不讓模型填。 */
export const JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["hypotheses"],
  properties: {
    hypotheses: {
      type: "array",
      minItems: 2,
      maxItems: 3,
      items: {
        type: "object",
        additionalProperties: false,
        required: FIELDS,
        properties: Object.fromEntries(FIELDS.map((name) => [name, { type: "string", minLength: 1, maxLength: MAX_LENGTH }])),
      },
    },
  },
};

function parse(text) {
  const body = String(text ?? "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try { return JSON.parse(body); } catch { return undefined; }
}

/** 回傳 { value, errors }。errors 是空的才算通過；value 只留規定的欄位。 */
export function checkHypotheses(text) {
  const data = parse(text);
  if (data === null || typeof data !== "object" || Array.isArray(data)) return { value: null, errors: ["不是 JSON 物件"] };
  const list = data.hypotheses;
  if (!Array.isArray(list) || list.length < 2 || list.length > 3) return { value: null, errors: ["hypotheses 必須有 2 到 3 項"] };
  const errors = [];
  const hypotheses = list.map((item, i) => Object.fromEntries(FIELDS.map((name) => {
    const field = item?.[name];
    const ok = typeof field === "string" && field.trim() !== "" && field.length <= MAX_LENGTH;
    if (!ok) errors.push(`hypotheses[${i}].${name} 必須是 1 到 ${MAX_LENGTH} 字的文字`);
    return [name, ok ? field.trim() : ""];
  })));
  if (errors.length) return { value: null, errors };
  return { value: { schema: SCHEMA_ID, mode: data.mode === "scripted" ? "scripted" : "agent", hypotheses }, errors };
}

// 固定規則版本：事先寫好，與老師寫了什麼無關，畫面必須照實說明。
const SCRIPTED = {
  zh: [
    {
      text: "學生認得這個用法，但還不會自己用。",
      support: "如果選擇題大多答對，自己造句卻常常用錯，就支持這個可能。",
      counter_evidence: "如果選擇題也錯很多，問題可能更早就出現了。",
      missing: "幾句學生沒有選項、沒有提示時自己寫的句子。",
    },
    {
      text: "練習一直有提示，學生還沒有練過自己決定要用哪一個。",
      support: "如果練習大多是選擇、填空或照句型換字，就支持這個可能。",
      counter_evidence: "如果學生已經常常自由造句，仍然用錯，就不是這個原因。",
      missing: "最近幾次練習的題型，以及提示是什麼時候拿掉的。",
    },
    {
      text: "更基本的句子結構還不穩，新用法加上去就亂了。",
      support: "如果句子裡同時出現主詞、動詞或時態的錯誤，就支持這個可能。",
      counter_evidence: "如果其他部分都對，只有這個用法錯，就不是這個原因。",
      missing: "把錯誤分成「這個用法」和「其他文法」兩類，各有多少。",
    },
  ],
  en: [
    {
      text: "Students recognise the form but can’t yet use it on their own.",
      support: "Mostly correct multiple-choice answers alongside frequent errors in their own sentences would support this.",
      counter_evidence: "Many wrong multiple-choice answers would suggest the trouble starts earlier.",
      missing: "A few sentences students wrote with no options and no prompts.",
    },
    {
      text: "Practice has always come with prompts, so students haven’t had to choose the form themselves.",
      support: "Practice that is mostly multiple choice, gap-fill or substitution would support this.",
      counter_evidence: "If students often write freely and still get it wrong, this isn’t the reason.",
      missing: "What the recent practice tasks looked like, and when the prompts were removed.",
    },
    {
      text: "Basic sentence structure is still shaky, so adding a new form breaks it.",
      support: "Errors with subjects, verbs or tense in the same sentences would support this.",
      counter_evidence: "If everything else is right and only this form is wrong, this isn’t the reason.",
      missing: "How many errors involve this form, and how many involve other grammar.",
    },
  ],
};

/** 回覆裡是不是原始假設 JSON（格式失敗或 agent 直接轉貼）。是就不能顯示給老師。 */
export function looksLikeRawHypotheses(text) {
  const body = String(text ?? "");
  if (/"counter_evidence"\s*:/.test(body) && /"hypotheses"\s*:/.test(body)) return true;
  const trimmed = body.trim().replace(/^```(?:json)?\s*/i, "");
  return trimmed.startsWith("{") && checkHypotheses(body).value !== null;
}

/** 從對話訊息判斷回覆語言：明確的語言指令優先，否則看老師最後一句有沒有中文。 */
export function detectLanguage(messages) {
  const users = (messages ?? []).filter((m) => m?.role === "user").map((m) => String(m.content ?? ""));
  const all = users.join("\n");
  if (/reply in English|respond in English|Language:\s*English|用英文回覆|以英文回覆/i.test(all)) return "en";
  if (/用台灣繁體中文回覆|以繁體中文回覆|Language:\s*(Traditional )?Chinese/i.test(all)) return "zh";
  return /[\u3400-\u9fff]/.test(users.at(-1) ?? "") ? "zh" : "en";
}

export function scriptedHypotheses(language) {
  return { schema: SCHEMA_ID, mode: "scripted", hypotheses: structuredClone(SCRIPTED[language === "en" ? "en" : "zh"]) };
}
