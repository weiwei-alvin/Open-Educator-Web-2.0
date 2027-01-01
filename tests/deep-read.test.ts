import assert from "node:assert/strict";
import { loadCourse } from "../lib/course/load.ts";
import { test } from "node:test";
import { validateCourse } from "../lib/course/validate.ts";

test("backward design deep-read entries: first batch covers 0.1-0.5 with https links", () => {
  const course = loadCourse("backward-design");
  assert.deepEqual(validateCourse(course), []);
  const steps = course.units.flatMap((unit) => unit.steps);
  assert.equal(steps.length, 62);
  for (const step of steps.slice(0, 5)) {
    const deep = step.blocks.filter((block) => block.type === "deep-read");
    assert.equal(deep.length, 1, `${step.id} should have exactly one deep-read entry`);
    assert.match(deep[0].url, /^https:\/\/doi\.org\//, step.id);
    assert.ok(deep[0].citation.trim(), step.id);
    assert.ok(deep[0].supports.zh.trim() && deep[0].supports.en?.trim(), step.id);
  }
});
