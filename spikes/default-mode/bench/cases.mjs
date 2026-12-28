// 全部是虛構情境，沒有真實學生、學校或老師資料。
export const TEACHER_CASES = [
  "take 跟 cost 我教了三次，選擇題都會，叫他們自己造句就用錯。",
  "現在完成式教完，學生還是寫 I have went to Japan last year.，我不知道從哪裡重教。",
  "分組討論的時候都是同一兩個人在講，其他人就等答案。",
  "學生背了很多單字，讀文章的時候還是一個字一個字查。",
  "分數除法他們會算，問他為什麼要顛倒相乘就說老師教的。",
  "我用了學習單，大家都寫滿了，可是下一節課問，好像什麼都沒留下來。",
];

export const HYPOTHESES_SCHEMA = {
  type: "object", additionalProperties: false, required: ["hypotheses"],
  properties: {
    hypotheses: {
      type: "array", minItems: 2, maxItems: 3,
      items: {
        type: "object", additionalProperties: false, required: ["text", "support", "counter_evidence", "missing"],
        properties: { text: { type: "string", minLength: 1 }, support: { type: "string", minLength: 1 }, counter_evidence: { type: "string", minLength: 1 }, missing: { type: "string", minLength: 1 } },
      },
    },
  },
};

export function validHypotheses(value) {
  const list = value?.hypotheses;
  const keys = ["text", "support", "counter_evidence", "missing"];
  return Object.keys(value || {}).length === 1 && Array.isArray(list) && list.length >= 2 && list.length <= 3
    && list.every((h) => h && Object.keys(h).length === 4 && keys.every((k) => typeof h[k] === "string" && h[k].trim()));
}

// 自動檢查只能抓明顯的簡體字與中國用語，不能代替人看。
const SIMPLIFIED = /[们这为习说话时间题问还开关书读错对让来样实现师课练认识单词语态动过进发觉经给]/gu;
const MAINLAND = ["視頻", "信息", "質量", "反饋", "激活", "通過這", "小組合作學習", "默認", "優化", "落地", "抓手", "閉環", "賦能", "知識點", "做題", "錯題本"];
export function languageFlags(text) {
  return { simplified: [...new Set(text.match(SIMPLIFIED) || [])], mainland: MAINLAND.filter((w) => text.includes(w)) };
}
