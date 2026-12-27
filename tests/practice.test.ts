import assert from "node:assert/strict";
import { test } from "node:test";
import { changeExperiment, fieldsOf, saveReport } from "../lib/portfolio/experiment.ts";
import { changedSincePart, changePart, courseState, isDay, noteFinishedPlans, partProblem, savePart, startPractice, type PracticeFields, type UnitMark } from "../lib/portfolio/practice.ts";
import { changeRecord, currentRecord, emptyPortfolio, isLocked, nextTry, parsePortfolio, savePlan, startRecord, type MicroCourseRecord, type Portfolio } from "../lib/portfolio/record.ts";
import { timeline } from "../lib/portfolio/timeline.ts";
import { experiment } from "../messages/zh/experiment.ts";
import { practice as text } from "../messages/zh/practice.ts";

const unit = (id: string, finished = true, started = finished): UnitMark => ({ id, started, finished });
const done = [unit("unit-1")];
const at = (day: number) => new Date(Date.UTC(2027, 0, day, 1));
const now = (portfolio: Portfolio) => currentRecord(portfolio) as MicroCourseRecord;
const id = (portfolio: Portfolio) => now(portfolio).id;
const reload = (portfolio: Portfolio) => parsePortfolio(JSON.stringify(portfolio));
const answers = { topic: "take 和 cost", outcome: "寫出句子", evidence_task: "寫三句", activities: "先說再寫", next_step: "寫一句", prediction: "一半會錯" };
const report: PracticeFields = { taught_on: "2027-01-05", followed: "adjusted", students: "28", attempted: "20", correct: "9", evidence: "很多人用人當主詞", compared: "partly" };
const reflection: PracticeFields = { happened: "大家都敢寫", surprised: "錯的比想的多", change: "先分主詞" };

const started = startRecord(emptyPortfolio, { language: "zh", difficulty: "主詞用錯", sheet: { example: null, prefill: {}, answers } }, at(1));
const planned = savePlan(started, id(started), {}, at(2), done);
const waiting = startPractice(planned, id(planned), done, "2027-01-05", at(3));
const fill = (portfolio: Portfolio, part: "report" | "reflection", fields: PracticeFields) => changePart(portfolio, id(portfolio), part, fields);
const hand = (portfolio: Portfolio, part: "report" | "reflection", day: number) => savePart(portfolio, id(portfolio), part, `2027-01-0${day}`, at(day));
const reported = hand(fill(waiting, "report", report), "report", 5);
const reflected = hand(fill(reported, "reflection", reflection), "reflection", 6);
const state = (portfolio: Portfolio, units = done) => courseState(now(portfolio), units);

test("the course walks through every state in order", () => {
  assert.equal(courseState(undefined, [unit("unit-1", false)]), "not-started");
  assert.equal(courseState(undefined, [unit("unit-1", false, true)]), "learning");
  assert.equal(courseState(undefined, done), "content-done");
  assert.deepEqual([started, planned, waiting, reported, reflected].map((p) => state(p)), ["content-done", "plan-done", "waiting", "reported", "reflected"]);
});

test("steps cannot be skipped", () => {
  const same = (after: Portfolio, before: Portfolio) => assert.deepEqual(after.records, before.records);
  // No day without the content, the plan, or a real date.
  const unread = savePlan(started, id(started), {}, at(2), [unit("unit-1", false)]);
  assert.equal(state(unread, [unit("unit-1", false)]), "learning");
  same(startPractice(unread, id(unread), [unit("unit-1", false)], "2027-01-05"), unread);
  same(startPractice(started, id(started), done, "2027-01-05"), started);
  for (const day of ["", "2027-02-30", "明天"]) same(startPractice(planned, id(planned), done, day), planned);
  // No report before the day is chosen, no reflection before the report.
  same(fill(planned, "report", report), planned);
  const early = fill(waiting, "reflection", reflection);
  same(hand(early, "reflection", 6), early);
  assert.equal(state(early), "waiting");
});

