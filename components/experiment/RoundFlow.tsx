"use client";

import { roundState } from "@/lib/experiment/round";
import type { Messages } from "@/lib/i18n";
import styles from "./Experiment.module.css";
import { useToday } from "./useToday";

/** Day numbers of each phase, in the order of the dictionary phases. */
const phaseDays = [
  [1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14],
];

export function RoundFlow({ startsOn, messages: m }: { startsOn: string | null; messages: Messages["experiment"]["flow"] }) {
  const today = useToday();
  const state = today ? roundState(startsOn, today) : null;
  const now = state?.is === "running" ? state.day : null;
  return (
    <ol className={styles.flow}>
      {m.phases.map((phase, i) => (
        <li key={phase.name}>
          <div className={styles.days} aria-hidden="true">
            {phaseDays[i].map((day) => (
              <span key={day} data-today={day === now || undefined}>
                {day}
              </span>
            ))}
          </div>
          <div className={styles.phase}>
            <h3>{phase.name}</h3>
            <p className="small muted">
              {phase.days}
              {now !== null && phaseDays[i].includes(now) && <strong> · {m.today}</strong>}
            </p>
            <p>{phase.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
