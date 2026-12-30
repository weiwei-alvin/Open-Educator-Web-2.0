import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

// A11Y-01 / FIX-28: SurveyJS (multi-instance aria pointed at the wrong
// option) and the H5P demo section are removed. Lock that in so the
// packages and demo do not creep back.
test("survey and h5p packages and demo files are gone", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  for (const name of ["survey-core", "survey-react-ui", "h5p-standalone"]) {
    assert.equal(pkg.dependencies[name], undefined, name);
  }
  for (const path of [
    "components/course/SurveyChoice.tsx",
    "components/course/H5pDemo.tsx",
    "assets/h5p",
    "types/h5p-standalone.d.ts",
  ]) {
    assert.equal(existsSync(path), false, path);
  }
});

test("check questions use native radios named per question", () => {
  const check = readFileSync("components/course/Check.tsx", "utf8");
  assert.match(check, /type="radio"/);
  assert.match(check, /name=\{`check-\$\{block\.id\}`\}/);
  assert.doesNotMatch(check, /survey/i);
  const page = readFileSync("app/[locale]/courses/[courseId]/page.tsx", "utf8");
  assert.doesNotMatch(page, /h5p/i);
});
