import assert from "node:assert/strict";
import { test } from "node:test";
import { round1 } from "../content/experiments/round-1.ts";
import { getRound, roundDates, roundState, taipeiDate } from "../lib/experiment/round.ts";
import { studentText } from "../lib/experiment/student.ts";
import {
  changedSinceReport,
  changeExperiment,
  countProblems,
  findExperiment,
  missingReportFields,
  removeExperiment,
  saveReport,
  type ReportFields,
} from "../lib/portfolio/experiment.ts";
import { emptyPortfolio, parsePortfolio, startRecord } from "../lib/portfolio/record.ts";
import { experiment as en } from "../messages/en/experiment.ts";
import { experiment as zh } from "../messages/zh/experiment.ts";

const at = { round: "round-1", language: "zh" } as const;
const three: ReportFields = { sample: "math", age: "lower", happened: "甲", surprised: "乙", change: "丙" };
const full: ReportFields = {
  ...three, prediction: "丁", total_1: "30", found_1: "12", explained_1: "5", evidence_1: "戊",
  adjusted: "己", total_2: "28", found_2: "20", explained_2: "14", evidence_2: "庚",
};
const joined = (level: "observe" | "try" | "full", fields: ReportFields = {}) => changeExperiment(emptyPortfolio, at, { level, fields });
const reload = (value: unknown) => parsePortfolio(JSON.stringify(value));

test("days are counted on the Taipei calendar, from the first day to the last", () => {
  const on = (today: string) => roundState("2027-01-04", today);
  assert.deepEqual(on("2027-01-03"), { is: "before", daysUntil: 1 });
  assert.deepEqual(on("2026-12-27"), { is: "before", daysUntil: 8 });
  assert.deepEqual(on("2027-01-04"), { is: "running", day: 1, left: 14 });
  assert.deepEqual(on("2027-01-17"), { is: "running", day: 14, left: 1 });
  assert.deepEqual(on("2027-01-18"), { is: "ended" });
  assert.deepEqual(roundState(null, "2027-01-04"), { is: "unannounced" });
  assert.equal(taipeiDate(new Date("2027-01-03T15:59:59Z")), "2027-01-03");
  assert.equal(taipeiDate(new Date("2027-01-03T16:00:00Z")), "2027-01-04");
  assert.deepEqual(roundDates("2027-01-04", "zh"), { from: "2027年1月4日", to: "2027年1月17日" });
});

test("four subjects, each with one marked error and a full teacher's version in both languages", () => {
  assert.deepEqual(round1.samples.map(({ id }) => id), ["chinese", "english", "math", "science"]);
  for (const locale of ["zh", "en"] as const) {
    for (const sample of getRound("round-1", locale)!.samples) {
      assert.ok(sample.answer[sample.errorAt], sample.id);
      assert.equal(new Set(sample.answer).size, sample.answer.length);
      for (const text of Object.values(sample).flat()) assert.ok(String(text).trim(), sample.id);
      if (locale === "en") assert.doesNotMatch(JSON.stringify(sample), /[\u3000-\u9fff\uff00-\uffef]|translation pending/);
      else if (sample.id !== "english") assert.doesNotMatch(JSON.stringify(Object.values(sample).slice(1)), /[A-Za-z]{2,}/);
    }
  }
});

test("the student version does not give the error away", () => {
  for (const [locale, m] of [["zh", zh.samples], ["en", en.samples as typeof zh.samples]] as const) {
    for (const sample of getRound("round-1", locale)!.samples) {
      const text = studentText(sample, m);
      for (const line of [sample.question, ...sample.answer]) assert.ok(text.includes(line));
      for (const key of ["why", "correct", "watchFor", "easier", "harder"] as const) assert.ok(!text.includes(sample[key]), key);
      assert.ok(!text.includes(m.errorAt.replace("{n}", String(sample.errorAt + 1))));
    }
  }
});

test("joining twice keeps one private record and what was written", () => {
  const portfolio = changeExperiment(joined("try", three), at, { level: "full" });
  assert.equal(portfolio.experiments.length, 1);
  assert.equal(portfolio.experiments[0].visibility, "private");
  assert.equal(portfolio.experiments[0].fields.happened, "甲");
  assert.ok(portfolio.local_id);
});

test("an incomplete report cannot be handed in", () => {
  assert.equal(findExperiment(saveReport(joined("try", { ...three, surprised: " " }), "round-1"), "round-1")!.report, null);
  assert.equal(findExperiment(saveReport(joined("full", three), "round-1"), "round-1")!.report, null);
  assert.equal(findExperiment(saveReport(joined("observe", three), "round-1"), "round-1")!.report, null);
  assert.deepEqual(missingReportFields("full", { ...full, adjusted: "" }), ["adjusted"]);
});

test("counts must be possible", () => {
  const problems = (change: ReportFields) => countProblems("full", { ...full, ...change });
  assert.deepEqual(problems({}), []);
  assert.deepEqual(problems({ found_1: "0", explained_1: "0" }), []);
  assert.deepEqual(problems({ total_1: "0" }), [{ field: "total_1", problem: "number" }]);
  assert.deepEqual(problems({ found_1: "一半" }), [{ field: "found_1", problem: "number" }]);
  assert.deepEqual(problems({ found_1: "31" }), [{ field: "found_1", problem: "found" }]);
  assert.deepEqual(problems({ explained_2: "21" }), [{ field: "explained_2", problem: "explained" }]);
});

test("a report is a snapshot of its level, and later edits are noticed", () => {
  const done = saveReport(joined("try", full), "round-1");
  const record = findExperiment(done, "round-1")!;
  assert.equal(record.report?.fields.prediction, undefined);
  assert.equal(changedSinceReport(record), false);
  const edited = findExperiment(changeExperiment(done, at, { fields: { happened: "改過" } }), "round-1")!;
  assert.equal(changedSinceReport(edited), true);
  assert.equal(edited.report?.fields.happened, "甲");
});

test("records survive a reload; older data and damaged data are handled", () => {
  const done = saveReport(joined("full", full), "round-1");
  assert.deepEqual(reload(done), done);
  const older = { ...startRecord(emptyPortfolio, { language: "zh" }), experiments: undefined };
  assert.deepEqual(reload(older).experiments, []);
  assert.equal(reload(older).records.length, 1);
  const [record] = done.experiments;
  const broken = reload({ ...done, experiments: [
    { ...record, visibility: "public", report: { ...record.report, fields: { ...full, found_1: "99" } } }, { ...record, level: "expert" }, null,
  ] });
  assert.equal(broken.experiments.length, 1);
  assert.equal(broken.experiments[0].report, null);
  assert.equal(broken.experiments[0].visibility, "private");
  assert.deepEqual(removeExperiment(done, record.id).experiments, []);
});
