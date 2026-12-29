import assert from "node:assert/strict";
import { loadCourse } from "../lib/course/load.ts";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// FIX-14: package reference analyses (…-pkg-…-answer) start collapsed and
// stay unreadable until the matching …-judge reflection is written (open
// access may open them by hand, still collapsed by default). BlockView is
// JSX with a CSS import, which node --test cannot load, so the component
// contract is pinned from its source and the content pairing is checked
// against the real course JSON.

type JsonBlock = { id: string; type: string };
type JsonCourse = { units: { steps: { blocks: JsonBlock[] }[] }[] };

const course = loadCourse("backward-design") as unknown as JsonCourse;
// FIX-29: the gating markup lives in the GatedReveal primitive now.
const source =
  readFileSync(new URL("../components/course/BlockView.tsx", import.meta.url), "utf8") +
  readFileSync(new URL("../components/course/primitives.tsx", import.meta.url), "utf8");

test("every -pkg-…-answer text block has a same-step -judge reflection", () => {
  let answers = 0;
  for (const unit of course.units) {
    for (const step of unit.steps) {
      const byId = new Map(step.blocks.map((block) => [block.id, block]));
      for (const block of step.blocks) {
        if (!block.id.includes("-pkg-") || !block.id.endsWith("-answer")) continue;
        answers += 1;
        assert.equal(block.type, "text", block.id);
        const judge = byId.get(block.id.replace(/-answer$/, "-judge"));
        assert.equal(judge?.type, "reflection", `${block.id} needs its judge reflection in the same step`);
      }
    }
  }
  assert.ok(answers > 0, "expected package reference analyses in the course");
});

test("reference answers are matched by the -pkg-…-answer id shape only", () => {
  assert.match(source, /id\.includes\("-pkg-"\) && id\.endsWith\("-answer"\)/);
});

test("locked until the judge reflection is written; open access may open by hand", () => {
  assert.match(source, /id\.replace\(\/-answer\$\/, "-judge"\)/);
  assert.match(source, /progress\.reflections\[judgeId\]\?\.trim\(\)/);
  assert.match(source, /open: boolean = openAccess/);
  assert.match(source, /if \(open\) return true;/);
});

test("collapsed or locked content is not rendered, so screen readers cannot read it", () => {
  // Default state is collapsed, the body only mounts when shown, and the
  // locked branch renders only the hint — never the answer body.
  assert.match(source, /useState\(false\)/);
  assert.match(source, /const shown = expanded && !locked;/);
  assert.match(source, /\{shown && \(/);
  const locked = source.slice(source.indexOf("if (locked)"), source.indexOf("aria-expanded"));
  assert.match(locked, /lockedText/);
  assert.doesNotMatch(locked, /TextBody|block\.body/);
});

test("the toggle is a real button exposing its expanded state", () => {
  assert.match(source, /<button\s+type="button"/);
  assert.match(source, /aria-expanded=\{shown\}/);
  assert.match(source, /aria-controls=\{panelId\}/);
  assert.match(source, /onClick=\{\(\) => setExpanded\(!shown\)\}/);
});
