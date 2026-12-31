import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  CLUSTERS,
  DISCIPLINE_CODE_PATTERN,
  DISCIPLINES,
  DOMAIN_ORDER,
  ENGLISH_SPECIALIZATION,
  LANGUAGE_CLUSTER_CORE,
  MANDARIN_SPECIALIZATION,
  TRACKS,
  UNIVERSAL_CORE,
  UNIVERSAL_VIEW_ID,
  courseMatchesTrack,
  courseMatchesUniversalCore,
  getDiscipline,
  getPublicTracks,
  resolveTrackDomains,
  resolveTrackLayers,
  resolveUniversalDomains,
  type DisciplineDef,
  type TrackDef,
} from "../lib/academy/registry.ts";
import {
  domains,
  englishSpecialization,
  mandarinDomains,
  mandarinSpecialization,
  tracks,
  universalCore,
} from "../app/[locale]/academy/structure.ts";
import {
  academyHref,
  normalizeAcademyTrack,
  withTrackQuery,
} from "../lib/course/routes.ts";
import { academy as en } from "../messages/en/academy.ts";
import { academy as zh } from "../messages/zh/academy.ts";
import { navigation as enNav } from "../messages/en/navigation.ts";
import { navigation as zhNav } from "../messages/zh/navigation.ts";

test("universal core is 15 disciplines and excludes language-cluster 06 and subject codes", () => {
  const expected = [
    "01", "02", "03", "04",
    "11", "12", "13", "14", "15",
    "16", "17", "18",
    "19", "20", "21",
  ];
  assert.deepEqual([...UNIVERSAL_CORE].sort(), expected);
  assert.deepEqual([...universalCore].sort(), expected);
  assert.equal(UNIVERSAL_CORE.includes("06"), false);
  for (const code of [...ENGLISH_SPECIALIZATION, ...MANDARIN_SPECIALIZATION]) {
    assert.equal(UNIVERSAL_CORE.includes(code), false, `${code} must not be in universal core`);
  }
});

test("clusters define language (active), humanities (planned), and stem (planned) with zero overlap", () => {
  assert.deepEqual(
    CLUSTERS.map(({ id, status, disciplines }) => ({ id, status, disciplines: [...disciplines] })),
    [
      { id: "language", status: "active", disciplines: ["06"] },
      { id: "humanities", status: "planned", disciplines: ["HUM-01"] },
      { id: "stem", status: "planned", disciplines: ["STEM-01"] },
    ],
  );
  assert.deepEqual([...LANGUAGE_CLUSTER_CORE], ["06"]);
  assert.equal(DISCIPLINES.length, 35);
  assert.equal(new Set(DISCIPLINES.map((d) => d.code)).size, 35);
  for (const d of DISCIPLINES) {
    assert.match(d.code, DISCIPLINE_CODE_PATTERN, d.code);
  }
});

test("english track resolves to 21 disciplines in five domains with backward-compatible order", () => {
  const layers = resolveTrackLayers("english");
  assert.equal(layers.universal.length, 15);
  assert.deepEqual(layers.cluster.map((d) => d.code), ["06"]);
  assert.deepEqual(layers.subject.map((d) => d.code), [...ENGLISH_SPECIALIZATION]);
  assert.deepEqual([...englishSpecialization], ["05", "07", "08", "09", "10"]);

  assert.deepEqual(
    domains.map(({ key, disciplines }) => [key, disciplines]),
    [
      ["foundations", ["01", "02", "03", "04"]],
      ["specialization", ["05", "06", "07", "08", "09", "10"]],
      ["curriculum", ["11", "12", "13", "14", "15"]],
      ["practice", ["16", "17", "18"]],
      ["profession", ["19", "20", "21"]],
    ],
  );
  assert.deepEqual(domains.map(({ key }) => key), DOMAIN_ORDER.map(({ key }) => key));
});

