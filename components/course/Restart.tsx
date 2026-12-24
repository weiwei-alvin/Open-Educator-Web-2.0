"use client";

import { useState } from "react";
import type { Messages } from "@/lib/i18n";
import styles from "./UnitPlayer.module.css";

type Props = { messages: Messages["course"]; onRestart: () => void };

/** Erasing what a teacher wrote takes a second, explicit press. */
export function Restart({ messages: m, onRestart }: Props) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className={styles.quiet} onClick={() => setAsking(true)}>
        {m.restart}
      </button>
    );
  }
  return (
    <div role="group" aria-labelledby="restart-question" className="stack">
      <p id="restart-question">{m.restartQuestion}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.main} autoFocus onClick={() => setAsking(false)}>
          {m.restartCancel}
        </button>
        <button
          type="button"
          className={styles.quiet}
          onClick={() => {
            setAsking(false);
            onRestart();
          }}
        >
          {m.restartConfirm}
        </button>
      </div>
    </div>
  );
}
