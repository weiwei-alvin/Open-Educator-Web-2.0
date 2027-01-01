"use client";

import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { formatDate } from "@/lib/download";
import {
  changedSincePart,
  comparedOptions,
  countNames,
  followedOptions,
  reflectionNames,
  reportNames,
  type PartName,
  type Practice,
  type PracticeField,
} from "@/lib/portfolio/practice";
import buttons from "../course/UnitPlayer.module.css";
import experiment from "../experiment/Experiment.module.css";
import sheet from "../worksheet/Worksheet.module.css";
import styles from "./Practice.module.css";

const namesOf: Record<PartName, readonly PracticeField[]> = { report: reportNames, reflection: reflectionNames };

type Props = {
  name: PartName;
  practice: Practice;
  messages: Messages["practice"];
  locale: Locale;
  today: string;
  problem: string | null;
  onChange: (field: PracticeField, value: string) => void;
  onFinish: () => void;
};

/** One part of the classroom cycle: the report, then the reflection it unlocks. */
export function PartForm({ name, practice, messages: m, locale, today, problem, onChange, onFinish }: Props) {
  const { draft, saved } = practice[name];
  const locked = name === "reflection" && !practice.report.saved;
  const text = m[name];
  return (
    <fieldset className={sheet.start} disabled={locked}>
      <section className={sheet.group} aria-labelledby={`${name}-title`}>
        <h2 id={`${name}-title`}>{text.title}</h2>
        <p className="prose">{locked ? m.reflection.locked : text.body}</p>
        {!locked && namesOf[name].map((field) => input(field, draft[field] ?? ""))}
        {!locked && (
          <>
            {name === "report" && !saved && <p className="prose">{m.report.lock}</p>}
            <div className={buttons.actions}>
              <button type="button" className={buttons.main} onClick={onFinish}>
                {saved ? text.again : text.button}
              </button>
            </div>
          </>
        )}
        <div role="status" className="stack prose">
          {problem && <p>{problem}</p>}
          {saved && !problem && (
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

  function input(field: PracticeField, value: string) {
    const { label, hint }: { label: string; hint?: string } = m.fields[field];
    const common = {
      id: `field-${field}`,
      autoComplete: "off",
      "aria-describedby": hint ? `hint-${field}` : undefined,
      value,
      onChange: (event: { target: { value: string } }) => onChange(field, event.target.value),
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
