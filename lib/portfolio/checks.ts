import { isFromExample, type ExampleTexts, fromDifficulty, resolveSheet, type Sheet, type SheetField } from "./record.ts";

/**
 * Fixed rules that compare the goal, the evidence and the activities in a worksheet.
 * They look for words, not meaning, so the page says that they can be wrong.
 */
export type CheckId =
  | "vague-outcome"
  | "evidence-recognition"
  | "activities-recognition"
  | "evidence-prompted"
  | "scaffold-missing"
  | "measure-incomplete"
  | "measure-no-number"
  | "parallel-missing"
  | "parallel-same"
  | "topic-changed";

export type Check = { id: CheckId; field: SheetField };

const vague = /了解|理解|知道|明白|認識|熟悉|掌握|學會|懂得|\b(?:understand|know|learn|grasp|master|appreciate|be (?:familiar|aware))/i;
/** Students produce something themselves. */
const produce =
  /寫|說|造句|對話|發表|作文|問答|討論|介紹|描述|演出|設計|\b(?:writ(?:e|es|ing)|say|speak(?:ing)?|tell|describe|discuss|explain|present(?:ation)?|perform|essay|conversation|dialogue|role[- ]?play|design)\b/i;
const use = /使用|運用|應用|用上|用出|用對|做出|\b(?:us(?:e|es|ing)|make|produce|apply|create)\b/i;
/** Students only pick out or complete a given answer. */
const recognise =
  /選擇題|是非題|配合題|配對|連連看|勾選|選出|圈出|填空|克漏字|\b(?:multiple[- ]choice|true[- /]*(?:or )?false|matching|gap[- ]?fill|fill[- ]in|cloze|circle|tick|underline)\b/i;
const prompts = /提示|句型|單字表|字庫|\b(?:sentence (?:frame|starter|card)s?|word (?:bank|list)s?|hints?|prompts)\b/i;
const number =
  /[\d０-９%％]|[一二兩三四五六七八九十]+(?:成|位|個|句|人|次|分)|一半|全班|\b(?:half|third|quarter|all|most|none|one|two|three|four|five|six|seven|eight|nine|ten)\b/i;

/** "不給句型", "no word list": what the teacher leaves out does not count as being there. */
const leftOut =
  /(?:不|沒有?|別|無|拿掉|收起|收掉)[^，。；\n]{0,12}|\b(?:no|not|without|never|don[’']t|remove|put away)\b[^,.;\n]{0,40}/gi;
/** Words that look like students producing language but are not, such as 說明 or "present perfect". */
const lookalikes = /填寫|聽寫|抄寫|說明|解說|小說|說出規則|\bpresent(?= (?:perfect|simple|continuous|progressive|tense))/gi;

const given = (text: string) => text.replace(leftOut, " ").replace(lookalikes, " ");
/** English lists run past commas: "No options, word list or sentence frames." */
const listed = (text: string) => given(text.replace(/\b(?:no|without)\b[^.;\n]*/gi, " "));
const same = (a: string, b: string) => a.replace(/[\s\p{P}]/gu, "") === b.replace(/[\s\p{P}]/gu, "");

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
  const add = (id: CheckId, field: SheetField) => checks.push({ id, field });
  const has = (field: SheetField) => f[field].trim() !== "";

  if (
    sheet.answers.topic?.trim() &&
    sheet.example !== fromDifficulty &&
    !related(f.topic, examples[sheet.example ?? ""]?.topic ?? "")
  ) {
    const stale = (["outcome", "evidence_task", "activities"] as const).find((field) =>
      isFromExample(sheet, field, examples),
    );
    if (stale) add("topic-changed", stale);
  }

  const wantsUse = produce.test(given(f.outcome)) || use.test(given(f.outcome));
  if (vague.test(f.outcome) && !wantsUse) add("vague-outcome", "outcome");

  const evidence = given(f.evidence_task);
  if (wantsUse && recognise.test(evidence) && !produce.test(evidence)) add("evidence-recognition", "evidence_task");
  if (prompts.test(listed(f.evidence_task))) add("evidence-prompted", "evidence_task");

  if (has("evidence_task")) {
    const blank = (["attempt", "accuracy"] as const).find((field) => !has(field));
    const vagueCount = (["attempt", "accuracy"] as const).find((field) => has(field) && !number.test(f[field]));
    if (blank) add("measure-incomplete", blank);
    if (vagueCount) add("measure-no-number", vagueCount);
  }

  const activities = given(f.activities);
  if (wantsUse && recognise.test(activities) && !produce.test(activities)) {
    add("activities-recognition", "activities");
  }
  if (has("activities") && !has("scaffold")) add("scaffold-missing", "scaffold");

  if (has("evidence_task")) {
    if (!has("parallel_task")) add("parallel-missing", "parallel_task");
    else if (same(f.parallel_task, f.evidence_task)) add("parallel-same", "parallel_task");
  }
  return checks;
}
