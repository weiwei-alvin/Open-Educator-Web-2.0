"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import player from "@/components/course/UnitPlayer.module.css";
import type { Messages } from "@/lib/i18n";
import { receiveStart, type Start } from "@/lib/micro-course/handoff";
import styles from "./micro-course.module.css";

type Props = {
  messages: Messages["microCourse"];
  callerOrigin: string;
  onAccept(id: string, start: Start): void;
  /** Nothing usable arrived, or the teacher chose not to keep it. */
  onNone(reason: "missing" | "declined"): void;
};

/** What the teacher's own AI passed on. Nothing is saved until the teacher says so here. */
export function Arrival({ messages, callerOrigin, onAccept, onNone }: Props) {
  const m = messages.arrival;
  const [arrived, setArrived] = useState<{ id: string; start: Start } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const none = useEffectEvent(onNone);

  useEffect(
    () => receiveStart(callerOrigin, (result) => (result ? setArrived(result) : none("missing"))),
    [callerOrigin],
  );
  useEffect(() => {
    if (arrived) heading.current?.focus();
  }, [arrived]);

  if (!arrived) return <p role="status">{m.waiting}</p>;
  const { id, start } = arrived;
  return (
    <section className={styles.route} aria-labelledby="arrival-title">
      <div className="stack prose">
        <h2 id="arrival-title" ref={heading} tabIndex={-1}>
          {m.title}
        </h2>
        <p>{m.lead}</p>
      </div>
      <dl className={styles.facts}>
        <dt>{messages.route.difficulty}</dt>
        <dd className={styles.own}>{start.difficulty || m.blank}</dd>
        <dt>{m.evidence}</dt>
        <dd className={styles.own}>{start.evidence || m.blank}</dd>
        {start.hypotheses.map((item) => (
          <div key={item.text} className={styles.rows}>
            <dt>{messages.route.hypothesis}</dt>
            <dd>
              <p className={styles.own}>{item.text}</p>
              <p className="muted small">
                {start.mode === "agent" ? messages.route.modeAgent : messages.route.modeScripted}{" "}
                {item.edited && messages.route.edited}
              </p>
            </dd>
            <dt>{messages.chat.support}</dt>
            <dd className={styles.own}>{item.support || m.blank}</dd>
            <dt>{messages.chat.counter}</dt>
            <dd className={styles.own}>{item.counter_evidence || m.blank}</dd>
            <dt>{messages.chat.missing}</dt>
            <dd className={styles.own}>{item.missing || m.blank}</dd>
          </div>
        ))}
      </dl>
      <p className="muted small prose">{messages.route.storage}</p>
      <div className={player.actions}>
        <button type="button" className={player.main} onClick={() => onAccept(id, start)}>
          {m.accept}
        </button>
        <button type="button" className={player.quiet} onClick={() => onNone("declined")}>
          {m.decline}
        </button>
      </div>
    </section>
  );
}
