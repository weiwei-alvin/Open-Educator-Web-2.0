import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import {
  emptyProgress,
  migrateProgress,
  rubricMark,
  withRubricMark,
} from "../lib/course/progress.ts";
import { test } from "node:test";
import { validateCourse } from "../lib/course/validate.ts";
import type { Course } from "../lib/course/types.ts";

const load = (): Course =>
  loadCourse("backward-design");

const DEDUPED = ["m3", "m4", "m5", "m6", "m7"];

test("SOP v2.0 (supersedes FIX-13 block cap): every M3-M7 section carries the teaching four-piece set on the package trunk", () => {
  const course = load();
  assert.deepEqual(validateCourse(course), []);
  for (const unit of course.units.filter((u) => DEDUPED.includes(u.id))) {
    unit.steps.forEach((step, index) => {
      const ids = step.blocks.map((block) => block.id);
      // SOP v2.0 four-piece set (scene, core instruction, worked example,
      // compare) replaces the FIX-13 seven-block cap: sections now run
      // 9-22 blocks, each with at least one compare contrast.
      assert.ok(step.blocks.length >= 8, `${unit.id} ${step.id} has ${step.blocks.length} blocks`);
      // Contrast may be presented as a compare table or, in M3, as a
      // version-switch / subject-switch card carrying the same rows.
      assert.ok(
        step.blocks.some((block) => ["compare", "version-task", "subject-case"].includes(block.type)),
        `${step.id} compare`,
      );
      // Section goal, one check question, one practical reflection.
      assert.equal(ids.filter((id) => id.startsWith(`${unit.id}-obj-`)).length, 1, `${step.id} obj`);
      assert.equal(ids.filter((id) => id.startsWith(`${unit.id}-check-`)).length, 1, `${step.id} check`);
      // One focused task per section; final M3-M5 sections fold it into
      // the module output field (SOP single-task rule).
      const taskIds = ids.filter((id) => id.startsWith(`${unit.id}-task-`) || id === `${unit.id}-output`);
      assert.ok(taskIds.length >= 1, `${step.id} task`);
      const task = step.blocks.find((block) => block.id.startsWith(`${unit.id}-task-`) || block.id === `${unit.id}-output`);
      assert.equal(task?.type, "reflection", `${step.id} task type`);
      // Package trunk: demo/judge/answer always; pkg-task except the final
      // section, whose pkg-task text is merged into the goal block.
      for (const part of ["demo", "judge", "answer"]) {
        assert.ok(
          ids.some((id) => id.startsWith(`${unit.id}-pkg-`) && id.endsWith(`-${part}`)),
          `${step.id} pkg-${part}`,
        );
      }
      const isFinal = index === unit.steps.length - 1;
      if (isFinal) {
        // Old answer ids survive: the module output piece stays beside the task.
        assert.ok(ids.includes(`${unit.id}-output`), `${step.id} output`);
        const obj = step.blocks.find((block) => block.id.startsWith(`${unit.id}-obj-`));
        assert.ok(obj?.type === "text" && obj.body?.zh.includes("本節任務"), `${step.id} merged pkg-task`);
        assert.ok(obj?.type === "text" && obj.body?.en?.includes("Your task"), `${step.id} merged pkg-task en`);
      } else {
        assert.ok(
          ids.some((id) => id.startsWith(`${unit.id}-pkg-`) && id.endsWith("-task")),
          `${step.id} pkg-task`,
        );
      }
      // Redundant pre-package layers are gone.
      for (const gone of ["-concept-", "-example-", "-selfcheck-"]) {
        assert.ok(!ids.some((id) => id.includes(gone)), `${step.id} still has ${gone}`);
      }
      for (const gone of ["scene-text", "diagnose-text", "diagnose-check", "concept-text", "concept-method", "model-compare", "model-note", "guided-text", "guided-choice", "feedback-text", "transfer-text"]) {
        assert.ok(!ids.includes(gone), `${step.id} still has ${gone}`);
      }
    });
  }
});


