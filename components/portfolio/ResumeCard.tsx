"use client";

import { TrackLink } from "../navigation/TrackLink";
import type { Unit, WorksheetBlock } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { fileDate, formatDay } from "@/lib/download";
import { setCurrent } from "@/lib/portfolio/record";
import { findResume, type Resume } from "@/lib/portfolio/resume";
import { examplesOf } from "@/lib/portfolio/worksheet";
import { useUnitMarks } from "../course/useUnitMarks";
import styles from "./Portfolio.module.css";
import { updatePortfolio, usePortfolio } from "./usePortfolio";

export type CoursePart = {
  locale: Locale;
  courseId: string;
  /** The unit taken before the worksheet. */
  unit: Unit<string>;
  /** Every open unit except the worksheet. */
  units: Unit<string>[];
  sheetUnitId: string;
  block: WorksheetBlock<string>;
};

type Props = {
  part: CoursePart;
  messages: Messages["worksheet"]["resume"];
  /** Shows the card for these questions only, for pages where it is a reminder. */
  only?: Resume["ask"][];
};

/** Picks up the teacher's own thread: what they were stuck on, what they predicted, what is next. */
export function ResumeCard({ part, messages: m, only }: Props) {
  const { locale, courseId, units, sheetUnitId, block } = part;
  const { portfolio, ready } = usePortfolio();
  const marks = useUnitMarks(courseId, units.map(({ id }) => id));
  const resume = ready ? findResume(portfolio, marks, examplesOf(block), fileDate()) : null;
  if (!resume || (only && !only.includes(resume.ask))) return null;

  const { ask, record } = resume;
  const unit = resume.ask === "unit" ? (units.find(({ id }) => id === resume.unitId) ?? units[0]) : units[0];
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
      {plan && ask !== "unit" && ask !== "sheet" && (
        <>
          <dl className={styles.facts}>
            <Fact name={m.step} text={plan.next_step} />
            <Fact name={m.prediction} text={plan.prediction} />
            <Fact name={m.when} text={plan.compare_later} />
          </dl>
          <p className={styles.question}>
            {m[ask]
              .replace("{date}", formatDay(record?.practice?.lesson_on ?? "", locale))
              .replace("{change}", () => record?.practice?.reflection.saved?.fields.change?.trim() ?? "")}
          </p>
        </>
      )}
      <p>
        <TrackLink
          href={to(ask === "unit" ? unit.id : ask === "sheet" ? sheetUnitId : "practice")}
          onClick={() => record && updatePortfolio((stored) => setCurrent(stored, record.id))}
        >
          {m.links[ask]}
        </TrackLink>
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
