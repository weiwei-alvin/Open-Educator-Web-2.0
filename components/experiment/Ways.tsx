"use client";

import Link from "next/link";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { changeExperiment, findExperiment, levels, type Level } from "@/lib/portfolio/experiment";
import buttons from "../course/UnitPlayer.module.css";
import { updatePortfolio, usePortfolio } from "../portfolio/usePortfolio";
import styles from "./Experiment.module.css";

type Props = { locale: Locale; roundId: string; messages: Messages["experiment"]["ways"]; cannotSaveText: string };

/** The three ways to take part. The home page links to the ids. */
export function Ways({ locale, roundId, messages: m, cannotSaveText }: Props) {
  const { portfolio, ready, cannotSave } = usePortfolio();
  const mine = findExperiment(portfolio, roundId)?.level;
  const join = (level: Level) =>
    updatePortfolio((stored) => changeExperiment(stored, { round: roundId, language: locale }, { level }));

  return (
    <>
      {levels.map((level) => (
        <section key={level} id={level} className={styles.way} aria-labelledby={`${level}-title`}>
          <h3 id={`${level}-title`}>{m[level].name}</h3>
          <div className="stack">
            <p>{m[level].body}</p>
            <div className={buttons.actions}>
              {level === "observe" ? (
                mine !== level && (
                  <button type="button" className={buttons.quiet} disabled={!ready} onClick={() => join(level)}>
                    {m.observe.button}
                  </button>
                )
              ) : (
                <Link
                  className={`${styles.button} ${buttons.quiet}`}
                  href={`/${locale}/studio/${roundId}/report`}
                  onClick={() => join(level)}
                >
                  {mine === level ? m[level].again : m[level].button}
                </Link>
              )}
            </div>
            <div role="status">
              {mine === level && (
                <p className="small">
                  <strong>{m.chosen}</strong> {cannotSave ? cannotSaveText : m.kept}
                </p>
              )}
            </div>
          </div>
          <dl className="small">
            <dt className="muted">{m.keepsLabel}</dt>
            <dd>{m[level].keeps}</dd>
          </dl>
        </section>
      ))}
    </>
  );
}
