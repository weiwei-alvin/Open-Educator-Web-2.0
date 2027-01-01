/**
 * D-19 sync orchestration: pull the cloud copy, plan the merge, push
 * what is newer here, apply what is newer there. Dependencies are
 * injected so tests run the whole flow against a fake Supabase.
 * A failed sync changes nothing locally beyond records already
 * applied from the cloud, and local work is never blocked by it.
 */
import {
  fetchRemoteRecords,
  refreshSession,
  upsertRemoteRecords,
  type FetchLike,
  type Session,
  type SupabaseConfig,
} from "./client.ts";
import { isSyncableKey, metaAfterSync, parseSyncMeta, planMerge, serializeSyncMeta, SYNC_META_KEY } from "./engine.ts";

export type SyncStore = {
  exportRecords: () => Promise<Record<string, string>>;
  read: (key: string) => string | null;
  write: (key: string, value: string | null) => void;
};

export type SyncResult = { uploaded: number; downloaded: number; conflicts: number; session: Session };

export async function runSync(
  config: SupabaseConfig,
  session: Session,
  store: SyncStore,
  fetchFn: FetchLike = fetch,
  now = new Date(),
): Promise<SyncResult> {
  // Refresh a token that is about to expire so a long session syncs clean.
  const active =
    session.expiresAt - Math.floor(now.getTime() / 1000) < 120
      ? await refreshSession(config, session, fetchFn)
      : session;

  const [allLocal, remote] = await Promise.all([store.exportRecords(), fetchRemoteRecords(config, active, fetchFn)]);
  const local = Object.fromEntries(Object.entries(allLocal).filter(([key]) => isSyncableKey(key)));
  const meta = parseSyncMeta(store.read(SYNC_META_KEY));
  const plan = planMerge(local, remote, meta, now);

  await upsertRemoteRecords(config, active, plan.upload, fetchFn);
  for (const record of plan.apply) store.write(record.key, record.value);
  store.write(SYNC_META_KEY, serializeSyncMeta(metaAfterSync(meta, plan, remote, now)));

  return { uploaded: plan.upload.length, downloaded: plan.apply.length, conflicts: plan.conflicts.length, session: active };
}
