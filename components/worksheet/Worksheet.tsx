"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import type { Unit, WorksheetBlock } from "@/lib/course/types";
import { download, fileDate, formatDate } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { checkSheet } from "@/lib/portfolio/checks";
import { planMarkdown } from "@/lib/portfolio/export";
import {
  changedSincePlan,
  changeRecord,
  currentRecord,
  fromDifficulty,
  isLocked,
  missingFields,
  savePlan,
  setCurrent,
  startRecord,
  suggestedText,
  type RecordChange,
  type SheetField,
} from "@/lib/portfolio/record";
import { activeSheetForTrack, examplesOf, initialSheetForTrack, planNow } from "@/lib/portfolio/worksheet";
import buttons from "../course/UnitPlayer.module.css";
import { useUnitMarks } from "../course/useUnitMarks";
import { updatePortfolio, usePortfolio } from "../portfolio/usePortfolio";
import dynamic from "next/dynamic";
import { PlanPrint } from "./PlanPrint";

const RichField = dynamic(() => import("./RichField").then((m) => m.RichField), { ssr: false });
import styles from "./Worksheet.module.css";

const groups = [
  { id: "goal", fields: ["topic", "outcome"] },
  { id: "evidence", fields: ["evidence_task", "attempt", "accuracy"] },
  { id: "activities", fields: ["activities", "scaffold", "parallel_task"] },
  { id: "next", fields: ["next_step", "prediction", "compare_later"] },
] as const satisfies { id: string; fields: SheetField[] }[];

const rows: Partial<Record<SheetField, number>> = { topic: 1, attempt: 2, accuracy: 2, activities: 6, compare_later: 2 };

export type WorksheetProps = {
  locale: Locale;
  courseId: string;
  /** The open units before the worksheet. */
  units: Unit<string>[];
  block: WorksheetBlock<string>;
  closing?: string;
  messages: Messages["worksheet"];
  track?: string | null;
};

