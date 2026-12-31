import assert from "node:assert/strict";
import test from "node:test";
import catalogJson from "../content/catalog.json" with { type: "json" };
import { validateCatalog, type AcademyCatalog } from "../lib/academy/catalog.ts";
import { DISCIPLINES, getDiscipline, isKnownDiscipline } from "../lib/academy/registry.ts";

const catalog = catalogJson as AcademyCatalog;

test("catalog: legacy 21 disciplines keep 63 modules and 126 planned courses (ACAD-04)", () => {
  const legacy = catalog.disciplines.filter((d) => d.modules.length > 0);
  assert.equal(catalog.paths.length, 5);
  assert.equal(legacy.length, 21);
  assert.equal(legacy.reduce((n, d) => n + d.modules.length, 0), 63);
  const courses = legacy.flatMap((d) => d.modules.flatMap((m) => m.courses));
  assert.equal(courses.length, 126);
  assert.equal(new Set(courses.map((c) => c.id)).size, 126);
  assert.ok(courses.some((c) => c.id === "11.2"));
  for (const p of catalog.paths) {
    for (const id of p.courseIds) assert.ok(courses.some((c) => c.id === id), id);
    assert.equal(p.steps.length, p.courseIds.length, p.title);
  }
  // Split-step defects repaired: every step names its course in full.
  const titles = new Map(courses.map((c) => [c.id, c.title]));
  for (const p of catalog.paths) {
    p.steps.forEach((step, i) => {
      assert.equal(step, `${p.courseIds[i]} ${titles.get(p.courseIds[i])}`, step);
    });
  }
});

test("catalog: every discipline aligns with the registry, zero drift (ACAD-04)", () => {
  assert.equal(catalog.disciplines.length, DISCIPLINES.length);
  assert.deepEqual(validateCatalog(catalog), []);
  for (const entry of catalog.disciplines) {
    assert.ok(isKnownDiscipline(entry.disciplineCode), entry.disciplineCode);
    assert.equal(entry.layer, getDiscipline(entry.disciplineCode)?.layer, entry.disciplineCode);
  }
  // Only 11.2 is open; everything else is honestly planned.
  const courses = catalog.disciplines.flatMap((d) => d.modules.flatMap((m) => m.courses));
  assert.deepEqual(
    courses.filter((c) => c.status === "open").map((c) => c.id),
    ["11.2"],
  );
  for (const entry of catalog.disciplines) {
    if (entry.disciplineCode === "11") assert.equal(entry.status, "partially-open");
    else assert.equal(entry.status, "planned", entry.disciplineCode);
  }
  // The module holding open course 11.2 is partially open, never planned.
  const modules = catalog.disciplines.flatMap((d) => d.modules);
  assert.deepEqual(
    modules.filter((m) => m.status !== "planned").map((m) => m.status),
    ["partially-open"],
  );
});

test("catalog: unsettled disciplines carry no invented modules or courses (ACAD-04)", () => {
  const unsettled = [
    ...Array.from({ length: 12 }, (_, i) => `C${String(i + 1).padStart(2, "0")}`),
    "HUM-01",
    "STEM-01",
  ];
  for (const code of unsettled) {
    const entry = catalog.disciplines.find((d) => d.disciplineCode === code);
    assert.ok(entry, code);
    assert.equal(entry.status, "planned", code);
    assert.deepEqual(entry.modules, [], `${code} must not invent L3 modules before research`);
  }
});

test("catalog: a future subject attaches without schema-logic changes (ACAD-04)", () => {
  const extendedDisciplines = [
    ...DISCIPLINES,
    { code: "HIST-01", layer: "subject" as const, domain: "specialization" as const, trackId: "history" },
  ];
  const extended: AcademyCatalog = {
    ...catalog,
    disciplines: [
      ...catalog.disciplines,
      {
        disciplineCode: "HIST-01",
        number: "HIST-01",
        name: "歷史學科教學專業",
        domain: "學科教育專精",
        code: "DISC-HIST-01",
        layer: "subject",
        status: "planned",
        modules: [],
      },
    ],
  };
  assert.deepEqual(validateCatalog(extended, extendedDisciplines), []);
  // Layer drift and unknown codes are caught.
  const drifted: AcademyCatalog = {
    ...extended,
    disciplines: extended.disciplines.map((d) =>
      d.disciplineCode === "HIST-01" ? { ...d, layer: "universal" as const } : d,
    ),
  };
  assert.ok(validateCatalog(drifted, extendedDisciplines).some((e) => e.includes("drifts")));
  assert.ok(validateCatalog(extended).some((e) => e.includes("HIST-01")));
});
