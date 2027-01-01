import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// Keyboard focus must always be visible. The header restore control was a
// clipped 1px file input in the tab order: Tab landed on it and the global
// :focus-visible outline was clipped away, so nothing showed. The capstone
// restore control wrapped a `hidden` input in a label, which keyboard users
// could not reach at all. Both now use a visible button that opens an input
// kept out of the tab order. Static source checks in the style of
// aria-live.test.ts — they pin the structure, not a browser Tab walk.

const root = new URL("..", import.meta.url).pathname;
const read = (path: string) => readFileSync(join(root, path), "utf8");

function tsxFiles(dir: string): string[] {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return tsxFiles(path);
    return entry.name.endsWith(".tsx") ? [path] : [];
  });
}

test("global focus-visible ring exists for keyboard focus", () => {
  const css = read("app/globals.css");
  assert.match(css, /:focus-visible \{\s*outline: 3px solid var\(--ink\);/);
});

test("every file input is opened by a visible button, never a tab stop itself", () => {
  const withFileInputs = [...tsxFiles("app"), ...tsxFiles("components")].filter((path) =>
    read(path).includes('type="file"'),
  );
  assert.deepEqual(withFileInputs.sort(), [
    "components/BackupMenu.tsx",
    "components/course/CapstoneReport.tsx",
  ]);
  for (const path of withFileInputs) {
    const source = read(path);
    // The clipped input must not take keyboard focus or duplicate the
    // button in the accessibility tree.
    assert.match(source, /type="file"[\s\S]*?tabIndex=\{-1\}[\s\S]*?aria-hidden="true"/, path);
    assert.doesNotMatch(source, /type="file"[^>]*\shidden[\s/>]/, path);
    // A visible button opens it, so focus lands where the ring can show.
    assert.match(source, /onClick=\{\(\) => fileRef\.current\?\.click\(\)\}/, path);
  }
});

test("no label wraps a hidden control as its only way in", () => {
  for (const path of [...tsxFiles("app"), ...tsxFiles("components")]) {
    assert.doesNotMatch(read(path), /<label[^>]*>[\s\S]*?<input[^>]*\shidden[\s/>]/, path);
  }
});
