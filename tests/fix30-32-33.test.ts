import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { capstonePieces } from "../lib/course/capstone.ts";
import { evaluateGate } from "../scripts/check-gate.ts";

// FIX-30/32/33 (2026-12-29). FIX-33 is template + checklist only: the gate
// itself is NOT passed (no pilot teachers, no expert sign-off, review < 75).

import { loadCourse } from "../lib/course/load.ts";
const bd = loadCourse("backward-design");
const pp = loadCourse("teaching-present-perfect");
type Block = { id: string; type: string; title?: { zh: string }; columns?: { zh: string }[];
  rows?: { label: { zh: string }; cells: { text: { zh: string } }[] }[];
  body?: { zh: string }; prompt?: { zh: string }; dataNote?: { zh: string };
  explanation?: { zh: string }; answer?: string; options?: unknown[] };
type Unit = { id: string; steps: { blocks: Block[] }[] };
const blocksOf = (unit: Unit) => unit.steps.flatMap((s) => s.blocks);
const allText = (value: unknown) => JSON.stringify(value);

test("FIX-30: every module has one rubric with meeting and not-yet examples, labelled illustrative", () => {
  assert.equal(bd.units.length, 9);
  for (const unit of bd.units) {
    const rubric = blocksOf(unit).find((b) => b.id === `fix30-rubric-${unit.id}`);
    assert.ok(rubric, unit.id);
    assert.equal(rubric.type, "compare");
    assert.match(rubric.title?.zh ?? "", /示範/);
    assert.match(rubric.columns?.[0].zh ?? "", /合格範例（示範）/);
    assert.match(rubric.columns?.[1].zh ?? "", /尚未合格範例（示範）/);
    assert.ok(rubric.rows?.length ?? 0 >= 3, unit.id);
    for (const row of rubric.rows ?? []) {
      assert.ok(row.label.zh && row.cells[0].text.zh.startsWith("示範：") && row.cells[1].text.zh.startsWith("示範："), unit.id);
    }
  }
});

test("FIX-30: M2 and M8 state the learn/try/do/compare structure", () => {
  for (const id of ["m2", "m8"]) {
    const unit = bd.units.find((u: Unit) => u.id === id);
    const block = blocksOf(unit).find((b) => b.id === `fix30-structure-${id}`);
    assert.ok(block, id);
    for (const word of ["學", "試", "做", "對照"]) assert.ok(block.body?.zh ?? "".includes(word), `${id} ${word}`);
  }
});

test("FIX-30: M8 unprompted 45-minute transfer task enters the portfolio without an AI step", () => {
  const m8 = bd.units.find((u: Unit) => u.id === "m8");
  const task = blocksOf(m8).find((b) => b.id === "m8-transfer-task");
  assert.equal(task.type, "reflection");
  assert.match(task.prompt?.zh ?? "", /45 分鐘/);
  assert.match(task.prompt?.zh ?? "", /不使用 AI/);
  const intro = blocksOf(m8).find((b) => b.id === "fix30-transfer-intro");
  assert.match(intro.body?.zh ?? "", /作品匣/);
  assert.match(intro.body?.zh ?? "", /不經 AI/);
  const piece = capstonePieces.find((p) => p.id === "trial-revision");
  assert.ok(piece?.fields.some((f) => f.unit === "m8" && f.block === "m8-transfer-task"));
});

test("FIX-30: post-test Form B mirrors the six M0 constructs, equivalence not claimed", () => {
  const m8 = bd.units.find((u: Unit) => u.id === "m8");
  const items = blocksOf(m8).filter((b) => b.id.startsWith("m8-posttest-b-"));
  assert.equal(items.length, 6);
  for (const item of items) assert.ok(item.answer && item.options?.length === 4, item.id);
  const contrast = blocksOf(m8).find((b) => b.id === "fix30-prepost-contrast");
  assert.equal(contrast.rows?.length ?? 0, 6);
  assert.match(contrast.title?.zh ?? "", /尚未經試測校準，不宣稱已等值/);
});

