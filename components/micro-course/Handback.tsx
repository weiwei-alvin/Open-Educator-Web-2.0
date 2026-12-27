"use client";

import { useState, useSyncExternalStore } from "react";
import player from "@/components/course/UnitPlayer.module.css";
import { subscribe } from "@/lib/browser-store";
import type { Messages } from "@/lib/i18n";
import { buildHandback, handbackText } from "@/lib/micro-course/handback";
import { returnFor, sendHandback } from "@/lib/micro-course/handoff";
import type { MicroCourseRecord } from "@/lib/portfolio/record";
import styles from "./micro-course.module.css";

type Props = {
  language: "zh" | "en";
  messages: Messages["microCourse"];
  callerOrigin: string;
  record: MicroCourseRecord;
  unit: { title: string };
  finished: boolean;
  courseUrl: string;
};

/** Shows everything that would go back to the teacher's own AI, then sends or copies exactly that. */
export function Handback({ language, messages, callerOrigin, record, unit, finished, courseUrl }: Props) {
  const m = messages.handback;
  const handoff = useSyncExternalStore(subscribe, () => returnFor(record.id), () => null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handback = buildHandback({
    record,
    language,
    unit,
    finished,
    returnLink: `${location.origin}/${language}/micro-course`,
    training: [
      { title: messages.summary.course, url: `${location.origin}${courseUrl}`, status: "open" },
      { title: messages.summary.experiment, url: `${location.origin}/${language}/studio`, status: "coming-soon" },
    ],
  });
  const text = handbackText(handback, m.labels);

  async function send(id: string) {
    setSending(true);
    setStatus(m.sending);
    const ok = await sendHandback(callerOrigin, id, handback);
    setSending(false);
    setStatus(ok ? m.sent : m.notReceived);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(m.copied);
    } catch {
      setStatus(m.copyFailed);
    }
  }

  return (
    <section className={styles.route} aria-labelledby="handback-title">
      <div className="stack prose">
        <h3 id="handback-title">{m.title}</h3>
        <p>{handback.status === "completed" ? m.lead : m.leadPartial}</p>
        <p className="muted small">{m.notIncluded}</p>
      </div>
      <pre className={styles.handback} tabIndex={0} aria-label={m.textLabel}>{text}</pre>
      {handoff && <p className="muted small prose">{m.disclosure}</p>}
      <div className={player.actions}>
        {handoff && (
          <button type="button" className={player.main} disabled={sending} onClick={() => send(handoff)}>
            {m.send}
          </button>
        )}
        <button type="button" className={player.quiet} onClick={copy}>
          {m.copy}
        </button>
        <p role="status">{status}</p>
      </div>
    </section>
  );
}
