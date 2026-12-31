import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadCourse } from "../lib/course/load.ts";
import { test } from "node:test";
import { localizeCourse } from "../lib/course/localize.ts";
import { worksheetOf } from "../lib/course/types.ts";
import { checkSheet } from "../lib/portfolio/checks.ts";
import { planMarkdown, portfolioJson, portfolioMarkdown } from "../lib/portfolio/export.ts";
import { currentRecord, emptyPortfolio, fromDifficulty, missingFields, requiredFields, resolveSheet, savePlan, sheetFields, startRecord, type Sheet, type SheetField } from "../lib/portfolio/record.ts";
import { startPractice } from "../lib/portfolio/practice.ts";
import { findResume } from "../lib/portfolio/resume.ts";
import { activeSheetForTrack, examplesOf, initialSheetForTrack, pickDefaultExample, planNow } from "../lib/portfolio/worksheet.ts";
import { worksheet as zhText } from "../messages/zh/worksheet.ts";

const course = loadCourse("teaching-present-perfect");
const blockIn = (locale: "zh" | "en") => worksheetOf(localizeCourse(course, locale).units[2])!;
const zh = examplesOf(blockIn("zh"));
const en = examplesOf(blockIn("en"));
const sheet = (answers: Partial<Record<SheetField, string>>, example: string | null = "present-perfect"): Sheet => ({ example, prefill: {}, answers });
const ids = (answers: Partial<Record<SheetField, string>>, texts = zh, example?: string | null) =>
  checkSheet(sheet(answers, example), texts).map(({ id }) => id);

test("both examples line up in both languages", () => {
  for (const texts of [zh, en]) {
    for (const example of ["present-perfect", "take-cost"]) assert.deepEqual(ids({}, texts, example), [], example);
  }
});

test("a blank worksheet is not criticised", () => assert.deepEqual(ids({}, zh, null), []));

test("misalignments are found in Chinese", () => {
  assert.deepEqual(ids({ outcome: "學生了解現在完成式的用法" }), ["vague-outcome"]);
  assert.deepEqual(ids({ evidence_task: "二十題選擇題" }), ["evidence-recognition"]);
  assert.deepEqual(ids({ evidence_task: "看著句型寫三句" }), ["evidence-prompted"]);
  assert.deepEqual(ids({ activities: "1. 老師說明規則\n2. 填空\n3. 配對" }), ["activities-recognition"]);
  assert.deepEqual(ids({ scaffold: "" }), ["scaffold-missing"]);
  assert.deepEqual(ids({ attempt: "" }), ["measure-incomplete"]);
  assert.deepEqual(ids({ accuracy: "數一數用對的句子" }), ["measure-no-number"]);
  assert.deepEqual(ids({ parallel_task: "" }), ["parallel-missing"]);
  assert.deepEqual(ids({ parallel_task: `${zh["present-perfect"].evidence_task} ` }), ["parallel-same"]);
});

test("misalignments are found in English", () => {
  assert.deepEqual(ids({ outcome: "Students understand the present perfect" }, en), ["vague-outcome"]);
  assert.deepEqual(ids({ evidence_task: "A 20-question multiple-choice quiz" }, en), ["evidence-recognition"]);
  assert.deepEqual(ids({ evidence_task: "Write three sentences using a word bank" }, en), ["evidence-prompted"]);
  assert.deepEqual(ids({ activities: "1. Gap-fill\n2. Matching" }, en), ["activities-recognition"]);
  assert.deepEqual(ids({ accuracy: "Count the correct ones" }, en), ["measure-no-number"]);
});

test("reasonable wording is not flagged", () => {
  assert.deepEqual(ids({ outcome: "學生能了解差別，並寫出兩句" }), []);
  assert.deepEqual(ids({ evidence_task: "先做選擇題，再自由寫作五分鐘，不給句型" }), []);
  assert.deepEqual(ids({ evidence_task: "No sentence frames. Students write a paragraph." }, en), []);
});

