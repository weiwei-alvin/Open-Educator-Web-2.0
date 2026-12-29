import assert from "node:assert/strict";
import { test } from "node:test";
import { lintCourse } from "../lib/course/content-lint.ts";
import { courseFiles, courseIds, loadCourse } from "../lib/course/load.ts";
import type { Course } from "../lib/course/types.ts";

// FIX-29: one file per module under 100 KB, and a content lint that blocks
// placeholder text, duplicated feedback, undefined codes and case-data drift.

test("every course file is under 100 KB and both courses lint clean", () => {
  for (const id of courseIds()) {
    for (const file of courseFiles(id)) {
      assert.ok(file.bytes < 100_000, `${file.path} is ${file.bytes} bytes`);
    }
    assert.deepEqual(lintCourse(loadCourse(id)), [], id);
  }
});

const mutated = (change: (course: Course) => void): string[] => {
  const course = structuredClone(loadCourse("teaching-present-perfect"));
  change(course);
  return lintCourse(course);
};

const firstChoice = (course: Course) => {
  for (const unit of course.units)
    for (const step of unit.steps)
      for (const block of step.blocks)
        if (block.type === "choice") return block;
  throw new Error("no choice block");
};

test("lint blocks placeholder text", () => {
  const errors = mutated((course) => {
    course.intro.zh = "這一段待填寫，見英文版。";
  });
  assert.ok(errors.some((error) => error.includes("placeholder")), errors.join("\n"));
});

test("lint blocks duplicated feedback", () => {
  const errors = mutated((course) => {
    const block = firstChoice(course);
    block.options[1].feedback = structuredClone(block.options[0].feedback);
  });
  assert.ok(errors.some((error) => error.includes("duplicated feedback")), errors.join("\n"));
});

test("lint blocks undefined codes", () => {
  const errors = mutated((course) => {
    course.intro.zh = "這一節對照 Z9 的做法。";
  });
  assert.ok(errors.some((error) => error.includes('undefined code "Z9"')), errors.join("\n"));
});

test("lint blocks case-data drift and changed numbers", () => {
  for (const drift of [
    "自由寫作裡只有 32% 的學生用對。",
    "9/28 答對自由寫作。",
    "選擇題 25/28 答對。",
    "嘗試使用的 33% 用對。",
  ]) {
    const errors = mutated((course) => {
      course.intro.zh = drift;
    });
    assert.ok(errors.some((error) => error.includes("case data drift")), `${drift}: ${errors}`);
  }
});

test("lint accepts the locked case wording", () => {
  const errors = mutated((course) => {
    course.intro.zh = "選擇題 24/28 答對，9/28 位嘗試使用超過一次，嘗試使用的 32% 用對。";
  });
  assert.deepEqual(errors, []);
});
