import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// Deployment re-check (2027-01-01) found four accessibility issues:
// 1. The skip link took focus but showed only as a faint blurred box —
//    it sat under the sticky, blurred header.
// 2. Header Tab order (brand, backup, language, nav) disagreed with
//    the visual order (brand, nav, backup, language).
// 3. No banner/contentinfo landmarks in the accessibility tree.
// 4. Repeated accessible names on the M5 page: seven "Flip to see the
//    answer" buttons, two "Next step" buttons, regions named
//    "5.1 真實評量" three times and "您的作品" twice.
// Static source checks in the style of focus-visible.test.ts — they pin
// the structure, not a browser Tab walk or a screen-reader session.

const root = new URL("..", import.meta.url).pathname;
const read = (path: string) => readFileSync(join(root, path), "utf8");

function tsxFiles(dir: string): string[] {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return tsxFiles(path);
    return entry.name.endsWith(".tsx") ? [path] : [];
  });
}

test("skip link is hidden until focus, then clearly visible above the header", () => {
  const css = read("app/globals.css");
  const headerCss = read("components/SiteHeader.module.css");
  const skip = css.match(/\.skip-link \{([^}]*)\}/)?.[1] ?? "";
  // Fixed and stacked above the sticky header (z-index 10), so the
  // header's translucent blur cannot wash the focused link out.
  assert.match(skip, /position: fixed;/);
  const skipZ = Number(skip.match(/z-index: (\d+);/)?.[1]);
  const headerZ = Number(headerCss.match(/\.header \{[^}]*z-index: (\d+);/)?.[1]);
  assert.ok(skipZ > headerZ, `skip-link z-index ${skipZ} must exceed header ${headerZ}`);
  assert.match(skip, /background: var\(--color-panel\);/);
  assert.match(skip, /color: var\(--color-on-panel\);/);
  assert.match(skip, /font-weight: 700;/);
  // Hidden while unfocused, fully unclipped on focus.
  assert.match(css, /\.skip-link:not\(:focus\) \{ clip-path: inset\(50%\); \}/);
  assert.match(css, /\.skip-link:focus \{[^}]*clip-path: none;/);
  // Same two-tone ring as the global :focus-visible.
  assert.match(css, /\.skip-link:focus-visible \{[^}]*outline: 3px solid var\(--ink\);/);
});