test("changing the topic while keeping the example's text is flagged once", () => {
  assert.deepEqual(ids({ topic: "分數的加法" }), ["topic-changed"]);
  assert.deepEqual(ids({ topic: "Adding fractions" }, en), ["topic-changed"]);
  assert.deepEqual(ids({ topic: "take 和 cost 的主詞" }, zh, "take-cost"), []);
  const own = { topic: "分數的加法", outcome: "學生自己畫圖並寫出算式", evidence_task: "寫一題應用題的算式和理由", activities: "1. 摺紙\n2. 寫算式" };
  assert.deepEqual(ids(own), []);
  assert.deepEqual(checkSheet({ example: fromDifficulty, prefill: { outcome: "學生寫出兩句" }, answers: { topic: "關係子句" } }, zh), []);
});

const answers = { topic: "take 和 cost", next_step: "先寫三句\n# 不是標題", prediction: "一半的人會用錯" };
const hypothesis = { text: "認得但不會用", support: "選擇題都對", counter_evidence: "", missing: "自由造句", edited: false };
const draft = startRecord(emptyPortfolio, { language: "zh", difficulty: "一直用錯主詞", hypotheses: [hypothesis], mode: "scripted", sheet: sheet(answers, "take-cost") });
const saved = savePlan(draft, draft.current!, zh);
const record = currentRecord(saved)!;

