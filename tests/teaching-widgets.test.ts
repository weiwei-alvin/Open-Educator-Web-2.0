import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { migrateProgress } from "../lib/course/progress.ts";
import { validateCourse } from "../lib/course/validate.ts";

const course = loadCourse("backward-design");
const m3 = course.units.find((unit) => unit.id === "m3")!;
const step = (id: string) => m3.steps.find((item) => item.id === id)!;
const types = (id: string) => step(id).blocks.map((block) => block.type);

test("teaching widgets: M3 arrangement, 3.1 five widgets and no video", () => {
  assert.deepEqual(validateCourse(course), []);
  const s31 = types("s31");
  for (const type of ["annotated-answer", "dot-plot", "subject-case", "version-task", "editable-worksheet"]) {
    assert.ok(s31.includes(type), `3.1 has ${type}`);
  }
  assert.ok(!JSON.stringify(course).includes('"kind": "video"'), "no video media");
  const teaching = readFileSync(new URL("../components/course/teaching.tsx", import.meta.url), "utf8");
  assert.ok(!teaching.includes("VideoPlayer"), "video component removed");
  for (const name of ["RichTextBlock", "KnowledgeCard", "FlipCards", "Dialogue", "FoldBlock", "StepReveal", "Timeline", "InlineQuiz", "AudioPlayer", "HotspotImage", "AnnotatedAnswerSheet", "VersionTaskCard", "EditableWorksheet", "DotPlot", "SubjectCaseCard"]) {
    assert.ok(teaching.includes(`function ${name}`) || teaching.includes(`as ${name}`), `library has ${name}`);
  }
});

test("teaching widgets: 3.1 mobile first screen order is goal, opening question, Xiaoyu answer", () => {
  const first = step("s31").blocks.slice(0, 3);
  assert.deepEqual(first.map((block) => block.id), ["m3-obj-3-1", "m3-s31-warmup", "m3-s31-case"]);
  assert.equal(first[0].type === "text" && first[0].variant, "goal");
  assert.equal(first[2].type, "annotated-answer");
});

test("teaching widgets: 28-person dot plot keeps case definitions", () => {
  const dot = step("s31").blocks.find((block) => block.type === "dot-plot");
  assert.ok(dot?.type === "dot-plot");
  assert.equal(dot.total, 28);
  assert.deepEqual(dot.series.map((item) => item.count), [24, 9]);
  assert.match(dot.series[1].note!.zh, /32% 是嘗試次數的比例，不是學生比例/);
});

test("teaching widgets: 3.2-3.7 each carry a main widget plus generic widgets", () => {
  const mains: Record<string, string> = {
    s32: "flip-card",
    s33: "version-task",
    s34: "editable-worksheet",
    s35: "version-task",
    s36: "timeline",
    s37: "annotated-answer",
  };
  for (const [id, main] of Object.entries(mains)) {
    const found = types(id);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("choice"), `${id} inline question`);
    assert.ok(found.includes("reflection"), `${id} writing`);
  }
});

test("teaching widgets: M0 sections each carry a main widget plus generic widgets", () => {
  const m0 = course.units.find((unit) => unit.id === "m0")!;
  const mains: Record<string, string> = {
    s01: "annotated-answer",
    s02: "flip-card",
    s03: "editable-worksheet",
    s04: "version-task",
    s05: "annotated-answer",
  };
  for (const [id, main] of Object.entries(mains)) {
    const found = m0.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
  }
});

test("teaching widgets: M1 first five sections each carry a main widget plus generic widgets", () => {
  const m1 = course.units.find((unit) => unit.id === "m1")!;
  const mains: Record<string, string> = {
    s11: "editable-worksheet",
    s12: "annotated-answer",
    s13: "version-task",
    s14: "timeline",
    s15: "editable-worksheet",
  };
  for (const [id, main] of Object.entries(mains)) {
    const found = m1.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
  }
});

test("teaching widgets: M5 first five sections each carry a main widget plus generic widgets", () => {
  const m5 = course.units.find((unit) => unit.id === "m5")!;
  const mains: Record<string, string> = {
    s51: "flip-card",
    s52: "editable-worksheet",
    s53: "timeline",
    s54: "dialogue",
    s55: "annotated-answer",
  };
  for (const [id, main] of Object.entries(mains)) {
    const found = m5.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
  }
});

test("teaching widgets: 1.6 and M2 first four sections each carry a main widget plus generic widgets", () => {
  const mains: Record<string, [string, string]> = {
    s16: ["m1", "version-task"],
    s21: ["m2", "editable-worksheet"],
    s22: ["m2", "editable-worksheet"],
    s23: ["m2", "annotated-answer"],
    s24: ["m2", "version-task"],
  };
  for (const [id, [unitId, main]] of Object.entries(mains)) {
    const unit = course.units.find((item) => item.id === unitId)!;
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
  }
});

test("teaching widgets: M2 last three sections each carry a main widget plus generic widgets", () => {
  const mains: Record<string, string> = {
    s25: "editable-worksheet",
    s26: "version-task",
    s27: "annotated-answer",
  };
  const unit = course.units.find((item) => item.id === "m2")!;
  for (const [id, main] of Object.entries(mains)) {
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
  }
});

test("teaching widgets: 5.6-6.3 each carry a main widget plus generic widgets", () => {
  const mains: Record<string, [string, string]> = {
    s56: ["m5", "version-task"],
    s57: ["m5", "dialogue"],
    s61: ["m6", "flip-card"],
    s62: ["m6", "timeline"],
    s63: ["m6", "editable-worksheet"],
  };
  for (const [id, [unitId, main]] of Object.entries(mains)) {
    const unit = course.units.find((item) => item.id === unitId)!;
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
  }
});

