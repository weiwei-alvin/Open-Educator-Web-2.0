"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { read, subscribe, write } from "@/lib/browser-store";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import {
  GUIDANCE_KEY,
  parseGuidance,
  serializeGuidance,
  shouldShowWelcome,
  type GuidanceState,
} from "@/lib/navigation";
import { Icon } from "../Icon";
import { usePortfolio } from "../portfolio/usePortfolio";
import styles from "./Navigation.module.css";

const progressKeys = ["unit-1", "unit-2", "unit-3"].map(
  (unit) => `oew:progress:v1:teaching-present-perfect:${unit}`,
);

function save(state: GuidanceState) {
  write(GUIDANCE_KEY, serializeGuidance(state));
}

/** First-visit task entry (NAV-02) with a four-step introduction. */
export function WelcomeGuide({ locale, messages: m }: { locale: Locale; messages: Messages["navigation"] }) {
  const raw = useSyncExternalStore(subscribe, () => read(GUIDANCE_KEY), () => undefined);
  const progressRaw = useSyncExternalStore(
    subscribe,
    () => progressKeys.map((key) => read(key) ?? "").join("|"),
    () => "",
  );
  const { portfolio, ready } = usePortfolio();
  const [introOpen, setIntroOpen] = useState(false);
  const [step, setStep] = useState(0);

  const state = parseGuidance(raw ?? null);
  const hasProgress =
    ready && (portfolio.records.length > 0 || portfolio.experiments.length > 0 || progressRaw.replaceAll("|", "") !== "");

  useEffect(() => {
    if (!introOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIntroOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [introOpen]);

  if (raw === undefined || !shouldShowWelcome(state)) return null;

  const dismiss = () => {
    setIntroOpen(false);
    save({ status: "dismissed", step: 0 });
  };
  const steps = m.intro.steps;
  const last = step === steps.length - 1;

  return (
    <section className={styles.welcome} aria-labelledby="welcome-guide-title">
      <div className={styles.welcomeHead}>
        <h2 id="welcome-guide-title">{m.welcome.title}</h2>
        <button type="button" className={styles.dismiss} onClick={dismiss}>
          {m.welcome.dismiss}
        </button>
      </div>
      <p>{m.welcome.body}</p>
      {!introOpen ? (
        <ul className={styles.tasks}>
          <li className="reveal">
            <Link href={`/${locale}/micro-course`}>
              <span className={styles.taskIcon}><Icon name="stuck" /></span>
              <strong>{m.welcome.tasks.stuck.name}</strong>
              <span>{m.welcome.tasks.stuck.body}</span>
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/academy`}>
              <span className={styles.taskIcon}><Icon name="learn" /></span>
              <strong>{m.welcome.tasks.learn.name}</strong>
              <span>{m.welcome.tasks.learn.body}</span>
            </Link>
          </li>
          {hasProgress && (
            <li>
              <Link href={`/${locale}/pathway`}>
                <span className={styles.taskIcon}><Icon name="resume" /></span>
              <strong>{m.welcome.tasks.resume.name}</strong>
                <span>{m.welcome.tasks.resume.body}</span>
              </Link>
            </li>
          )}
          <li>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setIntroOpen(true);
                save({ status: "in_progress", step: 0 });
              }}
            >
              <span className={styles.taskIcon}><Icon name="intro" /></span>
              <strong>{m.welcome.tasks.intro.name}</strong>
              <span>{m.welcome.tasks.intro.body}</span>
            </button>
          </li>
          <li>
            <button type="button" onClick={dismiss}>
              <span className={styles.taskIcon}><Icon name="explore" /></span>
              <strong>{m.welcome.tasks.explore.name}</strong>
              <span>{m.welcome.tasks.explore.body}</span>
            </button>
          </li>
        </ul>
      ) : (
        <div className={styles.intro} role="group" aria-label={m.intro.title}>
          <p className={styles.stepOf}>
            {m.intro.stepOf.replace("{n}", String(step + 1)).replace("{m}", String(steps.length))}
          </p>
          <h3>{steps[step].title}</h3>
          <p>{steps[step].body}</p>
          <div className={styles.introNav}>
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                const next = Math.max(0, step - 1);
                setStep(next);
                save({ status: "in_progress", step: next });
              }}
            >
              {m.intro.previous}
            </button>
            {!last ? (
              <button
                type="button"
                onClick={() => {
                  const next = step + 1;
                  setStep(next);
                  save({ status: "in_progress", step: next });
                }}
              >
                {m.intro.next}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIntroOpen(false);
                  save({ status: "completed", step });
                }}
              >
                {m.intro.finish}
              </button>
            )}
            <button type="button" onClick={() => setIntroOpen(false)}>
              {m.intro.skip}
            </button>
          </div>
        </div>
      )}
      <p className="muted small">{m.welcome.localNote}</p>
    </section>
  );
}

/** Help-centre replay: resets guidance only, then returns home (NAV-05). */
export function ReplayGuide({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={styles.replay}
      onClick={() => {
        save({ status: "not_started", step: 0 });
        router.push(`/${locale}#welcome-guide-title`);
      }}
    >
      {label}
    </button>
  );
}