test("mandarin track resolves to 23 disciplines with C09-C12 extending 13-17", () => {
  const layers = resolveTrackLayers("mandarin");
  assert.equal(layers.universal.length, 10);
  assert.deepEqual(layers.cluster.map((d) => d.code), ["06"]);
  assert.deepEqual(
    layers.subject.map((d) => d.code),
    Array.from({ length: 12 }, (_, i) => `C${String(i + 1).padStart(2, "0")}`),
  );
  assert.deepEqual([...mandarinSpecialization], layers.subject.map((d) => d.code));

  assert.deepEqual(getDiscipline("C09")?.extends, ["13"]);
  assert.deepEqual(getDiscipline("C10")?.extends, ["14"]);
  assert.deepEqual(getDiscipline("C11")?.extends, ["15"]);
  assert.deepEqual(getDiscipline("C12")?.extends, ["16", "17"]);

  assert.deepEqual(
    mandarinDomains.map(({ key, disciplines }) => [key, disciplines]),
    [
      ["foundations", ["01", "02", "03", "04"]],
      ["specialization", ["06", "C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08"]],
      ["curriculum", ["11", "12", "C09", "C10", "C11"]],
      ["practice", ["18", "C12"]],
      ["profession", ["19", "20", "21"]],
    ],
  );
});

test("future history and math tracks attach cleanly via cluster without modifying page logic", () => {
  const extendedDisciplines: readonly DisciplineDef[] = [
    ...DISCIPLINES,
    { code: "HIST-01", layer: "subject", domain: "specialization", trackId: "history" },
    { code: "HIST-02", layer: "subject", domain: "specialization", trackId: "history" },
    { code: "MATH-01", layer: "subject", domain: "specialization", trackId: "math" },
    { code: "MATH-02", layer: "subject", domain: "specialization", trackId: "math" },
  ];
  const extendedTracks: readonly TrackDef[] = [
    ...TRACKS,
    { id: "history", clusterId: "humanities", visibility: "draft" },
    { id: "math", clusterId: "stem", visibility: "public" },
  ];
  const options = { disciplines: extendedDisciplines, tracks: extendedTracks };

  const historyDomains = resolveTrackDomains("history", options);
  const mathDomains = resolveTrackDomains("math", options);

  assert.deepEqual(
    historyDomains.find((d) => d.key === "specialization")?.disciplines,
    ["HUM-01", "HIST-01", "HIST-02"],
  );
  assert.deepEqual(
    mathDomains.find((d) => d.key === "specialization")?.disciplines,
    ["STEM-01", "MATH-01", "MATH-02"],
  );
  assert.equal(historyDomains.flatMap((d) => d.disciplines).length, 18);
  assert.equal(mathDomains.flatMap((d) => d.disciplines).length, 18);

  // Language cluster core 06 never leaks into non-language tracks.
  assert.equal(courseMatchesTrack({ discipline: "06" }, "english", options), true);
  assert.equal(courseMatchesTrack({ discipline: "06" }, "mandarin", options), true);
  assert.equal(courseMatchesTrack({ discipline: "06" }, "history", options), false);
  assert.equal(courseMatchesTrack({ discipline: "06" }, "math", options), false);

  // Universal core appears on every track unless narrowed by course.tracks or replacedUniversal.
  assert.equal(courseMatchesTrack({ discipline: "11" }, "english", options), true);
  assert.equal(courseMatchesTrack({ discipline: "11" }, "mandarin", options), true);
  assert.equal(courseMatchesTrack({ discipline: "11" }, "history", options), true);
  assert.equal(courseMatchesTrack({ discipline: "11" }, "math", options), true);
  assert.equal(
    courseMatchesTrack({ discipline: "11", tracks: ["english", "history"] }, "history", options),
    true,
  );
  assert.equal(
    courseMatchesTrack({ discipline: "11", tracks: ["english", "history"] }, "math", options),
    false,
  );
  assert.equal(courseMatchesTrack({ discipline: "13" }, "mandarin", options), false);
  assert.equal(courseMatchesTrack({ discipline: "13" }, "history", options), true);
  assert.equal(courseMatchesTrack({ discipline: "13" }, "math", options), true);

  // Subject specialization stays isolated to its own track.
  assert.equal(courseMatchesTrack({ discipline: "HIST-01" }, "history", options), true);
  assert.equal(courseMatchesTrack({ discipline: "HIST-01" }, "math", options), false);
  assert.equal(courseMatchesTrack({ discipline: "MATH-01" }, "math", options), true);
  assert.equal(courseMatchesTrack({ discipline: "C04" }, "mandarin", options), true);
  assert.equal(courseMatchesTrack({ discipline: "C04" }, "english", options), false);

  // Draft tracks are hidden from public listing.
  assert.deepEqual(
    getPublicTracks(extendedTracks).map((t) => t.id),
    ["english", "mandarin", "math"],
  );
  assert.deepEqual([...tracks], ["english", "mandarin"]);
});

