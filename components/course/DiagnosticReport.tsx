"use client";

import { buildDiagnostic } from "@/lib/course/diagnostic";
import { punct } from "@/lib/punct";
import type { Unit } from "@/lib/course/types";
import { download } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import { useProgress } from "./useProgress";

type Props = {
  locale: string;
  courseId: string;
  /** The M0 unit, localized; the answers are read from this device. */
  unit: Unit<string>;
  messages: Messages["course"]["diagnostic"];
  /** "full" after M0, "echo" in M8 for the starting-point comparison. */
  mode: "full" | "echo";
};

export function DiagnosticReport({ locale, courseId, unit, messages: m, mode }: Props) {
  const { progress } = useProgress(courseId, unit);
  const d = buildDiagnostic(unit, progress, locale);
  const hasData = Boolean(d.initialJudgment || d.goal || d.groups.some((group) => group.average !== null));

  if (!hasData) {
    return mode === "echo" ? (
      <section className="stack prose">
        <h3>{m.echoTitle}</h3>
        <p>{m.empty}</p>
      </section>
    ) : null;
  }

  const rows: [string, string][] = [
    [m.initialJudgment, d.initialJudgment],
    [m.initialReason, d.initialReason],
    ...(mode === "full"
      ? ([
          [m.expectation, d.expectation],
          ...d.habits.map((habit) => [m.habitLabels[habit.label as keyof typeof m.habitLabels], habit.value] as [string, string]),
          [m.rejudgment, [d.rejudgment, d.rejudgmentReason].filter(Boolean).join(" ")],
          [m.project, d.project.join(" ")],
          [m.dilemma, d.dilemma.join(punct(locale).join)],
          [m.originalPlan, d.originalPlan],
          [m.hypothesis, d.hypothesis],
        ] as [string, string][])
      : ([[m.dilemma, d.dilemma.join(punct(locale).join)]] as [string, string][])),
    [m.goal, d.goal],
  ];

  function saveFile() {
    const lines = [
      `# ${m.title}`,
      "",
      ...rows.filter(([, value]) => value).flatMap(([label, value]) => [`## ${label}`, "", value, ""]),
      `## ${m.selfRating}`,
      "",
      ...d.groups.map(
        (group) => `- ${group.label}${punct(locale).colon}${group.average ?? "-"} / 5${punct(locale).open}${m.scenario}${punct(locale).colon}${m.scenarioResults[group.scenario]}${punct(locale).close}`,
      ),
      "",
      `${m.focus}${punct(locale).colon}${d.focus.join(punct(locale).join)}`,
      "",
      m.formalLevel,
      "",
    ];
    download(`${m.fileName}.md`, "text/markdown", lines.join("\n"));
  }

  return (
    <section className="stack prose">
      <h3>{mode === "echo" ? m.echoTitle : m.title}</h3>
      <p>{mode === "echo" ? m.echoNote : m.note}</p>
      <dl className="stack">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label}>
              <dt>
                <strong>{label}</strong>
              </dt>
              <dd style={{ whiteSpace: "pre-wrap" }}>{value}</dd>
            </div>
          ))}
      </dl>
      <h4>{m.selfRating}</h4>
      <ul>
        {d.groups.map((group) => (
          <li key={group.id}>
            {group.label}{punct(locale).colon}{group.average ?? "-"} / 5{punct(locale).open}{m.scenario}{punct(locale).colon}{m.scenarioResults[group.scenario]}{punct(locale).close}
          </li>
        ))}
      </ul>
      {d.focus.length > 0 && (
        <p>
          {m.focus}{punct(locale).colon}{d.focus.join(punct(locale).join)}
        </p>
      )}
      <p className="muted small">{m.formalLevel}</p>
      {mode === "full" && (
        <p className="action-row">
          <button type="button" className="btn-secondary" onClick={saveFile}>
            {m.download}
          </button>
        </p>
      )}
    </section>
  );
}
