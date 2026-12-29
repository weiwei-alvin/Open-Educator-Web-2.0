import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { playerMessages } from "../lib/course/player-messages.ts";
import { course as zh } from "../messages/zh/course.ts";
import { course as en } from "../messages/en/course.ts";

// FIX-27: reading-page first screen + visual convergence. No browser is
// available in this environment, so these pin the structure and tokens the
// CSS measurement in PROGRESS.md is derived from; they are not screenshots.

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const cssFiles = ["app", "components"].flatMap((dir) =>
  readdirSync(new URL(`../${dir}`, import.meta.url), { recursive: true })
    .map(String)
    .filter((name) => name.endsWith(".css"))
    .map((name) => `${dir}/${name}`),
);

test("one radius token, no card shadows, no grid behind reading text", () => {
  const tokens = read("app/tokens.css");
  assert.match(tokens, /--radius: 0\.5rem;/);
  for (const file of cssFiles) {
    const css = read(file);
    assert.doesNotMatch(css, /--shadow-(card|lift)/, file);
    for (const [, value] of css.matchAll(/border-radius: ([^;]+);/g)) {
      assert.ok(
        ["var(--radius)", "50%", "inherit", "999px", "0 var(--radius) var(--radius) 0"].includes(value),
        `${file}: border-radius ${value}`,
      );
    }
  }
  assert.doesNotMatch(read("app/globals.css"), /background-image/);
});

test("titles are Noto Serif TC and action buttons are the two shared kinds", () => {
  assert.match(read("lib/fonts.ts"), /Noto_Serif_TC/);
  assert.match(read("app/tokens.css"), /--font-chinese-title: var\(--font-serif-tc\), "Noto Serif TC"/);
  const globals = read("app/globals.css");
  assert.match(globals, /\.btn-primary, \.btn-secondary \{[^}]*border-radius: var\(--radius\);/s);
  assert.doesNotMatch(globals, /\.btn-(primary|secondary)[^{]*\{[^}]*box-shadow/s);
  const player = read("components/course/UnitPlayer.tsx");
  assert.doesNotMatch(player, /styles\.(main|quiet)/);
  assert.match(player, /className="btn-primary" onClick=\{forward\}/);
});

test("section list is a sidebar, a dropdown drawer on phones, controls at section end", () => {
  const css = read("components/course/UnitPlayer.module.css");
  assert.match(css, /@media \(min-width: 62rem\) \{[^}]*grid-template-columns: 15rem minmax\(0, 1fr\)/s);
  assert.match(css, /\.panel \{ display: none; \}/);
  assert.match(css, /\.panelOpen \{[^}]*position: absolute;/s);
  const player = read("components/course/UnitPlayer.tsx");
  assert.match(player, /aria-expanded=\{drawerOpen\}/);
  assert.match(player, /aria-controls=\{panelId\}/);
  // Focus mode + timer render after the section blocks, in the footer.
  assert.ok(player.indexOf("<FocusToggle") > player.indexOf("step.blocks.map"));
  assert.ok(player.indexOf("<StepTimer") > player.indexOf("step.blocks.map"));
});

test("reading pages demote the H1 and show an autosave note", () => {
  for (const page of [
    "app/[locale]/courses/[courseId]/[unitId]/page.tsx",
  ]) {
    assert.match(read(page), /page page--reading/, page);
  }
  assert.match(read("app/globals.css"), /\.page--reading h1 \{ font-size: clamp\(1\.5rem,/);
  const messages = playerMessages(zh as never);
  assert.match(messages.autoSaved, /\{time\}/);
  assert.ok(messages.autoSaveNote.length > 0);
  assert.match(en.autoSaved, /\{time\}/);
  assert.match(read("components/course/UnitPlayer.tsx"), /progress\.savedAt/);
});