export function Worksheet({ locale, courseId, units, block, closing, messages: m, track }: WorksheetProps) {
  const { portfolio, ready, cannotSave } = usePortfolio();
  const marks = useUnitMarks(courseId, units.map(({ id }) => id));
  const [checking, setChecking] = useState(false);
  const [problem, setProblem] = useState("");
  const examples = useMemo(() => examplesOf(block), [block]);
  const initialSheet = useMemo(() => initialSheetForTrack(block, track), [block, track]);

  const record = currentRecord(portfolio);
  const sheet = activeSheetForTrack(record, block, track);
  const plan = planNow(sheet, examples);
  const label = (field: SheetField) => block.fields.find(({ id }) => id === field)?.label ?? field;
  const checks = checking ? checkSheet(sheet, examples) : [];
  const missingRequired = checking ? missingFields(plan.fields) : [];
  const saved = record?.plan;
  const locked = record !== undefined && isLocked(record);
  const changed = record !== undefined && changedSincePlan(record);
  const status = saved && !changed ? m.finish.savedAt.replace("{date}", formatDate(saved.saved_at, locale)) : m.labels.draft;

  /** The first change starts a record, so an untouched page leaves nothing behind. */
  function change(next: RecordChange) {
    setProblem("");
    updatePortfolio((stored) =>
      record
        ? changeRecord(stored, record.id, next)
        : startRecord(stored, { language: locale, sheet: initialSheet, ...next }),
    );
  }

  function finish() {
    const missing = missingFields(plan.fields);
    if (!record || missing.length > 0) {
      setProblem(m.finish.missing.replace("{fields}", missing.map(label).join(locale === "zh" ? "、" : ", ")));
      focus(missing[0]);
      return;
    }
    setProblem("");
    updatePortfolio((stored) => savePlan(stored, record.id, examples, new Date(), marks));
  }

  function another() {
    setChecking(false);
    setProblem("");
    updatePortfolio((stored) => setCurrent(stored, null));
    document.querySelector("h1")?.scrollIntoView();
    focus("topic");
  }

  const starts = [
    ...(Object.keys(sheet.prefill).length > 0 ? [{ id: fromDifficulty, name: m.start.fromDifficulty }] : []),
    ...(block.examples ?? []).map(({ id, label: name }) => ({ id, name: m.start.example.replace("{name}", name) })),
    { id: null, name: m.start.blank },
  ];

  return (
    <>
      <div className={`screen-only ${styles.sheet}`}>
        <p className={`${styles.notice} small`} role={cannotSave ? "alert" : undefined}>
          {cannotSave ? m.cannotSave : m.privacy}
        </p>
        {locked && <p className="prose">{m.finish.locked}</p>}

        {/* Disabled until the browser's own copy is loaded, so nothing typed early is lost. */}
        <fieldset className={styles.form} disabled={!ready}>
          <div className={styles.field}>
            <label htmlFor="difficulty">{m.difficulty.label}</label>
            <p id="difficulty-hint" className="muted small">
              {m.difficulty.hint}
            </p>
            <textarea
              id="difficulty"
              readOnly={locked}
              rows={2}
              autoComplete="off"
              aria-describedby="difficulty-hint"
              value={record?.difficulty ?? ""}
              onChange={(event) => change({ difficulty: event.target.value })}
            />
          </div>

          {record && record.hypotheses.length > 0 && (
            <section className={`stack prose ${styles.quiet}`} aria-labelledby="hypothesis-title">
              <h2 id="hypothesis-title" className={styles.small}>
                {m.hypothesis.title}
              </h2>
              {record.hypotheses.map((item) => (
                <div key={item.text}>
                  <p className={styles.words}>{item.text}</p>
                  {(item.edited || record.mode) && (
                    <p className="muted small">{m.hypothesis[item.edited ? "edited" : (record.mode ?? "edited")]}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          <fieldset className={styles.start} aria-describedby="start-hint">
            <legend>{m.start.title}</legend>
            <p id="start-hint" className="muted small">
              {m.start.hint} {m.start.note}
            </p>
            <div className={styles.options}>
              {starts.map(({ id, name }) => (
                <label key={id ?? "blank"}>
                  <input
                    type="radio"
                    name="start"
                    disabled={locked}
                    checked={sheet.example === id}
                    onChange={() => change({ sheet: { ...sheet, example: id } })}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {groups.map((group) => (
            <section key={group.id} className={styles.group} aria-labelledby={`group-${group.id}`}>
              <h2 id={`group-${group.id}`}>{m.groups[group.id]}</h2>
              {group.id === "next" && <p className="muted">{m.nextIntro}</p>}
              {group.fields.map((field) => {
                const own = group.id === "next";
                const suggestion = own && suggestedText(sheet, field, examples);
                const hint = block.fields.find(({ id }) => id === field)?.hint;
                return (
                  <div key={field} className={styles.field}>
                    <div className={styles.labelRow}>
                      <label id={`label-${field}`} htmlFor={`field-${field}`}>{label(field)}</label>
                      {plan.from_example.includes(field) && (
                        <span className={styles.mark}>
                          {sheet.example === fromDifficulty ? m.fromDifficulty : m.fromExample}
                        </span>
                      )}
                    </div>
                    <p id={`hint-${field}`} className="muted small">
                      {hint}
                      {suggestion && <span className={styles.suggestion}>{m.suggestion.replace("{text}", () => suggestion)}</span>}
                    </p>
                    {field === "activities" ? (
                      <RichField
                        id={`field-${field}`}
                        readOnly={locked}
                        describedBy={`hint-${field}`}
                        labelledBy={`label-${field}`}
                        labels={m.editor}
                        value={plan.fields[field]}
                        onChange={(value) =>
                          change({ sheet: { ...sheet, answers: { ...sheet.answers, [field]: value } } })
                        }
                      />
                    ) : (
                      <textarea
                        id={`field-${field}`}
                        readOnly={locked}
                        rows={rows[field] ?? 3}
                        autoComplete="off"
                        aria-describedby={`hint-${field}`}
                        value={plan.fields[field]}
                        onChange={(event) =>
                          change({ sheet: { ...sheet, answers: { ...sheet.answers, [field]: event.target.value } } })
                        }
                      />
                    )}
                  </div>
                );
              })}
            </section>
          ))}

          <section className={styles.block} aria-labelledby="check-title">
            <h2 id="check-title">{m.check.title}</h2>
            <p className="muted small prose">{m.check.note}</p>
            <div className={buttons.actions}>
              <button type="button" className={buttons.quiet} onClick={() => setChecking(true)}>
                {m.check.button}
              </button>
            </div>
            <div role="status" className="stack">
              {checking && (
                <p className="prose">
                  {checks.length > 0 || missingRequired.length > 0
                    ? m.check.found.replace("{n}", String(checks.length + missingRequired.length))
                    : m.check.clear}
                </p>
              )}
              {missingRequired.length > 0 && (
                <p className="prose">
                  {m.check.missingRequired.replace(
                    "{fields}",
                    missingRequired.map(label).join(locale === "zh" ? "、" : ", "),
                  )}
                </p>
              )}
              {checks.length > 0 && (
                <ul className={styles.checks}>
                  {checks.map(({ id, field }) => (
                    <li key={id}>
                      <p>{m.check.items[id]}</p>
                      <button type="button" className={styles.go} onClick={() => focus(field)}>
                        {m.check.go.replace("{field}", label(field))}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className={styles.block} aria-labelledby="finish-title">
            <h2 id="finish-title">{m.finish.title}</h2>
            {!locked && <p className="prose">{m.finish.body}</p>}
            <div className={buttons.actions}>
              {!locked && (
                <button type="button" className={buttons.main} onClick={finish}>
                  {saved ? m.finish.again : m.finish.button}
                </button>
              )}
              <button
                type="button"
                className={buttons.quiet}
                onClick={() =>
                  download(
                    `oew-plan-${fileDate()}.md`,
                    "text/markdown",
                    planMarkdown({ ...plan, status }, record, block, m.labels),
                  )
                }
              >
                {m.file.text}
              </button>
              <button type="button" className={buttons.quiet} onClick={() => window.print()}>
                {m.file.print}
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
          </section>

          {saved && (
            <section className={`stack prose ${styles.block}`} aria-labelledby="afterwards-title">
              <h2 id="afterwards-title">{m.afterwards.title}</h2>
              {closing && <p>{closing}</p>}
              <ul className={styles.links}>
                <li>
                  <Link href={`/${locale}/courses/${courseId}/practice`}>{m.afterwards.practice}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/portfolio`}>{m.afterwards.portfolio}</Link>
                </li>
                <li>
                  <Link href={`/${locale}/studio`}>{m.afterwards.experiment}</Link>
                </li>
              </ul>
              <div className={buttons.actions}>
                <button type="button" className={buttons.quiet} onClick={another}>
                  {m.afterwards.another}
                </button>
                <p className="muted small">{m.afterwards.anotherNote}</p>
              </div>
            </section>
          )}
        </fieldset>
      </div>
      <PlanPrint plan={plan} record={record} status={status} block={block} labels={m.labels} />
    </>
  );
}

function TrackedWorksheetInner(props: Omit<WorksheetProps, "track">) {
  const queryTrack = useSearchParams().get("track");
  return <Worksheet {...props} track={queryTrack} />;
}

/** Reads ?track= inside its own Suspense boundary while prerendering the full Worksheet in SSG HTML. */
export function TrackedWorksheet(props: Omit<WorksheetProps, "track">) {
  return (
    <Suspense fallback={<Worksheet {...props} />}>
      <TrackedWorksheetInner {...props} />
    </Suspense>
  );
}

function focus(field: SheetField) {
  document.getElementById(`field-${field}`)?.focus();
}
