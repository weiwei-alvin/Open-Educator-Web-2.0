import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, type Progress } from "../lib/course/progress.ts";
import type { Course } from "../lib/course/types.ts";
import { flagshipState } from "../lib/learning/flagship.ts";

const authored = JSON.parse(
  readFileSync(new URL("../content/courses/backward-design.json", import.meta.url), "utf8"),
) as Course;
const course = localizeCourse(authored, "zh");
const done = (reflections: Record<string, string> = {}): Progress => ({
  ...emptyProgress,
  finished: true,
  finishedAt: "2026-12-29T09:00:00.000Z",
  reflections,
});

test("catalog registers backward-design without displacing the micro-course", () => {
  const catalog = readFileSync(new URL("../lib/course/catalog.ts", import.meta.url), "utf8");
  assert.match(catalog, /backward-design\.json/);
  assert.match(catalog, /courses = \[teachingPresentPerfect, backwardDesign\]/);
  assert.equal(authored.id, "backward-design");
  assert.deepEqual(
    course.units.filter(({ status }) => status === "open").map(({ id }) => id),
    ["m0", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"],
  );
});

test("nothing started: M0-M8 all not-started, next is M0, no works written", () => {
  const state = flagshipState(course, {});
  assert.equal(state.started, false);
  assert.equal(state.done, 0);
  assert.equal(state.total, 9);
  assert.equal(state.next?.unit.id, "m0");
  assert.equal(state.worksWritten, 0);
  assert.ok(state.modules.every(({ status }) => status === "not-started"));
});

test("finishing M0 is reflected at once: done count, next module, capstone work", () => {
  const before = flagshipState(course, {});
  const after = flagshipState(course, { m0: done({ "m0-original-plan": "我原本的單元設計" }) });
  assert.equal(before.done, 0);
  assert.equal(after.done, 1);
  assert.equal(after.started, true);
  assert.equal(after.modules[0].status, "done");
  assert.equal(after.modules[0].written, 1);
  assert.equal(after.next?.unit.id, "m1");
  const piece = after.works.find(({ id }) => id === "original-analysis");
  assert.equal(piece?.status, "draft");
  assert.match(piece?.text ?? "", /我原本的單元設計/);
  assert.equal(after.worksWritten, 1);
});

test("a module with writing but not finished shows as started with its step", () => {
  const state = flagshipState(course, {
    m3: { ...emptyProgress, step: 2, reached: 2, reflections: { "m3-output": "草稿" } },
  });
  const m3 = state.modules.find(({ unit }) => unit.id === "m3");
  assert.equal(m3?.status, "started");
  assert.equal(m3?.step, 2);
  assert.equal(m3?.written, 1);
  assert.equal(state.done, 0);
});

test("all nine done: no next module", () => {
  const progress = Object.fromEntries(course.units.map(({ id }) => [id, done()]));
  const state = flagshipState(course, progress);
  assert.equal(state.done, 9);
  assert.equal(state.next, null);
});
