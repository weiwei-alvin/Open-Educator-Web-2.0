import assert from "node:assert/strict";
import { test } from "node:test";
import { distributeMinutes, splitExtended, stepWeight } from "../lib/course/cognitive-load.ts";
import { loadCourse } from "../lib/course/load.ts";

test("D-14: long text folds into extended reading, short text stays whole", () => {
  const paragraph = "教".repeat(300);
  const { core, extended } = splitExtended([paragraph, paragraph, paragraph, paragraph].join("\n\n"));
  assert.ok(core.length >= 1 && extended.length >= 1);
  assert.equal(core.length + extended.length, 4);
  assert.deepEqual(splitExtended("短段落。"), { core: ["短段落。"], extended: [] });
  assert.deepEqual(splitExtended(undefined), { core: [], extended: [] });
});

test("D-14: minutes follow content weight and keep module totals", () => {
  assert.deepEqual(distributeMinutes([1, 1, 2], 60), [15, 15, 30]);
  const course = loadCourse("backward-design");
  const totals = [60, 120, 180, 180, 180, 180, 180, 120, 240];
  for (const [index, unit] of course.units.entries()) {
    assert.equal(unit.steps.reduce((sum, step) => sum + (step.minutes ?? 0), 0), totals[index], unit.id);
    const expected = distributeMinutes(unit.steps.map((step) => stepWeight(step.blocks)), totals[index]);
    assert.deepEqual(unit.steps.map((step) => step.minutes), expected, unit.id);
  }
  // The heaviest sections (3.1 demo, M8 capstone) now carry the most minutes.
  const m3 = course.units[3].steps;
  assert.equal(Math.max(...m3.map((step) => step.minutes ?? 0)), m3[0].minutes);
});
