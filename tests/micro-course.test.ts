import assert from "node:assert/strict";
import { test } from "node:test";
import { optionTree, type OptionTree } from "../content/option-tree.ts";
import { localize } from "../lib/course/localize.ts";
import { agentStart, hypothesesFor, scriptedStart, type Answers } from "../lib/micro-course/tree.ts";
import { currentRecord, emptyPortfolio, parsePortfolio, startRecord } from "../lib/portfolio/record.ts";
import { microCourse as en } from "../messages/en/micro-course.ts";
import { microCourse as zh } from "../messages/zh/micro-course.ts";
import { strings as callerStrings } from "../agent/caller/strings.js";
import { navigation as enNavigation } from "../messages/en/navigation.ts";
import { navigation as zhNavigation } from "../messages/zh/navigation.ts";

const languages = {
  zh: { tree: localize<OptionTree<string>>(optionTree, "zh"), phrases: zh.tree.phrases },
  en: { tree: localize<OptionTree<string>>(optionTree, "en"), phrases: en.tree!.phrases as typeof zh.tree.phrases },
};
const run = (answers: Partial<Answers>, language: "zh" | "en" = "zh") =>
  hypothesesFor(
    languages[language].tree,
    { situation: "recognise", independent: "wrong", practice: "guided", topic: "", ...answers },
    languages[language].phrases,
  );

test("every combination of answers gives two or three complete, different hypotheses", () => {
  for (const language of ["zh", "en"] as const) {
    for (const { id: situation } of optionTree.situations) {
      for (const { id: independent } of optionTree.independent) {
        for (const { id: practice } of optionTree.practice) {
          const result = run({ situation, independent, practice }, language);
          assert.ok(result.length >= 2 && result.length <= 3);
          assert.equal(new Set(result.map(({ text }) => text)).size, result.length);
          const texts = result.flatMap(({ prefill, ...rest }) => [...Object.values(rest), ...Object.values(prefill)]);
          for (const text of texts) {
            assert.ok(text.trim());
            assert.doesNotMatch(text, /[{}]|undefined/);
            if (language === "en") assert.doesNotMatch(text, /[\u3000-\u9fff\uff00-\uffef]/);
          }
        }
      }
    }
  }
});

test("Chinese options contain no English, and every text is translated", () => {
  const check = (value: unknown): void => {
    if (value === null || typeof value !== "object") return;
    if ("zh" in value) {
      const { zh: source, en: translated } = value as { zh: string; en?: string };
      assert.doesNotMatch(source.replaceAll("{topic}", ""), /[A-Za-z]{2,}/);
      assert.ok(translated?.trim(), source);
      assert.equal(source.includes("{topic}"), translated?.includes("{topic}"), source);
    } else Object.values(value).forEach(check);
  };
  check(optionTree);
});

test("supports and against only name options that exist", () => {
  const known = new Set([...optionTree.independent, ...optionTree.practice].map(({ id }) => id));
  assert.equal(known.size, optionTree.independent.length + optionTree.practice.length);
  for (const { hypotheses } of optionTree.situations) {
    for (const { supports, against } of hypotheses) {
      for (const id of [...supports, ...against]) assert.ok(known.has(id), id);
      assert.deepEqual(supports.filter((id) => against.includes(id)), []);
    }
  }
});

test("different situations share no hypothesis and no worksheet draft", () => {
  const all = optionTree.situations.map(({ id }) => run({ situation: id }));
  const texts = all.flat().flatMap(({ text, prefill }) => [text, prefill.outcome, prefill.next_step]);
  assert.equal(new Set(texts).size, texts.length);
});

test("later answers change the order, the support and what speaks against it", () => {
  const guided = run({ practice: "guided" });
  const free = run({ practice: "free", independent: "unseen" });
  assert.equal(guided[0].id, "not-thought-of");
  assert.equal(guided[0].support, "您選的「看過，大多用錯」和「選擇、填空或照句型換字」支持這個可能。");
  assert.notEqual(free[0].id, free.at(-1)?.id);
  assert.equal(free.at(-1)?.id, "prompts-stay");
  assert.match(free.at(-1)!.counter_evidence, /^您選的「沒有提示，自己寫一段或說一段」不支持這個可能。/);
  assert.match(free.at(-1)!.support, /^目前沒有/);
});

