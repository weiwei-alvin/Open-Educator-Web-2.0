import assert from "node:assert/strict";
import { test } from "node:test";
import {
  breadcrumbs,
  currentArea,
  destinations,
  parseGuidance,
  serializeGuidance,
  shouldAutoStartTour,
  shouldShowWelcome,
  TOUR_ANCHORS,
} from "../lib/navigation.ts";
import { navigation as zh } from "../messages/zh/navigation.ts";
import { navigation as en } from "../messages/en/navigation.ts";

test("nested pages still mark their top-level area", () => {
  assert.equal(currentArea("/zh", "zh"), "home");
  assert.equal(currentArea("/zh/academy/backward-design", "zh"), "academy");
  assert.equal(currentArea("/zh/courses/teaching-present-perfect/unit-1", "zh"), "academy");
  assert.equal(currentArea("/en/micro-course", "en"), "pathway");
  assert.equal(currentArea("/zh/help", "zh"), "help");
});

test("breadcrumbs name levels, not raw ids, and mark the current page", () => {
  const crumbs = breadcrumbs("/zh/courses/teaching-present-perfect/unit-1", "zh", zh.crumbs);
  assert.deepEqual(
    crumbs.map((c) => c.label),
    ["首頁", "課程", "微學習：現在完成式", "課程單元"],
  );
  assert.equal(crumbs.at(-1)?.current, true);
  assert.equal(crumbs[0].href, "/zh");
  assert.deepEqual(breadcrumbs("/zh/academy", "zh", zh.crumbs), []);
  const syllabus = breadcrumbs("/en/academy/backward-design", "en", en.crumbs as Record<string, string>);
  assert.equal(syllabus.at(-1)?.label, "Backward design, 24-hour syllabus");
});

test("guidance state is separate and survives bad data", () => {
  assert.equal(shouldShowWelcome(parseGuidance(null)), true);
  assert.equal(shouldShowWelcome(parseGuidance(serializeGuidance({ status: "dismissed", step: 0, tour: "dismissed" }))), false);
  assert.equal(shouldShowWelcome(parseGuidance(serializeGuidance({ status: "completed", step: 3, tour: "completed" }))), false);
  assert.equal(shouldShowWelcome(parseGuidance(serializeGuidance({ status: "in_progress", step: 1, tour: "not_started" }))), true);
  assert.deepEqual(parseGuidance("not json"), { status: "not_started", step: 0, tour: "not_started" });
  assert.deepEqual(parseGuidance('{"status":"bogus","step":-2}'), { status: "not_started", step: 0, tour: "not_started" });
});

test("spotlight tour auto-starts once and tracks separately from welcome", () => {
  assert.equal(shouldAutoStartTour(parseGuidance(null)), true);
  // Old saved state without a tour field still gets the tour once.
  assert.equal(shouldAutoStartTour(parseGuidance('{"status":"dismissed","step":0}')), true);
  assert.equal(shouldAutoStartTour(parseGuidance('{"status":"not_started","step":0,"tour":"completed"}')), false);
  assert.equal(shouldAutoStartTour(parseGuidance('{"status":"not_started","step":0,"tour":"dismissed"}')), false);
  assert.deepEqual([...TOUR_ANCHORS], ["doors", "first-course", "academy", "help", "pathway"]);
  assert.equal(zh.tour.steps.length, TOUR_ANCHORS.length);
  assert.equal(en.tour?.steps?.length, TOUR_ANCHORS.length);
});

test("welcome tasks only point at real destinations", () => {
  const paths = new Set<string>(destinations.map((d) => d.path));
  for (const path of ["/about", "/", "/micro-course", "/academy", "/pathway", "/portfolio"]) {
    assert.ok(path === "/" || paths.has(path), path);
  }
  assert.equal(zh.help.sections.length, 6);
  assert.equal(zh.intro.steps.length, 4);
  assert.equal(en.intro?.steps?.length, 4);
  assert.match(zh.welcome.title, /您/);
  assert.doesNotMatch(JSON.stringify(zh), /你/);
});
