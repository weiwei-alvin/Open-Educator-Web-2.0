import assert from "node:assert/strict";
import { test } from "node:test";
import {
  commonCore,
  domains,
  englishSpecialization,
  mandarinDomains,
  mandarinSpecialization,
} from "../app/[locale]/academy/structure.ts";
import { academy as en } from "../messages/en/academy.ts";
import { academy as zh } from "../messages/zh/academy.ts";

test("english track keeps the 21 disciplines in five domains", () => {
  const all = domains.flatMap(({ disciplines }) => [...disciplines]);
  assert.equal(all.length, 21);
  assert.deepEqual([...all].sort(), Array.from({ length: 21 }, (_, i) => String(i + 1).padStart(2, "0")));
});

test("common core is 11 disciplines and english specialization is 5, without overlap", () => {
  assert.equal(commonCore.length, 11);
  assert.equal(englishSpecialization.length, 5);
  assert.equal(new Set([...commonCore, ...englishSpecialization]).size, 16);
});

test("mandarin specialization is C01 to C12 with names in both languages", () => {
  assert.deepEqual(
    [...mandarinSpecialization],
    Array.from({ length: 12 }, (_, i) => `C${String(i + 1).padStart(2, "0")}`),
  );
  for (const code of mandarinSpecialization) {
    assert.ok(zh.mandarinDisciplines[code]!.length > 0, `zh ${code}`);
    assert.ok(en.mandarinDisciplines![code]!.length > 0, `en ${code}`);
  }
});

test("chinese track copy addresses teachers as 您", () => {
  const copy = Object.values(zh.tracks).join("");
  assert.ok(!copy.includes("你"), copy);
});

test("mandarin track groups core 11 plus C01-C12 into the same five domains", () => {
  assert.deepEqual(mandarinDomains.map(({ key }) => key), domains.map(({ key }) => key));
  const all = mandarinDomains.flatMap(({ disciplines }) => [...disciplines]);
  assert.equal(all.length, 23);
  assert.equal(new Set(all).size, 23);
  assert.deepEqual(
    all.filter((code) => !code.startsWith("C")).sort(),
    [...commonCore].sort(),
  );
  assert.deepEqual(
    all.filter((code) => code.startsWith("C")).sort(),
    [...mandarinSpecialization].sort(),
  );
});
