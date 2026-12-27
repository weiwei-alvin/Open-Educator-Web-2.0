import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, parseProgress, type Progress } from "../lib/course/progress.ts";

const file = new URL("../content/courses/teaching-present-perfect.json", import.meta.url);
const unit = localizeCourse(JSON.parse(readFileSync(file, "utf8")), "zh").units[0];
const parse = (saved: unknown) => parseProgress(JSON.stringify(saved), unit);

const done: Progress = {
  step: 4,
  reached: 4,
  choices: { learned: "no", reason: "recognition" },
  reflections: { "own-alignment": "證據沒有對準" },
  finished: true,
};

test("saved progress comes back unchanged", () => {
  assert.deepEqual(parse(done), done);
  const dated = { ...done, finishedAt: "2027-01-04T12:00:00.000Z" };
  assert.deepEqual(parse(dated), dated);
  assert.deepEqual(parse({ ...done, finishedAt: "soon" }), done);
  assert.deepEqual(parse({ ...done, step: 2, finished: false }), { ...done, step: 2, finished: false });
});

test("missing or damaged data starts from the beginning", () => {
  for (const raw of [null, "", "{", "null", "7", '"x"', "[]"]) {
    assert.deepEqual(parseProgress(raw, unit), emptyProgress, String(raw));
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
