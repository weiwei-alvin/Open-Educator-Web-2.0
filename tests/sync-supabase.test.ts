import assert from "node:assert/strict";
import { test } from "node:test";
import { makeSiteBackup } from "../lib/backup.ts";
import { googleSignInUrl, sessionFromHash, supabaseConfig, type Session } from "../lib/sync/client.ts";
import { emptySyncMeta, isSyncableKey, planMerge } from "../lib/sync/engine.ts";
import { runSync } from "../lib/sync/run.ts";

const config = { url: "https://example.supabase.co", anonKey: "anon" };
const session: Session = { accessToken: "at", refreshToken: "rt", expiresAt: 9999999999, userId: "u1", email: "t@x.tw" };

test("config is null until the project exists, so the site stays local-only", () => {
  assert.equal(supabaseConfig({}), null);
  assert.equal(supabaseConfig({ NEXT_PUBLIC_SUPABASE_URL: "https://x.supabase.co" }), null);
  assert.deepEqual(
    supabaseConfig({ NEXT_PUBLIC_SUPABASE_URL: "https://x.supabase.co/", NEXT_PUBLIC_SUPABASE_ANON_KEY: "k" }),
    { url: "https://x.supabase.co", anonKey: "k" },
  );
});

test("session and sync stamps never sync and never enter a backup", () => {
  assert.equal(isSyncableKey("oew:auth-session:v1"), false);
  assert.equal(isSyncableKey("oew:sync-meta:v1"), false);
  assert.equal(isSyncableKey("oew:portfolio:v1"), true);
  const backup = makeSiteBackup(
    { "oew:portfolio:v1": "{}", "oew:auth-session:v1": "secret", "oew:sync-meta:v1": "{}" },
    "v",
  );
  assert.deepEqual(Object.keys(backup.records), ["oew:portfolio:v1"]);
});

test("first sign-in uploads local records; empty local downloads the cloud", () => {
  const up = planMerge({ "oew:portfolio:v1": "a" }, [], emptySyncMeta, new Date("2027-01-01T00:00:00Z"));
  assert.equal(up.upload.length, 1);
  assert.equal(up.apply.length, 0);
  const down = planMerge({}, [{ key: "oew:portfolio:v1", value: "a", updatedAt: "2027-01-01T00:00:00Z" }], emptySyncMeta);
  assert.deepEqual(down.apply, [{ key: "oew:portfolio:v1", value: "a" }]);
});

test("conflicts: newer local stamp wins, otherwise the server copy wins", () => {
  const remote = [{ key: "oew:portfolio:v1", value: "cloud", updatedAt: "2027-01-02T00:00:00Z" }];
  const older = planMerge({ "oew:portfolio:v1": "local" }, remote, { stamps: { "oew:portfolio:v1": "2027-01-01T00:00:00Z" } });
  assert.deepEqual(older.apply, [{ key: "oew:portfolio:v1", value: "cloud" }]);
  assert.deepEqual(older.conflicts, ["oew:portfolio:v1"]);
  const newer = planMerge({ "oew:portfolio:v1": "local" }, remote, { stamps: { "oew:portfolio:v1": "2027-01-03T00:00:00Z" } });
  assert.equal(newer.upload[0].value, "local");
  // Pre-sync records have no stamp and count as oldest.
  const unstamped = planMerge({ "oew:portfolio:v1": "local" }, remote, emptySyncMeta);
  assert.equal(unstamped.apply.length, 1);
});

test("session is read from the redirect hash; google url carries the return path", () => {
  const payload = Buffer.from(JSON.stringify({ sub: "u1", email: "t@x.tw" })).toString("base64url");
  const parsed = sessionFromHash(`#access_token=h.${payload}.s&refresh_token=rt&expires_at=9999999999`);
  assert.equal(parsed?.userId, "u1");
  assert.equal(sessionFromHash("#error=access_denied"), null);
  assert.match(googleSignInUrl(config, "https://site/zh/account"), /provider=google/);
});

test("runSync against a fake Supabase: upload, download, stamps settled", async () => {
  const cloud = new Map<string, { value: string; updated_at: string }>([
    ["oew:progress:v1:backward-design:m0", { value: "cloud-progress", updated_at: "2027-01-02T00:00:00Z" }],
  ]);
  const local = new Map<string, string>([
    ["oew:portfolio:v1", "my-portfolio"],
    ["oew:auth-session:v1", "secret"],
  ]);
  const fetchFn = async (input: string, init?: RequestInit) => {
    assert.match(String((init?.headers as Record<string, string>).Authorization), /Bearer at/);
    if (!init?.method || init.method === "GET") {
      return Response.json([...cloud].map(([record_key, row]) => ({ record_key, ...row })));
    }
    for (const row of JSON.parse(String(init.body))) {
      assert.equal(row.user_id, "u1");
      cloud.set(row.record_key, { value: row.value, updated_at: row.updated_at });
    }
    return new Response(null, { status: 201 });
  };
  const store = {
    exportRecords: async () => Object.fromEntries(local),
    read: (key: string) => local.get(key) ?? null,
    write: (key: string, value: string | null) => (value === null ? local.delete(key) : local.set(key, value)),
  };
  const result = await runSync(config, session, store, fetchFn, new Date("2027-01-03T00:00:00Z"));
  assert.equal(result.uploaded, 1);
  assert.equal(result.downloaded, 1);
  assert.equal(cloud.get("oew:portfolio:v1")?.value, "my-portfolio");
  assert.equal(cloud.has("oew:auth-session:v1"), false);
  assert.equal(local.get("oew:progress:v1:backward-design:m0"), "cloud-progress");
  assert.match(local.get("oew:sync-meta:v1") ?? "", /lastSyncAt/);
  // Second sync is a no-op: both sides already agree.
  const again = await runSync(config, session, store, fetchFn, new Date("2027-01-03T01:00:00Z"));
  assert.deepEqual([again.uploaded, again.downloaded, again.conflicts], [0, 0, 0]);
});
