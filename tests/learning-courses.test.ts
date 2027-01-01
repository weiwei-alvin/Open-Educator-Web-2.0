import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, type Progress } from "../lib/course/progress.ts";
import type { Course, Unit } from "../lib/course/types.ts";
import {
  courseModules,
  courseOverview,
  dimensions,
  modulesOf,
  suggestions,
  type Learning,
} from "../lib/learning/engine.ts";
import { flagshipEntry } from "../lib/learning/flagship.ts";
import { emptyPortfolio } from "../lib/portfolio/record.ts";

/**
 * D-23: My Learning takes courses as data. The fixture below is a third
 * course that exists only in this test — the engine needed no change to
 * count it, list its modules, or leave the micro course's tasks alone.
 */
const unit = (id: string, status: Unit<string>["status"] = "open"): Unit<string> => ({
  id,
  label: id.toUpperCase(),
  title: `單元 ${id}`,
  summary: "",
  status,
  steps: [{ id: `${id}-step-1`, title: "", blocks: [] }],
});

const fixtureCourse: Course<string> = {
  id: "fixture-third-course",
  discipline: "fixture",
  reviewStatus: "draft-pilot",
  title: "第三門課（測試用）",
  intro: "",
  units: [unit("f1"), unit("f2"), unit("f3", "coming-soon")],
};

const micro = localizeCourse(loadCourse("teaching-present-perfect"), "zh");
const flagship = localizeCourse(loadCourse("backward-design"), "zh");

const done: Progress = { ...emptyProgress, finished: true, finishedAt: "2027-01-03T09:00:00.000Z" };
const writing: Progress = { ...emptyProgress, step: 0, reached: 1, reflections: { note: "寫到一半" } };

const learning: Learning = {
  courses: [
    { course: micro, progress: { "unit-1": emptyProgress }, kind: "micro" },
    flagshipEntry(flagship, { m0: done }),
    { course: fixtureCourse, progress: { f1: done, f2: writing }, kind: "modules" },
  ],
  portfolio: emptyPortfolio,
  examples: {},
  rounds: [],
  today: "2027-01-05",
  roundToday: "2027-01-05",
};

test("a third course is counted and listed with no engine change", () => {
  const modules = modulesOf(learning, "fixture-third-course");
  assert.ok(modules);
  assert.deepEqual(
    modules.modules.map(({ unit: item, status }) => `${item.id}:${status}`),
    ["f1:done", "f2:started"],
  );
  assert.equal(modules.done, 1);
  assert.equal(modules.total, 2);
  assert.equal(modules.next?.unit.id, "f2");
  assert.equal(modules.started, true);
  // No capstone declared, none invented.
  assert.deepEqual(modules.works, []);
  assert.equal(modules.worksWritten, 0);

  const overview = courseOverview(learning, "fixture-third-course");
  assert.deepEqual(
    overview.units.map(({ unit: item, status }) => `${item.id}:${status}`),
    ["f1:done", "f2:started", "f3:coming-soon"],
  );
  assert.deepEqual(overview.plans, []);

  const counts = dimensions(learning, "fixture-third-course");
  assert.equal(counts.learning.done, 1);
  assert.equal(counts.learning.open, 2);
  assert.deepEqual(
    counts.learning.coming.map(({ id }) => id),
    ["f3"],
  );
});

test("the flagship course runs through the same modules rules", () => {
  const modules = modulesOf(learning, flagship.id);
  assert.ok(modules);
  assert.equal(modules.total, 9);
  assert.equal(modules.done, 1);
  assert.equal(modules.next?.unit.id, "m1");
  assert.equal(modules.works.length, 10);
  // courseModules on the entry directly agrees with the by-id lookup.
  assert.deepEqual(courseModules(learning.courses[1]), modules);
});

test("adding courses does not move the micro course's own tasks", () => {
  const microOnly: Learning = { ...learning, courses: [learning.courses[0]] };
  assert.deepEqual(suggestions(learning), suggestions(microOnly));
  assert.deepEqual(courseOverview(learning), courseOverview(microOnly));
  assert.deepEqual(dimensions(learning), dimensions(microOnly));
  assert.equal(modulesOf(learning, "no-such-course"), undefined);
});
