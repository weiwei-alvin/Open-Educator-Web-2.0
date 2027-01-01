import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCourse } from "../lib/course/load.ts";
import { buildPrePost, postItemId, preItemId, prePostConstructs } from "../lib/course/prepost.ts";
import { emptyProgress, tryAnswer, type Progress } from "../lib/course/progress.ts";
import { hasPractice, practiceParams, unitPageData } from "../lib/course/routes.ts";
import { isCheck, type CheckBlock, type Unit } from "../lib/course/types.ts";
import {
  changeCoursePracticePart,
  coursePracticeReady,
  coursePracticeState,
  saveCoursePracticePart,
  startCoursePractice,
  type PracticeFields,
  type UnitMark,
} from "../lib/portfolio/practice.ts";
import { emptyPortfolio, parsePortfolio, type Portfolio } from "../lib/portfolio/record.ts";
import { timeline } from "../lib/portfolio/timeline.ts";
import { practice as practiceText } from "../messages/zh/practice.ts";
import { experiment as experimentText } from "../messages/zh/experiment.ts";

// D-15: M8 practice closes the loop on the teacher's own redesigned unit,
// and the M8 post-test contrasts item by item with the M0 diagnostic.

const bd = loadCourse("backward-design");
const unitOf = (id: string) => bd.units.find((unit) => unit.id === id) as Unit<never>;
const checkOf = (unit: Unit<never>, id: string) =>
  unit.steps.flatMap(({ blocks }) => blocks).find((block) => block.id === id) as CheckBlock<{ zh: string; en?: string }>;

test("D-15: the six post-test items pair with the six M0 items, construct by construct", () => {
  const m0 = unitOf("m0");
  const m8 = unitOf("m8");
  assert.equal(prePostConstructs.length, 6);
  for (const construct of prePostConstructs) {
    const pre = checkOf(m0, preItemId(construct));
    const post = checkOf(m8, postItemId(construct));
    assert.ok(pre && isCheck(pre), preItemId(construct));
    assert.ok(post && isCheck(post), postItemId(construct));
    // Same construct wording, same option structure, same answer position:
    // parallel by design. Different surface story, so it is not a repeat.
    assert.deepEqual(post.concept, pre.concept, construct);
    assert.equal(post.options.length, pre.options.length, construct);
    assert.equal(
      post.options.findIndex((option) => option.id === post.answer),
      pre.options.findIndex((option) => option.id === pre.answer),
      construct,
    );
    assert.notEqual(post.prompt.zh, pre.prompt.zh, construct);
    // Chinese and English travel together; no template leakage in feedback.
    for (const block of [pre, post]) {
      assert.ok(block.prompt.en, block.id);
      for (const option of block.options) {
        assert.ok(option.label.en && option.feedback.en, `${block.id}/${option.id}`);
        assert.doesNotMatch(option.feedback.zh, /B 卷|選項 [A-D]/, `${block.id}/${option.id}`);
      }
    }
  }
  const m8Text = JSON.stringify(m8);
  assert.doesNotMatch(m8Text, /結業/);
  const intro = m8.steps.flatMap(({ blocks }) => blocks).find((block) => block.id === "m8-posttest-intro");
  assert.match(JSON.stringify(intro), /您/);
  assert.match(JSON.stringify(intro), /不打總分/);
  assert.match(JSON.stringify(intro), /尚未經試測校準/);
});

test("D-15: the contrast shows first judgements side by side, with no total", () => {
  const m0 = unitPageData(bd, "m8", "zh")?.prePost;
  assert.ok(m0, "M8 declares the pre/post panel");
  const { preUnit, postUnit } = m0;
  const answer = (unit: Unit<string>, progress: Progress, id: string, option: string) => {
    const block = unit.steps.flatMap(({ blocks }) => blocks).find((item) => item.id === id) as CheckBlock<string>;
    return tryAnswer(progress, block, option);
  };
  // M0: outcomes wrong first, then corrected; the rest unanswered.
  let pre = answer(preUnit, { ...emptyProgress, choices: {}, reflections: {} }, preItemId("outcomes"), "cover");
  pre = answer(preUnit, pre, preItemId("outcomes"), "analyse");
  // M8: outcomes right first time; alignment wrong first.
  let post = answer(postUnit, { ...emptyProgress, choices: {}, reflections: {} }, postItemId("outcomes"), "b");
  post = answer(postUnit, post, postItemId("alignment"), "a");

  const rows = buildPrePost(preUnit, pre, postUnit, post);
  assert.equal(rows.length, 6);
  const outcomes = rows.find((row) => row.construct === "outcomes")!;
  assert.equal(outcomes.pre.aligned, false, "first judgement, not the corrected retry");
  assert.match(outcomes.pre.firstLabel, /了解工業革命/);
  assert.equal(outcomes.post.aligned, true);
  const alignment = rows.find((row) => row.construct === "alignment")!;
  assert.equal(alignment.pre.aligned, null);
  assert.equal(alignment.post.aligned, false);
  assert.ok(!("total" in rows) && rows.every((row) => !("score" in row)), "no total score anywhere");
});

