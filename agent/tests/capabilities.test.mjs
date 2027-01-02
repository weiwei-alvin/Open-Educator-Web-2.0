// OPT-07：十項抽象能力可跑、宣告與實作一致、未建不宣告。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { capabilities, reviewAssessmentQuality, materialToTask, diagnoseAnswer, guideReflection, adaptContent, scenarioPractice, planPath, rehearseConversation, analyzeOutcomes, checkAlignment } from "../oew/capabilities.js";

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

test("反思引導：缺預測／觀察／證據逐項提醒，齊全時給對照問題不下結論", () => {
  const empty = guideReflection({});
  assert.deepEqual(empty.gaps.map((g) => g.id), ["prediction-missing", "observation-missing", "evidence-missing"]);
  const r = guideReflection({ prediction: "多數學生會自己用現在完成式", observation: "自由寫作多數人避開該時態", evidence: ["28 人中 9 人嘗試"] });
  assert.equal(r.gaps.length, 0);
  assert.equal(r.prompts.length, 3);
  assert.match(r.limits, /不是對這堂課的評斷/);
  const en = guideReflection({ locale: "en", prediction: "Most will try it", observation: "Few tried", evidence: ["9 of 28"] });
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
});

test("內容調整：空原文拒絕、缺讀者與長句提醒、英文無中文", () => {
  assert.equal(adaptContent({ material: " " }).ok, false);
  const long = "這是一個非常長的句子".repeat(10) + "。";
  const r = adaptContent({ material: long });
  const ids = r.findings.map((f) => f.id);
  assert.ok(ids.includes("audience-missing") && ids.includes("sentences-long"));
  assert.match(r.limits, /不是改寫好的稿子/);
  const en = adaptContent({ locale: "en", material: "Plants make food from sunlight. This is photosynthesis.", audience: "Grade 5" });
  assert.equal(en.ok, true);
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
});

test("情境練習：缺情境／角色／句型逐項提醒，齊全給流程", () => {
  assert.deepEqual(scenarioPractice({}).gaps.map((g) => g.id), ["scenario-missing", "roles-missing", "pattern-missing"]);
  const r = scenarioPractice({ scenario: "在餐廳點餐", roles: ["客人", "店員"], targetPattern: "I would like ..." });
  assert.equal(r.gaps.length, 0);
  assert.equal(r.flow.length, 3);
  const en = scenarioPractice({ locale: "en", scenario: "Ordering food", roles: ["Customer", "Server"], targetPattern: "I would like ..." });
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
});

test("路徑規劃：缺起點／目標／時間逐項提醒，時間有分配", () => {
  assert.deepEqual(planPath({}).gaps.map((g) => g.id), ["start-missing", "goal-missing", "time-missing"]);
  const r = planPath({ start: "會認讀單字", goal: "寫出完整句子", minutes: 40 });
  assert.equal(r.gaps.length, 0);
  assert.equal(r.stages.length, 3);
  assert.ok(r.stages.every((s) => s.minutes > 0 && s.evidencePoint));
  const en = planPath({ locale: "en", start: "Reads words", goal: "Writes sentences", minutes: 40 });
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
});

test("對話預演：缺對象／重點提醒，重點太多提醒，句框用老師的重點", () => {
  assert.deepEqual(rehearseConversation({}).gaps.map((g) => g.id), ["counterpart-missing", "points-missing"]);
  const r = rehearseConversation({ counterpart: "家長", points: ["作業完成度", "上課專注", "同儕互動", "作息"] });
  assert.ok(r.gaps.map((g) => g.id).includes("points-many"));
  assert.equal(r.frames.followUps.length, 3);
  assert.match(r.frames.followUps[0], /作業完成度/);
  const en = rehearseConversation({ locale: "en", counterpart: "A parent", points: ["Homework"] });
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
});

test("成果分析：無證據／單一證據／無數字提醒，不下因果結論", () => {
  assert.equal(analyzeOutcomes({}).findings[0].id, "evidence-missing");
  const single = analyzeOutcomes({ evidence: ["感覺進步很多"] });
  const ids = single.findings.map((f) => f.id);
  assert.ok(ids.includes("evidence-single") && ids.includes("evidence-no-numbers"));
  const r = analyzeOutcomes({ evidence: ["28 人中 20 人完成", "作品片段顯示能自己造句"] });
  assert.equal(r.evidenceCount, 2);
  assert.equal(r.findings.length, 0);
  assert.match(r.limits, /不下因果結論/);
  const en = analyzeOutcomes({ locale: "en", evidence: ["20 of 28 finished", "Work samples show independent sentences"] });
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
});

test("宣告與實作一致：manifest、hocon、site-actions 只宣告已建十項加 open_unit", () => {
  const names = capabilities.map((c) => c.name);
  assert.deepEqual(names, ["assessment_quality_review", "material_to_task", "answer_diagnosis", "reflection_guide", "adapt_content", "scenario_practice", "plan_path", "rehearse_conversation", "analyze_outcomes", "check_alignment"]);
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

test("OPT-04 check_alignment：{goal, evidence_task, lang} 抓對齊問題，英文無中文", () => {
  const r = checkAlignment({ goal: "學生能自己寫句子使用現在完成式", evidence_task: "四選一選擇題，選出正確答案", lang: "zh" });
  const ids = r.checks.map((c) => c.id);
  assert.ok(ids.includes("evidence-recognition"));
  assert.ok(ids.includes("measure-incomplete"));
  assert.ok(ids.includes("parallel-missing"));
  assert.match(r.limits, /不打分數/);
  const good = checkAlignment({
    goal: "學生能自己寫句子使用現在完成式",
    evidence_task: "寫三句自己的句子，說明用現在完成式的理由",
    attempt: "至少 20 人嘗試", accuracy: "正確率至少 70%",
    parallel_task: "換一個情境寫三句自己的句子",
  });
  assert.equal(good.checks.length, 0);
  const en = checkAlignment({ goal: "Students write sentences using the present perfect", evidence_task: "Multiple-choice quiz, circle the answer", lang: "en" });
  assert.ok(en.checks.some((c) => c.id === "evidence-recognition"));
  assert.doesNotMatch(JSON.stringify(en), /[\u3400-\u9fff]/);
  const negated = checkAlignment({ goal: "學生能自己寫句子", evidence_task: "寫三句，不給句型", attempt: "20 人", accuracy: "70%", parallel_task: "寫另外三句" });
  assert.ok(!negated.checks.some((c) => c.id === "evidence-prompted"));
});
