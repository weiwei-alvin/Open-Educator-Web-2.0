/**
 * D-19 Supabase sync core: pure merge logic, no network, no browser.
 *
 * Local-first stays the rule. The browser store is the truth on this
 * device; sync copies records to the teacher's own Supabase rows so a
 * second device can pick them up. Signing in is a choice, never a
 * ticket: with no account (or no Supabase project configured) every
 * function here is simply never called and the site works as before.
 *
 * Conflict rule (SPEC §10): per record key, the newer timestamp wins;
 * a tie goes to the server copy. Local timestamps come from the sync
 * meta record, stamped when a key is written on this device. Records
 * written before sync existed have no stamp and count as oldest, so a
 * first sign-in on a second device never overwrites newer cloud data,
 * while a first sign-in with an empty cloud uploads everything.
 */

/** Session tokens live here; never synced, never in a backup file. */
export const AUTH_SESSION_KEY = "oew:auth-session:v1";
/** Per-key local write stamps; device-local bookkeeping, not synced. */
export const SYNC_META_KEY = "oew:sync-meta:v1";

const NEVER_SYNCED = new Set([AUTH_SESSION_KEY, SYNC_META_KEY]);

export const isSyncableKey = (key: string) => key.startsWith("oew:") && !NEVER_SYNCED.has(key);

export type SyncMeta = {
  /** key -> ISO time this device last wrote that key. */
  stamps: Record<string, string>;
  /** ISO time of the last successful sync on this device. */
  lastSyncAt?: string;
};

export const emptySyncMeta: SyncMeta = { stamps: {} };

export function parseSyncMeta(raw: string | null): SyncMeta {
  if (!raw) return emptySyncMeta;
  try {
    const data = JSON.parse(raw) as Partial<SyncMeta>;
    const stamps: Record<string, string> = {};
    if (data.stamps && typeof data.stamps === "object") {
      for (const [key, value] of Object.entries(data.stamps)) {
        if (typeof value === "string" && !Number.isNaN(Date.parse(value))) stamps[key] = value;
      }
    }
    return {
      stamps,
      ...(typeof data.lastSyncAt === "string" ? { lastSyncAt: data.lastSyncAt } : {}),
    };
  } catch {
    return emptySyncMeta;
  }
}

export const serializeSyncMeta = (meta: SyncMeta) => JSON.stringify(meta);

/** One row of the teacher's cloud copy (supabase/schema.sql). */
export type RemoteRecord = { key: string; value: string; updatedAt: string };

export type MergePlan = {
  /** Local records to upsert to the cloud. */
  upload: RemoteRecord[];
  /** Cloud records to write into the local store. */
  apply: { key: string; value: string }[];
  /** Keys present on both sides with different values. */
  conflicts: string[];
};

const time = (iso: string | undefined) => (iso ? Date.parse(iso) || 0 : 0);

/**
 * Decide, key by key, what moves which way. Pure: same inputs, same
 * plan. Deletions are not propagated in this version — a key missing
 * on one side is copied from the other, never erased (losing a
 * teacher's record to a sync is worse than keeping a stale one; the
 * backup file remains the way to start over).
 */
export function planMerge(
  local: Record<string, string>,
  remote: RemoteRecord[],
  meta: SyncMeta,
  now = new Date(),
): MergePlan {
  const plan: MergePlan = { upload: [], apply: [], conflicts: [] };
  const remoteByKey = new Map(remote.filter((row) => isSyncableKey(row.key)).map((row) => [row.key, row]));
  const localKeys = Object.keys(local).filter(isSyncableKey);

  for (const key of localKeys) {
    const value = local[key];
    const cloud = remoteByKey.get(key);
    if (!cloud) {
      plan.upload.push({ key, value, updatedAt: meta.stamps[key] ?? now.toISOString() });
    } else if (cloud.value !== value) {
      plan.conflicts.push(key);
      if (time(meta.stamps[key]) > time(cloud.updatedAt)) {
        plan.upload.push({ key, value, updatedAt: meta.stamps[key] });
      } else {
        plan.apply.push({ key, value: cloud.value });
      }
    }
    remoteByKey.delete(key);
  }
  for (const cloud of remoteByKey.values()) {
    plan.apply.push({ key: cloud.key, value: cloud.value });
  }
  return plan;
}

/**
 * After a successful sync, every synced key's stamp matches the copy
 * both sides now hold, so the next merge sees no false conflicts.
 */
export function metaAfterSync(meta: SyncMeta, plan: MergePlan, remote: RemoteRecord[], now = new Date()): SyncMeta {
  const stamps = { ...meta.stamps };
  for (const row of remote) stamps[row.key] = row.updatedAt;
  for (const row of plan.upload) stamps[row.key] = row.updatedAt;
  return { stamps, lastSyncAt: now.toISOString() };
}
