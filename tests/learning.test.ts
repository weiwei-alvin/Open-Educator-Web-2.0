import assert from "node:assert/strict";
import { loadCourse } from "../lib/course/load.ts";
import { test } from "node:test";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, parseProgress, type Progress } from "../lib/course/progress.ts";
import type { Course, Unit } from "../lib/course/types.ts";
import { courseOverview, dimensions, lastPlace, pendingReports, suggestions, type Learning } from "../lib/learning/engine.ts";
import { changeExperiment, saveReport, type ReportFields } from "../lib/portfolio/experiment.ts";
import { changePart, savePart, startPractice, type UnitMark } from "../lib/portfolio/practice.ts";
import { changeRecord, emptyPortfolio, savePlan, startRecord, type Portfolio } from "../lib/portfolio/record.ts";
import { learning as en } from "../messages/en/learning.ts";
import { learning as zh } from "../messages/zh/learning.ts";

const authored = loadCourse("teaching-present-perfect");
const live = localizeCourse(authored, "zh");
const [unit1, , unit3] = live.units;
const unit2: Unit<string> = {
  ...live.units[1],
  status: "open",
  steps: ["a", "b"].map((id) => ({
    id,
    title: id,
    blocks: [{ id: `check-${id}`, type: "choice", concept: id, hint: "", explanation: "", prompt: "", options: ["x", "y"].map((option) => ({ id: option, label: "", feedback: "" })), answer: "x" } as Unit<string>["steps"][number]["blocks"][number]],
  })),
};
/** Fixed here, so these tests hold whether or not the real unit 2 is open. */
const closed: Course<string> = { ...live, units: [unit1, { ...unit2, status: "coming-soon", steps: [] }, unit3] };
const opened: Course<string> = { ...live, units: [unit1, unit2, unit3] };

const at = (day: number, hour = 9) => new Date(2027, 0, day, hour);
const iso = (day: number, hour?: number) => at(day, hour).toISOString();
const done = (day: number): Progress => ({ ...emptyProgress, finished: true, finishedAt: iso(day), savedAt: iso(day) });
const stopped = (step: number, day?: number): Progress => ({ ...emptyProgress, step, reached: step, savedAt: day ? iso(day) : undefined });
const baseProgress = { "unit-1": emptyProgress, "unit-2": emptyProgress };
const base: Learning = {
  courses: [{ course: closed, progress: baseProgress, kind: "micro" }],
  portfolio: emptyPortfolio,
  examples: {},
  rounds: [{ id: "round-1", startsOn: "2027-01-04" }],
  today: "2027-01-05",
  roundToday: "2027-01-05",
};
/** Shorthand for these tests: course/progress replace the micro course entry. */
const make = (change: Partial<Learning> & { course?: Course<string>; progress?: Record<string, Progress> }): Learning => {
  const { course, progress, ...rest } = change;
  return {
    ...base,
    ...rest,
    courses: [{ course: course ?? closed, progress: { ...baseProgress, ...progress }, kind: "micro" }],
  };
};
const names = (learning: Learning) => suggestions(learning).map((item) => (item.task === "unit" ? `${item.unit.id}:${item.is}` : item.task));

const marks: UnitMark[] = [{ id: "unit-1", started: true, finished: true, finishedAt: iso(1) }];
const answers = { topic: "take 和 cost", outcome: "寫出句子", evidence_task: "寫三句", activities: "先說再寫", next_step: "寫一句", prediction: "一半會錯" };
const draft = startRecord(emptyPortfolio, { language: "zh", sheet: { example: null, prefill: {}, answers } }, at(1));
const id = draft.records[0].id;
const planned = savePlan(draft, id, {}, at(2), marks);
const waiting = startPractice(planned, id, marks, "2027-01-05", at(3));
const reported = savePart(changePart(waiting, id, "report", { taught_on: "2027-01-05", followed: "adjusted", evidence: "看到的", compared: "partly" }, at(5)), id, "report", "2027-01-05", at(5));
const reflected = savePart(changePart(reported, id, "reflection", { happened: "一", surprised: "二", change: "三" }, at(6)), id, "reflection", "2027-01-06", at(6));
const round = { round: "round-1", language: "zh" } as const;
const join = (portfolio: Portfolio, level: "observe" | "try" | "full", fields: ReportFields = {}) => changeExperiment(portfolio, round, { level, fields }, at(4));
const short: ReportFields = { sample: "own", age: "junior", happened: "一", surprised: "二", change: "三" };
const finished = { "unit-1": done(1) };

test("a new teacher starts at unit 1, with nothing to resume", () => {
  assert.equal(lastPlace(base), null);
  assert.deepEqual(names(base), ["unit-1:first", "join"]);
  assert.equal(courseOverview(base).state, "not-started");
});