test("header DOM order matches the visual order, with no positive tabIndex", () => {
  const header = read("components/SiteHeader.tsx");
  const brand = header.indexOf("styles.brand");
  const menuButton = header.indexOf("styles.menuButton");
  const nav = header.indexOf('id="site-nav"');
  const backup = header.indexOf("<BackupMenu");
  const language = header.indexOf("styles.language");
  assert.ok(brand > -1 && menuButton > brand, "brand first, menu button before the nav it controls");
  assert.ok(nav > menuButton, "nav after its menu button");
  assert.ok(backup > nav, "backup after nav");
  assert.ok(language > backup, "language last");
  assert.doesNotMatch(header, /tabIndex=\{[1-9]/);
  // Grid placement keeps the phone top row and desktop row as before.
  const css = read("components/SiteHeader.module.css");
  assert.match(css, /\.backup \{ grid-column: 2; grid-row: 1;/);
  assert.match(css, /@media \(min-width: 62rem\) \{[\s\S]*?\.nav \{ grid-column: 2; grid-row: 1; \}/);
  assert.match(css, /\.backup \{ grid-column: 3; \}/);
  assert.match(css, /\.language \{ grid-column: 4; \}/);
});

test("expanded backup panel tabs toggle, then its buttons, then language", () => {
  const menu = read("components/BackupMenu.tsx");
  const toggle = menu.indexOf("styles.toggle");
  const panel = menu.indexOf("styles.panel");
  const fileInput = menu.indexOf('type="file"');
  assert.ok(toggle > -1 && panel > toggle, "panel buttons follow the toggle in DOM order");
  // The restore file input stays out of the tab order (previous fix).
  assert.match(menu, /type="file"[\s\S]*?tabIndex=\{-1\}[\s\S]*?aria-hidden="true"/);
  assert.ok(fileInput > panel);
});

test("exactly one banner and one contentinfo landmark, on the site header/footer", () => {
  const files = [...tsxFiles("app"), ...tsxFiles("components")];
  const banners = files.filter((path) => read(path).includes('role="banner"'));
  const contentinfos = files.filter((path) => read(path).includes('role="contentinfo"'));
  assert.deepEqual(banners, ["components/SiteHeader.tsx"]);
  assert.deepEqual(contentinfos, ["components/SiteFooter.tsx"]);
  assert.match(read("components/SiteHeader.tsx"), /<header className=\{styles\.header\} role="banner">/);
  assert.match(read("components/SiteFooter.tsx"), /<footer className=\{styles\.footer\} role="contentinfo">/);
  // The layout renders both outside <main>, so the landmarks are the
  // page-level ones and inner header/footer elements stay scoped.
  const layout = read("app/[locale]/layout.tsx");
  assert.ok(layout.indexOf("<SiteHeader") < layout.indexOf("<main"));
  assert.ok(layout.indexOf("<SiteFooter") > layout.indexOf("</main>"));
});

test("flip and step buttons carry distinguishing accessible names", () => {
  const teaching = read("components/course/teaching.tsx");
  // Flip button name includes the card's own question label.
  assert.match(teaching, /aria-label=\{`\$\{flipped \? m\.flipHide : m\.flipShow\}\$\{punct\(locale\)\.colon\}\$\{card\.label \?\? fallbackLabel\}`\}/);
  // Step controls include the step-reveal title.
  assert.match(teaching, /aria-label=\{`\$\{m\.nextStep\}\$\{punct\(locale\)\.colon\}\$\{title\}/);
  assert.match(teaching, /aria-label=\{`\$\{m\.showAllSteps\}\$\{punct\(locale\)\.colon\}\$\{title\}`\}/);
  assert.match(teaching, /aria-label=\{`\$\{m\.restartSteps\}\$\{punct\(locale\)\.colon\}\$\{title\}`\}/);
  // Other repeated generic controls: annotation, node buttons, groups.
  assert.match(teaching, /aria-label=\{`\$\{m\.annotation\}\$\{punct\(locale\)\.colon\}/);
  assert.match(teaching, /aria-label=\{`\$\{item\.label\}\$\{punct\(locale\)\.open\}\$\{title\}\$\{punct\(locale\)\.close\}`\}/);
  assert.match(teaching, /role="group" aria-label=\{`\$\{title\}\$\{punct\(locale\)\.open\}\$\{m\.versionTask\}\$\{punct\(locale\)\.close\}`\}/);
  // BlockView supplies per-card labels from the front text / glossary term.
  const blockView = read("components/course/BlockView.tsx");
  assert.match(blockView, /label: cardLabel\(card\.front\)/);
  assert.match(blockView, /label: `\$\{term\.name\}\$\{punct\(locale\)\.open\}\$\{term\.term\}\$\{punct\(locale\)\.close\}`/);
});

test("regions get section context so repeated titles and labels differ", () => {
  const teaching = read("components/course/teaching.tsx");
  assert.match(teaching, /aria-label=\{ariaLabel \?\? \(title \? `\$\{label\}\$\{punct\(locale\)\.colon\}\$\{title\}` : label\)\}/);
  const blockView = read("components/course/BlockView.tsx");
  // "Your work" and inline-quiz regions include the block's prompt;
  // titled widgets include context, kind and title.
  assert.match(blockView, /ariaLabel=\{region\(context, messages\.widgets\.writing, block\.prompt\)\}/);
  assert.match(blockView, /ariaLabel=\{region\(context, messages\.widgets\.inlineQuiz, block\.prompt\)\}/);
  assert.match(blockView, /ariaLabel=\{region\(context, messages\.widgets\.knowledgeCard, block\.title\)\}/);
  // UnitPlayer computes the context, with an ordinal for same-type,
  // same-title siblings (the two 5.1 knowledge cards).
  const player = read("components/course/UnitPlayer.tsx");
  assert.match(player, /context=\{blockContext\(step\.title, step\.blocks, blockIndex, locale\)\}/);
  assert.match(player, /siblings\.length < 2/);
  // The player's own next/back buttons name their destination section,
  // so they differ from a step-reveal "Next step" on the same page.
  assert.match(player, /aria-label=\{isLast \? `\$\{m\.finish\}\$\{punct\(locale\)\.colon\}\$\{fullUnit\.title\}` : `\$\{m\.next\}\$\{punct\(locale\)\.colon\}\$\{fullUnit\.steps\[progress\.step \+ 1\]\.title\}`\}/);
});
