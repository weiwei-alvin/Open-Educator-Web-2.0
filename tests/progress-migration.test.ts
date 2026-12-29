import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CONTENT_VERSION } from "../lib/course/content-version.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import {
  mergeProgress,
  migrateProgress,
  parseProgress,
  storedProgress,
  withActivityIds,
  type Progress,
} from "../lib/course/progress.ts";
import type { Course, Unit } from "../lib/course/types.ts";

// FIX-26: progress carries activity id + contentVersion, and
// migrateProgress upgrades older records without moving the teacher to
// a different activity or losing answers. Gating is closed (open=false)
// in these tests unless stated, so the anti-skip rules also apply.

const unit: Unit<string> = {
  id: "u1",
  label: "U1",
  title: "Unit",
  summary: "",
  status: "open",
  steps: [
    {
      id: "s1",
      title: "One",
      blocks: [
        {
          id: "q1",
          type: "choice",
          prompt: "Pick",
          options: [
            { id: "x", label: "X", feedback: "" },
            { id: "y", label: "Y", feedback: "" },
          ],
        },
      ],
    },
    {
      id: "s2",
      title: "Two",
      blocks: [
        {
          id: "q2",
          type: "choice",
          prompt: "Check",
          answer: "y",
          concept: "c",
          hint: "h",
          explanation: "e",
          options: [
            { id: "x", label: "X", feedback: "" },
            { id: "y", label: "Y", feedback: "" },
          ],
        },
      ],
    },
    {
      id: "s3",
      title: "Three",
      blocks: [{ id: "r1", type: "reflection", prompt: "Write", hint: "" }],
    },
    { id: "s4", title: "Four", blocks: [{ id: "t1", type: "text", body: "Read" }] },
  ],
};

/** Progress as saved before FIX-26: numeric position only, no ids, no version. */
const legacyFixture = {
  step: 2,
  reached: 2,
  choices: { q1: "x", q2: "y" },
  reflections: { r1: "舊版寫下的反思" },
  tries: { q2: ["x", "y"] },
  finished: false,
  savedAt: "2026-12-20T08:00:00.000Z",
};

test("legacy fixture migrates to activity id + contentVersion, answers intact", () => {
  const migrated = migrateProgress(legacyFixture, unit, false);
  assert.equal(migrated.activityId, "s3");
  assert.equal(migrated.reachedActivityId, "s3");
  assert.equal(migrated.step, 2);
  assert.equal(migrated.reached, 2);
  assert.equal(migrated.contentVersion, CONTENT_VERSION);
  assert.deepEqual(migrated.choices, { q1: "x", q2: "y" });
  assert.deepEqual(migrated.reflections, { r1: "舊版寫下的反思" });
  assert.deepEqual(migrated.tries, { q2: ["x", "y"] });
  assert.equal(migrated.savedAt, legacyFixture.savedAt);
  assert.equal(migrated.orphaned, undefined);
  // Idempotent: migrating the migrated record changes nothing.
  assert.deepEqual(migrateProgress(migrated, unit, false), migrated);
  assert.deepEqual(parseProgress(JSON.stringify(legacyFixture), unit, false), migrated);
});

test("inserting and reordering steps does not move the teacher", () => {
  const migrated = migrateProgress(legacyFixture, unit, false);
  // New content: a step inserted at the front, s3 moved before s1/s2.
  // The old numeric step 2 would now land on s1; the activity id must win.
  const reordered: Unit<string> = {
    ...unit,
    steps: [
      { id: "s0-new", title: "New", blocks: [{ id: "t0", type: "text", body: "New" }] },
      unit.steps[2],
      unit.steps[0],
      unit.steps[1],
      unit.steps[3],
    ],
  };
  const moved = migrateProgress(migrated, reordered, false);
  assert.equal(moved.activityId, "s3");
  assert.equal(moved.step, 1);
  assert.equal(reordered.steps[moved.step].id, "s3");
  assert.equal(moved.reachedActivityId, "s3");
  assert.deepEqual(moved.choices, { q1: "x", q2: "y" });
  assert.deepEqual(moved.reflections, { r1: "舊版寫下的反思" });
  assert.deepEqual(moved.tries, { q2: ["x", "y"] });
});

