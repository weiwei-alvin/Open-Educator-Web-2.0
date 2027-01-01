"use client";

import { useEffect, useRef, useState } from "react";
import { checkState, type Progress } from "@/lib/course/progress";
import type { CheckBlock } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import { punct } from "@/lib/punct";
import styles from "./BlockView.module.css";

import buttons from "./UnitPlayer.module.css";

type Props = {
  locale: string;
  block: CheckBlock<string>;
  progress: Progress;
  messages: Messages["course"]["tutor"];
  onTry: (option: string) => void;
  onReveal: () => void;
};

/** A check question with the tutor beside it: hints first, the explanation after that. */
export function Check({ locale, block, progress, messages: m, onTry, onReveal }: Props) {
  const { tries, solved, revealed, canReveal } = checkState(block, progress);
  // Picking is not answering: arrow keys move through radios, and each move would count as a try.
  const [picked, setPicked] = useState<string>();
  const [asked, setAsked] = useState(false);
  const over = solved || revealed;
  const last = block.options.find(({ id }) => id === tries.at(-1));
  const answer = block.options.find(({ id }) => id === block.answer);
  const shown = solved ? block.answer : (picked ?? tries.at(-1));
  const feedbackRef = useRef<HTMLDivElement>(null);
  const wasOver = useRef(over);

  // Solving or revealing unmounts the button that had focus; move focus to
  // the explanation instead of dropping it on <body>. Only on the
  // transition, so returning to an already-finished check steals nothing.
  useEffect(() => {
    if (over && !wasOver.current) feedbackRef.current?.focus();
    wasOver.current = over;
  }, [over]);

  function submit() {
    if (!picked || tries.includes(picked)) {
      setAsked(true);
      return;
    }
    setAsked(false);
    onTry(picked);
  }

  return (
    <fieldset id={`block-${block.id}`} tabIndex={-1} className={styles.choice}>
      <legend>{block.prompt}</legend>
      {block.options.map(({ id, label }) => {
        const note = over && id === block.answer ? m.isAnswer : tries.includes(id) ? m.tried : undefined;
        return (
          <label key={id}>
            <input
              type="radio"
              name={`check-${block.id}`}
              value={id}
              checked={shown === id}
              disabled={over}
              onChange={() => {
                setAsked(false);
                setPicked(id);
              }}
            />
            <span>
              {label}
              {note && <span className={styles.tried}>{note}</span>}
            </span>
          </label>
        );
      })}
      {!over && (
        <div className={`${buttons.actions} ${styles.submit}`}>
          <button type="button" className={buttons.main} aria-label={`${m.submit}${punct(locale).colon}${block.prompt}`} onClick={submit}>
            {m.submit}
          </button>
          {canReveal && (
            <button type="button" className={buttons.quiet} aria-label={`${m.reveal}${punct(locale).colon}${block.prompt}`} onClick={onReveal}>
              {m.reveal}
            </button>
          )}
        </div>
      )}
      {/* Always in the DOM so hint/explanation changes are announced (D-22). */}
      <div
        ref={feedbackRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={styles.feedback}
      >
        {asked && <p>{tries.includes(picked ?? "") ? m.pickAnother : m.pickFirst}</p>}
        {!asked && last && !over && (
          <>
            <p className={styles.feedbackTitle}>{m.hintTitle}</p>
            <p>{last.feedback}</p>
            {tries.length > 1 && <p>{block.hint}</p>}
            <p className="muted small">{canReveal ? m.againOrReveal : m.again}</p>
          </>
        )}
        {over && (
          <>
            <p className={styles.feedbackTitle}>{m.explanationTitle}</p>
            <p>{solved ? answer?.feedback : m.revealed.replace("{answer}", answer?.label ?? "")}</p>
            <p>{block.explanation}</p>
          </>
        )}
      </div>
    </fieldset>
  );
}
