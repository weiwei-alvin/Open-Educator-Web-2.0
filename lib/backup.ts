/**
 * One-file backup of everything this browser remembers (FIX-20): the
 * portfolio, every course's progress, preferences. Plain functions over
 * plain data; the header menu does the downloading and writing.
 *
 * Restoring never silently overwrites: planRestore separates entries
 * that can be written straight away from conflicts (a different value
 * already saved under the same key), and conflicts are written only
 * when the teacher confirms.
 *
 * A backup is checked whole before anything is written (D-23): the file
 * must fit the size limit, carry this site's header, and every record in
 * it must match the shape that key is read as. One malformed record
 * rejects the whole file — nothing is restored, nothing is overwritten.
 */
import { isUnreadable, parsePortfolio, PORTFOLIO_KEY } from "./portfolio/record.ts";

export type SiteBackup = {
  kind: "oew-site-backup";
  version: 1;
  /** Course content the progress was saved against; see catalog.ts. */
  contentVersion: string;
  exportedAt: string;
  /** Browser-store records, key -> stored string. Only oew: keys. */
  records: Record<string, string>;
};

/** Largest backup file accepted, in bytes. Real backups are far smaller. */
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

// D-19: the sign-in session and sync stamps are device-local secrets /
// bookkeeping; they never enter a backup file a teacher might share.
const isRecordKey = (key: string) =>
  key.startsWith("oew:") && key !== "oew:auth-session:v1" && key !== "oew:sync-meta:v1";

export function makeSiteBackup(
  records: Record<string, string>,
  contentVersion: string,
  now = new Date(),
): SiteBackup {
  return {
    kind: "oew-site-backup",
    version: 1,
    contentVersion,
    exportedAt: now.toISOString(),
    records: Object.fromEntries(Object.entries(records).filter(([key]) => isRecordKey(key))),
  };
}

/** Why a backup file was refused, in terms the menu can say plainly. */
export type BackupError =
  /** Over MAX_BACKUP_BYTES: refused before it is even read as JSON. */
  | "too-large"
  /** Not a backup of this site (bad JSON, wrong header, wrong version). */
  | "not-backup"
  /** A backup whose records do not fit the shapes this site reads. */
  | "bad-record";

export type BackupCheck = { ok: true; backup: SiteBackup } | { ok: false; error: BackupError; key?: string };

const isObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

const isTextMap = (value: unknown): boolean =>
  isObject(value) && Object.values(value).every((item) => typeof item === "string");

const isTextListMap = (value: unknown): boolean =>
  isObject(value) &&
  Object.values(value).every((item) => Array.isArray(item) && item.every((entry) => typeof entry === "string"));

const isTextList = (value: unknown): boolean =>
  Array.isArray(value) && value.every((entry) => typeof entry === "string");

const isCount = (value: unknown): boolean => typeof value === "number" && Number.isFinite(value) && value >= 0;

const isMoment = (value: unknown): boolean => typeof value === "string" && !Number.isNaN(Date.parse(value));

/** Optional fields must fit when present; missing ones are older saves, read as before. */
const fits = (data: Record<string, unknown>, checks: Record<string, (value: unknown) => boolean>): boolean =>
  Object.entries(checks).every(([field, check]) => data[field] === undefined || check(data[field]));

/**
 * One unit's saved progress. The player re-validates answers against the
 * current content on read (migrateProgress); here the shape itself must
 * be sound, so a damaged or hand-edited record cannot enter the store.
 */
function isProgressRecord(value: unknown): boolean {
  if (!isObject(value)) return false;
  const answers = {
    choices: isTextMap,
    reflections: isTextMap,
    tries: isTextListMap,
    revealed: isTextList,
  };
  return (
    fits(value, {
      step: isCount,
      reached: isCount,
      finished: (item) => typeof item === "boolean",
      activityId: (item) => typeof item === "string",
      reachedActivityId: (item) => typeof item === "string",
      contentVersion: (item) => typeof item === "string",
      finishedAt: isMoment,
      savedAt: isMoment,
      ...answers,
      orphaned: (item) => isObject(item) && fits(item, answers),
    })
  );
}

/**
 * The portfolio must read back whole: parsePortfolio drops records that
 * do not fit, and a restore that silently drops a teacher's record is
 * exactly what this check exists to prevent.
 */
