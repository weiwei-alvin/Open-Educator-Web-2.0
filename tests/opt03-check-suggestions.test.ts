import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { worksheetOf } from "../lib/course/types.ts";
import { checkSheet } from "../lib/portfolio/checks.ts";
import { applySuggestion, suggestionFor } from "../lib/portfolio/check-suggestions.ts";
import { fromDifficulty, resolveSheet, type Sheet, type SheetField } from "../lib/portfolio/record.ts";
import { examplesOf } from "../lib/portfolio/worksheet.ts";

const course = loadCourse("teaching-present-perfect");
const blockIn = (locale: "zh" | "en") => worksheetOf(localizeCourse(course, locale).units[2])!;
const zh = examplesOf(blockIn("zh"));
const en = examplesOf(blockIn("en"));
const sheet = (answers: Partial<Record<SheetField, string>>): Sheet => ({
  example: "present-perfect",
  prefill: {},
  answers,
});

/** Apply the suggestion for the first reminder and re-check. */
function appliedIds(answers: Partial<Record<SheetField, string>>, locale: "zh" | "en") {
  const examples = locale === "zh" ? zh : en;
  const before = sheet(answers);
  const [check] = checkSheet(before, examples);
  assert.ok(check, "expected a reminder");
  const fields = resolveSheet(before, examples);
  const suggestion = suggestionFor(check, fields, locale);
  assert.ok(suggestion, `expected a suggestion for ${check.id}`);
  const after: Sheet = { ...before, answers: applySuggestion(before.answers, fields, suggestion) };
  return { check, suggestion, ids: checkSheet(after, examples).map(({ id }) => id), after };
}

test("OPT-03 zh: suggested transfer task clears evidence-recognition", () => {
  const { suggestion, ids } = appliedIds({ evidence_task: "二十題選擇題" }, "zh");
  assert.equal(suggestion.field, "evidence_task");
  assert.deepEqual(ids, []);
});

test("OPT-03 en: suggested transfer task clears evidence-recognition, no Chinese", () => {
  const { suggestion, ids } = appliedIds({ evidence_task: "A 20-question multiple-choice quiz" }, "en");
  assert.equal(suggestion.field, "evidence_task");
  assert.doesNotMatch(suggestion.text, /[\u3400-\u9fff]/);
  assert.deepEqual(ids, []);
});

test("OPT-03: attempt and accuracy standards carry numbers and clear measure reminders", () => {
  const attempt = appliedIds({ attempt: "" }, "zh");
  assert.equal(attempt.suggestion.field, "attempt");
  assert.deepEqual(attempt.ids, []);
  const accuracy = appliedIds({ accuracy: "數一數用對的句子" }, "zh");
  assert.equal(accuracy.suggestion.field, "accuracy");
  assert.deepEqual(accuracy.ids, []);
  const enAccuracy = appliedIds({ accuracy: "Count the correct ones" }, "en");
  assert.equal(enAccuracy.suggestion.field, "accuracy");
  assert.deepEqual(enAccuracy.ids, []);
});

test("OPT-03: parallel task suggestion is a different task and clears the reminder", () => {
  const missing = appliedIds({ parallel_task: "" }, "zh");
  assert.equal(missing.suggestion.field, "parallel_task");
  assert.deepEqual(missing.ids, []);
  const same = appliedIds({ parallel_task: zh["present-perfect"].evidence_task }, "zh");
  assert.notEqual(same.suggestion.text.trim(), zh["present-perfect"].evidence_task.trim());
  assert.deepEqual(same.ids, []);
});

test("OPT-03: activities suggestion appends instead of replacing", () => {
  const { suggestion, ids, after } = appliedIds({ activities: "1. 老師說明規則\n2. 填空" }, "zh");
  assert.equal(suggestion.append, true);
  assert.match(after.answers.activities ?? "", /填空/);
  assert.deepEqual(ids, []);
});

test("OPT-03: vague outcome and missing scaffold get honest drafts", () => {
  assert.deepEqual(appliedIds({ outcome: "學生了解現在完成式的用法" }, "zh").ids, []);
  assert.deepEqual(appliedIds({ scaffold: "" }, "zh").ids, []);
});

test("OPT-03: topic-changed has no invented suggestion", () => {
  const before = sheet({ topic: "分數的加法" });
  const [check] = checkSheet(before, zh);
  assert.equal(check.id, "topic-changed");
  assert.equal(suggestionFor(check, resolveSheet(before, zh), "zh"), null);
});

test("OPT-03: micro-course deep link lands on the Unit 3 worksheet field", () => {
  const route = readFileSync(new URL("../components/micro-course/Route.tsx", import.meta.url), "utf8");
  assert.match(route, /unit-3#field-evidence_task/);
  const worksheet = readFileSync(new URL("../components/worksheet/Worksheet.tsx", import.meta.url), "utf8");
  assert.match(worksheet, /id=\{`field-\$\{field\}`\}/);
});

test("OPT-03: difficulty prefill resolves into the Unit 3 worksheet fields", () => {
  const prefilled: Sheet = {
    example: fromDifficulty,
    prefill: { evidence_task: "學生自己寫出三句用到現在完成式的話。" },
    answers: { topic: "現在完成式" },
  };
  const fields = resolveSheet(prefilled, zh);
  assert.equal(fields.evidence_task, "學生自己寫出三句用到現在完成式的話。");
  assert.equal(fields.topic, "現在完成式");
});
