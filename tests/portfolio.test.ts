import assert from "node:assert/strict";
import { test } from "node:test";
import {
  changedSincePlan,
  changeRecord,
  currentRecord,
  emptyPortfolio,
  fromDifficulty,
  isUnreadable,
  parsePortfolio,
  removeRecord,
  resolveSheet,
  savePlan,
  startRecord,
  suggestedText,
  type MicroCourseRecord,
  type Portfolio,
} from "../lib/portfolio/record.ts";

const examples = {
  "present-perfect": { outcome: "範例成果", evidence_task: "範例證據", activities: "範例活動", next_step: "範例一小步", prediction: "範例預測" },
  "take-cost": { outcome: "另一個成果", evidence_task: "另一個證據", activities: "另一個活動" },
};
const later = new Date("2026-12-28T01:00:00Z");
const now = (portfolio: Portfolio) => currentRecord(portfolio) as MicroCourseRecord;
const started = startRecord(emptyPortfolio, { language: "zh", difficulty: "寫作時不會用" });
const answer = (portfolio: Portfolio, answers: object) =>
  changeRecord(portfolio, now(portfolio).id, { sheet: { ...now(portfolio).sheet, answers } });
const save = (portfolio: Portfolio) => savePlan(portfolio, now(portfolio).id, examples, later);
const ready = answer(started, { outcome: "我的成果", next_step: "先寫三句", prediction: "一半的人會用" });

test("a record comes back unchanged after storing", () => {
  const saved = save(ready);
  assert.deepEqual(parsePortfolio(JSON.stringify(saved)), saved);
  assert.equal(now(saved).difficulty, "寫作時不會用");
});

test("the example fills untouched fields, but never the teacher's own step and prediction", () => {
  const fields = resolveSheet(now(started).sheet, examples);
  assert.equal(fields.outcome, "範例成果");
  assert.equal(fields.next_step, "");
  assert.equal(fields.prediction, "");
  assert.equal(suggestedText(now(started).sheet, "next_step", examples), "範例一小步");
});

test("switching the example keeps what the teacher wrote, and a cleared field stays empty", () => {
  const sheet = { ...now(ready).sheet, example: "take-cost" };
  assert.equal(resolveSheet(sheet, examples).outcome, "我的成果");
  assert.equal(resolveSheet(sheet, examples).activities, "另一個活動");
  assert.equal(resolveSheet({ ...sheet, answers: { activities: "" } }, examples).activities, "");
});

test("text prepared from the difficulty is used, and is not counted as the teacher's", () => {
  const sheet = { example: fromDifficulty, prefill: { outcome: "依困難寫的成果", next_step: "建議的一小步" }, answers: {} };
  const fields = resolveSheet(sheet, examples);
  assert.deepEqual([fields.outcome, fields.activities, fields.next_step], ["依困難寫的成果", "", ""]);
  assert.equal(suggestedText(sheet, "next_step", examples), "建議的一小步");
});

test("a plan cannot be done without the small step or the prediction", () => {
  for (const field of ["next_step", "prediction"]) {
    for (const value of [undefined, "", "  "]) {
      assert.equal(now(save(answer(ready, { ...now(ready).sheet.answers, [field]: value }))).plan, null, field);
    }
  }
  const plan = now(save(ready)).plan;
  assert.equal(plan?.saved_at, later.toISOString());
  assert.deepEqual(plan?.from_example, ["evidence_task", "activities"]);
});

test("editing stored data cannot mark an unfinished plan as done", () => {
  const forged = structuredClone(save(ready));
  now(forged).plan!.fields.prediction = " ";
  assert.equal(now(parsePortfolio(JSON.stringify(forged))).plan, null);
});

test("changes after saving are noticed, and the saved plan stays as it was", () => {
  const saved = save(ready);
  assert.equal(changedSincePlan(now(saved)), false);
  const changed = answer(saved, { ...now(saved).sheet.answers, prediction: "改過的預測" });
  assert.equal(changedSincePlan(now(changed)), true);
  assert.equal(now(changed).plan?.fields.prediction, "一半的人會用");
});

test("a new record keeps earlier ones, and removing one leaves the rest", () => {
  const two = startRecord(ready, { language: "en" });
  assert.equal(two.records.length, 2);
  assert.equal(two.local_id, ready.local_id);
  const one = removeRecord(two, now(two).id);
  assert.deepEqual([one.records.map(({ id }) => id), one.current], [[now(ready).id], null]);
});

test("damaged data gives an empty portfolio, and one bad record does not lose the others", () => {
  for (const raw of [null, "", "{", "null", "7", "[]", '{"schema":"oew.portfolio/9"}']) {
    assert.deepEqual(parsePortfolio(raw), emptyPortfolio, String(raw));
    assert.equal(isUnreadable(raw), raw !== null, String(raw));
  }
  const damaged = { ...ready, records: [null, { id: 3 }, ...ready.records] };
  assert.deepEqual(parsePortfolio(JSON.stringify(damaged)), ready);
});
