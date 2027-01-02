import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { searchAcademy, type SearchEntry } from "../lib/academy/search.ts";
import { academy as en } from "../messages/en/academy.ts";
import { academy as zh } from "../messages/zh/academy.ts";

const entries: SearchEntry[] = [
  {
    kind: "course",
    id: "backward-design",
    title: "逆向設計",
    subtitle: "11 課程設計",
    status: "試行版",
    href: "/zh/courses/backward-design",
    keywords: "backward design",
  },
  {
    kind: "discipline",
    id: "C04",
    title: "華語教學語法與偏誤分析",
    subtitle: "C04 · 學科教育專精",
    status: "即將開放",
    href: "#discipline-C04",
    keywords: "C04 Mandarin grammar",
  },
  {
    kind: "path",
    id: "文法會選，寫作卻用不出來",
    title: "文法會選，寫作卻用不出來",
    subtitle: "06.5 知道規則卻用不出來",
    status: "學習路徑",
    href: "#academy-paths",
    keywords: "06.5",
  },
  {
    kind: "planned",
    id: "14.1",
    title: "從學習目標抽取證據",
    subtitle: "14.1 · 教育評量",
    status: "規劃中",
    href: "#discipline-14",
    keywords: "評量證據",
  },
];

test("academy search matches courses, disciplines, paths and planned courses in one list", () => {
  assert.deepEqual(searchAcademy(entries, "逆向").map((e) => e.id), ["backward-design"]);
  assert.deepEqual(searchAcademy(entries, "華語").map((e) => e.id), ["C04"]);
  assert.deepEqual(searchAcademy(entries, "C04").map((e) => e.id), ["C04"]);
  assert.deepEqual(searchAcademy(entries, "文法").map((e) => e.kind), ["path"]);
  assert.deepEqual(searchAcademy(entries, "評量").map((e) => e.id), ["14.1"]);
  // Every token must match; other-locale keywords are searchable.
  assert.deepEqual(searchAcademy(entries, "backward design").map((e) => e.id), ["backward-design"]);
  assert.deepEqual(searchAcademy(entries, "逆向 華語"), []);
  assert.deepEqual(searchAcademy(entries, "不存在的關鍵字"), []);
});

test("academy search kind filter narrows by result kind, never by subject track", () => {
  assert.deepEqual(
    searchAcademy(entries, "", "planned").map((e) => e.id),
    ["14.1"],
  );
  assert.deepEqual(
    searchAcademy(entries, "", "all").map((e) => e.kind),
    ["course", "discipline", "path", "planned"],
  );
  assert.deepEqual(searchAcademy(entries, "華語", "course"), []);
});

test("academy page is a search interface with no track classification (2027-01-01 ruling)", () => {
  const page = readFileSync(new URL("../app/[locale]/academy/page.tsx", import.meta.url), "utf8");
  assert.match(page, /AcademySearch/);
  assert.doesNotMatch(page, /m\.tracks|trackCurrent|styles\.tracks|您教的是哪一個科目/);
  assert.doesNotMatch(page, /academy\?track=/);
  // Legacy ?track= is only carried into course links (ACAD-01/03 data kept).
  assert.match(page, /normalizeAcademyTrack/);
  assert.match(page, /withTrackQuery/);
  // Honest English-example label for the taster in the unified view (ACAD-03).
  assert.match(page, /startLinkEnglishExample/);
  assert.match(page, /englishExampleNote/);
  // Open catalog courses never appear under the planned filter; the
  // flagship carries its catalog id/title as search keywords instead.
  assert.match(page, /course\.status !== "open"/);
  assert.match(page, /planned\.status === "open"/);
});

test("academy page expands planned L3 modules and groups layers by heading, not badge (ACAD-05)", () => {
  const page = readFileSync(new URL("../app/[locale]/academy/page.tsx", import.meta.url), "utf8");
  assert.match(page, /<details className=\{styles\.plannedModules\}>/);
  assert.match(page, /<summary>/);
  assert.match(page, /m\.groups\.plannedModules/);
  assert.match(page, /m\.groups\.researching/);
  assert.match(page, /styles\.layerHeading/);
  assert.match(page, /m\.groups\[layer\]/);
  // No per-row layer badge: layer text appears only as section heading.
  assert.doesNotMatch(page, /badge/i);

  const css = readFileSync(
    new URL("../app/[locale]/academy/academy.module.css", import.meta.url),
    "utf8",
  );
  assert.match(css, /\.plannedModules summary:focus-visible/);
  assert.match(css, /\.layerHeading\s*\{[^}]*border-bottom:/s);
  assert.match(css, /\.searchBox input:focus-visible/);
  assert.doesNotMatch(css, /--shadow-(card|lift)/);
  assert.doesNotMatch(css, /\.track(Current)?\s*\{/);
});

test("search and group copy is bilingual, addresses teachers as 您, and is honest about translation", () => {
  for (const key of ["label", "placeholder", "hint", "results", "empty", "clear"] as const) {
    assert.ok(zh.search[key].length > 0, `zh search.${key}`);
    assert.ok(en.search?.[key]?.length, `en search.${key}`);
  }
  assert.deepEqual(Object.keys(zh.search.kinds), Object.keys(en.search?.kinds ?? {}));
  assert.ok(!JSON.stringify({ search: zh.search, groups: zh.groups, catalog: zh.catalog }).includes("你"));
  assert.doesNotMatch(JSON.stringify(zh.catalog), /二十一學科|一百二十六/);
  assert.doesNotMatch(JSON.stringify(en.catalog), /twenty-one disciplines|126 courses/);
});

test("academy search: plain subject words, IME-safe input, browse hides while searching", () => {
  const page = readFileSync(new URL("../app/[locale]/academy/page.tsx", import.meta.url), "utf8");
  // Teachers type 歷史/英文, not discipline names: synonyms must map them.
  assert.match(page, /"HUM-01": "歷史/);
  assert.match(page, /英文 英語 English/);
  assert.match(page, /id="academy-browse"/);
  const search = readFileSync(
    new URL("../app/[locale]/academy/AcademySearch.tsx", import.meta.url),
    "utf8",
  );
  assert.match(search, /onCompositionStart/);
  assert.match(search, /onCompositionEnd/);
  assert.match(search, /academy-browse/);
  assert.match(search, /copy\.examples\.map/);
  assert.ok(zh.search.examples.includes("歷史"));
});

test("english academy catalog data has no Chinese path, module or course titles", () => {
  const catalog = JSON.parse(
    readFileSync(new URL("../content/catalog.json", import.meta.url), "utf8"),
  );
  const cjk = /[\u3400-\u9fff]/;
  for (const path of catalog.paths) {
    assert.ok(path.titleEn && !cjk.test(path.titleEn), `path ${path.title}`);
  }
  let courses = 0;
  for (const discipline of catalog.disciplines) {
    for (const topicModule of discipline.modules) {
      assert.ok(topicModule.titleEn && !cjk.test(topicModule.titleEn), `module ${topicModule.title}`);
      for (const course of topicModule.courses) {
        courses += 1;
        assert.ok(course.titleEn && !cjk.test(course.titleEn), `course ${course.id}`);
      }
    }
  }
  assert.equal(courses, 126);
  const page = readFileSync(new URL("../app/[locale]/academy/page.tsx", import.meta.url), "utf8");
  assert.match(page, /catalogTitle\(path\)/);
  assert.match(page, /catalogTitle\(course\)/);
  assert.match(page, /catalogTitle\(module\)/);
  assert.doesNotMatch(page, /mandarinNote/);
});
