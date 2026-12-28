import assert from "node:assert/strict";
import { test } from "node:test";
import { paragraphs } from "../lib/course/paragraphs.ts";

// BlockView maps each entry to its own <p>, so a body with blank lines
// must come back as several paragraphs, not one blob.
test("text block body splits into paragraphs on blank lines", () => {
  assert.deepEqual(paragraphs("第一段。\n\n第二段。\n\n第三段。"), ["第一段。", "第二段。", "第三段。"]);
  assert.deepEqual(paragraphs("只有一段。"), ["只有一段。"]);
  assert.deepEqual(paragraphs("同一段\n換行不切段。"), ["同一段\n換行不切段。"]);
  assert.deepEqual(paragraphs("甲。\n\n\n\n乙。"), ["甲。", "乙。"]);
  assert.deepEqual(paragraphs("甲。\r\n\r\n乙。"), ["甲。", "乙。"]);
  assert.deepEqual(paragraphs("  甲。  \n \n  乙。  "), ["甲。", "乙。"]);
  assert.deepEqual(paragraphs(""), []);
  assert.deepEqual(paragraphs(undefined), []);
});
