// 示範呼叫端與 OEW 頁面之間的跨頁交接：訊息格式與檢查。兩邊與測試共用同一份。
// 只用 postMessage，兩邊都指定對方的網域，並檢查來源視窗。內容不進網址，也不帶金鑰。
//
//   OEW   → 呼叫端  ready              頁面開好了，可以收內容
//   呼叫端 → OEW    start              老師確認過要帶過去的內容
//   OEW   → 呼叫端  handback           老師看過並同意交回的摘要
//   呼叫端 → OEW    handback-received  收到了；ok 是 false 表示格式不符，沒有採用

export const PROTOCOL = "oew.handoff/0.1";
export const HANDBACK_SCHEMA_ID = "oew.handback/0.1";
/** OEW 微課程頁網址上的記號，只表示「從示範呼叫端打開」，不含內容。 */
export const FROM_CALLER = "demo-caller";

const MAX = 20_000;
const text = { type: "string", maxLength: MAX };
const written = { type: "string", minLength: 1, maxLength: MAX };
const url = { type: "string", maxLength: 500, pattern: "^https?://" };
const object = (properties, required = Object.keys(properties)) => ({ type: "object", additionalProperties: false, required, properties });

const mode = { enum: ["agent", "scripted"] };
const language = { enum: ["zh", "en"] };
const hypotheses = {
  type: "array",
  minItems: 1,
  maxItems: 3,
  items: object({ text: written, support: text, counter_evidence: text, missing: text, edited: { type: "boolean" } }),
};

/** 帶去 OEW 的內容：老師自己寫的話，以及老師選定的假設。 */
export const START_SCHEMA = object({
  language,
  mode,
  unit_id: { enum: ["unit-1"] },
  difficulty: text, // 額度用完時，老師可能還沒寫就先選了假設
  evidence: text,
  hypotheses,
});

/** 交回的摘要（SPEC §5.6）。不在這張表裡的欄位一律不收；沒完成的欄位是空的。 */
export const HANDBACK_SCHEMA = object({
  schema: { enum: [HANDBACK_SCHEMA_ID] },
  status: { enum: ["completed", "in_progress"] },
  mode,
  language,
  difficulty: text,
  hypotheses,
  micro_course: { ...object({ id: written, title: written }), type: ["object", "null"] },
  next_step: text,
  prediction: text,
  compare_later: text,
  return_link: url,
  next_training: { type: "array", maxItems: 5, items: object({ title: written, url, status: { enum: ["open", "coming-soon"] } }) },
});

const typeOf = (value) => (value === null ? "null" : Array.isArray(value) ? "array" : typeof value);

/** 只支援上面兩張表用到的 JSON Schema 關鍵字。回傳錯誤清單，空的才算通過。 */
export function schemaErrors(schema, value, at = "內容") {
  if (schema.enum) return schema.enum.includes(value) ? [] : [`${at} 不是允許的值`];
  const type = typeOf(value);
  if (![schema.type].flat().includes(type)) return [`${at} 的型別不對`];
  if (type === "string") {
    const length = [...value].length;
    return length < (schema.minLength ?? 0) || length > (schema.maxLength ?? Infinity) || (schema.pattern && !new RegExp(schema.pattern).test(value)) ? [`${at} 的長度或格式不對`] : [];
  }
  if (type === "array") {
    if (value.length < (schema.minItems ?? 0) || value.length > (schema.maxItems ?? Infinity)) return [`${at} 的項數不對`];
    return value.flatMap((item, i) => schemaErrors(schema.items, item, `${at}[${i}]`));
  }
  if (type !== "object") return [];
  return [
    ...schema.required.filter((key) => !Object.hasOwn(value, key)).map((key) => `${at}.${key} 不見了`),
    ...Object.keys(value).flatMap((key) => (Object.hasOwn(schema.properties, key) ? schemaErrors(schema.properties[key], value[key], `${at}.${key}`) : [`${at}.${key} 不在格式裡`])),
  ];
}

export const startErrors = (value) => schemaErrors(START_SCHEMA, value);

/** 連結也只能指向 OEW 自己的網站，免得交回的摘要把老師帶去別處。 */
export function handbackErrors(value, oewOrigin) {
  const errors = schemaErrors(HANDBACK_SCHEMA, value);
  if (errors.length) return errors;
  const links = [value.return_link, ...value.next_training.map((item) => item.url)];
  return links.every((link) => URL.canParse(link) && new URL(link).origin === oewOrigin) ? [] : ["連結不是 OEW 的網址"];
}

export const message = (type, fields = {}) => ({ protocol: PROTOCOL, type, ...fields });

/** 只收指定網域、指定視窗、指定格式的訊息；其他一律當作沒看到。 */
export function readMessage(event, { origin, source }) {
  if (!source || event.origin !== origin || event.source !== source) return null;
  const { data } = event;
  return typeOf(data) === "object" && data.protocol === PROTOCOL && typeof data.type === "string" ? data : null;
}