test("an incomplete or impossible report is refused, and says why", () => {
  const problem = (change: PracticeFields, today = "2027-01-05") => {
    const draft = fill(waiting, "report", { ...report, ...change });
    const found = partProblem("report", now(draft).practice!.report.draft, today);
    assert.equal(now(savePart(draft, id(draft), "report", today)).practice!.report.saved === null, found !== null);
    return found && [found.problem, ...found.fields];
  };
  assert.equal(problem({}), null);
  assert.equal(problem({ students: "", attempted: "", correct: "" }), null);
  for (const field of ["taught_on", "followed", "evidence", "compared", "attempted"]) assert.deepEqual(problem({ [field]: " " }), ["missing", field]);
  assert.deepEqual(problem({}, "2027-01-04"), ["future", "taught_on"]);
  assert.deepEqual(problem({ students: "0" }), ["number", "students"]);
  assert.deepEqual(problem({ correct: "九" }), ["number", "correct"]);
  assert.deepEqual(problem({ attempted: "29" }), ["attempted", "attempted"]);
  assert.deepEqual(problem({ correct: "21" }), ["correct", "correct"]);
  for (const field of ["happened", "surprised", "change"]) assert.equal(partProblem("reflection", { ...reflection, [field]: "" }, "2027-01-05")?.problem, "missing");
});

test("opening unit 2 later counts for new work, and does not undo what is done", () => {
  const more = [...done, unit("unit-2", false)];
  for (const portfolio of [planned, waiting, reported, reflected]) assert.equal(state(portfolio, more), state(portfolio));
  assert.deepEqual(now(planned).content_done, { at: at(2).toISOString(), units: ["unit-1"] });
  const fresh = startRecord(emptyPortfolio, { language: "zh" });
  assert.equal(state(fresh, more), "learning");
  assert.equal(state(fresh, [...done, unit("unit-2")]), "content-done");
  // Restarting unit 1 does not send finished work back either.
  assert.equal(state(reflected, [unit("unit-1", false)]), "reflected");
});

test("the content is dated when the last unit was finished, not when it was noticed", () => {
  const units = [{ ...unit("unit-1"), finishedAt: at(1).toISOString() }, { ...unit("unit-2"), finishedAt: "2027-01-01T09:30:00.000Z" }];
  assert.equal(now(savePlan(started, id(started), {}, at(3), units)).content_done?.at, "2027-01-01T09:30:00.000Z");
});

test("everything survives a reload, and records from step 1 still open", () => {
  for (const portfolio of [planned, waiting, reported, reflected]) assert.deepEqual(reload(portfolio), portfolio);
  const old = structuredClone(planned) as unknown as { records: Record<string, unknown>[] };
  delete old.records[0].content_done;
  delete old.records[0].practice;
  const opened = parsePortfolio(JSON.stringify(old));
  assert.equal(state(opened), "plan-done");
  assert.equal(state(startPractice(opened, id(opened), done, "2027-01-05")), "waiting");
});

test("editing stored data cannot skip a step", () => {
  const forge = (change: (record: MicroCourseRecord) => void) => {
    const copy = structuredClone(reflected);
    change(now(copy));
    return state(reload(copy), [unit("unit-1", false)]);
  };
  assert.equal(forge((r) => (r.plan = null)), "content-done");
  assert.equal(forge((r) => (r.content_done = null)), "learning");
  assert.equal(forge((r) => (r.practice!.report.saved!.fields.evidence = "")), "waiting");
  assert.equal(forge((r) => (r.practice!.reflection.saved!.fields.change = "")), "reported");
  assert.equal(forge((r) => (r.practice!.lesson_on = "soon")), "plan-done");
});

test("after the report the plan and the prediction stay as they were", () => {
  assert.deepEqual([isLocked(now(waiting)), isLocked(now(reported))], [false, true]);
  const edit = (portfolio: Portfolio) => {
    const changed = changeRecord(portfolio, id(portfolio), { sheet: { example: null, prefill: {}, answers: { ...answers, prediction: "事後改的" } } });
    return now(savePlan(changed, id(changed), {})).plan!.fields.prediction;
  };
  assert.deepEqual([edit(waiting), edit(reported)], ["事後改的", "一半會錯"]);
});

