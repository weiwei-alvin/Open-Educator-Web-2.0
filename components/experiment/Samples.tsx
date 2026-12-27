"use client";

import type { Sample } from "@/content/experiments/round-1";
import { download } from "@/lib/download";
import { studentText } from "@/lib/experiment/student";
import type { Messages } from "@/lib/i18n";
import buttons from "../course/UnitPlayer.module.css";
import styles from "./Experiment.module.css";

export function Samples({ samples, messages: m }: { samples: Sample<string>[]; messages: Messages["experiment"]["samples"] }) {
  return (
    <div className={styles.samples}>
      {samples.map((sample) => (
        <article key={sample.id} id={`sample-${sample.id}`} className={styles.sample} aria-labelledby={`${sample.id}-title`}>
          <header>
            <h3 id={`${sample.id}-title`}>{sample.subject}</h3>
            <p className="muted small">{m.suits.replace("{stage}", sample.suits)}</p>
          </header>
          <div className="stack">
            <p className="muted small">{m.question}</p>
            <p>{sample.question}</p>
            <p className="muted small">{m.answer}</p>
            <ol className={styles.answer}>
              {sample.answer.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <div className={buttons.actions}>
              <button
                type="button"
                className={buttons.quiet}
                aria-describedby="download-note"
                onClick={() =>
                  download(`oew-find-the-error-${sample.id}.txt`, "text/plain", studentText(sample, m))
                }
              >
                {m.download}
                <span className={styles.hidden}> ({sample.subject})</span>
              </button>
            </div>
            <details className={styles.teacher}>
              <summary>{m.teacher}</summary>
              <div className="stack">
                <p>
                  <strong>{m.errorAt.replace("{n}", String(sample.errorAt + 1))}</strong>
                </p>
                <p className={styles.error}>{sample.answer[sample.errorAt]}</p>
                <dl className={styles.notes}>
                  {(["why", "correct", "watchFor", "easier", "harder"] as const).map((key) => (
                    <div key={key}>
                      <dt className="muted small">{m[key]}</dt>
                      <dd>{sample[key]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </details>
          </div>
        </article>
      ))}
    </div>
  );
}
