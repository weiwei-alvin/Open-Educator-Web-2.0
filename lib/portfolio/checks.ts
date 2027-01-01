import { isFromExample, type ExampleTexts, fromDifficulty, resolveSheet, type Sheet, type SheetField } from "./record.ts";

/**
 * Fixed rules that compare the goal, the evidence and the activities in a worksheet.
 * They look for words, not meaning, so the page says that they can be wrong.
 * Every result carries the words that triggered it (`matched`, plus `context`
 * words from another field where the clash is between two fields), so the
 * teacher can see why a reminder appeared and mark it not applicable.
 * There is no score: a reminder is a question, not a grade.
 */
export const checkIds = [
  "vague-outcome",
  "evidence-recognition",
  "activities-recognition",
  "evidence-prompted",
  "scaffold-missing",
  "measure-incomplete",
  "measure-no-number",
  "parallel-missing",
  "parallel-same",
  "topic-changed",
] as const;
export type CheckId = (typeof checkIds)[number];

export type Check = {
  id: CheckId;
  field: SheetField;
  /** The literal words in `field` that triggered the rule; empty when the trigger is an empty field. */
  matched: string[];
  /** Words from another field that clash with `matched`, where that is the point. */
  context?: string[];
};

const vague =
  /了解|理解|知道|明白|認識|熟悉|掌握|學會|懂得|體會|欣賞|感受|培養興趣|\b(?:understand|know|learn|grasp|master|appreciate|be (?:familiar|aware))/i;
/**
 * Students produce something themselves, across subjects: language
 * （寫、說、朗讀、複述、改寫）, history （史料比對、考證、論證、引用史料）,
 * maths （推導、證明、計算、列式、作圖）, science （實驗、測量、記錄數據、分析）.
 */
const produce =
  /寫|說|造句|對話|發表|作文|問答|討論|介紹|描述|演出|設計|朗讀|複述|改寫|續寫|仿寫|翻譯|辯論|創作|報告|史料比對|比對史料|比對|考證|詮釋|論證|提出主張|引用史料|引用證據|引用原文|推導|證明|計算|列式|解題|求解|作圖|繪圖|繪製|畫出|估算|驗證|實驗|測量|提出假設|記錄數據|觀察紀錄|觀察並記錄|分析|比較|歸納|演繹|\b(?:writ(?:e|es|ing)|say|speak(?:ing)?|tell|describe|discuss|explain|present(?:ation)?|perform|essay|conversation|dialogue|role[- ]?play|design|retell(?:s|ing)?|rewrite|rewrites|rewriting|translate|translates|translating|debate|debates|debating|argue|argues|arguing|justify|justifies|justifying|cite|cites|citing|interpret|interprets|interpreting|compare|compares|comparing|derive|derives|deriving|prove|proves|proving|calculate|calculates|calculating|solve|solves|solving|graph|graphs|graphing|measure|measures|measuring|experiment|experiments|experimenting|hypothesi[sz]e|hypothesi[sz]es|analy[sz]e|analy[sz]es|analy[sz]ing|evaluate|evaluates|evaluating)\b/i;
const use = /使用|運用|應用|用上|用出|用對|做出|\b(?:us(?:e|es|ing)|make|produce|apply|create)\b/i;
/** Students only pick out or complete a given answer. */
const recognise =
  /選擇題|四選一|三選一|二選一|是非題|配合題|配對|連連看|連線題|勾選|選出|圈出|填空|克漏字|判斷對錯|\b(?:mcq|kahoot|pick from (?:four|three|two|\d+) options?|choose from (?:four|three|two|\d+) options?|guiding questions?|multiple[- ]choice|true[- /]*(?:or )?false|matching|gap[- ]?fill|fill[- ]in|cloze|circle|tick|underline)\b/i;
const prompts =
  /提示|句型|單字表|字庫|詞彙表|生詞表|公式表|\b(?:sentence (?:frame|starter|card)s?|word (?:bank|list)s?|vocabulary list|hints?|prompts)\b/i;
const number =
  /[\d０-９%％]|百分之[一二兩三四五六七八九十百]+|[一二兩三四五六七八九十]+分之[一二兩三四五六七八九十]+|[一二兩三四五六七八九十]+(?:成|位|個|句|人|次|分)|一半|全班|\b(?:half|third|quarter|all|most|none|one|two|three|four|five|six|seven|eight|nine|ten|percent)\b/i;

