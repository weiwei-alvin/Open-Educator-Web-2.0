import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import {
  academyHref,
  courseCrumbLabels,
  courseHintKind,
  courseHref,
  coursePageData,
  courseParams,
  legacyRedirects,
  localizedUnit,
  normalizeAcademyTrack,
  resolveCourseHint,
  syllabusHref,
  syllabusParams,
  syllabusView,
  unitContentParams,
  unitHref,
  unitPageData,
  unitParams,
  withTrackQuery,
} from "../lib/course/routes.ts";
import { getPublicTracks } from "../lib/academy/registry.ts";
import { loadCourse } from "../lib/course/load.ts";
import type { Course } from "../lib/course/types.ts";
import { validateCourse } from "../lib/course/validate.ts";
import { navigation as zhNav } from "../messages/zh/navigation.ts";
import { navigation as enNav } from "../messages/en/navigation.ts";

// FIX-25: one course system. A new course goes live by registering its
// file in the catalog; these tests prove it with a fixture course that
// exists only here, and crawl the legacy redirects against the routes
// the catalog actually generates.

// The split layout (FIX-29) is the catalog's source; crawl that, not the
// stale flat duplicates beside the course folders.
const readCourse = (id: string) => loadCourse(id);

const micro = readCourse("teaching-present-perfect");
const flagship = readCourse("backward-design");

/** A course that is not in the catalog: registering it must be enough. */
const fixture: Course = {
  id: "fixture-course",
  discipline: "12",
  reviewStatus: "community",
  title: { zh: "測試課", en: "Fixture course" },
  intro: { zh: "只存在於測試的課。", en: "A course that exists only in this test." },
  syllabus: {
    eyebrow: { zh: "課程大綱", en: "Syllabus" },
    intro: { zh: "測試大綱。", en: "Fixture syllabus." },
    facts: [{ label: { zh: "時數", en: "Hours" }, value: { zh: "2 小時", en: "2 hours" } }],
    transferHeading: { zh: "完成後能夠", en: "Afterwards you can" },
    transfer: [{ zh: "做一件事", en: "Do one thing" }],
    cloHeading: { zh: "學習成果", en: "Outcomes" },
    cloIntro: { zh: "您能夠：", en: "You can:" },
    clo: [{ zh: "做一件事", en: "Do one thing" }],
    modulesHeading: { zh: "兩個單元", en: "Two units" },
    modulesIntro: { zh: "依序完成。", en: "In order." },
    modules: [
      {
        unitId: "start",
        hours: 1,
        question: { zh: "從哪裡開始？", en: "Where to start?" },
        output: { zh: "起點紀錄", en: "Starting record" },
        recommendWhen: { zh: "還沒開始時", en: "When not yet started" },
      },
      {
        unitId: "later",
        hours: 1,
        question: { zh: "下一步？", en: "Next step?" },
        output: { zh: "下一步計畫", en: "Next-step plan" },
      },
    ],
  },
  units: [
    {
      id: "start",
      label: { zh: "單元一", en: "Unit 1" },
      title: { zh: "開始", en: "Start" },
      summary: { zh: "第一步。", en: "First step." },
      status: "open",
      closing: { zh: "完成。", en: "Done." },
      steps: [
        {
          id: "s1",
          title: { zh: "第一節", en: "Section 1" },
          blocks: [{ id: "b1", type: "text", body: { zh: "內容一", en: "Body one" } }],
        },
        {
          id: "s2",
          title: { zh: "第二節", en: "Section 2" },
          blocks: [{ id: "b2", type: "text", body: { zh: "內容二", en: "Body two" } }],
        },
      ],
    },
    {
      id: "later",
      label: { zh: "單元二", en: "Unit 2" },
      title: { zh: "之後", en: "Later" },
      summary: { zh: "還沒開放。", en: "Not open yet." },
      status: "coming-soon",
      steps: [],
    },
  ],
};