test("answers for removed blocks are preserved as orphaned, then reattach", () => {
  const withRemoved = {
    ...legacyFixture,
    choices: { ...legacyFixture.choices, "gone-choice": "x", "gone-scale:item-1": "3" },
    reflections: { ...legacyFixture.reflections, "gone-reflection": "被移除區塊的寫作" },
    tries: { ...legacyFixture.tries, "gone-check": ["a"] },
    revealed: ["gone-check"],
  };
  const migrated = migrateProgress(withRemoved, unit, false);
  // Not counted as live answers, and not erased.
  assert.equal(migrated.choices["gone-choice"], undefined);
  assert.equal(migrated.reflections["gone-reflection"], undefined);
  assert.deepEqual(migrated.orphaned, {
    choices: { "gone-choice": "x", "gone-scale:item-1": "3" },
    reflections: { "gone-reflection": "被移除區塊的寫作" },
    tries: { "gone-check": ["a"] },
    revealed: ["gone-check"],
  });
  // The blocks come back (renamed back / restored): answers reattach.
  const restored: Unit<string> = {
    ...unit,
    steps: [
      ...unit.steps,
      {
        id: "s5",
        title: "Five",
        blocks: [
          {
            id: "gone-choice",
            type: "choice",
            prompt: "Pick",
            options: [
              { id: "x", label: "X", feedback: "" },
              { id: "y", label: "Y", feedback: "" },
            ],
          },
          { id: "gone-reflection", type: "reflection", prompt: "Write", hint: "" },
        ],
      },
    ],
  };
  const reattached = migrateProgress(migrated, restored, false);
  assert.equal(reattached.choices["gone-choice"], "x");
  assert.equal(reattached.reflections["gone-reflection"], "被移除區塊的寫作");
  assert.deepEqual(reattached.orphaned, {
    choices: { "gone-scale:item-1": "3" },
    tries: { "gone-check": ["a"] },
    revealed: ["gone-check"],
  });
});

test("a removed activity falls back to the numeric cache, answers kept", () => {
  const migrated = migrateProgress(
    { ...legacyFixture, activityId: "s-gone", reachedActivityId: "s-gone", contentVersion: "2026-01-01" },
    unit,
    false,
  );
  assert.equal(migrated.step, 2);
  assert.equal(migrated.activityId, "s3");
  assert.equal(migrated.contentVersion, CONTENT_VERSION);
  assert.deepEqual(migrated.reflections, { r1: "舊版寫下的反思" });
});

test("migration cannot be used to skip unanswered steps", () => {
  const forged = migrateProgress(
    { step: 3, reached: 3, activityId: "s4", reachedActivityId: "s4", choices: {}, reflections: {}, finished: true },
    unit,
    false,
  );
  assert.deepEqual([forged.step, forged.reached, forged.activityId, forged.finished], [0, 0, "s1", false]);
});

test("storedProgress and mergeProgress carry ids, version and orphaned answers", () => {
  const migrated = migrateProgress(
    { ...legacyFixture, reflections: { ...legacyFixture.reflections, "gone-reflection": "寫作" } },
    unit,
    false,
  );
  assert.deepEqual(storedProgress(JSON.stringify(migrated)), migrated);
  const next: Progress = { ...migrated, choices: { q1: "y" }, orphaned: undefined };
  const merged = mergeProgress(migrated, next);
  assert.equal(merged.choices.q1, "y");
  assert.deepEqual(merged.orphaned, { reflections: { "gone-reflection": "寫作" } });
  assert.equal(merged.activityId, "s3");
});

test("withActivityIds stamps the position a save is about to store", () => {
  const stamped = withActivityIds(
    { step: 1, reached: 3, choices: {}, reflections: {}, finished: false },
    unit,
  );
  assert.deepEqual([stamped.activityId, stamped.reachedActivityId, stamped.contentVersion], [
    "s2",
    "s4",
    CONTENT_VERSION,
  ]);
});

test("real legacy progress (backward-design M2) migrates without losing writing", () => {
  const course = localizeCourse(
    JSON.parse(
      readFileSync(new URL("../content/courses/backward-design.json", import.meta.url), "utf8"),
    ) as Course,
    "zh",
  );
  const m2 = course.units[2];
  // Shape saved by the pre-FIX-26 player against the pre-restructure M2.
  const legacy = {
    step: 8,
    reached: 8,
    choices: {},
    reflections: { "m2-output": "舊版寫下的學習成果表", "m2-removed-field": "舊反思" },
    finished: true,
  };
  const migrated = migrateProgress(legacy, m2, false);
  assert.equal(migrated.reflections["m2-output"], "舊版寫下的學習成果表");
  assert.equal(migrated.contentVersion, CONTENT_VERSION);
  assert.equal(migrated.activityId, m2.steps[migrated.step].id);
  assert.equal(migrated.reachedActivityId, m2.steps[migrated.reached].id);
  // m2-removed-field is not in the current content: preserved, not dropped.
  assert.deepEqual(migrated.orphaned?.reflections, { "m2-removed-field": "舊反思" });
  assert.deepEqual(migrateProgress(migrated, m2, false), migrated);
});