test("all 35 registered disciplines have bilingual names and Chinese copy addresses teachers as 您", () => {
  for (const { code } of DISCIPLINES) {
    assert.ok(zh.disciplines[code as keyof typeof zh.disciplines]?.length > 0, `zh ${code}`);
    assert.ok(en.disciplines?.[code as keyof typeof en.disciplines]?.length > 0, `en ${code}`);
  }
  const zhCopy = JSON.stringify({
    intro: zh.intro,
    layers: zh.layers,
    search: zh.search,
    groups: zh.groups,
    domains: zh.domains,
    disciplines: zh.disciplines,
  });
  assert.ok(!zhCopy.includes("你"), zhCopy);
});

test("universal core view shows only 15 universal disciplines and no language or subject codes (ACAD-02)", () => {
  assert.equal(UNIVERSAL_VIEW_ID, "core");
  const coreDomains = resolveUniversalDomains();
  assert.deepEqual(
    coreDomains.map(({ key, disciplines }) => [key, disciplines]),
    [
      ["foundations", ["01", "02", "03", "04"]],
      ["specialization", []],
      ["curriculum", ["11", "12", "13", "14", "15"]],
      ["practice", ["16", "17", "18"]],
      ["profession", ["19", "20", "21"]],
    ],
  );
  const allCodes = coreDomains.flatMap((d) => d.disciplines);
  assert.equal(allCodes.length, 15);
  for (const excluded of ["06", "HUM-01", "STEM-01", ...ENGLISH_SPECIALIZATION, ...MANDARIN_SPECIALIZATION]) {
    assert.equal(allCodes.includes(excluded), false, `${excluded} must not appear in core view`);
  }

  assert.equal(courseMatchesUniversalCore({ discipline: "11" }), true);
  assert.equal(courseMatchesUniversalCore({ discipline: "11", tracks: ["english"] }), false);
  assert.equal(courseMatchesUniversalCore({ discipline: "06" }), false);
  assert.equal(courseMatchesUniversalCore({ discipline: "05" }), false);
  assert.equal(courseMatchesUniversalCore({ discipline: "C04" }), false);

  // Track data stays in the registry (2027-01-01 search ruling removes
  // only the track-classification UI, not the underlying data).
  assert.deepEqual(getPublicTracks().map((t) => t.id), ["english", "mandarin"]);
  assert.ok(zh.search.label.length > 0 && en.search?.label);
  assert.ok(!JSON.stringify(zh.search).includes("你"));
});

test("navigation tour/help align with three-tier architecture and CSS fits long discipline codes (ACAD-02)", () => {
  assert.doesNotMatch(JSON.stringify(zhNav), /英文或華語專精/);
  assert.doesNotMatch(JSON.stringify(enNav), /English or Mandarin specialization/i);

  const css = readFileSync(
    new URL("../app/[locale]/academy/academy.module.css", import.meta.url),
    "utf8",
  );
  const colMatch = css.match(/\.heading,\s*\.row\s*\{[^}]*grid-template-columns:\s*([0-9.]+)rem\s+minmax\(0,\s*1fr\);/s);
  assert.ok(colMatch, "expected .heading, .row grid-template-columns rule");
  assert.ok(Number(colMatch[1]) >= 4.5, `code column too narrow: ${colMatch[1]}rem`);
  assert.match(css, /\.number\s*\{[^}]*white-space:\s*nowrap;/s);

  // F-01: narrow screens (320px/344px) allow StatusTags to wrap and widen course cards.
  assert.match(css, /\.row\s*>\s*\.course\s*>\s*span[\s\S]*white-space:\s*normal;/);
  assert.match(css, /@media\s*\(max-width:\s*30rem\)\s*\{[^}]*\.row\s*>\s*\.course\s*\{[^}]*grid-column:\s*1\s*\/\s*-1;/s);

  // F-02: core universal view preserves ?track=core across course and back links.
  assert.equal(normalizeAcademyTrack(UNIVERSAL_VIEW_ID), "core");
  assert.equal(
    withTrackQuery("/zh/courses/backward-design", UNIVERSAL_VIEW_ID),
    "/zh/courses/backward-design?track=core",
  );
  assert.equal(academyHref("zh", UNIVERSAL_VIEW_ID), "/zh/academy?track=core");
});
