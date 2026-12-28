import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { localizeCourse } from "../lib/course/localize.ts";
import { stepMinutesLeft } from "../lib/preferences.ts";
import type { Course, Localized } from "../lib/course/types.ts";
import { validateCourse } from "../lib/course/validate.ts";

const load = (): Course =>
  JSON.parse(readFileSync(new URL("../content/courses/backward-design.json", import.meta.url), "utf8"));

const nineStages = ["scene", "diagnose", "concept", "model", "guided", "independent", "feedback", "transfer", "reflect"];

test("open modules are valid, nine stages each, timed per blueprint", () => {
  const course = load();
  assert.deepEqual(validateCourse(course), []);
  assert.equal(course.reviewStatus, "draft-pilot");
  assert.deepEqual(course.units.map((unit) => unit.id), ["m0", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"]);
  for (const [index, unit] of course.units.entries()) {
    assert.equal(unit.status, "open");
    assert.deepEqual(unit.steps.map((step) => step.id), nineStages);
    assert.equal(unit.steps.reduce((sum, step) => sum + (step.minutes ?? 0), 0), [60, 120, 180, 180, 180, 180, 180, 120, 240][index]);
    // The independent step is where the final-task piece is written and kept locally.
    const independent = unit.steps.find((step) => step.id === "independent");
    assert.ok(independent?.blocks.some((block) => block.type === "reflection"));
  }
});

test("case figures stay as decided and both languages stand alone", () => {
  const texts: Localized[] = [];
  const walk = (value: unknown) => {
    if (value === null || typeof value !== "object") return;
    if ("zh" in value) texts.push(value as Localized);
    else Object.values(value).forEach(walk);
  };
  walk(load());
  for (const { zh, en } of texts) {
    assert.ok(en?.trim(), `missing English for ${zh}`);
    assert.doesNotMatch(zh, /[A-Za-z]{2,}/, `English in Chinese text: ${zh}`);
    assert.doesNotMatch(en ?? "", /[　-鿿＀-￯]/, `Chinese in English text: ${en}`);
    assert.doesNotMatch(zh, /你(?!們)/, `teacher addressed as 你: ${zh}`);
  }
  const zh = JSON.stringify(localizeCourse(load(), "zh"));
  for (const figure of ["24/28", "32%", "9/28"]) assert.ok(zh.includes(figure), figure);
});

test("remaining minutes use each step's own estimate", () => {
  assert.equal(stepMinutesLeft([5, 5, 10], 1), 15);
  assert.equal(stepMinutesLeft([5, undefined, 10], 0), null);
  assert.equal(stepMinutesLeft([5, 5], 2), 0);
});