test("FIX-32: no undefined T1/U1 codes on course pages; APA 7 citations unified", () => {
  for (const course of [bd, pp]) {
    assert.doesNotMatch(allText(course), /\bT1\b|\bU1\b/);
  }
  const citations: string[] = [];
  const collect = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === "object") {
      const record = value as Record<string, unknown>;
      if (typeof record.citation === "string") citations.push(record.citation);
      Object.values(value).forEach(collect);
    }
  };
  collect(bd); collect(pp);
  assert.ok(citations.length >= 10);
  for (const citation of citations) {
    assert.match(citation, /\*[^*]+\*/, citation); // italic book/journal title
    assert.doesNotMatch(citation, /Understanding by Design|Expanded 2nd|How Languages Are Learned|Embedded Formative Assessment/, citation);
  }
  // Same source, same wording across both courses.
  const wiggins = citations.filter((c) => c.startsWith("Wiggins"));
  assert.ok(wiggins.length >= 4 && wiggins.every((c) => c === wiggins[0]));
});

test("FIX-32/D-13: method cards checked at public-source level only; two classes distinguished; case data unchanged", () => {
  const table = readFileSync("docs/backward-design/method-card-page-check.md", "utf8");
  // All 9 method cards recorded; honesty boundary kept (no full-text claim).
  for (const card of ["三格對齊檢查", "從終點往回設計", "可驗證成果四要素", "去提示三問",
    "主張—證據—替代解釋三欄檢查", "真實任務四判準檢查", "思考外顯示範與鷹架撤除",
    "沿核心能力追三格對齊", "試教與修正循環"]) {
    assert.ok(table.includes(card), card);
  }
  assert.match(table, /不得宣稱已核全文/);
  assert.match(table, /頁碼未核/);
  // D-13 corrections: discontinuous pages and Perkins & Salomon publication year.
  const text0 = allText(bd);
  assert.ok(text0.includes("139–144, 146–148"));
  assert.ok(!text0.includes("80*(2), 139–148"));
  assert.ok(text0.includes("Salomon, G. (1994)"));
  assert.ok(text0.includes("6452–6457"));
  const m0 = bd.units.find((u: Unit) => u.id === "m0");
  const opening = blocksOf(m0).find((b) => b.id === "m0-opening-case");
  assert.match(opening.dataNote?.zh ?? "", /案例甲/);
  assert.match(opening.dataNote?.zh ?? "", /案例乙/);
  assert.match(opening.dataNote?.zh ?? "", /不可混算/);
  const text = allText(bd);
  for (const figure of ["24/28", "9/28", "32%"]) assert.ok(text.includes(figure), figure);
});

test("FIX-32: Bloom disputed item excludes the procedural-application reading", () => {
  const m2 = bd.units.find((u: Unit) => u.id === "m2");
  const item = blocksOf(m2).find((b) => b.id === "m2-check-2-4");
  assert.match(item.prompt?.zh ?? "", /不使用新工具/);
  assert.match(item.explanation?.zh ?? "", /應用程序知識/);
});

test("FIX-33: gate template exists and the checker reports the current state as not passed", () => {
  const doc = readFileSync("docs/backward-design/mass-production-gate.md", "utf8");
  assert.match(doc, /目前狀態：未過/);
  assert.match(doc, /6–9 位真人教師/);
  assert.match(doc, /≥80%/);
  const failed = evaluateGate({});
  assert.ok(failed.length >= 8, failed.join("; "));
  assert.ok(failed.some((f) => f.includes("試學教師")));
  // A fully evidenced pack passes; dropping any one condition fails it.
  const full = {
    teachers: 7, mandarinTeachers: 2, completedPath: 7,
    maxSectionTimeErrorPercent: 15, noAiAlignedPercent: 86,
    expertSignedModules: 2,
    ci: { lint: true, migration: true, e2e390: true, safari: true },
    reviewScore: 78,
  };
  assert.deepEqual(evaluateGate(full), []);
  assert.ok(evaluateGate({ ...full, reviewScore: 50 }).length === 1);
  assert.ok(evaluateGate({ ...full, mandarinTeachers: 1 }).length === 1);
});
