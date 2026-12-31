import assert from "node:assert/strict";
import { loadCourse } from "../lib/course/load.ts";
import { test } from "node:test";
import { glossary } from "../content/glossary.ts";
import { untranslatedMarker } from "../lib/fallback.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { isCheck, type ChoiceBlock, type Course, type Localized } from "../lib/course/types.ts";
import { validateCourse } from "../lib/course/validate.ts";

const load = (): Course => loadCourse("teaching-present-perfect");

/** Applies one mistake to the real course and returns the reported errors. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- mistakes break the types on purpose
function errorsAfter(mistake: (course: any) => void): string {
  const course = load();
  mistake(course);
  return validateCourse(course).join("\n");
}

function texts(value: unknown, path = ""): [string, Localized][] {
  if (value === null || typeof value !== "object") return [];
  if ("zh" in value) return [[path, value as Localized]];
  return Object.entries(value).flatMap(([key, item]) => texts(item, `${path}.${key}`));
}

test("the published course is valid", () => {
  assert.deepEqual(validateCourse(load()), []);
});

test("mistakes are rejected with their location", () => {
  const cases: [string, Parameters<typeof errorsAfter>[0]][] = [
    ["title: must have required", (c) => delete c.title],
    ["units[0].steps[1].blocks[0].options[2].feedback: must have required", (c) => delete c.units[0].steps[1].blocks[0].options[2].feedback],
    ["units[0].steps[1].blocks[0].prompt.zh: must match", (c) => (c.units[0].steps[1].blocks[0].prompt.zh = " ")],
    ["units[0].steps[0].blocks[0].figures[0].value: must be string", (c) => (c.units[0].steps[0].blocks[0].figures[0].value = 24)],
    ["units[0].steps[0].blocks[0]: value of tag", (c) => (c.units[0].steps[0].blocks[0].type = "video")],
    ["units[0].steps[0].blocks[0].colour: must NOT have additional", (c) => (c.units[0].steps[0].blocks[0].colour = "red")],
    ["reviewStatus: must be equal to one of", (c) => (c.reviewStatus = "expert-approved")],
    ["units[0].steps[2].blocks[1].byChoice.choice: no earlier choice", (c) => (c.units[0].steps[2].blocks[1].byChoice.choice = "missing")],
    ["units[0].steps[2].blocks[1].byChoice.options.unsure: is missing", (c) => delete c.units[0].steps[2].blocks[1].byChoice.options.unsure],
    ["units[0].steps[1].blocks[1].id: duplicate id", (c) => (c.units[0].steps[1].blocks[1].id = "learned")],
    ["units[0].closing: an open unit needs", (c) => delete c.units[0].closing],
    ["units[1].steps: an open unit needs", (c) => (c.units[1].steps = [])],
    ["units[1].steps[0].blocks[2].answer: no such option", (c) => (c.units[1].steps[0].blocks[2].answer = "missing")],
    ["units[1].steps[0].blocks[2].options: a check question needs at least 4", (c) => c.units[1].steps[0].blocks[2].options.pop()],
    ["units[1].steps[0].blocks[2]: must have properties concept, hint, explanation when property answer", (c) => delete c.units[1].steps[0].blocks[2].explanation],
    ["units[2].steps[0].blocks[0].fields: must be topic", (c) => c.units[2].steps[0].blocks[0].fields.pop()],
    ["blocks[0].examples[1].values.outcome: is missing", (c) => delete c.units[2].steps[0].blocks[0].examples[1].values.outcome],
    ["a worksheet must be the only block", (c) => c.units[2].steps.push({ ...c.units[2].steps[0], id: "again" })],
    ['the player cannot show "worksheet"', (c) => c.units[0].steps[4].blocks.push({ ...c.units[2].steps[0].blocks[0], id: "sheet" })],
    [
      'units[0].steps[0].blocks[0].type: the player cannot show "transfer"',
      (c) => (c.units[0].steps[0].blocks[0] = { id: "t", type: "transfer", prompt: { zh: "題目" }, context: { zh: "情境" } }),
    ],
  ];
  for (const [expected, mistake] of cases) {
    const errors = errorsAfter(mistake);
    assert.ok(errors.includes(expected), `expected "${expected}", got:\n${errors}`);
  }
});

test("block types for later tickets are accepted in units that are not open", () => {
  const zh = { zh: "文字" };
  const errors = errorsAfter((c) => {
    c.units[1].status = "coming-soon";
    c.units[1].steps = [{ id: "later", title: zh, blocks: [
      { id: "a", type: "worksheet", title: zh, fields: [{ id: "f", label: zh }] },
      { id: "b", type: "rubric", title: zh, criteria: [{ id: "k", label: zh, levels: [zh, zh] }] },
      { id: "c", type: "experiment", title: zh, steps: [zh] },
      { id: "d", type: "transfer", prompt: zh, context: zh },
      { id: "e", type: "reference", title: zh, source: zh, licence: zh },
      { id: "g", type: "knowledge-node", nodeId: "n", title: zh },
    ] }];
  });
  assert.equal(errors, "");
});

test("a missing English text shows the marked Chinese original", () => {
  const course = load();
  delete course.title.en;
  course.intro.en = " ";
  const en = localizeCourse(course, "en");
  assert.equal(en.title, course.title.zh + untranslatedMarker);
  assert.equal(en.intro, course.intro.zh + untranslatedMarker);
  assert.equal(localizeCourse(course, "zh").title, course.title.zh);
});

test("each language stands alone and nothing is untranslated", () => {
  // `sample` holds English being taught and is not a localized text, so it is not checked here.
  for (const [path, { zh, en }] of texts(load())) {
    assert.ok(en?.trim(), `${path}: missing English`);
    // Worksheet examples name the English words being taught, as in class (SPEC §5.4).
    const chinese = path.includes(".examples.") ? zh.replace(/\b(?:take|cost|spend|pay|have|has|it)\b/g, "") : zh;
    assert.doesNotMatch(chinese, /[A-Za-z]{2,}/, `${path}: English in Chinese text`);
    assert.doesNotMatch(en ?? "", /[\u3000-\u9fff\uff00-\uffef]/, `${path}: Chinese in English text`);
  }
});

test("both languages use the same glossary terms", () => {
  for (const [path, { zh, en }] of texts(load())) {
    for (const term of glossary) {
      if (zh.includes(term.zh)) {
        assert.ok(en?.toLowerCase().includes(term.en), `${path}: "${term.zh}" needs "${term.en}"`);
      }
    }
  }
});

test("case figures and review status stay as decided in SPEC §5.4", () => {
  const course = load();
  const figures = course.units[0].steps.flatMap(({ blocks }) =>
    blocks.flatMap((block) => (block.type === "case" ? block.figures.map(({ value }) => value) : [])),
  );
  assert.deepEqual(figures, ["24/28", "24/28", "32%", "9/28"]);
  assert.equal(course.reviewStatus, "draft-pilot");
});

test("every option has its own feedback", () => {
  const choices = load().units[0].steps.flatMap(({ blocks }) =>
    blocks.filter((block): block is ChoiceBlock<Localized> => block.type === "choice"),
  );
  assert.equal(choices.length, 2);
  for (const language of ["zh", "en"] as const) {
    const feedback = choices.flatMap(({ options }) => options.map((option) => option.feedback[language]));
    assert.equal(new Set(feedback).size, feedback.length);
  }
});

test("unit 2 teaches the three stages, and its tutor never gives the answer away", () => {
  const unit = load().units[1];
  assert.equal(unit.status, "open");
  const checks = unit.steps.flatMap(({ blocks }) => blocks.filter(isCheck));
  assert.ok(checks.length >= 4);
  assert.equal(new Set(checks.map(({ concept }) => concept.zh)).size, checks.length);
  // The right option is not always in the same place.
  assert.ok(new Set(checks.map(({ options, answer }) => options.findIndex(({ id }) => id === answer))).size > 2);
  for (const { id, options, answer, hint, explanation } of checks) {
    for (const language of ["zh", "en"] as const) {
      const right = options.find((option) => option.id === answer)?.label[language] ?? "";
      const hints = [hint, ...options.filter((option) => option.id !== answer).map(({ feedback }) => feedback)];
      for (const text of hints) assert.ok(!text[language]?.includes(right), `${id}: a hint quotes the answer`);
      assert.equal(new Set([...hints, explanation].map((text) => text[language])).size, hints.length + 1);
      const longest = Math.max(...options.filter((option) => option.id !== answer).map(({ label }) => label[language]!.length));
      assert.ok(right.length <= longest * 1.5, `${id}: the answer stands out by its length in ${language}`);
    }
  }
  const [method] = unit.steps.flatMap(({ blocks }) => blocks.filter((block) => block.type === "method-card"));
  assert.ok(method.sources.length > 0);
});

test("discipline codes and optional track fields validate against the academy registry", () => {
  for (const code of ["C04", "HUM-01", "STEM-01"]) {
    const course = load();
    course.discipline = code;
    assert.deepEqual(validateCourse(course), [], `${code} should validate`);
  }

  // Prefixed code outside the default registry is rejected by registry check.
  const unknownPrefixed = load();
  unknownPrefixed.discipline = "FAKE-01";
  assert.ok(
    validateCourse(unknownPrefixed).some((e) => e.includes('discipline: unknown discipline "FAKE-01"')),
  );

  // Numeric code outside 01–21 is rejected by schema pattern.
  const unknownNumeric = load();
  unknownNumeric.discipline = "99";
  assert.ok(validateCourse(unknownNumeric).some((e) => e.includes("discipline: must match pattern")));

  // Future subject discipline validates once registered.
  const historyCourse = load();
  historyCourse.discipline = "HIST-01";
  assert.ok(
    validateCourse(historyCourse).some((e) => e.includes('unknown discipline "HIST-01"')),
  );
  assert.deepEqual(
    validateCourse(historyCourse, {
      disciplines: [
        { code: "HIST-01", layer: "subject", domain: "specialization", trackId: "history" },
      ],
      tracks: [
        { id: "english", clusterId: "language", visibility: "public" },
        { id: "history", clusterId: "humanities", visibility: "draft" },
      ],
    }),
    [],
  );

  // Optional course.tracks validates against registered tracks.
  const targeted = load();
  targeted.tracks = ["english", "mandarin"];
  assert.deepEqual(validateCourse(targeted), []);

  const badTracks = load();
  badTracks.tracks = ["english", "astronomy"];
  assert.ok(
    validateCourse(badTracks).some((e) => e.includes('tracks[1]: unknown track "astronomy"')),
  );

  // Optional worksheet.examples[].track validates against registered tracks.
  const withExampleTrack = load();
  const sheet = withExampleTrack.units[2].steps[0].blocks[0];
  assert.equal(sheet.type, "worksheet");
  if (sheet.type === "worksheet" && sheet.examples?.[0]) {
    sheet.examples[0].track = "english";
    assert.deepEqual(validateCourse(withExampleTrack), []);
    sheet.examples[0].track = "astronomy";
    assert.ok(
      validateCourse(withExampleTrack).some((e) =>
        e.includes('examples[0].track: unknown track "astronomy"'),
      ),
    );
  }
});
