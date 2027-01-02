import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { blockContext, regionName } from "../lib/course/region-names.ts";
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
  assert.match(blockView, /ariaLabel=\{regionName\(locale, context, block\.name, m\.how\)\}/);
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
  assert.match(player, /blockContext\(step\.title, step\.blocks, blockIndex, locale\)/);
  // Goal text, a knowledge card titled with the section name, and a
  // note text would all be named just the section without ordinals.
  const blocks = [
    { type: "text", variant: "goal" },
    { type: "knowledge-card", title: "3.2 理解的六個面向" },
    { type: "text", variant: "note" },
  ];
  assert.deepEqual(
    blocks.map((_, index) => blockContext("3.2 理解的六個面向", blocks, index, "zh")),
    ["3.2 理解的六個面向（1／3）", "3.2 理解的六個面向（2／3）", "3.2 理解的六個面向（3／3）"],
  );
  // Kept label sits between context and title, scene/demo like version-task.
  assert.equal(regionName("zh", "3.1 記憶、理解與遷移", "情境", "小宇的作業"), "3.1 記憶、理解與遷移｜情境｜小宇的作業");
  assert.equal(regionName("en", "3.1 Memory", "Scene", "3.1 Memory"), "3.1 Memory | Scene");
});

// Simulate every course section's region/group/summary accessible
// names (zh and en) from the content files, mirroring BlockView, and
// require each name to be unique within its section. This is the
// regression guard for the duplicate region names found online:
// goal/note text and section-titled cards sharing the section name.
test("no duplicate region names in any course section, zh or en", () => {
  type Loc = string | { zh?: string; en?: string } | undefined;
  type Block = { id: string; type: string; variant?: string; title?: Loc; prompt?: Loc; name?: Loc; body?: Loc; image?: unknown; highlight?: Loc };
  const loc = (value: Loc, locale: string) =>
    typeof value === "string" ? value : value?.[locale as "zh" | "en"] ?? value?.zh ?? "";
  const labels = {
    zh: { scene: "情境", demo: "示範拆解", versionTask: "任務版本切換", extended: "延伸閱讀（想深入再展開）", how: "怎麼做", when: "什麼時候適合", notWhen: "什麼時候不適合" },
    en: { scene: "Scene", demo: "Worked example", versionTask: "Task versions", extended: "Extended reading (open when you want more)", how: "How to do it", when: "When it fits", notWhen: "When it doesn’t" },
  } as const;
  const fold = (locale: string, title: string, context: string) =>
    locale === "en" ? `${title} (${context})` : `${title}（${context}）`;
  const names = (block: Block, context: string, locale: "zh" | "en"): string[] => {
    const m = labels[locale];
    const title = loc(block.title, locale);
    const prompt = loc(block.prompt, locale);
    const out: string[] = [];
    switch (block.type) {
      case "text": {
        const label = block.variant === "scene" || block.variant === "demo" ? m[block.variant] : undefined;
        const name = regionName(locale, context, label, title);
        if (block.variant || title || block.image || block.highlight) out.push(name);
        const paragraphs = loc(block.body, locale).split(/\n\s*\n/).filter((part) => part.trim());
        const total = paragraphs.reduce((sum, part) => sum + part.trim().length, 0);
        if (total > 900 && paragraphs.length >= 2) out.push(fold(locale, m.extended, name));
        break;
      }
      case "choice": case "scale": case "multi": case "sort": case "reflection":
        out.push(regionName(locale, context, prompt)); break;
      case "compare":
        out.push(regionName(locale, context, title), title); break;
      case "glossary":
        out.push(regionName(locale, context, title)); break;
      case "method-card": {
        const name = loc(block.name, locale);
        out.push(fold(locale, name, context), regionName(locale, context, name),
          regionName(locale, context, name, m.how),
          fold(locale, m.when, regionName(locale, context, name)),
          fold(locale, m.notWhen, regionName(locale, context, name)));
        break;
      }
      case "deep-read":
        out.push(fold(locale, title, context), regionName(locale, context, title)); break;
      case "version-task":
        out.push(regionName(locale, context, m.versionTask, title),
          locale === "en" ? `${title} (${m.versionTask})` : `${title}（${m.versionTask}）`); break;
      case "dot-plot": case "subject-case":
        out.push(regionName(locale, context, title), title); break;
      case "knowledge-card": case "flip-card": case "dialogue": case "step-reveal":
      case "timeline": case "media": case "annotated-answer": case "editable-worksheet":
        out.push(regionName(locale, context, title)); break;
    }
    return out;
  };
  const unitsDir = new URL("../content/courses/", import.meta.url);
  const files = readdirSync(unitsDir, { recursive: true })
    .map(String).filter((file) => file.includes("/units/") && file.endsWith(".json"));
  assert.ok(files.length > 10, "course unit files found");
  const duplicates: string[] = [];
  for (const file of files) {
    const unit = JSON.parse(readFileSync(new URL(file, unitsDir), "utf8"));
    for (const step of unit.steps ?? []) {
      for (const locale of ["zh", "en"] as const) {
        const stepTitle = loc(step.title, locale);
        const blocks: Block[] = step.blocks ?? [];
        const localized = blocks.map((block) => ({
          type: block.type, variant: block.variant,
          title: loc(block.title, locale) || undefined,
          prompt: loc(block.prompt, locale) || undefined,
          name: loc(block.name, locale) || undefined,
        }));
        const seen = new Map<string, string>();
        blocks.forEach((block, index) => {
          const context = blockContext(stepTitle, localized, index, locale);
          for (const name of names(block, context, locale)) {
            if (seen.has(name)) duplicates.push(`${file} ${step.id} ${locale}: "${name}" (${seen.get(name)}, ${block.id})`);
            seen.set(name, block.id);
          }
        });
      }
    }
  }
  assert.deepEqual(duplicates, []);
});