test("changes after handing in are noticed, and the next try starts from the reflection", () => {
  assert.equal(changedSincePart(now(reported).practice!.report), false);
  assert.equal(changedSincePart(now(fill(reported, "report", { evidence: "改過" })).practice!.report), true);
  const next = now(startRecord(reflected, nextTry(now(reflected), "zh")));
  assert.equal(next.difficulty, "先分主詞");
  assert.equal(next.sheet.answers.outcome, answers.outcome);
  assert.deepEqual([next.sheet.answers.next_step, next.sheet.answers.prediction, next.plan], [undefined, undefined, null]);
});

test("the timeline shows each step at its own time, with experiments in between", () => {
  const round = { round: "round-1", language: "zh" as const };
  const values = Object.fromEntries(fieldsOf.try.map((field) => [field, field === "sample" ? "own" : field === "age" ? "lower" : `實驗${field}`]));
  const joined = saveReport(changeExperiment(reflected, round, { level: "try", fields: values }, at(4)), "round-1", at(7));
  const items = timeline(joined, { practice: text, experiment: { names: { samples: {}, topic: "實驗主題" }, messages: experiment }, untitled: "教案", day: (value) => value });
  assert.deepEqual(items.map((item) => [item.at.slice(8, 10), item.layer]), [
    ["07", "thought"], ["07", "happened"], ["06", "thought"], ["05", "happened"], ["04", "did"], ["03", "did"], ["02", "did"], ["02", "did"], ["01", "did"],
  ]);
  assert.deepEqual(items[0].facts.map((fact) => fact.text), ["實驗happened", "實驗surprised", "實驗change"]);
  assert.ok(items[3].facts.some((fact) => fact.text === "28 位學生，20 位會自己試著用，9 位用對"));
  assert.equal(items[2].facts[2].text, "先分主詞");
  // Drafts are not evidence yet.
  assert.equal(timeline(fill(waiting, "report", report), { practice: text, experiment: { names: { samples: {}, topic: "" }, messages: experiment }, untitled: "", day: String }).some(({ layer }) => layer === "happened"), false);
});

test("only real days count", () => {
  assert.deepEqual(["2027-01-05", "2028-02-29", "2027-02-29", "2027-1-5", ""].map(isDay), [true, true, false, false, false]);
});

test("a plan saved before the units were done is noted once they are, so a later unit does not reopen it", () => {
  const early = savePlan(started, id(started), {}, at(2), [unit("unit-1", false)]);
  assert.equal(noteFinishedPlans(early, [unit("unit-1", false)]), early);
  const noted = noteFinishedPlans(early, done, at(3));
  assert.deepEqual(now(noted).content_done, { at: at(3).toISOString(), units: ["unit-1"] });
  assert.equal(state(noted, [...done, unit("unit-2", false)]), "plan-done");
  // Nothing to note: no plan yet, or noted before.
  assert.equal(noteFinishedPlans(started, done), started);
  assert.equal(noteFinishedPlans(noted, [...done, unit("unit-2")]), noted);
  // Opening unit 2 does not touch what a finished record says.
  for (const portfolio of [planned, waiting, reported, reflected]) assert.equal(noteFinishedPlans(portfolio, [...done, unit("unit-2")]), portfolio);
});

test("a teacher from the micro-course needs its one unit; from the course page, every open unit", () => {
  const open = [...done, unit("unit-2", false)];
  const hypotheses = [{ text: "證據沒有對準", support: "", counter_evidence: "", missing: "", edited: false }];
  const micro = changeRecord(started, id(started), { hypotheses }, at(1));
  const saved = savePlan(micro, id(micro), {}, at(2), open);
  assert.equal(state(saved, open), "plan-done");
  assert.deepEqual(now(saved).content_done?.units, ["unit-1"]);
  assert.equal(state(startPractice(saved, id(saved), open, "2027-01-05"), open), "waiting");
  // Its own unit is still needed.
  assert.equal(state(micro, [unit("unit-1", false), unit("unit-2")]), "learning");
  const course = savePlan(started, id(started), {}, at(2), open);
  assert.equal(state(course, open), "learning");
  assert.equal(now(startPractice(course, id(course), open, "2027-01-05")).practice, null);
  // Trying the same lesson again does not ask for more units either.
  const again = startRecord(saved, nextTry(now(saved), "zh"));
  assert.equal(state(again, open), "content-done");
});
