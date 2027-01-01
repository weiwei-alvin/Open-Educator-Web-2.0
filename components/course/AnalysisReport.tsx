"use client";

import { buildAnalysisReport } from "@/lib/course/analysis-report";
import type { Unit } from "@/lib/course/types";
import { download } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import { useProgress } from "./useProgress";
import { punct } from "@/lib/punct";

type Props = {
  locale?: string;
  courseId: string;
  /** The M1 unit, localized; the answers are read from this device. */
  unit: Unit<string>;
  messages: Messages["course"]["analysisReport"];
};

export function AnalysisReport({ locale = "zh", courseId, unit, messages: m }: Props) {
  const { progress } = useProgress(courseId, unit);
  const report = buildAnalysisReport(unit, progress);
  const rows: [string, string][] = [
    [m.exitTicket, report.exitTicket],
    [m.traps, report.traps.join(punct(locale).join)],
    [m.alignment, report.alignment],
    [m.threeMinute, report.threeMinute.filter(Boolean).join("\n")],
    [m.partA, report.partA],
    [m.partB, report.partB],
    [m.partC, report.partC.join(punct(locale).join)],
    [m.partD, report.partD],
    [m.selfCheck, `${report.selfCheck.join(punct(locale).join)}${punct(locale).open}${report.selfCheck.length} / ${report.selfCheckTotal}${punct(locale).close}`],
  ];
  if (!rows.some(([, value]) => value)) return null;

  function saveFile() {
    const lines = [
      `# ${m.title}`,
      "",
      ...rows.filter(([, value]) => value).flatMap(([label, value]) => [`## ${label}`, "", value, ""]),
      m.note,
      "",
    ];
    download(`${m.fileName}.md`, "text/markdown", lines.join("\n"));
  }

  return (
    <section className="stack prose">
      <h3>{m.title}</h3>
      <p>{m.note}</p>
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
      <p className="action-row">
        <button type="button" className="btn-secondary" onClick={saveFile}>
          {m.download}
        </button>
      </p>
    </section>
  );
}