test("the plan file has every field, says what is not the teacher's, and keeps line breaks", () => {
  const text = planMarkdown({ ...record.plan!, status: "狀態" }, record, blockIn("zh"), zhText.labels);
  for (const { label } of blockIn("zh").fields) assert.ok(text.includes(`## ${label}`), label);
  for (const field of sheetFields) if (field !== "next_step") assert.ok(text.includes(record.plan!.fields[field].split("\n")[0]), field);
  assert.match(text, /^# take 和 cost\n/);
  assert.match(text, /一直用錯主詞/);
  assert.match(text, /不是 AI 的分析/);
  assert.match(text, /## 學生最後能做到什麼 \(範例或草稿文字，不是我寫的\)/);
  assert.match(text, /先寫三句 {2}\n\\# 不是標題/);
  assert.match(text, /（還沒寫）/);
});

test("the portfolio files hold every record and the course progress", () => {
  const two = startRecord(saved, { language: "zh", difficulty: "第二個困難" });
  const now = (item: typeof record) => planNow(item.sheet, zh);
  const text = portfolioMarkdown(two, [{ title: "單元一", status: "已完成", notes: [{ prompt: "想一想", text: "證據沒對準" }] }], blockIn("zh"), zhText.labels, now, (iso) => iso);
  for (const part of ["一直用錯主詞", "第二個困難", "草稿，還沒有完成", "一半的人會用錯", "單元一：已完成", "證據沒對準"]) assert.ok(text.includes(part), part);
  const data = JSON.parse(portfolioJson(two, { "a/unit-1": { finished: true } }, now));
  assert.equal(data.portfolio.records.length, 2);
  assert.equal(data.portfolio.records[1].current_fields.outcome, zh["present-perfect"].outcome);
  assert.equal(data.course_progress["a/unit-1"].finished, true);
});

test("a returning teacher is asked about the right thing", () => {
  const today = "2027-01-05";
  const mark = (id: string, started: boolean, finished: boolean) => ({ id, started, finished });
  const fresh1 = [mark("unit-1", false, false)];
  const done1 = [mark("unit-1", true, true)];
  const ask = (portfolio: typeof saved, units = done1, at = today) => findResume(portfolio, units, zh, at)?.ask ?? null;
  assert.equal(ask(emptyPortfolio, fresh1), null);
  assert.equal(ask(emptyPortfolio, [mark("unit-1", true, false)]), "unit");
  assert.equal(ask(emptyPortfolio), "sheet");
  const fresh = startRecord(emptyPortfolio, { language: "zh", difficulty: "卡住" });
  assert.equal(ask(fresh, fresh1), "unit");
  assert.deepEqual({ ...findResume(fresh, done1, zh, today), record: 0 }, { ask: "sheet", record: 0, missing: "next_step" });
  assert.equal(ask(saved, fresh1), "unit");
  assert.equal(ask(saved), "schedule");
  assert.equal(ask({ ...saved, current: null }), "schedule");
  const waiting = startPractice(saved, saved.current!, done1, "2027-01-05");
  assert.equal(ask(waiting, done1, "2027-01-04"), "wait");
  assert.equal(ask(waiting), "compare");
  // Opening unit 2 later sends the next new record there, not this one.
  const more = [...done1, mark("unit-2", false, false)];
  assert.equal(ask(waiting, more), "compare");
  assert.deepEqual({ ...findResume(emptyPortfolio, more, zh, today) }, { ask: "unit", record: undefined, unitId: "unit-2" });
});

test("required blanks are listed, never a false pass (FIX-16)", () => {
  assert.deepEqual(missingFields(resolveSheet(sheet({}, null), zh)), [...requiredFields]);
  assert.deepEqual(missingFields(resolveSheet(sheet({ next_step: "先試一次", prediction: "一半的人" }), zh)), []);
});

test("worksheet picks matching track example, falls back safely, and preserves existing drafts (ACAD-03)", () => {
  const realBlock = blockIn("zh");
  assert.deepEqual(
    realBlock.examples?.map(({ id, track }) => ({ id, track })),
    [
      { id: "present-perfect", track: "english" },
      { id: "take-cost", track: "english" },
    ],
  );
  assert.equal(pickDefaultExample(realBlock.examples, "english"), "present-perfect");
  assert.equal(pickDefaultExample(realBlock.examples, "mandarin"), "present-perfect");
  assert.equal(pickDefaultExample(realBlock.examples, "history"), "present-perfect");
  assert.equal(pickDefaultExample(realBlock.examples, "evil"), "present-perfect");

  const multiTrack = [
    { id: "en-sample", track: "english" },
    { id: "general-sample" },
    { id: "hist-sample", track: "history" },
  ];
  assert.equal(pickDefaultExample(multiTrack, "english"), "en-sample");
  assert.equal(pickDefaultExample(multiTrack, "history"), "hist-sample");
  assert.equal(pickDefaultExample(multiTrack, "mandarin"), "general-sample");
  assert.equal(pickDefaultExample(multiTrack, undefined), "general-sample");
  assert.equal(pickDefaultExample(multiTrack, "evil"), "general-sample");
  assert.equal(pickDefaultExample([], "english"), null);
  assert.equal(pickDefaultExample(undefined, "english"), null);

  const histInit = initialSheetForTrack({ examples: multiTrack.map((e) => ({ ...e, label: e.id, values: {} })) }, "history");
  assert.equal(histInit.example, "hist-sample");
  assert.deepEqual(histInit.answers, {});
  assert.deepEqual(histInit.prefill, {});

  // Switching ?track= never overwrites or clears an existing teacher draft or saved plan.
  const existing = { sheet: sheet({ topic: "我的教案", next_step: "小步測試" }, "take-cost") };
  assert.strictEqual(
    activeSheetForTrack(existing, { examples: multiTrack.map((e) => ({ ...e, label: e.id, values: {} })) }, "history"),
    existing.sheet,
  );
  assert.deepEqual(existing.sheet.answers, { topic: "我的教案", next_step: "小步測試" });
  assert.equal(existing.sheet.example, "take-cost");
});

test("worksheet prerenders full fallback and isolates useSearchParams (ACAD-03 F-01)", () => {
  const worksheetSrc = readFileSync(
    new URL("../components/worksheet/Worksheet.tsx", import.meta.url),
    "utf8",
  );
  const start = worksheetSrc.indexOf("export function Worksheet(");
  const innerStart = worksheetSrc.indexOf("function TrackedWorksheetInner(");
  assert.ok(start >= 0 && innerStart > start);
  const worksheetBody = worksheetSrc.slice(start, innerStart);
  assert.doesNotMatch(worksheetBody, /useSearchParams/);
  assert.match(worksheetSrc, /export function TrackedWorksheet\(/);
  assert.match(worksheetSrc, /<Suspense fallback=\{<Worksheet \{\.\.\.props\} \/>\}>/);

  const unitPageSrc = readFileSync(
    new URL("../app/[locale]/courses/[courseId]/[unitId]/page.tsx", import.meta.url),
    "utf8",
  );
  assert.match(unitPageSrc, /<TrackedWorksheet\b/);
  assert.doesNotMatch(unitPageSrc, /<Suspense fallback=\{null\}>/);
});

