import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// 小卡派工：無障礙舊詞清理。Red kind labels were removed visually;
// they must not survive in region/group accessible names either.
// Regions are named by section context plus the block's own
// title/prompt. Kept: 情境／示範拆解、任務版本切換、想深讀看這篇.
const OLD_ZH = ["知識卡", "內嵌互動題", "可批註作答卷", "可修改作業單", "分步展示", "翻面卡（先回想", "對照表", "點陣圖", "科目切換案例", "摺疊區塊", "您的作品", "本節目標", "原理", "收束", "提醒"];
const OLD_EN = ["Knowledge card", "Inline question", "Annotated answer sheet", "Editable worksheet", "Step by step", "Flip cards (recall", "Comparison", "Dot plot", "Subject cases", "Folded section", "Your work", "Section goal", "Principle", "Wrap-up"];

test("widget kind names are gone from messages, zh and en", () => {
  const zh = read("messages/zh/course.ts");
  const en = read("messages/en/course.ts");
  for (const term of OLD_ZH) assert.ok(!zh.includes(`"${term}"`), `zh still has ${term}`);
  for (const term of OLD_EN) assert.ok(!en.includes(`"${term}"`), `en still has ${term}`);
  // Kept labels stay.
  assert.match(zh, /scene: "情境", demo: "示範拆解"/);
  assert.match(zh, /versionTask: "任務版本切換"/);
  assert.match(en, /versionTask: "Task versions"/);
});

test("region names use context plus title/prompt, not widget kind", () => {
  const blockView = read("components/course/BlockView.tsx");
  const regionCalls = blockView.match(/region\(context,[^)]*\)/g) ?? [];
  assert.ok(regionCalls.length >= 10);
  for (const call of regionCalls) {
    if (call.includes("versionTask")) continue; // kept label
    assert.ok(!call.includes("messages.widgets"), call);
  }
  assert.match(blockView, /region\(context, messages\.widgets\.versionTask, block\.title\)/);
  // Scene/demo marking is the only text variant in the name.
  assert.match(blockView, /block\.variant === "scene" \|\| block\.variant === "demo" \? messages\.widgets\[block\.variant\] : undefined/);
  // Method-card steps are named by what they are: 怎麼做.
  assert.match(blockView, /ariaLabel=\{`\$\{block\.name\}/);
  assert.match(read("messages/zh/course.ts"), /how: "怎麼做"/);
  assert.match(read("messages/en/course.ts"), /how: "How to do it"/);
});

test("group names and fold summaries carry no kind label", () => {
  const teaching = read("components/course/teaching.tsx");
  assert.ok(!teaching.includes("m.dotPlot") && !teaching.includes("m.subjectCase"));
  assert.match(teaching, /role="group" aria-label=\{title\}/);
  // Version-task group keeps its kept label.
  assert.match(teaching, /role="group" aria-label=\{`\$\{title\}\$\{punct\(locale\)\.open\}\$\{m\.versionTask\}/);
  const fold = teaching.slice(teaching.indexOf("export function FoldBlock"));
  const summary = fold.slice(0, fold.indexOf("</summary>"));
  assert.ok(!summary.includes("{label}"), "fold summary has no kind label, hidden or visible");
});

test("same-named sibling blocks get ordinals regardless of type", () => {
  const player = read("components/course/UnitPlayer.tsx");
  assert.match(player, /return named\.title \?\? named\.prompt \?\? named\.name \?\? named\.variant \?\? block\.type;/);
});
