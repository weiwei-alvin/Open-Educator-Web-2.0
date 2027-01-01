import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// 小卡派工：課程頁紅字元件標籤只留必要標籤。Most widgets explain
// themselves through title and controls, so the red kind label is
// hidden unless a teacher needs it to recognise the block's role.
test("red widget kind labels are opt-in, not shown by default", () => {
  const teaching = read("components/course/teaching.tsx");
  assert.match(teaching, /showLabel = false/);
  assert.match(teaching, /\{showLabel && <p className=\{styles\.kind\}>\{label\}<\/p>\}/);
  // The label stays in the region's accessible name either way.
  assert.match(
    teaching,
    /aria-label=\{ariaLabel \?\? \(title \? `\$\{label\}\$\{punct\(locale\)\.colon\}\$\{title\}` : label\)\}/,
  );
  // Only the version task opts in inside teaching.tsx; scene/demo
  // marking opts in from BlockView. Nothing else may show the label.
  const optIns = teaching.match(/showLabel>/g) ?? [];
  assert.equal(optIns.length, 1, "only VersionTaskCard passes bare showLabel");
  assert.match(teaching, /kind="versionTask"[^>]*showLabel>/);
  const blockView = read("components/course/BlockView.tsx");
  assert.match(blockView, /showLabel=\{block\.variant === "scene" \|\| block\.variant === "demo"\}/);
  assert.equal((blockView.match(/showLabel/g) ?? []).length, 1);
});

test("fold summaries carry their title without a red label", () => {
  const teaching = read("components/course/teaching.tsx");
  const fold = teaching.slice(teaching.indexOf("export function FoldBlock"));
  const summary = fold.slice(0, fold.indexOf("</summary>"));
  assert.ok(!summary.includes("styles.kind"), "no red kind label in fold summary");
  // The label remains available to screen readers, and the visible
  // title (for example 「想深讀看這篇」) carries the summary.
  assert.match(summary, /<span className="visually-hidden">\{label\}/);
  assert.match(summary, /\{title\}/);
});
