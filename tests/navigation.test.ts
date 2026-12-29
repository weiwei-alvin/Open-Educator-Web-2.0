import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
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
import { courseCrumbLabels } from "../lib/course/routes.ts";
import type { Course } from "../lib/course/types.ts";

// Course and unit breadcrumb names come from the catalog (FIX-25),
// merged over the generic labels exactly as the layout does.
const catalog = ["teaching-present-perfect", "backward-design"].map(
  (id) =>
    JSON.parse(
      readFileSync(new URL(`../content/courses/${id}.json`, import.meta.url), "utf8"),
    ) as Course,
);
const labels = (locale: "zh" | "en") => ({
  ...(locale === "zh" ? zh : en).crumbs,
  ...courseCrumbLabels(catalog, locale),
});

test("nested pages still mark their top-level area", () => {
  assert.equal(currentArea("/zh", "zh"), "home");
  assert.equal(currentArea("/zh/courses/backward-design/syllabus", "zh"), "academy");
  assert.equal(currentArea("/zh/courses/backward-design/m0", "zh"), "academy");
  assert.equal(currentArea("/zh/courses/teaching-present-perfect/unit-1", "zh"), "academy");
  assert.equal(currentArea("/en/micro-course", "en"), "pathway");
  assert.equal(currentArea("/zh/help", "zh"), "help");
});

test("breadcrumbs name levels, not raw ids, and mark the current page", () => {
  const crumbs = breadcrumbs("/zh/courses/teaching-present-perfect/unit-1", "zh", labels("zh"));
  assert.deepEqual(
    crumbs.map((c) => c.label),
    ["首頁", "課程", "逆向設計——以現在完成式為例", "單元一：為什麼教了卻不會用？"],
  );
  assert.equal(crumbs.at(-1)?.current, true);
  assert.equal(crumbs[0].href, "/zh");
  assert.deepEqual(breadcrumbs("/zh/academy", "zh", zh.crumbs), []);
  const syllabus = breadcrumbs("/en/courses/backward-design/syllabus", "en", labels("en"));
  assert.equal(syllabus.at(-1)?.label, "Syllabus");
  assert.equal(
    syllabus.at(-2)?.label,
    "Backward Design: Planning for Understanding and Transfer",
  );
  const moduleCrumb = breadcrumbs("/zh/courses/backward-design/m3", "zh", labels("zh"));
  assert.equal(moduleCrumb.at(-1)?.label, "模組 M3：從記得走向理解與遷移");
});

test("every breadcrumb href on every route resolves to a real page (crawl)", () => {
  // Route patterns from the app router; [param] matches one segment.
  const appDir = new URL("../app/[locale]/", import.meta.url);
  const patterns = readdirSync(appDir, { recursive: true })
    .map(String)
    .filter((entry) => entry.endsWith("page.tsx"))
    .map((entry) => entry.replace(/\/?page\.tsx$/, "").split("/").filter(Boolean));
  assert.ok(patterns.length >= 15, `only ${patterns.length} routes found`);
  const sample: Record<string, string> = {
    courseId: "teaching-present-perfect",
    unitId: "unit-1",
    roundId: "round-1",
  };
  const resolves = (href: string, locale: string) => {
    const segments = href.replace(new RegExp(`^/${locale}`), "").split("/").filter(Boolean);
    return patterns.some(
      (pattern) =>
        pattern.length === segments.length &&
        pattern.every((part, i) => part.startsWith("[") || part === segments[i]),
    );
  };
  const missing: string[] = [];
  let checked = 0;
  for (const locale of ["zh", "en"] as const) {
    const localeLabels = labels(locale);
    for (const pattern of patterns) {
      const pathname = `/${locale}/${pattern
        .map((part) => (part.startsWith("[") ? sample[part.slice(1, -1)] ?? "sample" : part))
        .join("/")}`;
      for (const crumb of breadcrumbs(pathname, locale, localeLabels)) {
        checked++;
        if (!resolves(crumb.href, locale)) missing.push(`${pathname} -> ${crumb.href}`);
      }
    }
  }
  assert.ok(checked > 0);
  assert.deepEqual(missing, []);
  // The courses level itself points at the Academy, not a missing index.
  const crumbs = breadcrumbs("/zh/courses/teaching-present-perfect/unit-1", "zh", labels("zh"));
  assert.equal(crumbs[1].href, "/zh/academy");
  assert.equal(crumbs[2].href, "/zh/courses/teaching-present-perfect");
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
  assert.equal(shouldAutoStartTour(parseGuidance(null)), false);
  // Old saved state without a tour field still gets the tour once.
  assert.equal(shouldAutoStartTour(parseGuidance('{"status":"dismissed","step":0}')), false);
  assert.equal(shouldAutoStartTour(parseGuidance('{"status":"not_started","step":0,"tour":"in_progress"}')), true);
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
