import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// D-22: explicit aria-live regions for answer feedback, worksheet checks,
// academy search counts and feedback-form status. Static source checks in
// the style of reading-page.test.ts — they pin the structure, they are not
// a screen-reader test (that remains unverified; see PROGRESS.md).

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("check feedback is a polite live region that receives focus when finished", () => {
  const source = read("components/course/Check.tsx");
  assert.match(source, /role="status"\s+aria-live="polite"\s+aria-atomic="true"/);
  // Solving/revealing unmounts the focused button; focus must land on the
  // explanation, and only on that transition.
  assert.match(source, /feedbackRef\.current\?\.focus\(\)/);
  assert.match(source, /over && !wasOver\.current/);
});

test("worksheet announces check/finish results once, not while typing", () => {
  const source = read("components/worksheet/Worksheet.tsx");
  assert.match(source, /className="visually-hidden" role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(source, /onClick=\{runCheck\}/);
  assert.match(source, /announce\(text\)/);
  // The visible result blocks must not be live regions: they recompute on
  // every keystroke while checking / after saving.
  assert.doesNotMatch(source, /<div role="status"/);
  // Cannot-save is the one assertive announcement.
  assert.match(source, /aria-live=\{cannotSave \? "assertive" : undefined\}/);
});

test("academy search announces the count after a pause, not per keystroke", () => {
  const source = read("app/[locale]/academy/AcademySearch.tsx");
  assert.match(source, /className="visually-hidden" role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(source, /setTimeout\(/);
  assert.doesNotMatch(source, /searchCount\} role="status"/);
});

test("feedback form keeps one live region across success and keeps button focus", () => {
  const source = read("components/feedback/FeedbackForm.tsx");
  assert.equal(source.match(/aria-live="polite"/g)?.length, 1);
  assert.match(source, /noticeRef\.current\?\.focus\(\)/);
  // aria-disabled instead of disabled, so sending does not drop focus.
  assert.match(source, /aria-disabled=\{status === "sending"\}/);
  assert.doesNotMatch(source, /(?<!aria-)disabled=\{status === "sending"\}/);
});
