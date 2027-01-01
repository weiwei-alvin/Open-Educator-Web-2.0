"use client";

import Link from "next/link";
import { useState } from "react";
import type { Messages } from "@/lib/i18n";
import { fileDate, formatDay } from "@/lib/download";
import {
  changePart,
  courseState,
  neededUnits,
  partProblem,
  savePart,
  startPractice,
  type PartName,
} from "@/lib/portfolio/practice";
import { nextTry, setCurrent, startRecord } from "@/lib/portfolio/record";
import { activeRecord } from "@/lib/portfolio/resume";
import buttons from "../course/UnitPlayer.module.css";
import { useUnitMarks } from "../course/useUnitMarks";
import experiment from "../experiment/Experiment.module.css";
import { Fact, type CoursePart } from "../portfolio/ResumeCard";
import portfolioStyles from "../portfolio/Portfolio.module.css";
import { updatePortfolio, usePortfolio } from "../portfolio/usePortfolio";
import sheet from "../worksheet/Worksheet.module.css";
import styles from "./Practice.module.css";
import { PartForm } from "./PartForm";
import { StateSteps } from "./StateSteps";

type Props = { part: CoursePart; messages: Messages["practice"]; planned: string; resume: Messages["worksheet"]["resume"]; cannotSaveText: string };

/** The rest of the course after the plan: choose a day, report, reflect. One page, unlocked in order. */
export function Practice({ part, messages: m, planned, resume, cannotSaveText }: Props) {
  const { locale, courseId, units, sheetUnitId } = part;
  const { portfolio, ready, cannotSave } = usePortfolio();
  const marks = useUnitMarks(courseId, units.map(({ id }) => id));
  const [day, setDay] = useState("");
  const [problem, setProblem] = useState<{ at: PartName | "day"; text: string } | null>(null);
  if (!ready) return <p role="status">{m.loading}</p>;

  const record = activeRecord(portfolio);
  const state = courseState(record, marks);
  const practice = record?.practice;
  const course = `/${locale}/courses/${courseId}`;
  const today = fileDate();
  const unfinished = record?.content_done ? undefined : neededUnits(record, units).find(({ id }) => !marks.find((mark) => mark.id === id)?.finished);

  function schedule(id: string) {
    // The picker starts on the chosen day, so an untouched picker means that day.
    const chosen = day || practice?.lesson_on || "";
    if (!chosen) {
      setProblem({ at: "day", text: m.schedule.missing });
      document.getElementById("field-lesson_on")?.focus();
      return;
    }
    setProblem(null);
    updatePortfolio((stored) => startPractice(stored, id, marks, chosen));
  }

  function finish(id: string, name: PartName) {
    const found = partProblem(name, practice?.[name].draft ?? {}, today);
    if (found) {
      const fields = found.fields.map((field) => m.fields[field].label);
      const text = m.problems[found.problem]
        .replace("{fields}", fields.join(locale === "zh" ? "、" : "; "))
        .replace("{field}", fields[0]);
      setProblem({ at: name, text });
      document.getElementById(`field-${found.fields[0]}`)?.focus();
      return;
    }
    setProblem(null);
    updatePortfolio((stored) => savePart(stored, id, name, today));
  }

  return (
    <div className={sheet.form}>
      <StateSteps state={state} messages={m.states} planned={planned} />
      <p className={`${sheet.notice} small`} role={cannotSave ? "alert" : undefined}>
        {cannotSave ? cannotSaveText : m.privacy}
      </p>

      {(!record?.plan || unfinished) && !practice && (
        <section className="stack prose" aria-labelledby="blocked-title">
          <h2 id="blocked-title">{m.blocked.title}</h2>
          <ul className={sheet.links}>
            {unfinished && (
              <li>
                <Link href={`${course}/${unfinished.id}`}>{m.blocked.unit.replace("{unit}", unfinished.title)}</Link>
              </li>
            )}
            {!record?.plan && (
              <li>
                <Link href={`${course}/${sheetUnitId}`}>{m.blocked.plan}</Link>
              </li>
            )}
          </ul>
        </section>
      )}

      {record?.plan && (
        <section className={portfolioStyles.resume} aria-labelledby="plan-title">
          <h2 id="plan-title">{m.plan.title}</h2>
          <dl className={portfolioStyles.facts}>
            <Fact name={resume.step} text={record.plan.fields.next_step} />
            <Fact name={resume.prediction} text={record.plan.fields.prediction} />
            <Fact name={resume.when} text={record.plan.fields.compare_later} />
          </dl>
          <p>
            <Link
              href={`${course}/${sheetUnitId}`}
              onClick={() => updatePortfolio((stored) => setCurrent(stored, record.id))}
            >
              {m.plan.open}
            </Link>
          </p>
        </section>
      )}

      {record && (state === "plan-done" || state === "waiting") && (
        <section className={sheet.group} aria-labelledby="schedule-title">
          <h2 id="schedule-title">{m.schedule.title}</h2>
          <div className={sheet.field}>
            <label htmlFor="field-lesson_on">{m.schedule.day}</label>
            <p id="hint-lesson_on" className="muted small">
              {m.schedule.body}
            </p>
            <input
              id="field-lesson_on"
              type="date"
              className={`${experiment.input} ${styles.date}`}
              aria-describedby="hint-lesson_on"
              value={day || practice?.lesson_on || ""}
              onChange={(event) => {
                setProblem(null);
                setDay(event.target.value);
              }}
            />
          </div>
          <div className={buttons.actions}>
            <button type="button" className={practice ? buttons.quiet : buttons.main} onClick={() => schedule(record.id)}>
              {practice ? m.schedule.change : m.schedule.button}
            </button>
          </div>
          <div role="status" className="stack prose">
            {problem?.at === "day" && <p>{problem.text}</p>}
            {practice && <p>{m.schedule.saved.replace("{date}", formatDay(practice.lesson_on, locale))}</p>}
            {practice && practice.lesson_on > today && <p className="muted">{m.schedule.ahead}</p>}
          </div>
        </section>
      )}

      {record && practice && (["report", "reflection"] as const).map((name) => (
        <PartForm
          key={name}
          name={name}
          practice={practice}
          messages={m}
          locale={locale}
          today={today}
          problem={problem?.at === name ? problem.text : null}
          onChange={(field, value) => {
            setProblem(null);
            updatePortfolio((stored) => changePart(stored, record.id, name, { [field]: value }));
          }}
          onFinish={() => finish(record.id, name)}
        />
      ))}

      {record && state === "reflected" && (
        <section className={`stack prose ${sheet.block}`} aria-labelledby="after-title">
          <h2 id="after-title">{m.after.title}</h2>
          <p>{m.after.body}</p>
          <ul className={sheet.links}>
            <li>
              <Link href={`/${locale}/portfolio`}>{m.after.portfolio}</Link>
            </li>
            <li>
              <Link
                href={`${course}/${sheetUnitId}`}
                onClick={() =>
                  updatePortfolio((stored) => startRecord(stored, nextTry(record, locale)))
                }
              >
                {m.after.again}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/studio`}>{m.after.experiment}</Link>
            </li>
          </ul>
        </section>
      )}
    </div>
  );

}
