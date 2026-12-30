import assert from "node:assert/strict";
import { loadCourse } from "../lib/course/load.ts";
import { test } from "node:test";
import {
  backupConflicts,
  buildCapstone,
  capstoneMarkdown,
  capstoneRubric,
  freezeSnapshot,
  makeBackup,
  parseBackup,
} from "../lib/course/capstone.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, parseProgress, type Progress } from "../lib/course/progress.ts";
import type { Course } from "../lib/course/types.ts";
import { validateCourse } from "../lib/course/validate.ts";

const load = (): Course =>
  loadCourse("backward-design");

test("62 sections: counts 5/6/7/7/7/7/8/7/8, stable ids, minutes per module", () => {
  const course = load();
  assert.deepEqual(validateCourse(course), []);
  assert.deepEqual(course.units.map((unit) => unit.steps.length), [5, 6, 7, 7, 7, 7, 8, 7, 8]);
  assert.equal(course.units.reduce((sum, unit) => sum + unit.steps.length, 0), 62);
  assert.deepEqual(
    course.units.map((unit) => unit.steps.reduce((sum, step) => sum + (step.minutes ?? 0), 0)),
    [60, 120, 180, 180, 180, 180, 180, 120, 240],
  );
  for (const unit of course.units) {
    const ids = unit.steps.map((step) => step.id);
    assert.equal(new Set(ids).size, ids.length, unit.id);
    for (const step of unit.steps) assert.match(step.id, /^s\d+$/, step.id);
  }
});

test("every M2-M8 section has goal, check and task; M2/M8 keep concept/example, M3-M7 keep the package trunk", () => {
  const course = load();
  for (const unit of course.units.slice(2)) {
    for (const step of unit.steps) {
      const ids = step.blocks.map((block) => block.id);
      // FIX-15: the 51 three-cell self-check multi blocks are gone everywhere;
      // the rubric check now lives in the practical task's hint.
      assert.ok(!ids.some((id) => id.includes("-selfcheck-")), `${unit.id} ${step.id} selfcheck`);
      const kinds =
        unit.id === "m2" || unit.id === "m8"
          ? ["obj", "concept", "example", "check", "task"]
          : ["obj", "check", "task"];
      for (const kind of kinds) {
        // SOP single-task rule: final M3-M5 sections fold the task into
        // the module output field instead of a separate task block.
        const ok =
          ids.some((id) => id.startsWith(`${unit.id}-${kind}-`)) ||
          (kind === "task" && ids.includes(`${unit.id}-output`));
        assert.ok(ok, `${unit.id} ${step.id} ${kind}`);
      }
      if (kinds.length === 3) {
        // FIX-13: M3-M7 sections run on the material package (demo/judge/answer,
        // plus pkg-task except in the final section, where its text is merged
        // into the goal block so every old answer id survives).
        for (const part of ["demo", "judge", "answer"]) {
          assert.ok(
            ids.some((id) => id.startsWith(`${unit.id}-pkg-`) && id.endsWith(`-${part}`)),
            `${unit.id} ${step.id} pkg-${part}`,
          );
        }
      }
      const check = step.blocks.find((block) => block.id.startsWith(`${unit.id}-check-`));
      assert.ok(check?.type === "choice" && check.answer && check.explanation, `${unit.id} ${step.id}`);
    }
  }
});

test("M1 demo module: 10 concept checks, 12 stage cards, 5 detective, interview case, rubric", () => {
  const m1 = load().units[1];
  const blocks = m1.steps.flatMap((step) => step.blocks);
  assert.equal(blocks.filter((block) => /^m1-concept-\d+$/.test(block.id)).length, 10);
  assert.equal(blocks.filter((block) => block.id.startsWith("m1-detective-")).length, 5);
  const cards = blocks.find((block) => block.id === "m1-stage-cards");
  assert.ok(cards?.type === "sort" && cards.items.length === 12);
  for (const id of ["m1-interview-case", "m1-interview-judge", "m1-interview-task", "m1-rubric-levels"]) {
    assert.ok(blocks.some((block) => block.id === id), id);
  }
});

test("old progress survives the restructure; new sections are not pre-completed", () => {
  const unit = localizeCourse(load(), "zh").units[2]; // M2, restructured
  const old: Progress = {
    ...emptyProgress,
    step: 8,
    reached: 8,
    finished: true,
    reflections: { "m2-output": "舊版寫下的學習成果表", "m2-reflect": "舊反思" },
  };
  // Gating closed: with open access on, finished would be kept as recorded.
  const restored = parseProgress(JSON.stringify(old), unit, false);
  assert.equal(restored.reflections["m2-output"], "舊版寫下的學習成果表");
  assert.equal(restored.finished, false); // new section tasks are still pending
  const again = parseProgress(JSON.stringify(restored), unit, false);
  assert.deepEqual(again.reflections, restored.reflections); // idempotent
});

test("capstone gathers ten pieces, names missing ones, exports and backs up", () => {
  const byUnit: Record<string, Progress> = {
    m0: { ...emptyProgress, reflections: { "m0-original-plan": "原始教案" } },
    m2: { ...emptyProgress, reflections: { "m2-task-2-7": "成果表" } },
  };
  const pieces = buildCapstone(byUnit);
  assert.equal(pieces.length, 10);
  assert.equal(pieces[0].status, "draft");
  assert.equal(pieces[1].status, "draft");
  assert.equal(pieces[9].status, "missing");
  assert.equal(capstoneRubric.reduce((sum, item) => sum + item.weight, 0), 100);
  const md = capstoneMarkdown(pieces, { "original-analysis": "原案" }, "尚未完成");
  assert.ok(md.includes("原始教案") && md.includes("尚未完成"));
  const backup = makeBackup(byUnit);
  assert.deepEqual(parseBackup(JSON.stringify(backup)), backup);
  assert.equal(parseBackup("{}"), null);
  assert.deepEqual(backupConflicts(byUnit, backup), ["m0", "m2"]);
  assert.deepEqual(backupConflicts({}, backup), []);
});

test("M0 snapshot is never overwritten; a broken course fails validation", () => {
  assert.equal(freezeSnapshot("原始快照", "後來改的"), "原始快照");
  assert.equal(freezeSnapshot(null, "第一次"), "第一次");
  const broken = load();
  const m2 = broken.units[2];
  m2.steps = m2.steps.slice(0, 3); // deliberately missing sections
  assert.notDeepEqual(m2.steps.length, 7);
  const badAnswer = load();
  const check = badAnswer.units[2].steps[0].blocks.find((block) => block.type === "choice" && block.answer);
  assert.ok(check?.type === "choice");
  check.answer = "no-such-option";
  assert.ok(validateCourse(badAnswer).length > 0);
});