test("FIX-15: no three-cell self-check multi remains; rubric check merged into each practical task", () => {
  const course = load();
  let merged = 0;
  for (const unit of course.units.slice(2)) {
    for (const step of unit.steps) {
      assert.ok(
        !step.blocks.some((block) => block.id.includes("-selfcheck-")),
        `${unit.id} ${step.id} selfcheck`,
      );
      const task =
        step.blocks.find(
          (block) => block.id.startsWith(`${unit.id}-task-`) && block.type === "reflection",
        ) ??
        step.blocks.find(
          (block) => block.id === `${unit.id}-output` && block.type === "reflection",
        );
      if (task?.type !== "reflection") assert.fail(`${unit.id} ${step.id} task`);
      assert.match(task.hint.zh, /規準對照（自評，不是正式評閱）/, `${task.id} rubric zh`);
      assert.match(task.hint.zh, /做到／還沒做到/, `${task.id} done/not-yet zh`);
      assert.match(task.hint.en ?? "", /Rubric check \(self-assessment, not formal marking\)/, `${task.id} rubric en`);
      assert.match(task.hint.en ?? "", /done or not yet done/, `${task.id} done/not-yet en`);
      merged += 1;
    }
  }
  // M2-M8 sections: 7+7+7+7+8+7+8 = 51, one merged rubric check per deleted self-check.
  assert.equal(merged, 51);
});

test("FIX-13: the illustrative-data disclaimer appears once per M3-M7 module, figures kept", () => {
  const course = load();
  for (const unit of course.units.filter((u) => DEDUPED.includes(u.id))) {
    const zh = JSON.stringify(unit, (key, value) => (key === "en" ? undefined : value));
    const en = JSON.stringify(unit, (key, value) => (key === "zh" ? undefined : value));
    assert.equal(zh.split("示範彙總資料，不是真實班級紀錄").length - 1, 1, `${unit.id} disclaimer zh`);
    assert.equal(
      en.split("illustrative aggregate data, not records of a real class").length - 1,
      1,
      `${unit.id} disclaimer en`,
    );
  }
  const zh = JSON.stringify(course, (key, value) => (key === "en" ? undefined : value));
  for (const figure of ["24/28", "9/28", "32%"]) assert.ok(zh.includes(figure), figure);
});

test("FIX-15: validateCourse rejects a feedback sentence repeated more than 3 times", () => {
  const course = load();
  assert.deepEqual(validateCourse(course), []);
  const broken = structuredClone(course);
  let changed = 0;
  for (const unit of broken.units) {
    for (const step of unit.steps) {
      for (const block of step.blocks) {
        if (block.type === "choice" && changed < 4) {
          block.options[0].feedback = { zh: "同一句回饋重複出現。", en: "The same feedback, repeated." };
          changed += 1;
        }
      }
    }
  }
  assert.equal(changed, 4);
  const errors = validateCourse(broken);
  assert.ok(errors.some((error) => error.includes("repeated feedback (zh) 4 times")), errors.join("\n"));
  assert.ok(errors.some((error) => error.includes("repeated feedback (en) 4 times")), errors.join("\n"));
});

test("FIX-15: rubric 做到/還沒做到 mark saves to progress and survives migration", () => {
  const unit = localizeCourse(load(), "zh").units.find((u) => u.id === "m3");
  assert.ok(unit);
  const task = unit.steps.flatMap((step) => step.blocks).find((block) => block.id.startsWith("m3-task-"));
  assert.ok(task);
  const marked = withRubricMark({ ...emptyProgress, choices: {}, reflections: {} }, task.id, "not-yet");
  assert.equal(rubricMark(marked, task.id), "not-yet");
  // Round-trip through storage shape + migration against current content.
  const restored = migrateProgress(JSON.parse(JSON.stringify(marked)), unit, false);
  assert.equal(rubricMark(restored, task.id), "not-yet");
  const done = migrateProgress(withRubricMark(restored, task.id, "done"), unit, false);
  assert.equal(rubricMark(done, task.id), "done");
  // A forged mark value is dropped, not kept.
  const forged = migrateProgress(
    { ...marked, choices: { [`${task.id}:rubric`]: "great" } },
    unit,
    false,
  );
  assert.equal(rubricMark(forged, task.id), undefined);
});

test("FIX-15: one not-AI-generated note per section; minutes labelled planned estimate", () => {
  const player = readFileSync(new URL("../components/course/UnitPlayer.tsx", import.meta.url), "utf8");
  // The two notes are alternatives in one conditional, never both rendered.
  assert.match(player, /some\(isCheck\) \?[\s\S]*?m\.tutor\.note[\s\S]*?: step\.blocks\.some/);
  assert.equal(player.split("m.feedbackNote").length - 1, 1);
  assert.equal(player.split("m.tutor.note").length - 1, 1);
  const zh = readFileSync(new URL("../messages/zh/course.ts", import.meta.url), "utf8");
  const en = readFileSync(new URL("../messages/en/course.ts", import.meta.url), "utf8");
  assert.match(zh, /minutesLeft:.*規劃值/);
  assert.match(zh, /stepMinutes:.*規劃值/);
  assert.match(en, /minutesLeft:.*planned estimate/);
  assert.match(en, /stepMinutes:.*planned estimate/);
});
