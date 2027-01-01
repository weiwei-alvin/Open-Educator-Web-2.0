"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { useState, useSyncExternalStore } from "react";
import { read, subscribe } from "@/lib/browser-store";
import { buildCapstone } from "@/lib/course/capstone";
import { progressKey, storedProgress, type Progress } from "@/lib/course/progress";
import type { Unit } from "@/lib/course/types";
import { fileDate, formatDay } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import {
  changeCoursePracticePart,
  coursePracticeReady,
  coursePracticeState,
  partProblem,
  saveCoursePracticePart,
  startCoursePractice,
  type PartName,
} from "@/lib/portfolio/practice";
import buttons from "../course/UnitPlayer.module.css";
import { useUnitMarks } from "../course/useUnitMarks";
import experiment from "../experiment/Experiment.module.css";
import portfolioStyles from "../portfolio/Portfolio.module.css";
import { Fact } from "../portfolio/ResumeCard";
import { updatePortfolio, usePortfolio } from "../portfolio/usePortfolio";
import sheet from "../worksheet/Worksheet.module.css";
import { PartForm } from "./PartForm";
import styles from "./Practice.module.css";
import { StateSteps } from "./StateSteps";

type Props = {
  locale: Locale;
  courseId: string;
  units: Unit<string>[];
  pieceTitles: Record<string, string>;
  messages: Messages["practice"];
  planned: string;
  cannotSaveText: string;
};

/**
 * A full course's own practice cycle (D-15): the teacher takes the unit they
 * redesigned in this course into a real classroom, reports what students
 * did, and reflects. It never routes through another course's worksheet.
 * Ready means every open module is finished and the teacher's own practice
 * plan / final work is written; both are re-derived from saved progress.
 */
export function CoursePractice({ locale, courseId, units, pieceTitles, messages: m, planned, cannotSaveText }: Props) {
  const { portfolio, ready, cannotSave } = usePortfolio();
  const marks = useUnitMarks(courseId, units.map(({ id }) => id));
  const [day, setDay] = useState("");
  const [problem, setProblem] = useState<{ at: PartName | "day"; text: string } | null>(null);
  // Re-read saved writing whenever the browser store changes.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(units.map(({ id }) => read(progressKey(courseId, id)))),
    () => "[]",
  );
  if (!ready) return <p role="status">{m.loading}</p>;

  const saved: (string | null)[] = JSON.parse(snapshot);
  const byUnit: Record<string, Progress> = Object.fromEntries(
    units.map((unit, i) => [unit.id, storedProgress(saved[i] ?? null)]),
  );
  const pieces = buildCapstone(byUnit);
  const lastUnit = units[units.length - 1];
  const lastWriting = byUnit[lastUnit.id]?.reflections ?? {};
  const ownWork = [lastWriting["m8-task-8-1"], lastWriting["m8-output"], pieces.find(({ id }) => id === "trial-revision")?.text]
    .filter(Boolean)
    .join("\n\n");
  const canPractice = coursePracticeReady(marks, ownWork);
  const practice = portfolio.coursePractice[courseId];
  const state = coursePracticeState(practice, marks, ownWork);
  const course = `/${locale}/courses/${courseId}`;
  const today = fileDate();
  const unfinished = units.filter((unit) => !marks.find((mark) => mark.id === unit.id)?.finished);

  function schedule() {
    const chosen = day || practice?.lesson_on || "";
    if (!chosen) {
      setProblem({ at: "day", text: m.schedule.missing });
      document.getElementById("field-lesson_on")?.focus();
      return;
    }
    setProblem(null);
    updatePortfolio((stored) => startCoursePractice(stored, courseId, canPractice, chosen));
  }

  function finish(name: PartName) {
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
    updatePortfolio((stored) => saveCoursePracticePart(stored, courseId, name, today, canPractice));
  }

  return (
    <div className={sheet.form}>
      <StateSteps state={state} messages={m.states} planned={planned} />
      <p className={`${sheet.notice} small`} role={cannotSave ? "alert" : undefined}>
        {cannotSave ? cannotSaveText : m.privacy}
      </p>

      {!canPractice && !practice && (
        <section className="stack prose" aria-labelledby="blocked-title">
          <h2 id="blocked-title">{m.blocked.title}</h2>
          <ul className={sheet.links}>
            {unfinished.map((unit) => (
              <li key={unit.id}>
                <Link href={`${course}/${unit.id}`}>
                  {m.course.blockedUnit.replace("{unit}", `${unit.label}${punct(locale).colon}${unit.title}`)}
                </Link>
              </li>
            ))}
            {unfinished.length === 0 && (
              <li>
                <Link href={`${course}/${lastUnit.id}`}>{m.course.blockedWork}</Link>
              </li>
            )}
          </ul>
        </section>
      )}

      {pieces.some(({ text }) => text) && (
        <section className={portfolioStyles.resume} aria-labelledby="plan-title">
          <h2 id="plan-title">{m.course.planTitle}</h2>
          <p className="prose">{m.course.planBody}</p>
          <dl className={portfolioStyles.facts}>
            {pieces
              .filter(({ text }) => text)
              .map((piece) => (
                <Fact key={piece.id} name={pieceTitles[piece.id] ?? piece.id} text={piece.text} />
              ))}
          </dl>
          <p>
            <Link href={`${course}/${lastUnit.id}`}>{m.course.planOpen}</Link>
          </p>
        </section>
      )}

      {(state === "plan-done" || state === "waiting") && (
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
            <button type="button" className={practice ? buttons.quiet : buttons.main} onClick={schedule}>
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

      {practice &&
        (["report", "reflection"] as const).map((name) => (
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
              updatePortfolio((stored) => changeCoursePracticePart(stored, courseId, name, { [field]: value }));
            }}
            onFinish={() => finish(name)}
          />
        ))}

      {state === "reflected" && (
        <section className={`stack prose ${sheet.block}`} aria-labelledby="after-title">
          <h2 id="after-title">{m.after.title}</h2>
          <p>{m.after.body}</p>
          <ul className={sheet.links}>
            <li>
              <Link href={`/${locale}/portfolio`}>{m.after.portfolio}</Link>
            </li>
            <li>
              <Link href={`${course}/${lastUnit.id}`}>{m.course.afterAgain}</Link>
            </li>
          </ul>
        </section>
      )}
    </div>
  );
}
