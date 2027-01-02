import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { evidenceMessage, evidenceQuestion } from "../agent/shared/evidence-first.js";
import { microCourse as en } from "../messages/en/micro-course.ts";
import { microCourse as zh } from "../messages/zh/micro-course.ts";
import { optionTree } from "../content/option-tree.ts";

// FIX-31: the first reply always asks for evidence before any hypothesis,
// addresses the teacher as 您, never speaks for the teacher in the third
// person, and says plainly there is only one mirror case.

const inputs = [
  "take 和 cost 我教了三次，學生選擇題都會，自己造句就用錯。",
  "學生寫作文都不用現在完成式。",
  "上課問問題，學生都不開口說英文。",
  "教過的單字過一週就忘記了。",
  "學生分不清楚過去式和現在完成式。",
  "考試成績很好，可是我不確定他們真的會。",
  "學生上課很安靜，不知道他們懂不懂。",
  "作業都寫得出來，口說就卡住。",
  "文法教了很多次，還是錯同一個地方。",
  "我不知道問題出在哪裡，學生就是學不會。",
];

test("10 inputs all get an evidence question first, with no hypothesis", () => {
  assert.equal(inputs.length, 10);
  for (const input of inputs) {
    const reply = evidenceQuestion(input, "zh");
    assert.match(reply, /？/, input);
    assert.match(reply, /您/, input);
    assert.doesNotMatch(reply, /你/, input);
    assert.match(reply, /目前只有一個鏡子案例/, input);
    assert.doesNotMatch(reply, /可能的原因是|假設是|這位老師|老師認為|老師覺得/, input);
  }
});

test("the question follows the difficulty: writing, speaking, forgetting", () => {
  assert.match(evidenceQuestion("學生寫作文都不用。", "zh"), /實際寫出了什麼/);
  assert.match(evidenceQuestion("學生都不開口說。", "zh"), /實際說出了什麼/);
  assert.match(evidenceQuestion("過一週就忘記了。", "zh"), /什麼時候發現學生忘記/);
  assert.match(evidenceQuestion("My students never write it.", "en"), /actually write\?/);
});

test("OPT-01: micro-course first message goes straight to the model; interview consent flow untouched", () => {
  const chat = readFileSync(new URL("../agent/shared/chat.js", import.meta.url), "utf8");
  assert.match(chat, /if \(interview\) interviewStep\(text\);/);
  assert.match(chat, /else run\(text\);/);
  assert.doesNotMatch(chat, /evidenceAsked/);
});

test("agent instructions: evidence first, 您, no third-person voice, one mirror case", () => {
  const hocon = readFileSync(new URL("../agent/oew/oew_micro_course.hocon", import.meta.url), "utf8");
  assert.match(hocon, /先追問證據，再給假設/);
  assert.match(hocon, /稱呼老師一律用「您」/);
  assert.match(hocon, /不以第三人稱代老師發言/);
  assert.match(hocon, /如果……，就不是這個原因/);
  assert.match(hocon, /只有一個鏡子案例/);
  assert.match(hocon, /24\/28 答對，自由寫作裡 9\/28 位嘗試使用超過一次，嘗試使用的只有 32% 用對/);
});

test("every scripted hypothesis carries a conditional counter-evidence", () => {
  for (const situation of optionTree.situations) {
    for (const hypothesis of situation.hypotheses) {
      assert.match(hypothesis.refute.zh, /^如果/, hypothesis.id);
    }
  }
});

test("the evidence label follows the page language", () => {
  assert.equal(evidenceMessage("卡點", "原句", "zh"), "卡點\n證據補充：原句");
  const sent = evidenceMessage("They never use it.", "9 of 28 tried.", "en");
  assert.equal(sent, "They never use it.\nClassroom evidence: 9 of 28 tried.");
  assert.doesNotMatch(sent, /[\u3000-\u9fff\uff00-\uffef]/);
});

test("the fixed first question is not labelled as AI", () => {
  const chat = readFileSync(new URL("../agent/shared/chat.js", import.meta.url), "utf8");
  assert.match(chat, /say\("assistant", question\.ask, t\.fixed\)/); // OPT-01 後第一句直送模型，固定問題標示用在 interview
  assert.equal(zh.chat.fixed, "固定問題（不是 AI）");
  assert.equal(en.chat.fixed, "Fixed question (not AI)");
});

test("agent instructions: English in, English out, with /en/ URLs only", () => {
  const hocon = readFileSync(new URL("../agent/oew/oew_micro_course.hocon", import.meta.url), "utf8");
  assert.match(hocon, /write the ENTIRE reply in English/);
  assert.match(hocon, /every OEW URL must contain \/en\/ and must never contain \/zh\//);
  assert.match(hocon, /OEW_ORIGIN\/en\/courses\/backward-design\/syllabus/);
  assert.match(hocon, /OEW_ORIGIN\/en\/courses\/teaching-present-perfect\/unit-1/);
});
