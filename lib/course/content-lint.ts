import type { Course } from "./types.ts";

/**
 * FIX-29 content lint. Runs in scripts/check-content.ts before every build,
 * next to the schema validation in validate.ts. Each rule returns
 * "location: problem" lines; an empty list means the course may ship.
 *
 * Rules: placeholder text, duplicated feedback, undefined short codes, and
 * drift in the locked case numbers (24/28 multiple choice correct; 9/28
 * tried the form more than once; 32% of attempts correct — never reworded
 * into a share of students).
 */

/** Feedback that is deliberately the same for every option: recording a
 * starting point, or one shared hint. Anything else repeated is copy-paste
 * drift. Adding a line here needs a reason in the commit message. */
export const GENERIC_FEEDBACK: readonly string[] = [
  "已記錄下來，先不揭露解析。這個判斷會保留到課程結束，讓您比較自己的想法如何改變。",
  "已記錄。這沒有對錯，是您目前的起點，課程結束時會再對照。",
  "再想一想：這題問的是哪一種證據最直接。",
  "正是如此。",
  "想想：是進度在推著走，還是活動在推著走？",
  "再看一次：這個決定有沒有對準學習成果？",
  "活動和評量，要分開看它們各自對準什麼。",
];

/** Short codes a teacher may meet, each defined where it is first used in
 * the running case or the module map. A code outside this list is undefined
 * until it is defined in the content and added here with its meaning. */
export const DEFINED_CODES: Readonly<Record<string, string>> = {
  M0: "課前診斷模組", M1: "理論地圖模組", M2: "成果模組", M3: "理解模組",
  M4: "證據模組", M5: "評量模組", M6: "活動模組", M7: "對齊模組", M8: "組裝模組",
  K1: "貫穿案例的知識成果", S1: "貫穿案例的技能成果", T1: "貫穿案例的遷移目標",
  U1: "貫穿案例的核心理解", Q1: "貫穿案例的核心問題",
  E1: "貫穿案例的證據一", E2: "貫穿案例的證據二", E3: "貫穿案例的證據三", E4: "貫穿案例的證據四",
  A1: "貫穿案例的活動一", A2: "貫穿案例的活動二", A3: "貫穿案例的活動三",
  L2: "第二語言",
};

const PLACEHOLDER = /見英文版|英文例句見|英文詞見|佔位|待填寫|待撰寫|\bTODO\b|\bTBD\b|\bXXX\b|Lorem ipsum|\{\{[^}]*\}\}/i;

/** Wording that changes what the locked case numbers mean, or the numbers
 * themselves. The definitions live in tests/case-data.test.ts. */
const CASE_DRIFT: readonly [RegExp, string][] = [
  [/32%\s*的學生|32% of (the )?students(?!’ attempts)/, "32% 是嘗試次數的比例，不是學生比例"],
  [/正確使用率 32%|正確使用只有 32%|正確率 32%|32% accurate use|32% accuracy/, "32% 要寫成嘗試使用的用對比例"],
  [/9\/28\s*(答對|正確)/, "9/28 是嘗試使用超過一次的人數，不是答對人數"],
  [/9\/28\s*(位)?\s*(嘗試寫作|嘗試(?!使用超過一次))|嘗試寫作|attempting free writing|trying free writing|tried writing/, "9/28 要寫成嘗試使用超過一次"],
  [/\b(23|25)\/28\b|\b(8|10)\/28\s*位嘗試|嘗試使用的\s*(31|33)%/, "案例數字已定版：24/28、9/28、32%，不得更動"],
];

function strings(value: unknown, path: string, out: [string, string][]): void {
  if (typeof value === "string") out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((item, i) => strings(item, `${path}[${i}]`, out));
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) strings(item, path ? `${path}.${key}` : key, out);
  }
}

export function lintCourse(course: Course): string[] {
  const errors: string[] = [];
  const all: [string, string][] = [];
  strings(course, "", all);

  for (const [path, text] of all) {
    const placeholder = text.match(PLACEHOLDER);
    if (placeholder) errors.push(`${path}: placeholder text "${placeholder[0]}"`);
    for (const code of text.match(/\b[A-Z]\d\b/g) ?? []) {
      if (!(code in DEFINED_CODES)) errors.push(`${path}: undefined code "${code}"`);
    }
    for (const [pattern, why] of CASE_DRIFT) {
      if (pattern.test(text)) errors.push(`${path}: case data drift (${why})`);
    }
  }

  // Duplicated feedback: the same Chinese feedback on two options means one
  // of them was copy-pasted, unless it is a deliberate generic line above.
  const seen = new Map<string, string>();
  for (const unit of course.units) {
    for (const step of unit.steps) {
      for (const block of step.blocks) {
        const options = block.type === "choice" ? block.options : [];
        const items = "items" in block && block.type === "sort" ? block.items : [];
        for (const entry of [...options, ...items]) {
          const zh = entry.feedback.zh;
          const here = `${unit.id}/${step.id}/${block.id}/${entry.id}`;
          if (GENERIC_FEEDBACK.includes(zh)) continue;
          const first = seen.get(zh);
          if (first) errors.push(`${here}: duplicated feedback, first used at ${first}`);
          else seen.set(zh, here);
        }
      }
    }
  }
  return errors;
}