test("the topic is copied as typed into the drafts, never into the hypotheses", () => {
  const topic = " take／cost $& {topic} ";
  const [first] = run({ situation: "confuse", topic });
  assert.ok(first.prefill.next_step?.includes("「take／cost $& {topic}」"));
  assert.equal(first.text, run({ situation: "confuse" }).find(({ id }) => id === first.id)?.text);
});

test("an unknown situation gives no hypotheses", () => {
  assert.deepEqual(run({ situation: "other" }), []);
});

test("a confirmed option is saved with its own worksheet drafts, labelled scripted", () => {
  const answers = { situation: "confuse", independent: "wrong", practice: "guided", topic: "take 和 cost" };
  const { tree, phrases } = languages.zh;
  const picked = hypothesesFor(tree, answers, phrases)[1];
  const start = (text: string, choice: typeof picked | undefined = picked) =>
    currentRecord(
      parsePortfolio(
        JSON.stringify(
          startRecord(
            emptyPortfolio,
            scriptedStart(tree, { answers, difficulty: " 學生分不清楚 ", picked: choice, text, phrases, language: "zh" }),
          ),
        ),
      ),
    )!;
  const record = start(picked.text);
  assert.equal(record.mode, "scripted");
  assert.equal(record.difficulty, "學生分不清楚");
  assert.equal(record.evidence, "學生沒有提示時自己寫或說：看過，大多用錯。最近的練習：選擇、填空或照句型換字。");
  assert.deepEqual([record.hypotheses[0].text, record.hypotheses[0].edited], [picked.text, false]);
  assert.deepEqual(record.sheet.prefill, picked.prefill);
  assert.deepEqual(record.sheet.answers, { topic: "take 和 cost" });
  assert.equal("prediction" in record.sheet.prefill, false);
  assert.equal(start("我改寫的").hypotheses[0].edited, true);

  const own = scriptedStart(tree, { answers, difficulty: "x", picked: undefined, text: "我自己的想法", phrases, language: "zh" });
  assert.deepEqual(own.hypotheses?.[0], { text: "我自己的想法", support: "", counter_evidence: "", missing: "", edited: true });
  assert.deepEqual(own.sheet?.prefill, {});
});

test("an AI hypothesis keeps the teacher's words, and drafts only the missing evidence", () => {
  const picked = { text: "a", support: "b", counter_evidence: "c", missing: "d" };
  const start = agentStart(["第一句", "證據一", "證據二"], picked, "a", "zh");
  assert.deepEqual([start.mode, start.difficulty, start.evidence], ["agent", "第一句", "證據一\n證據二"]);
  assert.deepEqual(start.sheet?.prefill, {});
  assert.equal(start.hypotheses?.[0].edited, false);
});

test("consent copy names the actual provider: Workers AI Llama 3.3, never Ollama", () => {
  const disclosures = [
    zh.handback!.disclosure,
    zh.chat!.disclosure,
    en.handback!.disclosure,
    en.chat!.disclosure,
    callerStrings.zh.chat.consentPath,
    callerStrings.en.chat.consentPath,
  ] as string[];
  for (const text of disclosures) {
    assert.match(text, /Workers AI/);
    assert.match(text, /Llama 3\.3/);
    assert.doesNotMatch(text, /Ollama/);
  }
});

test("micro-course hint matches the actual consent behaviour in both languages", () => {
  // Behaviour: a disclosure above the box, a fixed-options opt-out that
  // keeps words on the device, and Send sends straight to the model.
  // There is no separate full-text confirmation step, so the page-top
  // hint must not promise one.
  const zhNext = zhNavigation.hints.microCourse.next;
  const enNext = enNavigation.hints!.microCourse!.next!;
  assert.doesNotMatch(zhNext, /看過完整內容/);
  assert.doesNotMatch(enNext, /see the full text/i);
  assert.match(zhNext, /按「送出」即送給 AI/);
  assert.match(zhNext, /固定選項/);
  assert.match(enNext, /Send sends them to AI/);
  assert.match(enNext, /fixed options/);
});
