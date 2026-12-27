"use client";

import Link from "next/link";
import { formatDate } from "@/lib/download";
import { reportFacts, type ReportNames } from "@/lib/experiment/facts";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { changedSinceReport, removeExperiment, shownReport, type ExperimentRecord } from "@/lib/portfolio/experiment";
import buttons from "../course/UnitPlayer.module.css";
import { Restart } from "../course/Restart";
import { StatusTag } from "../StatusTag";
import styles from "./Portfolio.module.css";
import { Fact } from "./ResumeCard";
import { updatePortfolio } from "./usePortfolio";

export type ExperimentPart = { names: ReportNames; messages: Messages["experiment"] };
type Props = {
  locale: Locale;
  record: ExperimentRecord;
  part: ExperimentPart;
  remove: Messages["portfolio"]["records"]["remove"];
};

export function ExperimentEntry({ locale, record, part: { names, messages }, remove }: Props) {
  const m = messages.record;
  const { level } = shownReport(record);
  const watching = level === "observe";
  const topicHref = `/${locale}/studio/${record.round}`;
  return (
    <li>
      <p className="muted small">
        {m.kind.replace("{level}", messages.ways[level].name)} · {formatDate(record.report?.saved_at ?? record.created_at, locale)}
      </p>
      <h3>{names.topic}</h3>
      <p>
        {!watching && <StatusTag>{record.report ? m.done : m.draft}</StatusTag>} <StatusTag>{m.private}</StatusTag>
      </p>
      {watching && <p>{m.observing}</p>}
      {/* A finished report is written out in the timeline below, so it is not repeated here. */}
      {!record.report && (
        <dl className={styles.facts}>
          {reportFacts(record, names, messages).map(({ name, text }) => (
            <Fact key={name} name={name} text={text} />
          ))}
        </dl>
      )}
      {changedSinceReport(record) && <p className="small">{m.changed}</p>}
      <div className={buttons.actions}>
        <Link href={watching ? topicHref : `${topicHref}/report`}>
          {watching ? m.topic : record.report ? m.open : m.continue}
        </Link>
        <Restart
          messages={remove}
          onRestart={() => updatePortfolio((stored) => removeExperiment(stored, record.id))}
        />
      </div>
    </li>
  );
}
