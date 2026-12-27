import assert from "node:assert/strict";
import { test } from "node:test";
import { Ajv } from "ajv";
import {
  HANDBACK_SCHEMA, START_SCHEMA, handbackErrors, message, readMessage, schemaErrors, startErrors,
} from "../agent/shared/handoff.js";
import { buildHandback, handbackText } from "../lib/micro-course/handback.ts";
import { agentStart } from "../lib/micro-course/tree.ts";
import { emptyPortfolio, sheetFields, startRecord, type MicroCourseRecord } from "../lib/portfolio/record.ts";
import { pickStory } from "../lib/story/pick.ts";
import type { Story } from "../lib/story/types.ts";
import { validateStories } from "../lib/story/validate.ts";
import { microCourse as zh } from "../messages/zh/micro-course.ts";

const ORIGIN = "https://oew.example";
const SECRET = "王小明 a@b.tw 0912345678";
const picked = { text: "學生會選不會用", support: "選擇題對", counter_evidence: "選擇題也錯", missing: "沒有提示的句子" };

function record(plan = true): MicroCourseRecord {
  const portfolio = startRecord(emptyPortfolio, {
    ...agentStart(["take 和 cost 教不會", SECRET], picked, "老師改寫", "zh"),
    situation: SECRET,
  });
  const [item] = portfolio.records;
  if (!plan) return item;
  const fields = Object.fromEntries(sheetFields.map((field) => [field, SECRET])) as Record<(typeof sheetFields)[number], string>;
  Object.assign(fields, { next_step: "先改三句", prediction: "一半會對", compare_later: "下週三" });
  return { ...item, plan: { saved_at: item.created_at, fields, from_example: [], sheet: item.sheet } };
}
const make = (item: MicroCourseRecord, finished = true) =>
  buildHandback({
    record: item, language: "zh", unit: { title: "單元一" }, finished,
    returnLink: `${ORIGIN}/zh/micro-course`,
    training: [{ title: "課程", url: `${ORIGIN}/zh/courses/x`, status: "open" }],
  });

test("a finished handback matches the schema and leaves out every other field", () => {
  const handback = make(record());
  assert.deepEqual(handbackErrors(handback, ORIGIN), []);
  assert.equal(handback.status, "completed");
  assert.equal(handback.mode, "agent");
  assert.equal(handback.hypotheses[0].edited, true);
  const sent = JSON.stringify(handback) + handbackText(handback, zh.handback.labels);
  for (const part of SECRET.split(" ")) assert.ok(!sent.includes(part), part);
});

test("unfinished parts stay empty", () => {
  const handback = make(record(false), false);
  assert.deepEqual(handbackErrors(handback, ORIGIN), []);
  assert.deepEqual(
    [handback.status, handback.micro_course, handback.next_step, handback.prediction, handback.compare_later],
    ["in_progress", null, "", "", ""],
  );
  assert.equal(handbackText(handback, zh.handback.labels).match(/（還沒寫）/g)?.length, 4);
});

test("extra, missing or wrong values are refused, in step with a full JSON Schema validator", () => {
  const ajv = new Ajv({ allowUnionTypes: true });
  const good = make(record());
  const start = {
    language: "zh", mode: "scripted", unit_id: "unit-1", difficulty: "", evidence: "",
    hypotheses: [{ ...picked, edited: false }],
  };
  assert.deepEqual(startErrors(start), []);
  const cases: [object, object | null, boolean][] = [
    [HANDBACK_SCHEMA, good, true],
    [HANDBACK_SCHEMA, { ...good, api_key: "x" }, false],
    [HANDBACK_SCHEMA, { ...good, evidence: "x" }, false],
    [HANDBACK_SCHEMA, { ...good, mode: "human" }, false],
    [HANDBACK_SCHEMA, { ...good, hypotheses: [] }, false],
    [HANDBACK_SCHEMA, { ...good, prediction: 3 }, false],
    [HANDBACK_SCHEMA, { ...good, return_link: "javascript:alert(1)" }, false],
    [HANDBACK_SCHEMA, { ...good, prediction: "x".repeat(20_001) }, false],
    [HANDBACK_SCHEMA, null, false],
    [START_SCHEMA, start, true],
    [START_SCHEMA, { ...start, unit_id: "unit-9" }, false],
    [START_SCHEMA, { ...start, hypotheses: [{ ...picked, edited: "no" }] }, false],
    [START_SCHEMA, [], false],
  ];
  for (const [schema, value, ok] of cases) {
    assert.equal(schemaErrors(schema, value).length === 0, ok, JSON.stringify(value)?.slice(0, 80));
    assert.equal(ajv.validate(schema, value), ok);
  }
  assert.notDeepEqual(handbackErrors({ ...good, return_link: "https://elsewhere.example/" }, ORIGIN), []);
});

test("messages from another origin, another window or another format are ignored", () => {
  const source = {};
  const data = message("ready");
  assert.equal(readMessage({ origin: ORIGIN, source, data }, { origin: ORIGIN, source }), data);
  assert.equal(readMessage({ origin: "https://evil.example", source, data }, { origin: ORIGIN, source }), null);
  assert.equal(readMessage({ origin: ORIGIN, source: {}, data }, { origin: ORIGIN, source }), null);
  assert.equal(readMessage({ origin: ORIGIN, source: null, data }, { origin: ORIGIN, source: null }), null);
  assert.equal(readMessage({ origin: ORIGIN, source, data: "ready" }, { origin: ORIGIN, source }), null);
  assert.equal(readMessage({ origin: ORIGIN, source, data: { type: "ready" } }, { origin: ORIGIN, source }), null);
});

test("a story shows only in a language whose text is approved; an unapproved text stops the build", () => {
  const approved = { by: "測試", date: "2026-01-01" };
  const story = {
    id: "test", teacher: { relation: "founder", anonymous: false, name: { zh: "測試老師", en: "Test teacher" } },
    source: { zh: "測試", en: "Test" }, consent: { ...approved, scope: "測試" },
    texts: { zh: { title: "標題", paragraphs: ["一段"], approved } },
  } satisfies Story;
  assert.deepEqual(validateStories([]), []);
  assert.deepEqual(validateStories([story]), []);
  assert.equal(pickStory([], "zh"), undefined);
  assert.equal(pickStory([story], "zh")?.title, "標題");
  assert.equal(pickStory([story], "en"), undefined);
  assert.match(validateStories([{ ...story, texts: { zh: { title: "標題", paragraphs: ["一段"] } } }]).join(), /approved/);
  assert.match(validateStories([{ ...story, consent: undefined }]).join(), /consent/);
});