function isPortfolioRecord(raw: string): boolean {
  if (isUnreadable(raw)) return false;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return false;
  }
  if (!isObject(data) || !Array.isArray(data.records)) return false;
  if (data.experiments !== undefined && !Array.isArray(data.experiments)) return false;
  const parsed = parsePortfolio(raw);
  return (
    parsed.records.length === data.records.length &&
    parsed.experiments.length === (Array.isArray(data.experiments) ? data.experiments.length : 0)
  );
}

const guidanceStatuses = ["not_started", "in_progress", "completed", "dismissed"];

/**
 * Whether one stored record fits the shape its key is read as. Unknown
 * keys are refused: this site never writes them, so they are not ours to
 * restore. The one exception is the quarantined unreadable portfolio
 * copy, which is kept verbatim and never parsed.
 */
function isSoundRecord(key: string, value: string): boolean {
  if (key === `${PORTFOLIO_KEY}:unreadable`) return true;
  if (key === PORTFOLIO_KEY) return isPortfolioRecord(value);
  let data: unknown;
  try {
    data = JSON.parse(value);
  } catch {
    return false;
  }
  if (/^oew:progress:v1:[^:]+:[^:]+$/.test(key)) return isProgressRecord(data);
  if (key === "oew:calm:v1") {
    return isObject(data) && fits(data, { motionOff: (item) => typeof item === "boolean", focus: (item) => typeof item === "boolean" });
  }
  if (key === "oew:guidance:v1") {
    return (
      isObject(data) &&
      fits(data, {
        status: (item) => guidanceStatuses.includes(item as string),
        tour: (item) => guidanceStatuses.includes(item as string),
        step: (item) => Number.isInteger(item) && (item as number) >= 0,
      })
    );
  }
  return false;
}

/** Checks a backup file whole, before anything is restored. */
export function checkSiteBackup(raw: string): BackupCheck {
  if (new TextEncoder().encode(raw).length > MAX_BACKUP_BYTES) return { ok: false, error: "too-large" };
  let data: Partial<SiteBackup>;
  try {
    data = JSON.parse(raw) as Partial<SiteBackup>;
  } catch {
    return { ok: false, error: "not-backup" };
  }
  if (!isObject(data)) return { ok: false, error: "not-backup" };
  if (data.kind !== "oew-site-backup" || data.version !== 1) return { ok: false, error: "not-backup" };
  if (typeof data.contentVersion !== "string" || !data.contentVersion) return { ok: false, error: "not-backup" };
  if (data.exportedAt !== undefined && !isMoment(data.exportedAt)) return { ok: false, error: "not-backup" };
  if (!isObject(data.records)) return { ok: false, error: "not-backup" };
  for (const [key, value] of Object.entries(data.records)) {
    if (!isRecordKey(key) || typeof value !== "string" || !isSoundRecord(key, value)) {
      return { ok: false, error: "bad-record", key };
    }
  }
  return { ok: true, backup: data as SiteBackup };
}

/** Validates a backup file before anything is restored; null when it is not one. */
export function parseSiteBackup(raw: string): SiteBackup | null {
  const check = checkSiteBackup(raw);
  return check.ok ? check.backup : null;
}

export type RestorePlan = {
  /** Entries identical to what is saved, or new keys: safe to write. */
  write: [string, string][];
  /** Keys where restoring would replace different saved data. */
  conflicts: [string, string][];
};

/**
 * Splits a restore into safe writes and conflicts. A key conflicts only
 * when something different is already saved under it; restoring the
 * same value, or filling an empty key, never needs confirmation.
 */
export function planRestore(current: Record<string, string>, backup: SiteBackup): RestorePlan {
  const write: [string, string][] = [];
  const conflicts: [string, string][] = [];
  for (const entry of Object.entries(backup.records)) {
    const [key, value] = entry;
    const existing = current[key];
    if (existing === undefined || existing === value) write.push(entry);
    else conflicts.push(entry);
  }
  return { write, conflicts };
}

/**
 * The whole restore decision from file text: a refused file yields no
 * plan at all, so the caller has nothing to write.
 */
export function planRestoreFromFile(
  current: Record<string, string>,
  raw: string,
): { ok: true; plan: RestorePlan } | { ok: false; error: BackupError; key?: string } {
  const check = checkSiteBackup(raw);
  if (!check.ok) return check;
  return { ok: true, plan: planRestore(current, check.backup) };
}
