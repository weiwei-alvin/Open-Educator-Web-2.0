import assert from "node:assert/strict";
import test from "node:test";
import { SCHEMA_ID, checkHypotheses } from "../shared/hypotheses.js";

const one = { text: "a", support: "b", counter_evidence: "c", missing: "d" };
const check = (value) => checkHypotheses(typeof value === "string" ? value : JSON.stringify(value));

test("2 到 3 個欄位齊全的假設才通過", () => {
  for (const n of [2, 3]) assert.equal(check({ hypotheses: Array(n).fill(one) }).value.hypotheses.length, n);
  for (const n of [0, 1, 4]) assert.equal(check({ hypotheses: Array(n).fill(one) }).value, null);
});

test("缺欄位、空白、過長、型別不對都不通過", () => {
  for (const bad of [{ missing: undefined }, { support: "  " }, { text: "字".repeat(401) }, { counter_evidence: 3 }]) {
    const { value, errors } = check({ hypotheses: [one, { ...one, ...bad }] });
    assert.equal(value, null);
    assert.match(errors[0], /^hypotheses\[1\]\./);
  }
});

test("不是 JSON 物件就不通過；程式碼框可以剝掉", () => {
  for (const bad of ["", "不是 JSON", "null", "[]", "3", '{"hypotheses":[null,null]}']) assert.equal(check(bad).value, null);
  assert.ok(check("```json\n" + JSON.stringify({ hypotheses: [one, one] }) + "\n```").value);
});

test("多出的欄位會丟掉，schema 由程式填", () => {
  const { value } = check({ schema: "x", verdict: "y", hypotheses: [{ ...one, score: 5 }, one] });
  assert.equal(value.schema, SCHEMA_ID);
  assert.deepEqual(value.hypotheses[0], one);
  assert.equal("verdict" in value, false);
});

import { detectLanguage, looksLikeRawHypotheses, scriptedHypotheses } from "../shared/hypotheses.js";

test("原始假設 JSON 要被攔下，不顯示給老師", () => {
  assert.equal(looksLikeRawHypotheses(JSON.stringify({ hypotheses: [one, one] })), true);
  assert.equal(looksLikeRawHypotheses('這是假設：{"hypotheses":[{"text":"x","counter_evidence":"y"}]}'), true);
  assert.equal(looksLikeRawHypotheses("學生認得用法，但還不會自己用。"), false);
  assert.equal(looksLikeRawHypotheses(""), false);
  assert.equal(looksLikeRawHypotheses(null), false);
});

test("語言偵測：明確指令優先於中文內容", () => {
  const en = [{ role: "user", content: "Language: English. Please reply in English only.\n老師的困難：學生不會用" }];
  assert.equal(detectLanguage(en), "en");
  assert.equal(detectLanguage([{ role: "user", content: "學生選擇題都會" }]), "zh");
  assert.equal(detectLanguage([{ role: "user", content: "My students mix up take and cost" }]), "en");
  // 英文固定規則假設不得含中文
  assert.equal(/[\u3400-\u9fff]/.test(JSON.stringify(scriptedHypotheses(detectLanguage(en)))), false);
});
