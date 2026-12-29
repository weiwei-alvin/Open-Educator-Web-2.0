"use client";

import Link from "next/link";
import { useState } from "react";
import type { Messages } from "@/lib/i18n";
import { fileDate, formatDate, formatDay } from "@/lib/download";
import {
  changedSincePart,
  changePart,
  comparedOptions,
  countNames,
  courseState,
  followedOptions,
  neededUnits,
  partProblem,
  reflectionNames,
  reportNames,
  savePart,
  startPractice,
  type PartName,
  type PracticeField,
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
import { StateSteps } from "./StateSteps";

type Props = { part: CoursePart; messages: Messages["practice"]; planned: string; resume: Messages["worksheet"]["resume"]; cannotSaveText: string };

const namesOf: Record<PartName, readonly PracticeField[]> = { report: reportNames, reflection: reflectionNames };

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

      {record && practice && (
        <>
          {partForm("report", record.id)}
          {partForm("reflection", record.id)}
        </>
      )}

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

  function partForm(name: PartName, id: string) {
    if (!practice) return null;
    const { draft, saved } = practice[name];
    const locked = name === "reflection" && !practice.report.saved;
    const text = m[name];
    return (
      <fieldset className={sheet.start} disabled={locked}>
        <section className={sheet.group} aria-labelledby={`${name}-title`}>
          <h2 id={`${name}-title`}>{text.title}</h2>
          <p className="prose">{locked ? m.reflection.locked : text.body}</p>
          {!locked && namesOf[name].map((field) => input(field, name, id, draft[field] ?? ""))}
          {!locked && (
            <>
              {name === "report" && !saved && <p className="prose">{m.report.lock}</p>}
              <div className={buttons.actions}>
                <button type="button" className={buttons.main} onClick={() => finish(id, name)}>
                  {saved ? text.again : text.button}
                </button>
              </div>
            </>
          )}
          <div role="status" className="stack prose">
            {problem?.at === name && <p>{problem.text}</p>}
            {saved && problem?.at !== name && (
              <>
                <p>
                  <strong>{m.saved}</strong> {m.savedAt.replace("{date}", formatDate(saved.saved_at, locale))}
                </p>
                {changedSincePart(practice[name]) && <p>{m.changed}</p>}
              </>
            )}
          </div>
        </section>
      </fieldset>
    );
  }

  function input(field: PracticeField, name: PartName, id: string, value: string) {
    const { label, hint }: { label: string; hint?: string } = m.fields[field];
    const common = {
      id: `field-${field}`,
      autoComplete: "off",
      "aria-describedby": hint ? `hint-${field}` : undefined,
      value,
      onChange: (event: { target: { value: string } }) => {
        setProblem(null);
        updatePortfolio((stored) => changePart(stored, id, name, { [field]: event.target.value }));
      },
    };
    const options =
      field === "followed"
        ? followedOptions.map((option) => [option, m.followed[option]])
        : field === "compared"
          ? comparedOptions.map((option) => [option, m.compared[option]])
          : null;
    if (options) {
      return (
        <fieldset key={field} className={sheet.start}>
          <legend>{label}</legend>
          <div className={sheet.options}>
            {options.map(([option, text], i) => (
              <label key={option}>
                {/* The first one carries the field's id, so a message can move focus here. */}
                <input
                  id={i === 0 ? common.id : undefined}
                  type="radio"
                  name={field}
                  value={option}
                  checked={value === option}
                  onChange={common.onChange}
                />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    return (
      <div key={field} className={sheet.field}>
        <label htmlFor={common.id}>{label}</label>
        {hint && (
          <p id={`hint-${field}`} className="muted small">
            {hint}
          </p>
        )}
        {field === "taught_on" ? (
          <input {...common} type="date" max={today} className={`${experiment.input} ${styles.date}`} />
        ) : countNames.some((count) => count === field) ? (
          <input {...common} type="text" inputMode="numeric" className={`${experiment.input} ${experiment.number}`} />
        ) : (
          <textarea {...common} rows={2} />
        )}
      </div>
    );
  }
}
