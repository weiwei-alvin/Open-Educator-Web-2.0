import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { citationParts } from "../lib/course/citation.ts";
import { loadCourse } from "../lib/course/load.ts";
import { courseCrumbLabels } from "../lib/course/routes.ts";
import { punct } from "../lib/punct.ts";

test("citation asterisks split into italic journal/book titles", () => {
  assert.deepEqual(
    citationParts(
      "Soderstrom, N. C., & Bjork, R. A. (2015). Learning versus performance: An integrative review. *Perspectives on Psychological Science, 10*(2), 176–199.",
    ),
    [
      {
        text: "Soderstrom, N. C., & Bjork, R. A. (2015). Learning versus performance: An integrative review. ",
        italic: false,
      },
      { text: "Perspectives on Psychological Science, 10", italic: true },
      { text: "(2), 176–199.", italic: false },
    ],
  );
  // Unmatched asterisk stays literal; plain citations pass through.
  assert.deepEqual(citationParts("a * b"), [{ text: "a * b", italic: false }]);
  assert.deepEqual(citationParts("plain"), [{ text: "plain", italic: false }]);
});

test("every backward-design citation renders without literal asterisks", () => {
  const course = loadCourse("backward-design");
  const citations: string[] = [];
  const walk = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") {
      for (const [key, entry] of Object.entries(value)) {
        if (key === "citation" && typeof entry === "string") citations.push(entry);
        else walk(entry);
      }
    }
  };
  walk(course.units);
  assert.ok(citations.length >= 62, `expected deep-read citations, got ${citations.length}`);
  for (const citation of citations) {
    const rendered = citationParts(citation).map((part) => part.text).join("");
    assert.ok(!rendered.includes("*"), citation);
  }
  const blockView = readFileSync("components/course/BlockView.tsx", "utf8");
  assert.match(blockView, /<CitationText citation=\{block\.citation\} \/>/);
  assert.match(blockView, /<CitationText citation=\{citation\} \/>/);
});

test("English punctuation is halfwidth, Chinese keeps fullwidth", () => {
  assert.equal(punct("en").colon, ": ");
  assert.equal(punct("zh").colon, "：");
  const course = loadCourse("backward-design");
  const en = courseCrumbLabels([course], "en");
  const zh = courseCrumbLabels([course], "zh");
  assert.ok(Object.values(en).every((label) => !label.includes("：")), JSON.stringify(en));
  assert.ok(Object.values(zh).some((label) => label.includes("：")));
});

test("English home topic keeps the word gap before the circled word", () => {
  const css = readFileSync("components/MarkedTopic.module.css", "utf8");
  assert.match(css, /\.ruled \.marked \{[^}]*margin-inline-start/);
});
