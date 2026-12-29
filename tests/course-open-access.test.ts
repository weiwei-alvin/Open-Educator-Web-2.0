import assert from "node:assert/strict";
import { test } from "node:test";
import { openAccess, openAccessFrom } from "../lib/course/access.ts";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { blockingBlock, emptyProgress, parseProgress, pendingBlock } from "../lib/course/progress.ts";

const [unit] = localizeCourse(loadCourse("teaching-present-perfect"), "zh").units;
const last = unit.steps.length - 1;

test("open access is on by default and only 0/false switch it off", () => {
  assert.equal(openAccess, true);
  assert.equal(openAccessFrom(undefined), true);
  assert.equal(openAccessFrom("1"), true);
  assert.equal(openAccessFrom("0"), false);
  assert.equal(openAccessFrom("false"), false);
});

test("open: position and finished are kept without any answers", () => {
  const saved = { step: last, reached: last, choices: {}, reflections: {}, finished: true };
  const parsed = parseProgress(JSON.stringify(saved), unit, true);
  assert.equal(parsed.step, last);
  assert.equal(parsed.reached, last);
  assert.equal(parsed.finished, true);
});

test("closed: gating still clamps to the first unanswered step", () => {
  const saved = { step: last, reached: last, choices: {}, reflections: {}, finished: true };
  const parsed = parseProgress(JSON.stringify(saved), unit, false);
  assert.equal(parsed.finished, false);
  assert.ok(parsed.reached < last);
  assert.equal(parsed.step, parsed.reached);
});

test("open: answers are still recorded and validated", () => {
  const saved = {
    step: 1, reached: 1, finished: false,
    choices: { learned: "no", bogus: "x" },
    reflections: { "own-alignment": "證據沒有對準" },
  };
  const parsed = parseProgress(JSON.stringify(saved), unit, true);
  assert.equal(parsed.choices.learned, "no");
  assert.equal(parsed.choices.bogus, undefined);
  assert.equal(parsed.reflections["own-alignment"], "證據沒有對準");
});

test("open: no step in either course blocks next/finish when unanswered", () => {
  const courses = [
    localizeCourse(loadCourse("teaching-present-perfect"), "zh"),
    localizeCourse(loadCourse("backward-design"), "zh"),
  ];
  let blockedWhenClosed = 0;
  for (const course of courses) {
    for (const courseUnit of course.units) {
      courseUnit.steps.forEach((_, step) => {
        assert.equal(blockingBlock(courseUnit, step, emptyProgress, true), undefined,
          `${courseUnit.id} step ${step} must not block while open`);
        assert.equal(blockingBlock(courseUnit, step, emptyProgress, false),
          pendingBlock(courseUnit, step, emptyProgress),
          `${courseUnit.id} step ${step} gating must return when closed`);
        if (pendingBlock(courseUnit, step, emptyProgress)) blockedWhenClosed += 1;
      });
    }
  }
  // The closed comparison above is only meaningful if gating really bites.
  assert.ok(blockedWhenClosed > 0);
});

test("flag parsing tolerates case and surrounding spaces", () => {
  assert.equal(openAccessFrom(" FALSE "), false);
  assert.equal(openAccessFrom(" 0 "), false);
  assert.equal(openAccessFrom(""), true);
});
