import assert from "node:assert/strict";
import test from "node:test";
import catalog from "../content/catalog.json" with { type: "json" };

test("catalog: 5 paths, 21 disciplines, 63 modules, 126 courses", () => {
  assert.equal(catalog.paths.length, 5);
  assert.equal(catalog.disciplines.length, 21);
  assert.equal(catalog.disciplines.reduce((n, d) => n + d.modules.length, 0), 63);
  const courses = catalog.disciplines.flatMap((d) => d.modules.flatMap((m) => m.courses));
  assert.equal(courses.length, 126);
  assert.equal(new Set(courses.map((c) => c.id)).size, 126);
  assert.ok(courses.some((c) => c.id === "11.2"));
  for (const p of catalog.paths) for (const id of p.courseIds) assert.ok(courses.some((c) => c.id === id), id);
});
