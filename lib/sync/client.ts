/**
 * D-19 Supabase client over plain REST (Auth + PostgREST), no SDK:
 * zero new dependencies, zero cost on the free tier, and every call
 * is mockable in tests. The anon key is public by design; row-level
 * security (supabase/schema.sql) is what keeps each teacher's records
 * readable only by that teacher. The service-role key never appears
 * in browser code.
 */
import type { RemoteRecord } from "./engine.ts";

export type SupabaseConfig = { url: string; anonKey: string };

/**
 * Null when the project is not set up yet; the site then stays local-only.
 * The default reads each NEXT_PUBLIC_* variable by its full literal name:
 * Next.js only inlines those into browser code when referenced directly,
 * so passing the whole process.env object would leave the browser with
 * an empty env and sync would look unconfigured after hydration.
 */
export function supabaseConfig(
  env: Record<string, string | undefined> = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
): SupabaseConfig | null {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "");
  const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey || !/^https:\/\//.test(url)) return null;
  return { url, anonKey };
}

export type Session = {
  accessToken: string;
  refreshToken: string;
  /** Unix seconds when the access token expires. */
  expiresAt: number;
  userId: string;
  email?: string;
};

export function parseSession(raw: string | null): Session | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<Session>;
    if (!data.accessToken || !data.refreshToken || !data.userId || typeof data.expiresAt !== "number") return null;
    return data as Session;
  } catch {
    return null;
  }
}

export const serializeSession = (session: Session) => JSON.stringify(session);

type TokenResponse = {
  access_token: string;
  refresh_token: string;
  expires_at?: number;
  expires_in?: number;
  user?: { id: string; email?: string };
};

function toSession(data: TokenResponse, now = Date.now()): Session {
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: data.expires_at ?? Math.floor(now / 1000) + (data.expires_in ?? 3600),
    userId: data.user?.id ?? "",
    ...(data.user?.email ? { email: data.user.email } : {}),
  };
}

/**
 * After a magic-link or Google redirect, Supabase returns the session
 * in the URL fragment. Read it once, then the caller clears the hash
 * so tokens do not linger in the address bar or history.
 */
export function sessionFromHash(hash: string, now = Date.now()): Session | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");
  if (!accessToken || !refreshToken) return null;
  let userId = "";
  let email: string | undefined;
  try {
    const payload = JSON.parse(atob(accessToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    userId = typeof payload.sub === "string" ? payload.sub : "";
    email = typeof payload.email === "string" ? payload.email : undefined;
  } catch {
    return null;
  }
  if (!userId) return null;
  const expiresAt = Number(params.get("expires_at")) || Math.floor(now / 1000) + (Number(params.get("expires_in")) || 3600);
  return { accessToken, refreshToken, expiresAt, userId, ...(email ? { email } : {}) };
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

const headers = (config: SupabaseConfig, session?: Session) => ({
  apikey: config.anonKey,
  "Content-Type": "application/json",
  ...(session ? { Authorization: `Bearer ${session.accessToken}` } : {}),
});

async function ok(response: Response): Promise<unknown> {
  if (!response.ok) throw new Error(`supabase ${response.status}`);
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

/** Email magic link: no password for the teacher to invent or lose. */
export async function sendMagicLink(
  config: SupabaseConfig,
  email: string,
  redirectTo: string,
  fetchFn: FetchLike = fetch,
): Promise<void> {
  await ok(
    await fetchFn(`${config.url}/auth/v1/otp`, {
      method: "POST",
      headers: headers(config),
      body: JSON.stringify({ email, create_user: true, options: { email_redirect_to: redirectTo } }),
    }),
  );
}

/** Google sign-in is a plain redirect; the session returns in the hash. */
export function googleSignInUrl(config: SupabaseConfig, redirectTo: string): string {
  const params = new URLSearchParams({ provider: "google", redirect_to: redirectTo });
  return `${config.url}/auth/v1/authorize?${params}`;
}

export async function refreshSession(
  config: SupabaseConfig,
  session: Session,
  fetchFn: FetchLike = fetch,
): Promise<Session> {
  const data = (await ok(
    await fetchFn(`${config.url}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: headers(config),
      body: JSON.stringify({ refresh_token: session.refreshToken }),
    }),
  )) as TokenResponse;
  const next = toSession(data);
  return { ...next, userId: next.userId || session.userId, email: next.email ?? session.email };
}

export async function signOut(config: SupabaseConfig, session: Session, fetchFn: FetchLike = fetch): Promise<void> {
  await fetchFn(`${config.url}/auth/v1/logout`, { method: "POST", headers: headers(config, session) }).catch(() => null);
}

type Row = { record_key: string; value: string; updated_at: string };

/** All of this teacher's cloud records. RLS scopes the query to them. */
export async function fetchRemoteRecords(
  config: SupabaseConfig,
  session: Session,
  fetchFn: FetchLike = fetch,
): Promise<RemoteRecord[]> {
  const rows = (await ok(
    await fetchFn(`${config.url}/rest/v1/sync_records?select=record_key,value,updated_at`, {
      headers: headers(config, session),
    }),
  )) as Row[];
  return rows.map((row) => ({ key: row.record_key, value: row.value, updatedAt: row.updated_at }));
}

export async function upsertRemoteRecords(
  config: SupabaseConfig,
  session: Session,
  records: RemoteRecord[],
  fetchFn: FetchLike = fetch,
): Promise<void> {
  if (records.length === 0) return;
  await ok(
    await fetchFn(`${config.url}/rest/v1/sync_records?on_conflict=user_id,record_key`, {
      method: "POST",
      headers: { ...headers(config, session), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(
        records.map((record) => ({
          user_id: session.userId,
          record_key: record.key,
          value: record.value,
          updated_at: record.updatedAt,
        })),
      ),
    }),
  );
}
