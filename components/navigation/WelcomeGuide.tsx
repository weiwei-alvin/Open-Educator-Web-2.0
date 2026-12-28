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
  shouldAutoStartTour,
  shouldShowWelcome,
  type GuidanceState,
} from "@/lib/navigation";
import { SpotlightTour } from "./SpotlightTour";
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
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStarted, setTourStarted] = useState(false);

  const state = parseGuidance(raw ?? null);
  const hasProgress =
    ready && (portfolio.records.length > 0 || portfolio.experiments.length > 0 || progressRaw.replaceAll("|", "") !== "");

  const state0 = parseGuidance(raw ?? null);
  useEffect(() => {
    if (raw === undefined || tourStarted || !shouldAutoStartTour(state0)) return;
    const timer = window.setTimeout(() => {
      setTourStarted(true);
      setTourOpen(true);
    }, 600);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw, tourStarted]);


  if (raw === undefined) return null;

  const tour = tourOpen ? (
    <SpotlightTour
      messages={m.tour}
      onClose={(completed) => {
        setTourOpen(false);
        save({ ...state, tour: completed ? "completed" : "dismissed" });
      }}
    />
  ) : null;
  if (!shouldShowWelcome(state)) return tour;

  const dismiss = () => save({ ...state, status: "dismissed", step: 0 });

  return (
    <>
    {tour}
    <section className={styles.welcome} aria-labelledby="welcome-guide-title">
      <div className={styles.welcomeHead}>
        <h2 id="welcome-guide-title">{m.welcome.title}</h2>
        <button type="button" className={styles.dismiss} onClick={dismiss}>
          {m.welcome.dismiss}
        </button>
      </div>
      <p>{m.welcome.body}</p>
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
                setTourStarted(true);
                setTourOpen(true);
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
      <p className="muted small">{m.welcome.localNote}</p>
    </section>
    </>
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
        save({ status: "not_started", step: 0, tour: "not_started" });
        router.push(`/${locale}#welcome-guide-title`);
      }}
    >
      {label}
    </button>
  );
}
