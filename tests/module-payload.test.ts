import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { analysisSource, buildAnalysisReport } from "../lib/course/analysis-report.ts";
import { buildDiagnostic, diagnosticSource } from "../lib/course/diagnostic.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { playerMessages } from "../lib/course/player-messages.ts";
import { CONTENT_VERSION } from "../lib/course/content-version.ts";
import { mergeProgress, parseProgress, progressMark, storedProgress, type Progress } from "../lib/course/progress.ts";
import type { Course } from "../lib/course/types.ts";
import { course as courseMessages } from "../messages/zh/course.ts";

// FIX-21: a module page must not carry the whole course. These tests pin
// the slim shapes that replaced the full units array.

const course = localizeCourse(
  JSON.parse(
    readFileSync(new URL("../content/courses/backward-design.json", import.meta.url), "utf8"),
  ) as Course,
  "zh",
);
const m0 = course.units[0];

test("diagnosticSource is far smaller than M0 and yields the same diagnostic", () => {
  const slim = diagnosticSource(m0);
  const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value));
  assert.ok(bytes(slim) < bytes(m0) / 3, `slim ${bytes(slim)} vs full ${bytes(m0)}`);

  // Answer everything the diagnostic reads, choosing the first option and
  // the right answer for scenario checks, then compare both routes.
  const progress: Progress = {
    step: 4,
    reached: 4,
    choices: {},
    reflections: {},
    tries: {},
    finished: true,
  };
  for (const step of m0.steps) {
    for (const block of step.blocks) {
      if (block.type === "choice") {
        progress.choices[block.id] = block.answer ?? block.options[0].id;
        if (block.answer) progress.tries![block.id] = [block.answer];
      } else if (block.type === "multi") {
        progress.choices[block.id] = block.options[0].id;
      } else if (block.type === "scale") {
        for (const group of block.groups) {
          for (const item of group.items) progress.choices[`${block.id}:${item.id}`] = "3";
        }
      } else if (block.type === "reflection") {
        progress.reflections[block.id] = `寫了 ${block.id}`;
      }
    }
  }
  const raw = JSON.stringify(progress);
  assert.deepEqual(
    buildDiagnostic(slim, parseProgress(raw, slim)),
    buildDiagnostic(m0, parseProgress(raw, m0)),
  );
});

test("progressMark reads started/finished from saved progress alone", () => {
  assert.deepEqual(progressMark("m2", null), { id: "m2", started: false, finished: false });
  assert.deepEqual(progressMark("m2", "not json"), { id: "m2", started: false, finished: false });
  assert.equal(progressMark("m2", JSON.stringify({ reached: 1 })).started, true);
  assert.equal(progressMark("m2", JSON.stringify({ choices: { a: "b" } })).started, true);
  const done = progressMark(
    "m2",
    JSON.stringify({ finished: true, finishedAt: "2026-12-29T00:00:00.000Z" }),
  );
  assert.deepEqual(done, {
    id: "m2",
    started: true,
    finished: true,
    finishedAt: "2026-12-29T00:00:00.000Z",
  });
  // A bogus finishedAt is dropped, not trusted.
  assert.equal(progressMark("m2", JSON.stringify({ finished: true, finishedAt: "soon" })).finishedAt, undefined);
});

test("storedProgress keeps writing for the capstone and drops junk shapes", () => {
  const kept = storedProgress(
    JSON.stringify({
      step: 2,
      reached: 3,
      choices: { a: "b", bad: 1 },
      reflections: { "m2-output": "成果" },
      finished: true,
    }),
  );
  assert.deepEqual(kept.choices, { a: "b" });
  assert.deepEqual(kept.reflections, { "m2-output": "成果" });
  assert.equal(kept.finished, true);
  assert.deepEqual(storedProgress("[1,2]"), {
    step: 0,
    reached: 0,
    contentVersion: CONTENT_VERSION,
    choices: {},
    reflections: {},
    finished: false,
  });
});

test("playerMessages carries every player key and nothing else", () => {
  const picked = playerMessages(courseMessages);
  const omitted = [
    "h5p",
    "reviewStatus",
    "backToAcademy",
    "startFirst",
    "syllabusLink",
    "unitsHeading",
    "backToCourse",
    "diagnostic",
    "analysisReport",
    "capstone",
    "practiceReport",
  ];
  assert.deepEqual(
    Object.keys(picked).sort(),
    Object.keys(courseMessages)
      .filter((key) => !omitted.includes(key))
      .sort(),
  );
});

test("analysisSource yields the same M1 report as the full unit", () => {
  const m1 = course.units[1];
  const slim = analysisSource(m1);
  const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value));
  assert.ok(bytes(slim) < bytes(m1) / 10, `slim ${bytes(slim)} vs full ${bytes(m1)}`);
  const progress: Progress = {
    step: 5,
    reached: 5,
    choices: {},
    reflections: {},
    finished: true,
  };
  for (const step of m1.steps) {
    for (const block of step.blocks) {
      if (block.type === "multi") progress.choices[block.id] = block.options[0].id;
      if (block.type === "reflection") progress.reflections[block.id] = `寫了 ${block.id}`;
    }
  }
  const raw = JSON.stringify(progress);
  assert.deepEqual(
    buildAnalysisReport(slim, parseProgress(raw, slim)),
    buildAnalysisReport(m1, parseProgress(raw, m1)),
  );
});

test("mergeProgress keeps answers for sections not loaded yet", () => {
  const stored: Progress = {
    step: 3,
    reached: 3,
    choices: { later: "a", shared: "old" },
    reflections: { later: "先寫的" },
    tries: { q: ["x"] },
    revealed: ["q"],
    finished: false,
  };
  const next: Progress = {
    step: 0,
    reached: 3,
    choices: { shared: "new" },
    reflections: { later: "" },
    finished: false,
  };
  const merged = mergeProgress(stored, next);
  assert.deepEqual(merged.choices, { later: "a", shared: "new" });
  // An explicitly cleared reflection stays cleared.
  assert.deepEqual(merged.reflections, { later: "" });
  assert.deepEqual(merged.tries, { q: ["x"] });
  assert.deepEqual(merged.revealed, ["q"]);
  assert.equal(merged.step, 0);
});
