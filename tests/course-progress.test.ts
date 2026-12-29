import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { localizeCourse } from "../lib/course/localize.ts";
import { isCheck } from "../lib/course/types.ts";
import { CONTENT_VERSION } from "../lib/course/content-version.ts";
import { checkState, conceptMarks, emptyProgress, parseProgress, pendingBlock, revealAnswer, tryAnswer, understood, type Progress } from "../lib/course/progress.ts";

const file = new URL("../content/courses/teaching-present-perfect.json", import.meta.url);
const [unit, unit2] = localizeCourse(JSON.parse(readFileSync(file, "utf8")), "zh").units;
// Gating closed: see parse2 below.
const parse = (saved: unknown) => parseProgress(JSON.stringify(saved), unit, false);

const done: Progress = {
  step: 4,
  reached: 4,
  choices: { learned: "no", reason: "recognition" },
  reflections: { "own-alignment": "證據沒有對準" },
  finished: true,
};

test("saved progress comes back unchanged, stamped with activity id and content version", () => {
  // FIX-26: loading migrates the record; answers and position are the
  // same, and the position now also names its activity.
  const stamped = {
    ...done,
    activityId: unit.steps[done.step].id,
    reachedActivityId: unit.steps[done.reached].id,
    contentVersion: CONTENT_VERSION,
  };
  assert.deepEqual(parse(done), stamped);
  const dated = { ...done, finishedAt: "2027-01-04T12:00:00.000Z" };
  assert.deepEqual(parse(dated), { ...stamped, finishedAt: dated.finishedAt });
  assert.deepEqual(parse({ ...done, finishedAt: "soon" }), stamped);
  assert.deepEqual(parse({ ...done, step: 2, finished: false }), {
    ...stamped,
    step: 2,
    activityId: unit.steps[2].id,
    finished: false,
  });
});

test("missing or damaged data starts from the beginning", () => {
  for (const raw of [null, "", "{", "null", "7", '"x"', "[]"]) {
    assert.deepEqual(
      parseProgress(raw, unit),
      { ...emptyProgress, activityId: unit.steps[0].id, reachedActivityId: unit.steps[0].id },
      String(raw),
    );
  }
});

test("unanswered questions cannot be skipped by editing saved data", () => {
  const skipped = parse({ ...done, choices: { learned: "no" } });
  assert.equal(skipped.step, 1);
  assert.equal(skipped.finished, false);
  assert.equal(parse({ ...done, reflections: {} }).finished, false);
});

test("options that no longer exist are dropped", () => {
  assert.deepEqual(parse({ ...done, choices: { learned: "maybe", other: "x" } }).choices, {});
});

const checks = unit2.steps.flatMap(({ blocks }) => blocks.filter(isCheck));
const [first] = checks;
const wrong = first.options.filter(({ id }) => id !== first.answer).map(({ id }) => id);
const answer = (progress: Progress, ...options: string[]) => options.reduce((p, option) => tryAnswer(p, first, option), progress);
// Gating closed here: these tests check the gating logic itself. Open
// access (development period) is covered in course-open-access.test.ts.
const parse2 = (saved: unknown) => parseProgress(JSON.stringify(saved), unit2, false);

test("a check question gives hints before the answer, and cannot be left unanswered", () => {
  const open = (p: Progress) => pendingBlock(unit2, 0, p)?.id;
  assert.equal(open(emptyProgress), first.id);
  const once = answer(emptyProgress, wrong[0]);
  assert.deepEqual(checkState(first, once), { tries: [wrong[0]], solved: false, revealed: false, canReveal: false });
  assert.equal(revealAnswer(once, first), once);
  assert.equal(answer(once, wrong[0]), once);
  const twice = answer(once, wrong[1]);
  assert.equal(checkState(first, twice).canReveal, true);
  assert.equal(open(twice), first.id);
  const shown = revealAnswer(twice, first);
  assert.equal(open(shown), undefined);
  // Once the answer is on screen, choosing it does not count.
  assert.equal(answer(shown, first.answer), shown);
  assert.equal(open(answer(twice, first.answer)), undefined);
});

test("concepts are counted when answered, not when the explanation was opened", () => {
  const result = (p: Progress) => [conceptMarks(unit2, p)[0].result, understood(conceptMarks(unit2, p))];
  assert.deepEqual(result(emptyProgress), [null, 0]);
  assert.deepEqual(result(answer(emptyProgress, first.answer)), ["first", 1]);
  assert.deepEqual(result(answer(emptyProgress, wrong[0], first.answer)), ["hinted", 1]);
  assert.deepEqual(result(revealAnswer(answer(emptyProgress, wrong[0], wrong[1]), first)), ["shown", 0]);
  const all = checks.reduce((p, check) => tryAnswer(p, check, check.answer), emptyProgress);
  assert.equal(understood(conceptMarks(unit2, all)), checks.length);
  // Unit 1 asks for judgements, so there is nothing to count.
  assert.deepEqual(conceptMarks(unit, done), []);
});

test("answers survive a reload, and edited data cannot pass a question", () => {
  const shown = revealAnswer(answer(emptyProgress, wrong[0], wrong[1]), first);
  for (const p of [answer(emptyProgress, wrong[0]), answer(emptyProgress, wrong[0], first.answer), shown]) {
    assert.deepEqual(parse2(p), {
      ...p,
      activityId: unit2.steps[0].id,
      reachedActivityId: unit2.steps[0].id,
    });
  }
  assert.deepEqual(parse2({ tries: { [first.id]: [wrong[0], wrong[0], "x", 3, first.answer, wrong[1]] } }).tries, { [first.id]: [wrong[0], first.answer] });
  for (const forged of [
    { choices: { [first.id]: first.answer } },
    { revealed: [first.id] },
    { tries: { [first.id]: [wrong[0]] }, revealed: [first.id] },
    { tries: "x", revealed: 3 },
    { tries: { [first.id]: first.answer } },
  ]) {
    const p = parse2({ step: 5, reached: 5, finished: true, ...forged });
    assert.deepEqual([p.reached, p.finished], [0, false], JSON.stringify(forged));
  }
});
