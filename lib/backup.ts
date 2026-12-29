/**
 * One-file backup of everything this browser remembers (FIX-20): the
 * portfolio, every course's progress, preferences. Plain functions over
 * plain data; the header menu does the downloading and writing.
 *
 * Restoring never silently overwrites: planRestore separates entries
 * that can be written straight away from conflicts (a different value
 * already saved under the same key), and conflicts are written only
 * when the teacher confirms.
 */

export type SiteBackup = {
  kind: "oew-site-backup";
  version: 1;
  /** Course content the progress was saved against; see catalog.ts. */
  contentVersion: string;
  exportedAt: string;
  /** Browser-store records, key -> stored string. Only oew: keys. */
  records: Record<string, string>;
};

const isRecordKey = (key: string) => key.startsWith("oew:");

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

/** Validates a backup file before anything is restored; null when it is not one. */
export function parseSiteBackup(raw: string): SiteBackup | null {
  let data: Partial<SiteBackup>;
  try {
    data = JSON.parse(raw) as Partial<SiteBackup>;
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  if (data.kind !== "oew-site-backup" || data.version !== 1) return null;
  if (typeof data.contentVersion !== "string" || !data.contentVersion) return null;
  if (!data.records || typeof data.records !== "object" || Array.isArray(data.records)) return null;
  for (const [key, value] of Object.entries(data.records)) {
    if (!isRecordKey(key) || typeof value !== "string") return null;
  }
  return data as SiteBackup;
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