const marks = (finished: number): UnitMark[] =>
  Array.from({ length: 9 }, (_, i) => ({ id: `m${i}`, started: i <= finished, finished: i < finished }));
const ownWork = "只改一件事：先給句框，逐步撤除。預期證據：無提示介紹。";
const report: PracticeFields = {
  taught_on: "2027-01-05",
  followed: "adjusted",
  students: "28",
  attempted: "20",
  correct: "9",
  evidence: "學生能自己開口介紹，卡在轉折句",
  compared: "partly",
};
const reflection: PracticeFields = { happened: "多數能獨立介紹", surprised: "轉折句比預期難", change: "先練轉折句框" };
const at = (day: number) => new Date(Date.UTC(2027, 0, day, 1));
const reload = (portfolio: Portfolio) => parsePortfolio(JSON.stringify(portfolio));

test("D-15: M0 to M8 to practice to portfolio walks through, and steps cannot be skipped", () => {
  // Not ready until every module is finished and the teacher's own work exists.
  assert.equal(coursePracticeReady(marks(8), ownWork), false);
  assert.equal(coursePracticeReady(marks(9), "  "), false);
  assert.equal(coursePracticeReady(marks(9), ownWork), true);
  assert.equal(coursePracticeState(undefined, marks(0), ""), "learning");
  assert.equal(coursePracticeState(undefined, marks(9), ""), "content-done");
  assert.equal(coursePracticeState(undefined, marks(9), ownWork), "plan-done");

  const ready = coursePracticeReady(marks(9), ownWork);
  // No day before ready, and no impossible day.
  assert.equal(startCoursePractice(emptyPortfolio, "backward-design", false, "2027-01-05"), emptyPortfolio);
  assert.equal(startCoursePractice(emptyPortfolio, "backward-design", ready, "2027-02-30"), emptyPortfolio);

  const waiting = startCoursePractice(emptyPortfolio, "backward-design", ready, "2027-01-05", at(3));
  const state = (portfolio: Portfolio) =>
    coursePracticeState(portfolio.coursePractice["backward-design"], marks(9), ownWork);
  assert.equal(state(waiting), "waiting");

  // Reflection cannot be handed in before the report.
  const early = changeCoursePracticePart(waiting, "backward-design", "reflection", reflection);
  assert.equal(state(saveCoursePracticePart(early, "backward-design", "reflection", "2027-01-06", ready, at(6))), "waiting");
  // An incomplete report is refused; a complete one is saved.
  const partial = changeCoursePracticePart(waiting, "backward-design", "report", { ...report, evidence: "" });
  assert.equal(state(saveCoursePracticePart(partial, "backward-design", "report", "2027-01-05", ready, at(5))), "waiting");
  const reported = saveCoursePracticePart(
    changeCoursePracticePart(waiting, "backward-design", "report", report),
    "backward-design", "report", "2027-01-05", ready, at(5),
  );
  assert.equal(state(reported), "reported");
  // Not-ready (progress lost) cannot advance a stored cycle either.
  assert.deepEqual(
    saveCoursePracticePart(changeCoursePracticePart(reported, "backward-design", "reflection", reflection),
      "backward-design", "reflection", "2027-01-06", false, at(6)),
    changeCoursePracticePart(reported, "backward-design", "reflection", reflection),
  );
  const reflected = saveCoursePracticePart(
    changeCoursePracticePart(reported, "backward-design", "reflection", reflection),
    "backward-design", "reflection", "2027-01-06", ready, at(6),
  );
  assert.equal(state(reflected), "reflected");

  // Everything survives a reload, and lands on the portfolio timeline.
  assert.deepEqual(reload(reflected), reflected);
  const items = timeline(reflected, {
    practice: practiceText,
    experiment: { names: { topic: "共同實驗", fields: {} } as never, messages: experimentText },
    untitled: "未命名",
    day: (value) => value,
  });
  assert.deepEqual(items.map(({ title }) => title), ["三句話反思", "課堂回報", "選定要試的日期"]);
  assert.ok(items.every(({ about }) => about === practiceText.course.title));

  // Forged stored data cannot skip: a reflection without a report is dropped.
  const forged = structuredClone(reflected);
  forged.coursePractice["backward-design"].report.saved = null;
  assert.equal(
    coursePracticeState(reload(forged).coursePractice["backward-design"], marks(9), ownWork),
    "waiting",
  );
  // Portfolios saved before D-15 still open.
  const old = structuredClone(reflected) as unknown as Record<string, unknown>;
  delete old.coursePractice;
  assert.deepEqual(parsePortfolio(JSON.stringify(old)).coursePractice, {});
});

test("D-15: practice routes are native to each course", () => {
  const taster = loadCourse("teaching-present-perfect");
  assert.equal(hasPractice(bd), true, "full course practices its own unit");
  assert.equal(hasPractice(taster), true, "worksheet course practices its plan");
  assert.deepEqual(practiceParams([taster, bd]), [
    { courseId: "teaching-present-perfect" },
    { courseId: "backward-design" },
  ]);
  // M8 sends the teacher to this course's own practice page, not the taster's.
  assert.deepEqual(unitOf("m8").afterFinish?.at(-1), { practiceCourseId: "backward-design" });
});