test("teaching widgets: 6.4-6.8 each carry a main widget plus generic widgets", () => {
  const mains: Record<string, string> = {
    s64: "dialogue",
    s65: "version-task",
    s66: "flip-card",
    s67: "editable-worksheet",
    s68: "timeline",
  };
  const unit = course.units.find((item) => item.id === "m6")!;
  for (const [id, main] of Object.entries(mains)) {
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
    assert.ok(found.includes("choice"), `${id} inline question`);
    if (id !== "s68") assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
  }
});

test("teaching widgets: 7.1-7.5 each carry a main widget plus generic widgets", () => {
  const mains: Record<string, string> = {
    s71: "timeline",
    s72: "editable-worksheet",
    s73: "dialogue",
    s74: "flip-card",
    s75: "annotated-answer",
  };
  const unit = course.units.find((item) => item.id === "m7")!;
  for (const [id, main] of Object.entries(mains)) {
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
    assert.ok(found.includes("choice"), `${id} inline question`);
  }
});

test("teaching widgets: 7.6-8.3 each carry a main widget plus generic widgets", () => {
  const mains: Record<string, [string, string]> = {
    s76: ["m7", "dialogue"],
    s77: ["m7", "version-task"],
    s81: ["m8", "editable-worksheet"],
    s82: ["m8", "annotated-answer"],
    s83: ["m8", "flip-card"],
  };
  for (const [id, [unitId, main]] of Object.entries(mains)) {
    const unit = course.units.find((item) => item.id === unitId)!;
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    if (id !== "s77") assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
    assert.ok(found.includes("choice"), `${id} inline question`);
  }
});

test("teaching widgets: 8.4-8.8 each carry a main widget plus generic widgets", () => {
  const mains: Record<string, string> = {
    s84: "annotated-answer",
    s85: "flip-card",
    s86: "version-task",
    s87: "timeline",
    s88: "editable-worksheet",
  };
  const unit = course.units.find((item) => item.id === "m8")!;
  for (const [id, main] of Object.entries(mains)) {
    const found = unit.steps.find((item) => item.id === id)!.blocks.map((block) => block.type);
    assert.ok(found.includes(main), `${id} main ${main}`);
    assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
    assert.ok(found.includes("step-reveal"), `${id} step reveal`);
    assert.ok(found.includes("compare"), `${id} compare`);
    assert.ok(found.includes("choice"), `${id} inline question`);
  }
});

test("teaching widgets: M5-M8 all 30 sections carry a custom main widget", () => {
  const mains: Record<string, Record<string, string>> = {
    m5: {
      s51: "flip-card", s52: "editable-worksheet", s53: "timeline", s54: "dialogue",
      s55: "annotated-answer", s56: "version-task", s57: "dialogue",
    },
    m6: {
      s61: "flip-card", s62: "timeline", s63: "editable-worksheet", s64: "dialogue",
      s65: "version-task", s66: "flip-card", s67: "editable-worksheet", s68: "timeline",
    },
    m7: {
      s71: "timeline", s72: "editable-worksheet", s73: "dialogue", s74: "flip-card",
      s75: "annotated-answer", s76: "dialogue", s77: "version-task",
    },
    m8: {
      s81: "editable-worksheet", s82: "annotated-answer", s83: "flip-card",
      s84: "annotated-answer", s85: "flip-card", s86: "version-task",
      s87: "timeline", s88: "editable-worksheet",
    },
  };
  let checked = 0;
  for (const [unitId, sections] of Object.entries(mains)) {
    const unit = course.units.find((item) => item.id === unitId)!;
    assert.equal(unit.steps.length, Object.keys(sections).length, `${unitId} section count`);
    for (const [id, main] of Object.entries(sections)) {
      const step = unit.steps.find((item) => item.id === id)!;
      const mainBlock = step.blocks.find((block) => block.id === `${unitId}-${id}-main`);
      assert.ok(mainBlock, `${id} main block registered`);
      assert.equal(mainBlock.type, main, `${id} main ${main}`);
      const found = step.blocks.map((block) => block.type);
      assert.ok(found.includes("step-reveal"), `${id} step reveal`);
      assert.ok(found.includes("compare"), `${id} compare`);
      assert.ok(found.includes("choice"), `${id} inline question`);
      if (id !== "s68" && id !== "s77") {
        assert.ok(found.includes("knowledge-card"), `${id} knowledge card`);
      }
      checked++;
    }
  }
  assert.equal(checked, 30, "M5-M8 total sections checked");
});

test("teaching widgets: annotations, worksheet edits and version picks survive migration", () => {
  const unit = localizeCourse(course, "zh").units.find((item) => item.id === "m3")!;
  const saved = {
    step: 0,
    reached: 0,
    choices: { "m3-s31-worked-compare": "version-3" },
    reflections: {
      "m3-s31-case:xiaoyu-writing": "我的批註",
      "m3-s31-bridge-case:scoring": "改寫後的評分規定",
    },
    finished: false,
  };
  const restored = migrateProgress(saved, unit, false);
  assert.equal(restored.choices["m3-s31-worked-compare"], "version-3");
  assert.equal(restored.reflections["m3-s31-case:xiaoyu-writing"], "我的批註");
  assert.equal(restored.reflections["m3-s31-bridge-case:scoring"], "改寫後的評分規定");
});
