"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import player from "@/components/course/UnitPlayer.module.css";
import { useProgress } from "@/components/course/useProgress";
import type { Unit } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import type { MicroCourseRecord } from "@/lib/portfolio/record";
import { Handback } from "./Handback";
import styles from "./micro-course.module.css";
import { Summary } from "./Summary";

type Props = {
  language: "zh" | "en";
  messages: Messages["microCourse"];
  comingSoon: string;
  record: MicroCourseRecord;
  courseId: string;
  unit: Unit<string>;
  /** How the unit relates to the situation the teacher picked. */
  fit: string | undefined;
  cannotSave: boolean;
  /** Set right after the teacher confirms, so reading continues here. */
  focus: boolean;
  onStartNew(): void;
  callerOrigin: string;
  hasStory: boolean;
};

/** After a hypothesis is confirmed: what comes next, and the summary at the end. */
export function Route({
  language,
  messages,
  comingSoon,
  record,
  courseId,
  unit,
  fit,
  cannotSave,
  focus,
  onStartNew,
  callerOrigin,
  hasStory,
}: Props) {
  const m = messages.route;
  const { progress } = useProgress(courseId, unit);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) heading.current?.focus();
  }, [focus, record.id]);

  const [hypothesis] = record.hypotheses;
  const courseUrl = `/${language}/courses/${courseId}`;
  const started = progress.reached > 0 || Object.keys(progress.choices).length > 0;
  const unitStatus = progress.finished ? m.done : started ? m.inProgress : m.notStarted;
  const planStatus = <span className="muted">{record.plan ? m.done : m.notStarted}</span>;

  const handback = {
    language, messages, callerOrigin, record, unit, finished: progress.finished, courseUrl,
  };

  return (
    <section className={styles.route} aria-labelledby="route-title">
      <h2 id="route-title" ref={heading} tabIndex={-1}>
        {m.title}
      </h2>
      <dl className={styles.facts}>
        <dt>{m.difficulty}</dt>
        <dd className={styles.own}>{record.difficulty}</dd>
        <dt>{m.hypothesis}</dt>
        <dd>
          <p className={styles.own}>{hypothesis.text}</p>
          <p className="muted small">
            {record.mode === "agent" ? m.modeAgent : m.modeScripted} {hypothesis.edited && m.edited}
          </p>
        </dd>
      </dl>
      {record.language !== language && <p className="muted small">{m.otherLanguage}</p>}

      <div className="stack">
        <h3 id="route-steps">{m.steps}</h3>
        <ol className={styles.steps} aria-labelledby="route-steps">
          <li>
            <span>{m.confirmed}</span>
            <span className="muted">{m.done}</span>
          </li>
          {hasStory && (
            <li>
              <span>{messages.story.title}</span>
              <Link href={`/${language}/micro-course/story`}>{messages.story.open}</Link>
            </li>
          )}
          <li>
            <span>{unit.title}</span>
            <span className="muted">{unitStatus}</span>
            <Link href={`${courseUrl}/${unit.id}`}>{m.openUnit}</Link>
          </li>
          <li>
            <span>{m.worksheet}</span>
            {planStatus}
            {/* OPT-03 deep link: land on the worksheet itself, prefill already in place. */}
            <Link href={`${courseUrl}/unit-3#field-evidence_task`}>{m.openWorksheet}</Link>
          </li>
          <li>
            <span>{m.prediction}</span>
            {planStatus}
          </li>
        </ol>
      </div>

      {progress.finished && record.plan ? (
        <Summary
          language={language}
          messages={messages}
          comingSoon={comingSoon}
          hypothesis={hypothesis}
          plan={record.plan.fields}
          courseUrl={courseUrl}
          unit={unit}
          fit={fit}
        />
      ) : (
        <p>{m.later}</p>
      )}

      {progress.finished && record.plan ? (
        <Handback key={record.id} {...handback} />
      ) : (
        <details className={styles.early}>
          <summary>{messages.handback.early}</summary>
          <Handback key={record.id} {...handback} />
        </details>
      )}

      <footer className={player.footer}>
        <p className="muted small prose">{cannotSave ? m.cannotSave : m.storage}</p>
        <button
          type="button"
          className={player.quiet}
          aria-describedby={cannotSave ? undefined : "start-new-note"}
          onClick={onStartNew}
        >
          {m.startNew}
        </button>
        {!cannotSave && (
          <p id="start-new-note" className="muted small">
            {m.startNewNote}
          </p>
        )}
      </footer>
    </section>
  );
}
