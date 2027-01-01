"use client";

/**
 * D-19 account page: optional sign-in (email magic link or Google)
 * and manual sync. Without Supabase env vars the page says sync is
 * not open yet and everything else on the site keeps working locally.
 */
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { exportRecords, read, subscribe, write } from "@/lib/browser-store";
import type { Messages } from "@/lib/i18n";
import {
  googleSignInUrl,
  parseSession,
  sendMagicLink,
  serializeSession,
  sessionFromHash,
  signOut,
  supabaseConfig,
  type Session,
} from "@/lib/sync/client";
import { AUTH_SESSION_KEY, parseSyncMeta, SYNC_META_KEY } from "@/lib/sync/engine";
import { runSync } from "@/lib/sync/run";
import styles from "./AccountSync.module.css";

type Props = { locale: string; messages: Messages["account"] };

export function AccountSync({ locale, messages: m }: Props) {
  const config = supabaseConfig();
  const sessionRaw = useSyncExternalStore(subscribe, () => read(AUTH_SESSION_KEY), () => null);
  const session = parseSession(sessionRaw);
  const metaRaw = useSyncExternalStore(subscribe, () => read(SYNC_META_KEY), () => null);
  const lastSyncAt = parseSyncMeta(metaRaw).lastSyncAt;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const syncedOnce = useRef(false);

  const sync = useCallback(
    async (active: Session) => {
      if (!config) return;
      setBusy(true);
      setStatus(m.syncing);
      try {
        const result = await runSync(config, active, { exportRecords, read, write });
        if (result.session.accessToken !== active.accessToken) {
          write(AUTH_SESSION_KEY, serializeSession(result.session));
        }
        setStatus(m.synced.replace("{up}", String(result.uploaded)).replace("{down}", String(result.downloaded)));
      } catch {
        setStatus(m.syncFailed);
      } finally {
        setBusy(false);
      }
    },
    [config, m],
  );

  useEffect(() => {
    if (!config) return;
    // Returning from a magic link / Google: take the session out of
    // the hash, clear it from the address bar, then sync once.
    const fromHash = sessionFromHash(window.location.hash);
    if (fromHash) {
      write(AUTH_SESSION_KEY, serializeSession(fromHash));
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    const stored = fromHash ?? parseSession(read(AUTH_SESSION_KEY));
    if (stored && !syncedOnce.current) {
      syncedOnce.current = true;
      void sync(stored);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!config) {
    return (
      <div className={styles.box}>
        <p>{m.notConfigured}</p>
        <p>{m.privacy}</p>
      </div>
    );
  }

  const redirectTo = () => `${window.location.origin}/${locale}/account`;

  return (
    <div className={styles.box}>
      {session ? (
        <>
          <p>{m.signedInAs.replace("{email}", session.email ?? "")}</p>
          <p>{lastSyncAt ? m.lastSync.replace("{time}", new Date(lastSyncAt).toLocaleString(locale)) : m.neverSynced}</p>
          <div className={styles.row}>
            <button type="button" disabled={busy} onClick={() => void sync(session)}>
              {m.syncNow}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                void signOut(config, session);
                write(AUTH_SESSION_KEY, null);
                setStatus("");
              }}
            >
              {m.signOut}
            </button>
          </div>
        </>
      ) : (
        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            setBusy(true);
            sendMagicLink(config, email.trim(), redirectTo())
              .then(() => setStatus(m.linkSent))
              .catch(() => setStatus(m.syncFailed))
              .finally(() => setBusy(false));
          }}
        >
          <label htmlFor="account-email">{m.emailLabel}</label>
          <input
            id="account-email"
            type="email"
            required
            value={email}
            placeholder={m.emailPlaceholder}
            onChange={(event) => setEmail(event.target.value)}
          />
          <div className={styles.row}>
            <button type="submit" disabled={busy}>
              {m.sendLink}
            </button>
            <button type="button" onClick={() => { window.location.href = googleSignInUrl(config, redirectTo()); }}>{m.google}</button>
          </div>
        </form>
      )}
      <p role="status" aria-live="polite">
        {status}
      </p>
      <p>{m.privacy}</p>
    </div>
  );
}
