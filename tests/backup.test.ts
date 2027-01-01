import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkSiteBackup,
  makeSiteBackup,
  MAX_BACKUP_BYTES,
  parseSiteBackup,
  planRestore,
  planRestoreFromFile,
} from "../lib/backup.ts";
import { makeBackup, parseBackup } from "../lib/course/capstone.ts";
import { CONTENT_VERSION } from "../lib/course/content-version.ts";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { emptyProgress, migrateProgress } from "../lib/course/progress.ts";
import { parseGuidance } from "../lib/navigation.ts";
import { emptyPortfolio, parsePortfolio, startRecord } from "../lib/portfolio/record.ts";
import { parseCalm } from "../lib/preferences.ts";

const records = {
  "oew:portfolio:v1": JSON.stringify(emptyPortfolio),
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

// ---- D-23: every record checked, malformed backups refused whole ----

const backupWith = (extra: Record<string, string>) =>
  JSON.stringify(makeSiteBackup({ ...records, ...extra }, CONTENT_VERSION));

test("a backup over the size limit is refused before parsing", () => {
  const huge = backupWith({
    "oew:progress:v1:backward-design:m1": JSON.stringify({
      ...emptyProgress,
      reflections: { note: "字".repeat(MAX_BACKUP_BYTES) },
    }),
  });
  assert.ok(new TextEncoder().encode(huge).length > MAX_BACKUP_BYTES);
  assert.deepEqual(checkSiteBackup(huge), { ok: false, error: "too-large" });
  assert.equal(parseSiteBackup(huge), null);
});

test("one malformed record rejects the whole backup and writes nothing", () => {
  const current = { ...records };
  const malformed: Record<string, string>[] = [
    // Progress whose answers are not text maps.
    { "oew:progress:v1:backward-design:m1": JSON.stringify({ ...emptyProgress, choices: "m0-a" }) },
    { "oew:progress:v1:backward-design:m1": JSON.stringify({ ...emptyProgress, finished: "yes" }) },
    { "oew:progress:v1:backward-design:m1": JSON.stringify({ ...emptyProgress, step: -1 }) },
    { "oew:progress:v1:backward-design:m1": "not json" },
    // Portfolio that would silently lose a record on read.
    { "oew:portfolio:v1": JSON.stringify({ ...emptyPortfolio, records: [{ id: "x" }] }) },
    { "oew:portfolio:v1": JSON.stringify({ records: [] }) },
    // Preferences / guidance in the wrong shape.
    { "oew:calm:v1": JSON.stringify({ motionOff: "yes" }) },
    { "oew:guidance:v1": JSON.stringify({ status: "done", step: 0, tour: "not_started" }) },
    // Keys this site never writes.
    { "oew:unknown:v1": "{}" },
    { "oew:handoff": JSON.stringify({ id: "a", record: "b" }) },
  ];
  for (const extra of malformed) {
    const raw = backupWith(extra);
    const check = checkSiteBackup(raw);
    assert.equal(check.ok, false, JSON.stringify(extra));
    if (!check.ok) assert.equal(check.error, "bad-record");
    const result = planRestoreFromFile(current, raw);
    assert.equal(result.ok, false);
    // No plan, no writes: what is saved stays exactly as it was.
    assert.deepEqual(current, records);
  }
});

test("restore into an empty browser brings back portfolio, progress and preferences", () => {
  const portfolio = startRecord(emptyPortfolio, { language: "zh" }, new Date("2027-01-01T09:00:00Z"));
  const saved: Record<string, string> = {
    "oew:portfolio:v1": JSON.stringify(portfolio),
    // Legacy progress: numeric position only, no activity ids or content version.
    "oew:progress:v1:teaching-present-perfect:unit-1": JSON.stringify({
      step: 1,
      reached: 1,
      choices: {},
      reflections: {},
      finished: false,
    }),
    "oew:calm:v1": JSON.stringify({ motionOff: true, focus: false }),
    "oew:guidance:v1": JSON.stringify({ status: "completed", step: 3, tour: "dismissed" }),
    // The quarantined unreadable copy rides along verbatim, never parsed.
    "oew:portfolio:v1:unreadable": "{broken",
  };
  const raw = JSON.stringify(makeSiteBackup(saved, CONTENT_VERSION));
  const result = planRestoreFromFile({}, raw);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.plan.conflicts.length, 0);
  const restored = Object.fromEntries(result.plan.write);
  assert.deepEqual(restored, saved);
  // Each record reads back through its own reader; legacy progress migrates.
  assert.deepEqual(parsePortfolio(restored["oew:portfolio:v1"]), portfolio);
  const unit = localizeCourse(loadCourse("teaching-present-perfect"), "zh").units[0];
  const migrated = migrateProgress(JSON.parse(restored["oew:progress:v1:teaching-present-perfect:unit-1"]), unit);
  assert.equal(migrated.activityId, unit.steps[1].id);
  assert.equal(migrated.contentVersion, CONTENT_VERSION);
  assert.deepEqual(parseCalm(restored["oew:calm:v1"]), { motionOff: true, focus: false });
  assert.deepEqual(parseGuidance(restored["oew:guidance:v1"]), { status: "completed", step: 3, tour: "dismissed" });
});

test("an older portfolio without experiments still restores", () => {
  const older: Record<string, unknown> = { ...emptyPortfolio };
  delete older.experiments;
  const raw = backupWith({ "oew:portfolio:v1": JSON.stringify(older) });
  assert.equal(checkSiteBackup(raw).ok, true);
});