/** "不給句型", "no word list": what the teacher leaves out does not count as being there. */
const leftOut =
  /(?:不|沒有?|別|無|拿掉|收起|收掉)[^，。；\n]{0,12}|\b(?:no|not|without|never|don[’']t|remove|put away)\b[^,.;\n]{0,40}/gi;
/** Words that look like students producing something but are not, such as 說明 or "present perfect". */
const lookalikes =
  /填寫|聽寫|抄寫|說明書|說明|解說|小說|說法|說出規則|計算機|計算器|實驗室|身分證明|證明文件|分析表|\bpresent(?= (?:perfect|simple|continuous|progressive|tense))/gi;

const given = (text: string) => text.replace(leftOut, " ").replace(lookalikes, " ");
/** English lists run past commas: "No options, word list or sentence frames." */
const listed = (text: string) => given(text.replace(/\b(?:no|without)\b[^.;\n]*/gi, " "));
const same = (a: string, b: string) => a.replace(/[\s\p{P}]/gu, "") === b.replace(/[\s\p{P}]/gu, "");

/** The distinct words in `text` that `pattern` matches, in order, for the trigger reason. */
const find = (pattern: RegExp, text: string): string[] => [
  ...new Set([...text.matchAll(new RegExp(pattern.source, "gi"))].map(([word]) => word)),
];
const snippet = (text: string) => text.trim().replace(/\s+/g, " ").slice(0, 40);

/** English words, and pairs of neighbouring Chinese characters. */
const pieces = (text: string) => [
  ...(text.toLowerCase().match(/[a-z]{4,}/g) ?? []),
  ...(text.match(/[\u3400-\u9fff]+/g) ?? []).flatMap((run) => Array.from(run.slice(1), (next, i) => run[i] + next)),
];
/** A reworded example topic still shares a word with it; a different topic does not. */
const related = (a: string, b: string) => pieces(a).some((piece) => pieces(b).includes(piece));

export function checkSheet(sheet: Sheet, examples: ExampleTexts): Check[] {
  const f = resolveSheet(sheet, examples);
  const checks: Check[] = [];
  const add = (id: CheckId, field: SheetField, matched: string[] = [], context?: string[]) =>
    checks.push(context ? { id, field, matched, context } : { id, field, matched });
  const has = (field: SheetField) => f[field].trim() !== "";

  if (
    sheet.answers.topic?.trim() &&
    sheet.example !== fromDifficulty &&
    !related(f.topic, examples[sheet.example ?? ""]?.topic ?? "")
  ) {
    const stale = (["outcome", "evidence_task", "activities"] as const).find((field) =>
      isFromExample(sheet, field, examples),
    );
    if (stale) add("topic-changed", stale, [snippet(f.topic)]);
  }

  const outcome = given(f.outcome);
  const outcomeVerbs = [...find(produce, outcome), ...find(use, outcome)];
  const wantsUse = outcomeVerbs.length > 0;
  if (vague.test(f.outcome) && !wantsUse) add("vague-outcome", "outcome", find(vague, f.outcome));

  const evidence = given(f.evidence_task);
  if (wantsUse && recognise.test(evidence) && !produce.test(evidence)) {
    add("evidence-recognition", "evidence_task", find(recognise, evidence), outcomeVerbs);
  }
  const promptWords = find(prompts, listed(f.evidence_task));
  if (promptWords.length > 0) add("evidence-prompted", "evidence_task", promptWords);

  if (has("evidence_task")) {
    const blank = (["attempt", "accuracy"] as const).find((field) => !has(field));
    const vagueCount = (["attempt", "accuracy"] as const).find((field) => has(field) && !number.test(f[field]));
    if (blank) add("measure-incomplete", blank);
    if (vagueCount) add("measure-no-number", vagueCount, [snippet(f[vagueCount])]);
  }

  const activities = given(f.activities);
  if (wantsUse && recognise.test(activities) && !produce.test(activities)) {
    add("activities-recognition", "activities", find(recognise, activities), outcomeVerbs);
  }
  if (has("activities") && !has("scaffold")) add("scaffold-missing", "scaffold");

  if (has("evidence_task")) {
    if (!has("parallel_task")) add("parallel-missing", "parallel_task");
    else if (same(f.parallel_task, f.evidence_task)) {
      add("parallel-same", "parallel_task", [snippet(f.parallel_task)]);
    }
  }
  return checks;
}

