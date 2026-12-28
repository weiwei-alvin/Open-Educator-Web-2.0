import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildAnalysisReport } from "../lib/course/analysis-report.ts";
import { buildDiagnostic } from "../lib/course/diagnostic.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, parseProgress, pendingBlock, type Progress } from "../lib/course/progress.ts";
import { stepMinutesLeft } from "../lib/preferences.ts";
import type { Course, Localized } from "../lib/course/types.ts";
import { validateCourse } from "../lib/course/validate.ts";

const load = (): Course =>
  JSON.parse(readFileSync(new URL("../content/courses/backward-design.json", import.meta.url), "utf8"));

const nineStages = ["scene", "diagnose", "concept", "model", "guided", "independent", "feedback", "transfer", "reflect"];

test("open modules are valid, timed per blueprint; M0 is the five-section diagnostic", () => {
  const course = load();
  assert.deepEqual(validateCourse(course), []);
  assert.equal(course.reviewStatus, "draft-pilot");
  assert.deepEqual(course.units.map((unit) => unit.id), ["m0", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"]);
  for (const [index, unit] of course.units.entries()) {
    assert.equal(unit.status, "open");
    assert.deepEqual(
      unit.steps.map((step) => step.id),
      unit.id === "m0"
        ? ["s01", "s02", "s03", "s04", "s05"]
        : unit.id === "m1"
          ? ["s11", "s12", "s13", "s14", "s15", "s16"]
          : nineStages,
    );
    assert.equal(unit.steps.reduce((sum, step) => sum + (step.minutes ?? 0), 0), [60, 120, 180, 180, 180, 180, 180, 120, 240][index]);
    if (unit.id !== "m0" && unit.id !== "m1") {
      // The independent step is where the final-task piece is written and kept locally.
      const independent = unit.steps.find((step) => step.id === "independent");
      assert.ok(independent?.blocks.some((block) => block.type === "reflection"));
    }
  }
});

test("case figures stay as decided and both languages stand alone", () => {
  const texts: Localized[] = [];
  const walk = (value: unknown) => {
    if (value === null || typeof value !== "object") return;
    if ("zh" in value) texts.push(value as Localized);
    else Object.values(value).forEach(walk);
  };
  walk(load());
  for (const { zh, en } of texts) {
    assert.ok(en?.trim(), `missing English for ${zh}`);
    assert.doesNotMatch(zh, /[A-Za-z]{2,}/, `English in Chinese text: ${zh}`);
    assert.doesNotMatch(en ?? "", /[　-鿿＀-￯]/, `Chinese in English text: ${en}`);
    assert.doesNotMatch(zh, /你(?!們)/, `teacher addressed as 你: ${zh}`);
  }
  const zh = JSON.stringify(localizeCourse(load(), "zh"));
  for (const figure of ["24/28", "32%", "9/28"]) assert.ok(zh.includes(figure), figure);
});

test("remaining minutes use each step's own estimate", () => {
  assert.equal(stepMinutesLeft([5, 5, 10], 1), 15);
  assert.equal(stepMinutesLeft([5, undefined, 10], 0), null);
  assert.equal(stepMinutesLeft([5, 5], 2), 0);
});

test("M0 diagnostic: five sections, 18 self-ratings, 6 scenarios, fictional case labelled", () => {
  const course = load();
  const m0 = course.units[0];
  assert.deepEqual(m0.steps.map((step) => step.minutes), [8, 12, 15, 10, 15]);
  const blocks = m0.steps.flatMap((step) => step.blocks);
  const scale = blocks.find((block) => block.type === "scale");
  assert.ok(scale?.type === "scale");
  assert.equal(scale.groups.length, 6);
  assert.equal(scale.groups.reduce((sum, group) => sum + group.items.length, 0), 18);
  assert.equal(blocks.filter((block) => block.id.startsWith("m0-scenario-")).length, 6);
  const zh = JSON.stringify(localizeCourse(course, "zh").units[0]);
  for (const figure of ["92%", "4/30", "虛構教學案例"]) assert.ok(zh.includes(figure), figure);
  assert.doesNotMatch(zh, /結業/);
});

test("M0 answers gather into a diagnostic file and survive a reload", () => {
  const unit = localizeCourse(load(), "zh").units[0];
  const progress: Progress = {
    ...emptyProgress,
    choices: {
      "m0-initial-judgment": "partial",
      "m0-habit-start": "textbook",
      "m0-habit-timing": "after",
      "m0-habit-success": "engaged,independent",
      "m0-dilemma": "drill-not-apply,judge",
      "m0-project-kind": "real",
      "m0-rejudge": "revise",
    },
    reflections: {
      "m0-initial-reason": "參與高但沒看獨立應用",
      "m0-personal-goal": "完成這門課後，我希望自己能夠從成果出發設計",
    },
    tries: { "m0-scenario-assessment": ["compare"] },
  };
  const scale = unit.steps.flatMap((step) => step.blocks).find((block) => block.type === "scale");
  assert.ok(scale?.type === "scale");
  for (const group of scale.groups) {
    for (const item of group.items) {
      progress.choices[`m0-self-assessment:${item.id}`] = group.id === "assessment" ? "2" : "4";
    }
  }
  const restored = parseProgress(JSON.stringify(progress), unit);
  assert.equal(restored.choices["m0-self-assessment:c1"], "2");
  assert.equal(restored.choices["m0-dilemma"], "drill-not-apply,judge");
  const diagnostic = buildDiagnostic(unit, restored);
  assert.equal(diagnostic.initialJudgment, "部分成功，但學習成果可能尚未達成。");
  assert.equal(diagnostic.groups.find((group) => group.id === "assessment")?.average, 2);
  assert.equal(diagnostic.groups.find((group) => group.id === "assessment")?.scenario, "correct");
  assert.ok(diagnostic.focus.includes("M4、M5"));
  assert.equal(diagnostic.dilemma.length, 2);
  // An unfinished scale or sort keeps the step pending.
  const partial: Progress = { ...emptyProgress, choices: { "m0-self-assessment:a1": "3" } };
  assert.equal(pendingBlock(unit, 1, partial)?.id, "m0-habit-start");
});

test("M1 foundations: six sections, traps, terms, stage cards, report gathering", () => {
  const course = load();
  const m1 = course.units[1];
  assert.deepEqual(m1.steps.map((step) => step.minutes), [15, 20, 20, 30, 20, 15]);
  const blocks = m1.steps.flatMap((step) => step.blocks);
  assert.equal(blocks.filter((block) => block.id.startsWith("m1-detective-")).length, 5);
  const glossary = blocks.filter((block) => block.type === "glossary");
  assert.equal(glossary.length, 4);
  assert.equal(
    glossary.reduce((sum, block) => sum + (block.type === "glossary" ? block.terms.length : 0), 0),
    32,
  );
  const stageCards = blocks.find((block) => block.id === "m1-stage-cards");
  assert.ok(stageCards?.type === "sort");
  assert.equal(stageCards.items.length, 12);
  const matching = blocks.find((block) => block.id === "m1-term-matching");
  assert.ok(matching?.type === "sort");
  assert.equal(matching.items.length, 4);
  const zh = JSON.stringify(localizeCourse(course, "zh").units[1]);
  assert.doesNotMatch(zh, /結業/);

  const unit = localizeCourse(course, "zh").units[1];
  const progress: Progress = {
    ...emptyProgress,
    choices: {
      "m1-trap-checklist": "book-order,no-evidence",
      "m1-report-part-c": "coverage,vague-goal",
      "m1-report-self-check": "stages,evidence",
    },
    reflections: {
      "m1-exit-ticket": "教師講解規則；學生學會了什麼尚未明確描述",
      "m1-three-minute-1": "學生能分享人生經驗",
      "m1-report-part-d": "先改證據：評量只有選擇題",
    },
  };
  const restored = parseProgress(JSON.stringify(progress), unit);
  const report = buildAnalysisReport(unit, restored);
  assert.equal(report.traps.length, 2);
  assert.equal(report.partC.length, 2);
  assert.equal(report.selfCheck.length, 2);
  assert.equal(report.selfCheckTotal, 4);
  assert.ok(report.partD.includes("先改證據"));
});
