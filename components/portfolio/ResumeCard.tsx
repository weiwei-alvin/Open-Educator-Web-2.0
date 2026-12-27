"use client";

import Link from "next/link";
import type { Unit, WorksheetBlock } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { setCurrent } from "@/lib/portfolio/record";
import { findResume } from "@/lib/portfolio/resume";
import { examplesOf } from "@/lib/portfolio/worksheet";
import { useProgress } from "../course/useProgress";
import styles from "./Portfolio.module.css";
import { updatePortfolio, usePortfolio } from "./usePortfolio";

export type CoursePart = {
  locale: Locale;
  courseId: string;
  /** The unit taken before the worksheet. */
  unit: Unit<string>;
  sheetUnitId: string;
  block: WorksheetBlock<string>;
};

/** Picks up the teacher's own thread: what they were stuck on, what they predicted, what is next. */
export function ResumeCard({ part, messages: m }: { part: CoursePart; messages: Messages["worksheet"]["resume"] }) {
  const { locale, courseId, unit, sheetUnitId, block } = part;
  const { portfolio, ready } = usePortfolio();
  const { progress } = useProgress(courseId, unit);
  const resume = ready ? findResume(portfolio, progress, examplesOf(block)) : null;
  if (!resume) return null;

  const { ask, record } = resume;
  const to = (unitId: string) => `/${locale}/courses/${courseId}/${unitId}`;
  const label = (field: string) => block.fields.find(({ id }) => id === field)?.label ?? field;
  const plan = record?.plan?.fields;

  return (
    <section className={styles.resume} aria-labelledby="resume-title">
      <h2 id="resume-title">{m.title}</h2>
      {record?.difficulty.trim() && (
        <div>
          <p className="muted small">{m.unitDifficulty}</p>
          <p className={styles.words}>{record.difficulty}</p>
        </div>
      )}
      {ask === "unit" && <p>{m.unit.replace("{unit}", unit.title)}</p>}
      {ask === "sheet" && (
        <p>
          {!record
            ? m.sheetNew.replace("{unit}", unit.title)
            : `${m.sheet} ${resume.missing ? m.sheetNext.replace("{field}", label(resume.missing)) : m.sheetReady}`}
        </p>
      )}
      {ask === "compare" && plan && (
        <>
          <dl className={styles.facts}>
            <Fact name={m.step} text={plan.next_step} />
            <Fact name={m.prediction} text={plan.prediction} />
            <Fact name={m.when} text={plan.compare_later} />
          </dl>
          <p className={styles.question}>{m.compare}</p>
          <p className="muted small">{m.compareSoon}</p>
        </>
      )}
      <p>
        <Link
          href={to(ask === "unit" ? unit.id : sheetUnitId)}
          onClick={() => record && updatePortfolio((stored) => setCurrent(stored, record.id))}
        >
          {ask === "unit" ? m.unitLink : ask === "sheet" ? m.sheetLink : m.compareLink}
        </Link>
      </p>
    </section>
  );
}

export function Fact({ name, text }: { name: string; text: string }) {
  if (!text.trim()) return null;
  return (
    <div>
      <dt className="muted small">{name}</dt>
      <dd className={styles.words}>{text}</dd>
    </div>
  );
}