test("resuming goes back to what was touched last", () => {
  const place = (change: Partial<Learning>) => {
    const last = lastPlace(make(change));
    return last?.at === "unit" ? `${last.unit.id}:${last.step}` : last?.at === "record" ? last.resume.ask : last?.at;
  };
  assert.equal(place({ progress: { "unit-1": stopped(2, 1) } }), "unit-1:2");
  // Progress saved before times were recorded still leads to the right unit.
  assert.equal(place({ progress: { "unit-1": stopped(2) } }), "unit-1:2");
  assert.equal(place({ progress: finished }), "sheet");
  assert.equal(place({ progress: finished, portfolio: draft }), "sheet");
  assert.equal(place({ progress: finished, portfolio: planned }), "schedule");
  assert.equal(place({ progress: finished, portfolio: waiting, today: "2027-01-04" }), "wait");
  assert.equal(place({ progress: finished, portfolio: waiting }), "compare");
  assert.equal(place({ progress: finished, portfolio: reported }), "reflect");
  assert.equal(place({ progress: finished, portfolio: reflected }), "again");
  // A finished round does not hide a unit the teacher went on with.
  assert.equal(place({ course: opened, progress: { ...finished, "unit-2": stopped(1, 8) }, portfolio: reflected }), "unit-2:1");
  // Older than the record: the record wins.
  assert.equal(place({ course: opened, progress: { ...finished, "unit-2": stopped(1, 4) }, portfolio: reflected }), "again");
  // A half-written experiment report counts, joining alone does not.
  assert.equal(place({ progress: finished, portfolio: join(planned, "try", { happened: "寫到一半" }) }), "experiment");
  assert.equal(place({ progress: finished, portfolio: join(planned, "try") }), "schedule");
});

test("reports wait until handed in, and only count once they are due", () => {
  const list = (portfolio: Portfolio, day = "2027-01-05") =>
    pendingReports({ ...base, portfolio, today: day, roundToday: day }).map(({ kind, due }) => `${kind}:${due}`);
  assert.deepEqual(list(planned), []);
  assert.deepEqual(list(waiting, "2027-01-04"), ["lesson:false"]);
  assert.deepEqual(list(waiting), ["lesson:true"]);
  assert.deepEqual(list(reported), []);
  assert.deepEqual(list(join(emptyPortfolio, "observe")), []);
  assert.deepEqual(list(join(emptyPortfolio, "try"), "2027-01-03"), ["experiment:false"]);
  assert.deepEqual(list(join(emptyPortfolio, "try")), ["experiment:true"]);
  assert.deepEqual(list(join(emptyPortfolio, "try"), "2027-02-03"), ["experiment:true"]);
  const handed = saveReport(join(emptyPortfolio, "try", short), "round-1", at(5));
  assert.deepEqual(list(handed), []);
  assert.deepEqual(list(join(handed, "full")), ["experiment:true"]);
  assert.deepEqual(list(join(handed, "observe")), []);
  // Due ones come first even when the other was planned earlier in the list.
  assert.deepEqual(list(join(waiting, "try"), "2027-01-04"), ["experiment:true", "lesson:false"]);
});

test("suggestions follow the order: reports, reflection, left behind, unfinished", () => {
  assert.deepEqual(names(make({ progress: finished, portfolio: join(waiting, "try") })), ["report", "experiment-report"]);
  assert.deepEqual(names(make({ progress: finished, portfolio: join(reported, "try") })), ["experiment-report", "reflect"]);
  assert.deepEqual(names(make({ progress: finished, portfolio: planned })), ["schedule", "join"]);
  assert.deepEqual(names(make({ progress: finished, portfolio: reflected })), ["again", "join"]);
  assert.deepEqual(names(make({ progress: finished })), ["sheet", "join"]);
  // Waiting for the lesson: nothing to do about it before the day.
  assert.deepEqual(names(make({ progress: finished, portfolio: join(waiting, "observe"), today: "2027-01-04" })), []);
  // Never more than three.
  const many = startRecord(join(waiting, "try"), { language: "zh", sheet: { example: null, prefill: {}, answers: { topic: "二" } } }, at(5));
  assert.equal(suggestions(make({ portfolio: many })).length, 3);
});

test("work left for a week is brought up first, and one day less is not", () => {
  const second = startRecord(draft, { language: "zh", sheet: { example: null, prefill: {}, answers: { topic: "二" } } }, at(1));
  const touched = changeRecord(second, id, {}, at(8));
  const items = (today: string) => suggestions(make({ progress: finished, portfolio: touched, today })).flatMap((item) => (item.task === "sheet" ? [[item.record?.id === id, item.idle, item.missing.length]] : []));
  assert.deepEqual(items("2027-01-07"), [[true, undefined, 0], [false, undefined, 5]]);
  assert.deepEqual(items("2027-01-08"), [[false, 7, 5], [true, undefined, 0]]);
});

