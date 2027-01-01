import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadCourse } from "../lib/course/load.ts";
import { syllabusView } from "../lib/course/routes.ts";

/**
 * Syllabus acceptance fixes (2027-01-01, Codex spec): concise summary,
 * prerequisites up front, counts computed from data, assessment
 * evidence disclosure, guiding questions kept in the full detail,
 * desktop measure. The 390x844 first-screen screenshot is a manual
 * artifact, recorded in PROGRESS.md.
 */
const flagship = loadCourse("backward-design");
const page = readFileSync(
  new URL("../app/[locale]/courses/[courseId]/syllabus/page.tsx", import.meta.url),
  "utf8",
);
const css = readFileSync(
  new URL(
    "../app/[locale]/courses/[courseId]/syllabus/syllabus.module.css",
    import.meta.url,
  ),
  "utf8",
);

test("summary is concise: outcome only, long intro moved to detail", () => {
  const header = page.slice(page.indexOf("<header"), page.indexOf("</header>"));
  assert.doesNotMatch(header, /s\.intro/);
  assert.match(header, /s\.outcome/);
  // The intro is retained in the course-info disclosure (the other
  // s.intro use is the metadata description).
  assert.equal(page.match(/\{s\.intro\}/g)?.length, 1);
  const outcome = flagship.syllabus!.outcome!;
  for (const text of [outcome.zh, outcome.en]) {
    assert.ok(text.split(/[。．.]/).filter(Boolean).length <= 2, text);
  }
});

test("prerequisites are declared and shown in the summary", () => {
  assert.ok(flagship.syllabus!.prerequisites?.zh.includes("先備"));
  const header = page.slice(page.indexOf("<header"), page.indexOf("</header>"));
  assert.match(header, /s\.prerequisites/);
});

test("counts are computed from data, not written in copy", () => {
  const view = syllabusView(flagship, "zh")!;
  assert.equal(view.modules.length, 9);
  assert.equal(view.modules.reduce((sum, mod) => sum + mod.hours, 0), 24);
  assert.equal(flagship.syllabus!.weeks, 8);
  // No hardcoded count copy left to drift.
  const s = flagship.syllabus as unknown as Record<string, unknown>;
  assert.equal(s.meta, undefined);
  assert.equal(s.cloDetailsLabel, undefined);
  assert.equal(s.capstoneDetailsLabel, undefined);
  assert.doesNotMatch(flagship.syllabus!.modulesHeading.zh, /\d/);
  assert.doesNotMatch(flagship.syllabus!.status!.zh, /九|9/);
  assert.match(page, /view\.modules\.length/);
  assert.match(page, /s\.clo\.length/);
  assert.match(page, /s\.capstone\.length/);
});

test("assessment evidence is its own disclosure", () => {
  assert.ok((flagship.syllabus!.assessment?.length ?? 0) >= 1);
  assert.match(page, /id="assessment-heading"/);
  assert.match(page, /s\.assessment\.map/);
});

test("guiding questions are kept in the full syllabus detail", () => {
  const view = syllabusView(flagship, "zh")!;
  assert.ok(view.modules.every((mod) => mod.question.length > 0));
  assert.match(page, /id="guiding-questions-heading"/);
  assert.match(page, /mod\.question/);
  // Not in the module rows themselves.
  const row = page.slice(page.indexOf("const moduleRow"), page.indexOf("return ("));
  assert.doesNotMatch(row, /question/);
});

test("desktop measure: 960px page, 42rem prose, 32px sections", () => {
  assert.match(css, /\.syllabusPage \{ max-width: 960px; gap: 2rem; \}/);
  assert.match(css, /max-width: 42rem/);
  assert.match(css, /padding-inline: 16px/);
});
