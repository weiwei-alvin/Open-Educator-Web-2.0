"use client";

/**
 * FIX-29 teaching primitives. A new section is assembled from these six
 * pieces instead of hand-written markup, so every section keeps the same
 * reading, gating, comparison and writing behaviour. BlockView renders the
 * existing block types through them; NewSectionExample.tsx shows a whole
 * new section built only from primitives. See docs/content-authoring.md.
 */
import { useState, type ReactNode } from "react";
import { paragraphs } from "@/lib/course/paragraphs";
import { punct } from "@/lib/punct";
import styles from "./BlockView.module.css";

/** Body text split into paragraphs, with an optional reply to an earlier choice. */
export function RichProse({ body, reply }: { body?: string; reply?: string }) {
  return (
    <div className="stack prose">
      {paragraphs(body).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      {paragraphs(reply).map((paragraph, index) => (
        <p key={`reply-${index}`} className={styles.reply}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/**
 * Content that stays unrendered — not merely hidden — until the teacher has
 * done the work that unlocks it, then opens and closes by hand.
 */
export function GatedReveal({
  locale = "zh",
  id,
  locked,
  lockedText,
  showText,
  hideText,
  label,
  children,
}: {
  locale?: string;
  id: string;
  locked: boolean;
  lockedText: string;
  showText: string;
  hideText: string;
  /** Context that distinguishes this reveal button from others on the page. */
  label?: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded && !locked;
  const panelId = `panel-${id}`;
  if (locked) {
    return (
      <div className={styles.answer}>
        <p className="muted small">{lockedText}</p>
      </div>
    );
  }
  return (
    <div className={styles.answer}>
      <button
        type="button"
        className="btn-secondary"
        aria-label={label ? `${shown ? hideText : showText}${punct(locale).colon}${label}` : undefined}
        aria-expanded={shown}
        aria-controls={panelId}
        onClick={() => setExpanded(!shown)}
      >
        {shown ? hideText : showText}
      </button>
      {shown && (
        <div id={panelId} className={styles.answerBody}>
          {children}
        </div>
      )}
    </div>
  );
}

export type AnnotatedCell = { text: string; sample?: string; mismatch?: boolean };

/** Two versions side by side, with the part that does not line up marked. */
export function AnnotatedPair({
  id,
  title,
  columns,
  rows,
  sampleNote,
}: {
  id: string;
  title: string;
  columns: [string, string];
  rows: { label: string; cells: [AnnotatedCell, AnnotatedCell] }[];
  sampleNote?: string;
}) {
  const hasSample = rows.some(({ cells }) => cells.some((cell) => cell.sample));
  return (
    <div className="stack">
      <h3 id={`title-${id}`}>{title}</h3>
      {/* Explicit roles keep the table semantics when CSS stacks the cells on phones. */}
      <table role="table" className={styles.compare} aria-labelledby={`title-${id}`}>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" />
            {columns.map((column) => (
              <th key={column} role="columnheader" scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ label, cells }) => (
            <tr key={label} role="row">
              <th role="rowheader" scope="row">
                {label}
              </th>
              {cells.map(({ text, sample, mismatch }, index) => (
                <td key={columns[index]} role="cell">
                  <span className={styles.cellColumn} aria-hidden="true">
                    {columns[index]}
                  </span>
                  <span className={mismatch ? styles.mismatch : undefined}>{text}</span>
                  {sample && (
                    <span lang="en" className={styles.sample}>
                      {sample}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {hasSample && sampleNote && <p className="muted small">{sampleNote}</p>}
    </div>
  );
}

/** Outcome, evidence and activity checked against each other, row by row. */
export function AlignmentMatrix({
  id,
  title,
  columns,
  rows,
}: {
  id: string;
  title: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
}) {
  return (
    <div className="stack">
      <h3 id={`title-${id}`}>{title}</h3>
      <table role="table" className={styles.compare} aria-labelledby={`title-${id}`}>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" />
            {columns.map((column) => (
              <th key={column} role="columnheader" scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ label, cells }) => (
            <tr key={label} role="row">
              <th role="rowheader" scope="row">
                {label}
              </th>
              {cells.map((cell, index) => (
                <td key={columns[index]} role="cell">
                  <span className={styles.cellColumn} aria-hidden="true">
                    {columns[index]}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A rubric the teacher fills in by picking the description that fits.
 * Descriptions only: no total, no score, no ranking.
 */
export function RubricBuilder({
  id,
  title,
  criteria,
  value,
  onChange,
}: {
  id: string;
  title: string;
  criteria: { id: string; label: string; levels: string[] }[];
  value: Record<string, string>;
  onChange: (criterionId: string, level: string) => void;
}) {
  return (
    <div id={`block-${id}`} className="stack">
      <h3 className={styles.prompt}>{title}</h3>
      {criteria.map((criterion) => (
        <fieldset key={criterion.id} className={styles.choice}>
          <legend>{criterion.label}</legend>
          {criterion.levels.map((level, index) => (
            <label key={level}>
              <input
                type="radio"
                name={`${id}-${criterion.id}`}
                value={index + 1}
                checked={value[criterion.id] === String(index + 1)}
                onChange={() => onChange(criterion.id, String(index + 1))}
              />
              <span>{level}</span>
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  );
}

/** One piece of the teacher's own work, written and kept with the section. */
export function ArtifactField({
  id,
  label,
  hint,
  value,
  onChange,
  rows = 5,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (text: string) => void;
  rows?: number;
}) {
  return (
    <div className={`stack prose ${styles.reflection}`}>
      <label htmlFor={`block-${id}`}>{label}</label>
      <textarea
        id={`block-${id}`}
        rows={rows}
        autoComplete="off"
        aria-describedby={hint ? `hint-${id}` : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint && (
        <p id={`hint-${id}`} className="muted small">
          {hint}
        </p>
      )}
    </div>
  );
}