test("unit 2 is left out until it opens, and then counted without undoing finished records", () => {
  const before = make({ progress: finished, portfolio: reflected });
  const after = make({ ...before, course: opened });
  assert.deepEqual([dimensions(before).learning.done, dimensions(before).learning.open], [2, 2]);
  assert.deepEqual(dimensions(before).learning.coming.map(({ id: unit }) => unit), ["unit-2"]);
  assert.ok(!names(before).some((name) => name.startsWith("unit-2")));
  assert.deepEqual([dimensions(after).learning.done, dimensions(after).learning.open, dimensions(after).learning.coming.length], [2, 3, 0]);
  assert.deepEqual(names(after), ["unit-2:new", "join"]);
  assert.equal(courseOverview(after).state, "reflected");
  // The plan was finished before unit 2 opened: choosing a day still comes up.
  assert.deepEqual(names(make({ course: opened, progress: finished, portfolio: planned })), ["unit-2:new", "schedule", "join"]);
  assert.deepEqual(names(make({ course: opened, progress: finished })), ["unit-2:next", "join"]);
});

test("looking back at unit 1 does not take away what was finished", () => {
  const again = make({ progress: { "unit-1": stopped(1, 9) }, portfolio: reflected });
  assert.equal(dimensions(again).learning.done, 2);
  assert.ok(!names(again).some((name) => name.startsWith("unit-1")));
});

test("the five kinds of progress match the records", () => {
  const { mastery, making, practice } = dimensions(make({ progress: finished, portfolio: startRecord(planned, { language: "zh" }, at(3)) }));
  // Unit 1 has judgement questions only, and a draft with nothing written is not a draft yet.
  assert.deepEqual([mastery, making, practice], [{ passed: 0, total: 0 }, { plans: 1, drafts: 0 }, { waiting: 0, reported: 0, experiments: 0 }]);
  const checked = make({ course: opened, progress: { "unit-2": { ...stopped(1, 5), choices: { "check-a": "x", "check-b": "y" }, tries: { "check-a": ["y", "x"], "check-b": ["y"] }, revealed: ["check-b"] } } });
  assert.deepEqual(dimensions(checked).mastery, { passed: 1, total: 2 });
  assert.deepEqual(dimensions(make({ portfolio: waiting })).practice, { waiting: 1, reported: 0, experiments: 0 });
  const both = saveReport(join(reported, "try", short), "round-1", at(5));
  assert.deepEqual(dimensions(make({ portfolio: both })).practice, { waiting: 0, reported: 1, experiments: 1 });
});

test("when a unit was last touched survives a reload, and a broken time is dropped", () => {
  const load = (savedAt: unknown) => parseProgress(JSON.stringify({ ...emptyProgress, savedAt }), unit1).savedAt;
  assert.equal(load(iso(3)), iso(3));
  assert.equal(load("昨天"), undefined);
  assert.equal(load(5), undefined);
});

test("the page has no total score or ranking", () => {
  assert.doesNotMatch(JSON.stringify(zh), /總分|排名|名次|分數|等級|百分/);
  assert.doesNotMatch(JSON.stringify(en), /score|rank|grade|percent|%/i);
});

test("a teacher from the micro-course is asked for a day, not held back by unit 2", () => {
  const hypotheses = [{ text: "證據沒有對準", support: "", counter_evidence: "", missing: "", edited: false }];
  const micro: Portfolio = { ...draft, records: draft.records.map((record) => ({ ...record, hypotheses })) };
  const open = [...marks, { id: "unit-2", started: false, finished: false }];
  const plan = savePlan(micro, id, {}, at(2), open);
  const learning = (portfolio: Portfolio) => make({ course: opened, portfolio, progress: finished });
  assert.equal(courseOverview(learning(plan)).state, "plan-done");
  assert.deepEqual(names(learning(plan)).slice(0, 2), ["schedule", "unit-2:next"]);
  assert.deepEqual(names(learning(micro)).slice(0, 2), ["sheet", "unit-2:next"]);
  const place = lastPlace(learning(plan));
  assert.equal(place?.at === "record" && place.resume.ask, "schedule");
  // The unit it does need still comes first.
  assert.equal(names(make({ course: opened, portfolio: { ...micro, records: micro.records.map((r) => ({ ...r, sheet: { ...r.sheet, answers: {} } })) } }))[0], "unit-1:first");
  // Starting from the course page: unit 2 first, and no day yet.
  const course = savePlan(draft, id, {}, at(2), open);
  assert.deepEqual(names(learning(course)).filter((name) => name !== "join"), ["unit-2:next"]);
});
