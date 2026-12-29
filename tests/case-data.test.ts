import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { courseFiles } from "../lib/course/load.ts";

// FIX-12: case data definitions have one source of truth (unit one of the
// present-perfect micro course). 24/28 = multiple choice correct;
// 9/28 = students who tried using the form more than once in free writing;
// 32% = of the attempts made, the share that were correct.
// Any other phrasing of these numbers is definition drift.
const text = ["teaching-present-perfect", "backward-design"]
  .flatMap((id) => courseFiles(id))
  .map(({ path }) => readFileSync(path, "utf8"))
  .join("\n");

test("case numbers keep unit-one definitions everywhere", () => {
  assert.ok(text.includes("24/28"));
  assert.ok(text.includes("9/28"));
  assert.ok(text.includes("32%"));
  // 32% must never be phrased as share of students/class
  assert.doesNotMatch(text, /32%\s*的學生|32% of (the )?students(?!’ attempts)/);
  // 9/28 must never be phrased as correct answers
  assert.doesNotMatch(text, /9\/28\s*(答對|正確)/);
  // drift phrasings Claude flagged: attempted writing / bare accurate use
  assert.doesNotMatch(text, /9\/28\s*(位)?\s*(嘗試寫作|嘗試(?!使用超過一次))|嘗試寫作|attempting free writing|trying free writing|tried writing/);
  assert.doesNotMatch(text, /正確使用率 32%|正確使用只有 32%|正確率 32%|32% accurate use|32% accuracy/);
  assert.ok(text.includes("嘗試使用超過一次"));
});
