import assert from "node:assert/strict";
import { test } from "node:test";
import { makeSiteBackup, parseSiteBackup, planRestore } from "../lib/backup.ts";
import { makeBackup, parseBackup } from "../lib/course/capstone.ts";
import { CONTENT_VERSION } from "../lib/course/content-version.ts";
import { emptyProgress } from "../lib/course/progress.ts";

const records = {
  "oew:portfolio:v1": "{\"records\":[]}",
  "oew:progress:v1:backward-design:m0": "{\"finished\":true}",
};

test("export carries contentVersion and only this site's records", () => {
  const backup = makeSiteBackup({ ...records, "other-app:key": "x" }, CONTENT_VERSION, new Date("2026-12-29T00:00:00Z"));
  assert.equal(backup.kind, "oew-site-backup");
  assert.equal(backup.contentVersion, CONTENT_VERSION);
  assert.ok(backup.contentVersion.length > 0);
  assert.deepEqual(Object.keys(backup.records).sort(), Object.keys(records).sort());
  assert.deepEqual(parseSiteBackup(JSON.stringify(backup)), backup);
});

test("files that are not a site backup restore nothing", () => {
  assert.equal(parseSiteBackup("not json"), null);
  assert.equal(parseSiteBackup(JSON.stringify({ kind: "oew-backward-design-backup", version: 1, units: {} })), null);
  assert.equal(parseSiteBackup(JSON.stringify({ kind: "oew-site-backup", version: 1, records })), null); // no contentVersion
  assert.equal(
    parseSiteBackup(JSON.stringify({ kind: "oew-site-backup", version: 1, contentVersion: "x", records: { "evil:key": "y" } })),
    null,
  );
  assert.equal(
    parseSiteBackup(JSON.stringify({ kind: "oew-site-backup", version: 1, contentVersion: "x", records: { "oew:a": 1 } })),
    null,
  );
});

test("restore into an empty browser needs no confirmation", () => {
  const plan = planRestore({}, makeSiteBackup(records, CONTENT_VERSION));
  assert.equal(plan.conflicts.length, 0);
  assert.equal(plan.write.length, 2);
});

test("restoring the same values is not a conflict", () => {
  const plan = planRestore({ ...records }, makeSiteBackup(records, CONTENT_VERSION));
  assert.equal(plan.conflicts.length, 0);
});

test("different saved data is a conflict, never silently overwritten", () => {
  const current = { "oew:portfolio:v1": "{\"records\":[\"newer\"]}" };
  const plan = planRestore(current, makeSiteBackup(records, CONTENT_VERSION));
  // The portfolio would be overwritten: it is held back for confirmation.
  assert.deepEqual(plan.conflicts.map(([key]) => key), ["oew:portfolio:v1"]);
  // The progress key is empty here, so it can be written straight away.
  assert.deepEqual(plan.write.map(([key]) => key), ["oew:progress:v1:backward-design:m0"]);
});

test("capstone backup carries contentVersion; older backups without it still parse", () => {
  const withVersion = makeBackup({ m0: emptyProgress }, CONTENT_VERSION);
  assert.equal(withVersion.contentVersion, CONTENT_VERSION);
  assert.deepEqual(parseBackup(JSON.stringify(withVersion)), withVersion);
  const older = { kind: "oew-backward-design-backup", version: 1, units: { m0: emptyProgress } };
  assert.deepEqual(parseBackup(JSON.stringify(older)), older);
});
