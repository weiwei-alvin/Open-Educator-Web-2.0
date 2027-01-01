/**
 * Values kept in this browser, stored in IndexedDB through Dexie
 * (Apache-2.0), shared by every component on the page.
 *
 * Reads stay synchronous through an in-memory cache so components do not
 * change; the cache is filled from IndexedDB on first use. Records left by
 * the older localStorage store (keys starting with "oew:") are migrated
 * into IndexedDB once, then removed from localStorage.
 */
import Dexie, { type Table } from "dexie";
import { isSyncableKey, parseSyncMeta, serializeSyncMeta, SYNC_META_KEY } from "./sync/engine.ts";

type RecordRow = { key: string; value: string };

class OewDb extends Dexie {
  records!: Table<RecordRow, string>;
  constructor() {
    super("oew");
    this.version(1).stores({ records: "key" });
  }
}

const listeners = new Set<() => void>();
const cache = new Map<string, string | null>();
/** Keys whose value could not be persisted; kept for this visit only. */
const unsaved = new Set<string>();
/** Keys written while the first load is still running; they win over disk. */
const writtenDuringLoad = new Set<string>();

let db: OewDb | null = null;
let loading: Promise<void> | null = null;
let channel: BroadcastChannel | null = null;

function notify() {
  listeners.forEach((listener) => listener());
}

function database(): OewDb | null {
  if (typeof window === "undefined" || !("indexedDB" in window)) return null;
  db ??= new OewDb();
  return db;
}

/** Old localStorage records, read only as the migration source. */
function legacyEntries(): RecordRow[] {
  const rows: RecordRow[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key?.startsWith("oew:")) continue;
      const value = localStorage.getItem(key);
      if (value !== null) rows.push({ key, value });
    }
  } catch {
    // Storage refused; nothing to migrate.
  }
  return rows;
}

async function load() {
  const store = database();
  if (!store) return;
  try {
    const rows = await store.records.toArray();
    const known = new Set(rows.map(({ key }) => key));
    const legacy = legacyEntries().filter(({ key }) => !known.has(key));
    if (legacy.length > 0) {
      await store.records.bulkPut(legacy);
      legacy.forEach(({ key }) => {
        try {
          localStorage.removeItem(key);
        } catch {
          // Already migrated; a leftover copy is harmless.
        }
      });
    }
    for (const { key, value } of [...rows, ...legacy]) {
      if (!writtenDuringLoad.has(key)) cache.set(key, value);
    }
  } catch {
    // IndexedDB refused: fall back to legacy values for this visit.
    for (const { key, value } of legacyEntries()) {
      if (!writtenDuringLoad.has(key)) cache.set(key, value);
      unsaved.add(key);
    }
  }
  writtenDuringLoad.clear();
  notify();
}

function ensureLoaded() {
  if (typeof window === "undefined") return;
  if (!channel && "BroadcastChannel" in window) {
    channel = new BroadcastChannel("oew-records");
    channel.onmessage = () => {
      loading = load();
    };
  }
  loading ??= load();
}

export function subscribe(listener: () => void) {
  ensureLoaded();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function read(key: string): string | null {
  ensureLoaded();
  if (cache.has(key)) return cache.get(key) ?? null;
  // Before the first load finishes, the legacy copy (if any) is the truth.
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function write(key: string, value: string | null) {
  ensureLoaded();
  // D-19: stamp syncable writes so a later merge knows which copy is
  // newer. The stamp record itself is written below, not through here.
  if (value !== null && isSyncableKey(key)) {
    const meta = parseSyncMeta(cache.get(SYNC_META_KEY) ?? read(SYNC_META_KEY));
    meta.stamps[key] = new Date().toISOString();
    writeRecord(SYNC_META_KEY, serializeSyncMeta(meta));
  }
  writeRecord(key, value);
}

function writeRecord(key: string, value: string | null) {
  cache.set(key, value);
  if (loading) writtenDuringLoad.add(key);
  const store = database();
  if (!store) {
    unsaved.add(key);
  } else {
    const operation = value === null ? store.records.delete(key) : store.records.put({ key, value });
    operation
      .then(() => {
        if (unsaved.delete(key)) notify();
        channel?.postMessage(key);
      })
      .catch(() => {
        unsaved.add(key);
        notify();
      });
  }
  notify();
}

export const isUnsaved = (key: string) => unsaved.has(key);

/** Every stored record, for the teacher's own export. */
export async function exportRecords(): Promise<Record<string, string>> {
  ensureLoaded();
  await loading;
  const store = database();
  const rows = store ? await store.records.toArray().catch(() => []) : [];
  const result: Record<string, string> = {};
  for (const { key, value } of rows) result[key] = value;
  for (const [key, value] of cache) {
    if (value === null) delete result[key];
    else result[key] = value;
  }
  return result;
}
