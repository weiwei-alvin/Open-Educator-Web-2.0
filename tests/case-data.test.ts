import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// FIX-12: case data definitions have one source of truth (unit one of the
// present-perfect micro course). 24/28 = multiple choice correct;
// 9/28 = tried the form in free writing; 32% = of those attempts, correct.
// Any other phrasing of these numbers is definition drift.
const files = [
  "content/courses/teaching-present-perfect.json",
  "content/courses/backward-design.json",
];
const text = files.map((f) => readFileSync(f, "utf8")).join("\n");

test("case numbers keep unit-one definitions everywhere", () => {
  assert.ok(text.includes("24/28"));
  assert.ok(text.includes("9/28"));
  assert.ok(text.includes("32%"));
  // 32% must never be phrased as share of students/class
  assert.doesNotMatch(text, /32%\s*的學生|32% of (the )?students(?!’ attempts)/);
  // 9/28 must never be phrased as correct answers
  assert.doesNotMatch(text, /9\/28\s*(答對|正確)/);
});
