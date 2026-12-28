import assert from "node:assert/strict";
import test from "node:test";
import { defaultCalm, minutesLeft, parseCalm } from "../lib/preferences.ts";

test("calm preferences parse safely", () => {
  assert.deepEqual(parseCalm(null), defaultCalm);
  assert.deepEqual(parseCalm("broken"), defaultCalm);
  assert.deepEqual(parseCalm('{"motionOff":true,"focus":true}'), { motionOff: true, focus: false }); // stored focus never hides the nav
  assert.deepEqual(parseCalm('{"motionOff":"yes"}'), defaultCalm);
});

test("minutes left shrinks as steps finish", () => {
  assert.equal(minutesLeft(6, 0, false), 12);
  assert.equal(minutesLeft(6, 5, false), 2);
  assert.equal(minutesLeft(6, 5, true), 0);
});
