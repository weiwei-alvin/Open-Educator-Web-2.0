// OPT-07：三項抽象能力可跑、宣告與實作一致、未建不宣告。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { capabilities, reviewAssessmentQuality, materialToTask, diagnoseAnswer } from "../oew/capabilities.js";

test("評量品質審查：抓出模糊目標、只認得的任務與不可數規準", () => {
  const r = reviewAssessmentQuality({ goal: "學生了解現在完成式", task: "四選一選擇題，選出正確答案", criteria: ["答對"] });
  const ids = r.findings.map((f) => f.id);
  assert.ok(ids.includes("goal-vague"));
  assert.ok(ids.includes("task-recognition-only"));
  assert.ok(ids.includes("criteria-not-measurable"));
  assert.match(r.limits, /不打分數/);
});

test("評量品質審查：對齊時無提醒，英文回覆無中文", () => {
  const r = reviewAssessmentQuality({
    locale: "en",
    goal: "Students write a paragraph using the present perfect",
    task: "Write a paragraph about a trip and explain your choices",
    criteria: ["At least 5 sentences", "Accuracy at least 80 percent"],
  });
  assert.equal(r.findings.length, 0);
  assert.doesNotMatch(JSON.stringify(r), /[\u3400-\u9fff]/);
});

test("素材轉任務：只用素材原文，空素材誠實拒絕", () => {
  assert.equal(materialToTask({ material: "  " }).ok, false);
  const r = materialToTask({ material: "水循環包括蒸發與凝結。雨水落回地面。", goal: "學生能說明水循環" });
  assert.equal(r.ok, true);
  assert.match(r.draft.materialExcerpt, /水循環/);
  assert.match(r.draft.sourceNote, /沒有加入素材以外/);
  assert.ok(r.draft.steps.length >= 3 && r.draft.criteria.length >= 2);
});

test("作答診斷：空白、無理由、缺要點都只描述現象不下結論", () => {
  assert.equal(diagnoseAnswer({ answer: "" }).observations[0].id, "answer-blank");
  const r = diagnoseAnswer({ answer: "我覺得是蒸發。", expectedPoints: ["凝結"] });
  const ids = r.observations.map((o) => o.id);
  assert.ok(ids.includes("no-reasoning-shown"));
  assert.ok(ids.includes("expected-point-missing"));
  assert.match(r.limits, /不是對學生的診斷/);
});

test("宣告與實作一致：manifest、hocon、site-actions 只宣告已建三項加 open_unit", () => {
  const names = capabilities.map((c) => c.name);
  assert.deepEqual(names, ["assessment_quality_review", "material_to_task", "answer_diagnosis"]);
  const build = readFileSync(new URL("../build.mjs", import.meta.url), "utf8");
  const hocon = readFileSync(new URL("../oew/oew_micro_course.hocon", import.meta.url), "utf8");
  const actions = readFileSync(new URL("../oew/site-actions.js", import.meta.url), "utf8");
  for (const name of names) {
    assert.ok(build.includes(`"${name}"`), `build.mjs 未宣告 ${name}`);
    assert.ok(hocon.includes(`website_${name}`), `hocon 未宣告 website_${name}`);
    assert.ok(actions.includes(name), `site-actions 未註冊 ${name}`);
  }
  // 未建不宣告：對外呼叫不新增，suggest_exhibition 不在本 repo 假裝已接。
  assert.doesNotMatch(build + hocon + actions, /suggest_exhibition/);
  assert.match(build, /peers: \[\]/);
});
