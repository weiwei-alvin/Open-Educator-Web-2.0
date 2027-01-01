import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  COMPETENCY_MAPPINGS,
  COURSE_COMPETENCIES,
  MODULE_COMPETENCIES,
  SITE_DOMAINS,
  competenciesForCourse,
  competenciesForModule,
} from "../lib/competency/mapping.ts";

const register = readFileSync(
  new URL("../research/competency/COMP-001/Competency-Register.csv", import.meta.url),
  "utf8",
);
const course = JSON.parse(
  readFileSync(
    new URL("../content/courses/backward-design/course.json", import.meta.url),
    "utf8",
  ),
);

test("D-16: 15 site domains D01-D15, unique, bilingual", () => {
  assert.equal(SITE_DOMAINS.length, 15);
  assert.deepEqual(
    SITE_DOMAINS.map((d) => d.code),
    Array.from({ length: 15 }, (_, i) => `D${String(i + 1).padStart(2, "0")}`),
  );
  for (const d of SITE_DOMAINS) {
    assert.ok(d.name.zh && d.name.en, d.code);
  }
});

test("D-16: MVP maps 6-8 real register competencies, needs-review, no level/score", () => {
  assert.ok(COMPETENCY_MAPPINGS.length >= 6 && COMPETENCY_MAPPINGS.length <= 8);
  const ids = new Set<string>();
  for (const m of COMPETENCY_MAPPINGS) {
    assert.ok(register.includes(`${m.competencyId},`), m.competencyId);
    assert.ok(register.includes(m.label.zh), m.label.zh);
    assert.ok(!ids.has(m.competencyId), m.competencyId);
    ids.add(m.competencyId);
    assert.equal(m.status, "needs-review");
    assert.ok(SITE_DOMAINS.some((d) => d.code === m.siteDomain), m.siteDomain);
    if (m.secondarySiteDomain) {
      assert.ok(SITE_DOMAINS.some((d) => d.code === m.secondarySiteDomain));
    }
    assert.ok(m.label.en && m.rationale.zh && m.rationale.en);
    assert.ok(m.evidenceHint.zh && m.evidenceHint.en);
    assert.ok(!("level" in m) && !("score" in m), m.competencyId);
  }
});

test("D-16: course and module attachments point at real modules", () => {
  const moduleIds = course.syllabus.modules.map((m: { unitId: string }) => m.unitId);
  assert.equal(competenciesForCourse("backward-design").length, COMPETENCY_MAPPINGS.length);
  assert.deepEqual(
    [...(COURSE_COMPETENCIES["backward-design"] ?? [])].sort(),
    COMPETENCY_MAPPINGS.map((m) => m.competencyId).sort(),
  );
  const attached = new Set<string>();
  for (const [unitId, ids] of Object.entries(MODULE_COMPETENCIES["backward-design"] ?? {})) {
    assert.ok(moduleIds.includes(unitId), unitId);
    assert.ok(ids.length > 0, unitId);
    for (const id of ids) attached.add(id);
    assert.equal(competenciesForModule("backward-design", unitId).length, ids.length);
  }
  // Every mapped competency is practised in at least one module.
  assert.deepEqual(
    [...attached].sort(),
    COMPETENCY_MAPPINGS.map((m) => m.competencyId).sort(),
  );
  assert.deepEqual(competenciesForCourse("no-such-course"), []);
  assert.deepEqual(competenciesForModule("backward-design", "m99"), []);
});
