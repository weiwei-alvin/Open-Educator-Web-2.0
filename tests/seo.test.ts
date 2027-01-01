import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { loadCourse } from "../lib/course/load.ts";
import { languageAlternates, pageMetadata, publicPaths, siteUrl } from "../lib/seo.ts";

const root = join(import.meta.dirname, "..");
const files = (dir: string): string[] =>
  readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

const catalog = ["teaching-present-perfect", "backward-design"].map(loadCourse);

test("the sitemap lists every course page and no personal page", () => {
  const paths = publicPaths(catalog, ["round-1"], false);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of ["", "/academy", "/courses/backward-design/syllabus", "/courses/backward-design/m8", "/courses/teaching-present-perfect/unit-1", "/studio/round-1"]) {
    assert.ok(paths.includes(path), path);
  }
  assert.ok(!paths.some((path) => /portfolio|pathway|practice|report|story/.test(path)));
  assert.ok(publicPaths(catalog, [], true).includes("/micro-course/story"));
});

test("share previews carry the page's own text, address and picture", () => {
  const meta = pageMetadata({ locale: "zh", path: "/about", siteName: "OEW", title: "關於我們", description: "介紹" });
  assert.equal(meta.alternates?.canonical, `${siteUrl}/zh/about`);
  assert.equal(meta.openGraph?.title, "關於我們");
  assert.equal(meta.openGraph?.description, "介紹");
  assert.match(JSON.stringify(meta.openGraph?.images), /\/og\/zh\.png/);
  assert.equal(languageAlternates("/about").en, `${siteUrl}/en/about`);
  for (const locale of ["zh", "en"]) assert.ok(existsSync(join(root, `assets/brand/og/${locale}.png`)), locale);
});

test("every page builds its metadata with pageMetadata", () => {
  const pages = files("app/[locale]").filter((file) => file.endsWith("page.tsx"));
  assert.ok(pages.length >= 17);
  for (const page of pages) assert.match(readFileSync(page, "utf8"), /return pageMetadata\(/, page);
});

test("the 1.0 archive stays out of the site: nothing reads it, and its index matches the folder", () => {
  const sources = ["app", "components", "lib", "content", "messages", "scripts"]
    .flatMap(files)
    .filter((file) => /\.(tsx?|m?js|json|css|webmanifest)$/.test(file));
  for (const file of sources) assert.doesNotMatch(readFileSync(file, "utf8"), /legacy-1\.0/, file);
  const index = readFileSync(join(root, "docs/legacy-1.0/INDEX.md"), "utf8");
  const listed = [...index.slice(index.indexOf("## 搬入清單")).matchAll(/^- `([^`]+)`（(?!已移至)/gm)].map(([, path]) => path);
  const present = files("docs/legacy-1.0").map((file) => file.slice(join(root, "docs/legacy-1.0/").length)).filter((file) => file !== "INDEX.md");
  assert.deepEqual(listed.sort(), present.sort());
});

test("personal pages stay out of search indexes", () => {
  const meta = pageMetadata({ locale: "zh", path: "/portfolio", siteName: "OEW", title: "成長檔案", description: "x", noIndex: true });
  assert.deepEqual(meta.robots, { index: false, follow: false });
  const pub = pageMetadata({ locale: "zh", path: "/about", siteName: "OEW", title: "x", description: "y" });
  assert.equal(pub.robots, undefined);
  for (const page of ["portfolio", "account", "pathway"]) {
    assert.match(readFileSync(join(root, `app/[locale]/${page}/page.tsx`), "utf8"), /noIndex: true/, page);
  }
});
