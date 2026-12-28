import assert from "node:assert/strict";
import { test } from "node:test";
import { withFallback } from "../lib/fallback.ts";
import { switchLocalePath } from "../lib/locale.ts";

test("missing and blank translations show the marked source text", () => {
  const source = { a: "甲", b: "乙", c: "丙", list: [{ x: "一" }, { x: "二" }] };
  const translation = { a: "A", b: " ", list: [{ x: "one" }] };
  assert.deepEqual(withFallback(source, translation, "*"), {
    a: "A",
    b: "乙*",
    c: "丙*",
    list: [{ x: "one" }, { x: "二*" }],
  });
});

test("non-string values pass through fallback unchanged", () => {
  const source = { hours: 3, list: [{ hours: 1 }, { hours: 2 }] };
  const translation = { list: [{}, { hours: 5 }] };
  assert.deepEqual(withFallback(source, translation, "*"), {
    hours: 3,
    list: [{ hours: 1 }, { hours: 5 }],
  });
});

test("switching language stays on the same page", () => {
  assert.equal(switchLocalePath("/zh", "en"), "/en");
  assert.equal(switchLocalePath("/zh/academy", "en"), "/en/academy");
  assert.equal(switchLocalePath("/en/studio", "zh"), "/zh/studio");
});