test("a fixture course validates and goes live from the catalog alone", () => {
  assert.deepEqual(validateCourse(fixture), []);
  const catalog = [micro, flagship, fixture];

  // Landing, syllabus, unit and unit-content routes all appear.
  assert.ok(courseParams(catalog).some(({ courseId }) => courseId === "fixture-course"));
  assert.ok(syllabusParams(catalog).some(({ courseId }) => courseId === "fixture-course"));
  assert.deepEqual(
    unitParams(catalog).filter(({ courseId }) => courseId === "fixture-course"),
    [{ courseId: "fixture-course", unitId: "start" }],
    "only the open unit gets a page",
  );
  assert.deepEqual(
    unitContentParams(catalog, ["zh", "en"]).filter(
      ({ courseId }) => courseId === "fixture-course",
    ),
    [
      { courseId: "fixture-course", unitId: "start", locale: "zh" },
      { courseId: "fixture-course", unitId: "start", locale: "en" },
    ],
  );
  assert.equal(syllabusHref("zh", fixture.id), "/zh/courses/fixture-course/syllabus");
  assert.equal(unitHref("en", fixture.id, "start"), "/en/courses/fixture-course/start");

  // Landing data carries metadata only, no step content.
  const landing = coursePageData(fixture, "zh");
  assert.equal(landing.title, "測試課");
  assert.equal(landing.hasSyllabus, true);
  assert.equal(landing.firstOpenUnitId, "start");
  assert.equal(landing.units.length, 2);
  assert.ok(!JSON.stringify(landing).includes("內容一"));

  // Syllabus joins rows to units: names and open state from the units.
  const view = syllabusView(fixture, "zh");
  assert.equal(view?.firstOpenUnitId, "start");
  assert.deepEqual(
    view?.modules.map(({ unitId, name, open }) => ({ unitId, name, open })),
    [
      { unitId: "start", name: "開始", open: true },
      { unitId: "later", name: "之後", open: false },
    ],
  );
  assert.equal(syllabusView(micro, "zh"), undefined, "no syllabus declared, no page");

  // Unit page data is slim; full content comes from the content route.
  const page = unitPageData(fixture, "start", "zh");
  assert.equal(page?.unit.steps[0].blocks.length, 1);
  assert.deepEqual(page?.unit.steps[1].blocks, []);
  assert.equal(page?.next, undefined, "coming-soon unit is not next");
  assert.equal(localizedUnit(fixture, "start", "en")?.steps[1].blocks.length, 1);
  assert.equal(localizedUnit(fixture, "later", "zh"), undefined);
  assert.equal(unitPageData(fixture, "later", "zh"), undefined);

  // Breadcrumbs name the new course and unit with no message edit.
  const labels = courseCrumbLabels(catalog, "zh");
  assert.equal(labels["fixture-course"], "測試課");
  assert.equal(labels["start"], "單元一：開始");
});

test("the flagship syllabus lives in its course file, joined to M0-M8", () => {
  const view = syllabusView(flagship, "zh");
  assert.equal(view?.modules.length, 9);
  assert.equal(
    view?.modules.reduce((sum, mod) => sum + mod.hours, 0),
    24,
  );
  assert.equal(view?.firstOpenUnitId, "m0");
  assert.ok(view?.modules.every(({ open }) => open));
  assert.deepEqual(
    view?.modules.map(({ name }) => name),
    flagship.units.map((unit) => (unit.title as { zh: string }).zh),
    "module names are the unit titles, written once",
  );
  // After-finish panels are declared in the course file, not the route.
  const byId = Object.fromEntries(flagship.units.map((unit) => [unit.id, unit.afterFinish]));
  assert.deepEqual(byId.m0, ["diagnostic"]);
  assert.deepEqual(byId.m1, ["analysis"]);
  assert.deepEqual(byId.m8, [
    "diagnostic-echo",
    "capstone",
    "prepost-contrast",
    // D-15: the flagship practices its own redesigned unit, not the taster.
    { practiceCourseId: "backward-design" },
  ]);
  const m8 = unitPageData(flagship, "m8", "zh");
  assert.ok(m8?.diagnosticUnit, "echo reads the first unit");
  assert.equal(m8?.next, undefined);
});

test("a syllabus row naming no unit fails content validation", () => {
  const broken = structuredClone(fixture);
  broken.syllabus!.modules[0].unitId = "no-such-unit";
  assert.ok(
    validateCourse(broken).some((error) => error.includes("syllabus.modules[0].unitId")),
  );
});

