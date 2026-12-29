"use client";

import { useId, useState } from "react";
import type { Messages } from "@/lib/i18n";
import styles from "./UnitPlayer.module.css";

type Labels = Pick<Messages["course"], "restart" | "restartQuestion" | "restartConfirm" | "restartCancel">;
type Props = { messages: Labels; onRestart: () => void };

/** Erasing what a teacher wrote takes a second, explicit press. */
export function Restart({ messages: m, onRestart }: Props) {
  const question = useId();
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="btn-secondary" onClick={() => setAsking(true)}>
        {m.restart}
      </button>
    );
  }
  return (
    <div role="group" aria-labelledby={question} className="stack">
      <p id={question}>{m.restartQuestion}</p>
      <div className={styles.actions}>
        <button type="button" className="btn-primary" autoFocus onClick={() => setAsking(false)}>
          {m.restartCancel}
        </button>
        <button
          type="button"
          className="btn-secondary"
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
