// FIX-31：先追問證據，再給假設。第一句回覆由程式固定產生，不交給模型
// 決定，所以任何輸入都先被追問學生實際的表現，不會直接跳到原因猜測。
// 中文一律稱呼老師「您」，不以第三人稱代老師發言。

const MIRROR = {
  zh: "先說清楚：目前只有一個鏡子案例可以對照，就是現在完成式的示範班級；它只能幫您比對，不能證明您的班級也是同一個原因。",
  en: "To be clear first: there is currently only one mirror case to compare against, the present-perfect demonstration class. It can help you compare, but it cannot prove your class has the same cause.",
};

const QUESTIONS = {
  zh: [
    [/寫|作文|造句|writing|write/i, "您最近一次看到學生自己寫的時候，他們實際寫出了什麼？請您舉一兩個原句（不要寫姓名），並說大約幾個人這樣寫、幾個人寫對。"],
    [/說|口說|開口|speaking|speak/i, "您最近一次聽學生自己說的時候，他們實際說出了什麼？請您舉一兩個原句（不要寫姓名），並說大約幾個人開口、幾個人說得出來。"],
    [/忘|記不住|forget/i, "您是在什麼時候發現學生忘記的？請您說說：教完當天他們做得到什麼，隔了多久、做什麼題目時開始做不到。"],
    [/分不清|混淆|搞混|confus|mix/i, "學生實際把哪兩個用法用反了？請您舉一兩個原句（不要寫姓名），並說這是在選擇題裡，還是自己造句時發生的。"],
    [/考試|測驗|選擇題|quiz|test/i, "除了考試分數，您還看過學生在沒有選項時自己用嗎？請您舉一兩個原句（不要寫姓名），並說大約幾個人用對。"],
  ],
  en: [
    [/writ|作文|造句/i, "The last time you saw students write on their own, what did they actually write? Please give one or two original sentences (no names), and roughly how many students wrote that way and how many got it right."],
    [/speak|說|開口/i, "The last time you heard students speak on their own, what did they actually say? Please give one or two original sentences (no names), and roughly how many students spoke and how many managed it."],
    [/forget|忘/i, "When did you notice students had forgotten? Please say what they could do on the day you taught it, and how long after, doing what kind of task, they stopped being able to."],
    [/confus|mix|分不清|混淆/i, "Which two forms did students actually swap? Please give one or two original sentences (no names), and say whether that happened in multiple choice or in their own sentences."],
    [/quiz|test|考試|選擇題/i, "Beyond test scores, have you seen students use it with no options to choose from? Please give one or two original sentences (no names), and roughly how many got it right."],
  ],
};

const FALLBACK = {
  zh: "在猜原因之前，先請您補一點證據：學生實際寫了或說了什麼？請您舉一兩個原句（不要寫姓名），並說這是在什麼情況下發生的、大約幾個人這樣。",
  en: "Before guessing at causes, please add a little evidence: what did students actually write or say? Please give one or two original sentences (no names), and say in what situation it happened and roughly how many students did it.",
};

/** 第一句回覆：明說單一鏡子案例，然後追問證據。不含任何假設。 */
export function evidenceQuestion(input, language = "zh") {
  const lang = language === "en" ? "en" : "zh";
  const text = String(input ?? "");
  const question = QUESTIONS[lang].find(([pattern]) => pattern.test(text))?.[1] ?? FALLBACK[lang];
  return `${MIRROR[lang]}${lang === "zh" ? "" : " "}${question}`;
}

/** 第二句送出的全文：困難加上證據。標籤跟著頁面語言，英文頁送出的內容不夾中文。 */
export function evidenceMessage(difficulty, evidence, language = "zh") {
  return `${difficulty}\n${language === "en" ? "Classroom evidence: " : "證據補充："}${evidence}`;
}

export const MIRROR_CASE_NOTE = MIRROR;