test("legacy flagship URLs redirect to real catalog routes (crawl)", () => {
  const catalog = [micro, flagship];
  // Every concrete route the generic pages generate, both languages.
  const routes = new Set<string>();
  for (const locale of ["zh", "en"]) {
    for (const { courseId } of courseParams(catalog)) {
      routes.add(`/${locale}/courses/${courseId}`);
    }
    for (const { courseId } of syllabusParams(catalog)) {
      routes.add(syllabusHref(locale, courseId));
    }
    for (const { courseId, unitId } of unitParams(catalog)) {
      routes.add(unitHref(locale, courseId, unitId));
    }
  }

  // Expand each redirect over the locales and modules it claims.
  const destinations: string[] = [];
  for (const redirect of legacyRedirects) {
    assert.equal(redirect.permanent, true);
    for (const locale of ["zh", "en"]) {
      if (redirect.destination.includes(":moduleId")) {
        for (let i = 0; i <= 8; i++) {
          destinations.push(
            redirect.destination
              .replace(":locale", locale)
              .replace(":moduleId", `m${i}`),
          );
        }
      } else {
        destinations.push(redirect.destination.replace(":locale", locale));
      }
    }
  }
  assert.equal(destinations.length, 20, "syllabus + m0-m8, zh and en");
  for (const destination of destinations) {
    assert.ok(routes.has(destination), `${destination} is not a generated route`);
  }

  // The old per-course route is gone; only the redirect table names it.
  assert.equal(
    existsSync(new URL("../app/[locale]/academy/backward-design", import.meta.url)),
    false,
  );
  const sourceFiles = ["../app", "../components", "../lib", "../messages"].flatMap((dir) =>
    readdirSync(new URL(dir, import.meta.url), { recursive: true })
      .map(String)
      .filter((entry) => /\.(ts|tsx)$/.test(entry))
      .map((entry) => `${dir}/${entry}`),
  );
  const namingOldRoute = sourceFiles.filter((file) =>
    readFileSync(new URL(file, import.meta.url), "utf8").includes("/academy/backward-design"),
  );
  assert.deepEqual(namingOldRoute, ["../lib/course/legacy-redirects.ts"]);
});

test("no backward-design syllabus copy is hardcoded in UI messages", () => {
  for (const locale of ["zh", "en"]) {
    const syllabus = readFileSync(
      new URL(`../messages/${locale}/syllabus.ts`, import.meta.url),
      "utf8",
    );
    assert.doesNotMatch(syllabus, /逆向設計|backward/i);
    assert.doesNotMatch(syllabus, /24|M[0-8]/);
  }
});

test("learning_tutor recommends M1-M8 from the catalog syllabus", () => {
  const modules = flagship.syllabus!.modules.filter((mod) => mod.recommendWhen);
  assert.deepEqual(
    modules.map(({ unitId }) => unitId),
    ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"],
  );
  for (const mod of modules) {
    const when = mod.recommendWhen as { zh: string; en?: string };
    assert.ok(when.zh.length > 10 && (when.en?.length ?? 0) > 10, mod.unitId);
  }
  // The tutor instructions take the generated table, and the build
  // generates it from the course file rather than a hand-copied list.
  const hocon = readFileSync(
    new URL("../agent/oew/oew_micro_course.hocon", import.meta.url),
    "utf8",
  );
  assert.match(hocon, /TUTOR_MODULES/);
  assert.match(hocon, /courses\/backward-design\/syllabus/);
  assert.doesNotMatch(hocon, /academy\/backward-design/);
  const build = readFileSync(new URL("../agent/build.mjs", import.meta.url), "utf8");
  assert.match(build, /tutorModules/);
  // Split layout (FIX-29): the table is generated from the assembled
  // course (manifest syllabus), not the stale flat duplicate.
  assert.match(build, /loadCourse\("backward-design"\)/);
  assert.match(build, /recommendWhen/);
});

