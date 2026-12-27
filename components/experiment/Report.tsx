"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import {
  changedSinceReport,
  changeExperiment,
  countFields,
  countProblems,
  findExperiment,
  missingReportFields,
  saveReport,
  sentenceFields,
  type ReportField,
} from "@/lib/portfolio/experiment";
import buttons from "../course/UnitPlayer.module.css";
import { updatePortfolio, usePortfolio } from "../portfolio/usePortfolio";
import sheet from "../worksheet/Worksheet.module.css";
import styles from "./Experiment.module.css";

type Props = {
  locale: Locale;
  roundId: string;
  samples: { id: string; subject: string }[];
  messages: Messages["experiment"]["report"];
  cannotSaveText: string;
};
type GroupId = keyof Props["messages"]["groups"];

const classFields = { id: "class", fields: ["sample", "age", "conditions"] } as const;
const sentences = { id: "sentences", fields: sentenceFields } as const;
const groups: Record<"try" | "full", readonly { id: GroupId; fields: readonly ReportField[] }[]> = {
  try: [classFields, sentences],
  full: [
    classFields,
    { id: "prediction", fields: ["prediction"] },
    { id: "first", fields: [...countFields[1], "evidence_1"] },
    { id: "second", fields: ["adjusted", ...countFields[2], "evidence_2"] },
    sentences,
  ],
};
const numbers: readonly ReportField[] = [...countFields[1], ...countFields[2]];

export function Report({ locale, roundId, samples, messages: m, cannotSaveText }: Props) {
  const { portfolio, ready, cannotSave } = usePortfolio();
  const [problem, setProblem] = useState("");
  const record = findExperiment(portfolio, roundId);
  // Someone who was only watching starts with the short report.
  const level = record?.level === "full" ? "full" : "try";
  const fields = record?.fields ?? {};
  const saved = record?.report;
  const changed = record !== undefined && changedSinceReport(record);
  const at = { round: roundId, language: locale };

  const options: Partial<Record<ReportField, [string, string][]>> = {
    sample: [...samples.map(({ id, subject }): [string, string] => [id, subject]), ["own", m.own]],
    age: Object.entries(m.ages),
  };

  function set(field: ReportField, value: string) {
    setProblem("");
    updatePortfolio((stored) => changeExperiment(stored, at, { level, fields: { [field]: value } }));
  }

  /** Both attempts use the same labels, so a message has to say which one. */
  function nameOf(field: ReportField) {
    const { label } = m.fields[field];
    if (field.endsWith("_1")) return m.finish.first.replace("{field}", label);
    if (field.endsWith("_2")) return m.finish.second.replace("{field}", label);
    return label;
  }

  function finish() {
    const missing = missingReportFields(level, fields);
    const [wrong] = countProblems(level, fields);
    if (missing.length > 0) {
      setProblem(m.finish.missing.replace("{fields}", missing.map(nameOf).join(locale === "zh" ? "、" : "; ")));
      focus(missing[0]);
      return;
    }
    if (wrong) {
      setProblem(m.finish[wrong.problem].replace("{field}", nameOf(wrong.field)));
      focus(wrong.field);
      return;
    }
    setProblem("");
    updatePortfolio((stored) => saveReport(changeExperiment(stored, at, { level }), roundId));
  }

  return (
    <div className={sheet.sheet}>
      <p className={`${sheet.notice} small`} role={cannotSave ? "alert" : undefined}>
        {cannotSave ? cannotSaveText : m.privacy}
      </p>
      {/* Disabled until the browser's own copy is loaded, so nothing typed early is lost. */}
      <fieldset className={sheet.form} disabled={!ready}>
        <fieldset className={sheet.start} aria-describedby="level-note">
          <legend>{m.level}</legend>
          <p id="level-note" className="muted small">
            {m.levelNote}
          </p>
          <div className={sheet.options}>
            {(["try", "full"] as const).map((id) => (
              <label key={id}>
                <input
                  type="radio"
                  name="level"
                  checked={level === id}
                  onChange={() => {
                    setProblem("");
                    updatePortfolio((stored) => changeExperiment(stored, at, { level: id }));
                  }}
                />
                <span>{m.levels[id]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {groups[level].map((group) => (
          <section key={group.id} className={sheet.group} aria-labelledby={`group-${group.id}`}>
            <h2 id={`group-${group.id}`}>{m.groups[group.id]}</h2>
            {group.fields.map((field) => {
              const { label, hint }: { label: string; hint?: string } = m.fields[field];
              const choices = options[field];
              const common = {
                id: `field-${field}`,
                autoComplete: "off",
                "aria-describedby": hint ? `hint-${field}` : undefined,
                value: fields[field] ?? "",
              };
              return (
                <div key={field} className={sheet.field}>
                  <label htmlFor={common.id}>{label}</label>
                  {hint && (
                    <p id={`hint-${field}`} className="muted small">
                      {hint}
                    </p>
                  )}
                  {choices ? (
                    <select {...common} className={styles.input} onChange={(event) => set(field, event.target.value)}>
                      <option value="">{m.choose}</option>
                      {choices.map(([value, name]) => (
                        <option key={value} value={value}>
                          {name}
                        </option>
                      ))}
                    </select>
                  ) : numbers.includes(field) ? (
                    <input
                      {...common}
                      type="text"
                      inputMode="numeric"
                      className={`${styles.input} ${styles.number}`}
                      onChange={(event) => set(field, event.target.value)}
                    />
                  ) : (
                    <textarea {...common} rows={2} onChange={(event) => set(field, event.target.value)} />
                  )}
                </div>
              );
            })}
          </section>
        ))}

        <section className={sheet.block} aria-labelledby="finish-title">
          <h2 id="finish-title">{m.finish.title}</h2>
          <p className="prose">{m.finish.body}</p>
          <div className={buttons.actions}>
            <button type="button" className={buttons.main} onClick={finish}>
              {saved ? m.finish.again : m.finish.button}
            </button>
          </div>
          <div role="status" className="stack prose">
            {problem && <p>{problem}</p>}
            {saved && !problem && (
              <>
                <p>
                  <strong>{m.finish.saved}</strong> {m.finish.savedAt.replace("{date}", formatDate(saved.saved_at, locale))}
                </p>
                <p>{changed ? m.finish.changed : m.finish.unchanged}</p>
              </>
            )}
          </div>
          {saved && (
            <p className={sheet.links}>
              <Link href={`/${locale}/portfolio`}>{m.finish.portfolio}</Link>
            </p>
          )}
        </section>
      </fieldset>
    </div>
  );
}

function focus(field: ReportField) {
  document.getElementById(`field-${field}`)?.focus();
}