test("course landing hints follow course structure and drop present-perfect hardcoding (ACAD-01)", () => {
  const genericShort: Course = {
    ...fixture,
    id: "generic-short-course",
    syllabus: undefined,
  };
  assert.equal(courseHintKind(flagship), "full");
  assert.equal(coursePageData(flagship, "zh").hintKind, "full");
  assert.equal(courseHintKind(micro), "micro");
  assert.equal(coursePageData(micro, "en").hintKind, "micro");
  assert.equal(courseHintKind(genericShort), "general");
  assert.equal(coursePageData(genericShort, "zh").hintKind, "general");

  for (const hints of [zhNav.hints, enNav.hints]) {
    const full = resolveCourseHint("full", hints);
    const general = resolveCourseHint("general", hints);
    const microHint = resolveCourseHint("micro", hints);
    for (const hint of [full, general]) {
      const text = `${hint.purpose} ${hint.next}`;
      assert.doesNotMatch(text, /現在完成式|present perfect|十五到四十五|15 to 45|15–45/i);
    }
    assert.match(microHint.purpose, /微學習|micro-learning/i);
    assert.doesNotMatch(`${microHint.purpose} ${microHint.next}`, /現在完成式|present perfect/i);
  }
});

test("academy return and course links preserve only allowlisted track params (ACAD-01)", () => {
  assert.equal(normalizeAcademyTrack("mandarin"), "mandarin");
  assert.equal(normalizeAcademyTrack("core"), "core");
  assert.equal(normalizeAcademyTrack("english"), undefined);
  assert.equal(normalizeAcademyTrack(undefined), undefined);
  assert.equal(normalizeAcademyTrack(null), undefined);

  assert.equal(academyHref("zh", "mandarin"), "/zh/academy?track=mandarin");
  assert.equal(academyHref("en", "core"), "/en/academy?track=core");
  assert.equal(academyHref("zh", "english"), "/zh/academy");
  assert.equal(academyHref("zh", undefined), "/zh/academy");

  assert.equal(
    withTrackQuery("/zh/courses/backward-design", "mandarin"),
    "/zh/courses/backward-design?track=mandarin",
  );
  assert.equal(
    withTrackQuery("/zh/courses/backward-design", "english"),
    "/zh/courses/backward-design",
  );
  assert.equal(
    withTrackQuery("/zh/courses/backward-design?tab=1", "core"),
    "/zh/courses/backward-design?tab=1&track=core",
  );

  for (const bad of ["evil", "javascript:alert(1)", "history", "../admin", ""]) {
    assert.equal(normalizeAcademyTrack(bad), undefined, bad);
    assert.equal(academyHref("zh", bad), "/zh/academy", bad);
    assert.equal(withTrackQuery("/zh/courses/backward-design", bad), "/zh/courses/backward-design", bad);
  }
});

test("course, syllabus, and unit navigation preserve validated ?track= to worksheet (ACAD-03 F-02)", () => {
  const publicWithHistory = getPublicTracks([
    { id: "english", clusterId: "language" as const, visibility: "public" as const },
    { id: "mandarin", clusterId: "language" as const, visibility: "public" as const },
    { id: "history", clusterId: "humanities" as const, visibility: "public" as const },
    { id: "draft-subj", clusterId: "stem" as const, visibility: "draft" as const },
  ]);

  for (const href of [
    courseHref("zh", "teaching-present-perfect"),
    syllabusHref("zh", "backward-design"),
    unitHref("zh", "teaching-present-perfect", "unit-3"),
    "/zh/courses/teaching-present-perfect/practice",
  ]) {
    assert.equal(withTrackQuery(href, "mandarin", publicWithHistory), `${href}?track=mandarin`);
    assert.equal(withTrackQuery(href, "core", publicWithHistory), `${href}?track=core`);
    assert.equal(withTrackQuery(href, "history", publicWithHistory), `${href}?track=history`);
    assert.equal(withTrackQuery(href, "english", publicWithHistory), href);
    assert.equal(withTrackQuery(href, "draft-subj", publicWithHistory), href);
    assert.equal(withTrackQuery(href, "evil", publicWithHistory), href);
  }

  const read = (rel: string) => readFileSync(new URL(`../${rel}`, import.meta.url), "utf8");
  const trackLink = read("components/navigation/TrackLink.tsx");
  assert.match(trackLink, /<Suspense\s+fallback=\{<Link\s+href=\{href\}/);
  assert.match(trackLink, /<Link\s+href=\{withTrackQuery\(href,\s*track\)\}/);

  for (const file of [
    "app/[locale]/courses/[courseId]/page.tsx",
    "app/[locale]/courses/[courseId]/syllabus/page.tsx",
    "app/[locale]/courses/[courseId]/[unitId]/page.tsx",
    "components/course/UnitPlayer.tsx",
  ]) {
    assert.match(read(file), /<TrackLink\b/, file);
  }
});

