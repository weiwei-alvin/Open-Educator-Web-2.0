"use client";

import Link from "next/link";
import { Fragment, useSyncExternalStore } from "react";
import { read, subscribe } from "@/lib/browser-store";
import { progressKey } from "@/lib/course/progress";
import { download, fileDate, formatDate, formatDay } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import { portfolioJson, portfolioMarkdown, type ProgressLine } from "@/lib/portfolio/export";
import { courseState } from "@/lib/portfolio/practice";
import { changedSincePlan, removeRecord, setCurrent, type MicroCourseRecord } from "@/lib/portfolio/record";
import { practiceFacts, reflectionFacts, timeline } from "@/lib/portfolio/timeline";
import { examplesOf, planNow } from "@/lib/portfolio/worksheet";
import buttons from "../course/UnitPlayer.module.css";
import { Restart } from "../course/Restart";
import { useProgress } from "../course/useProgress";
import { StatusTag } from "../StatusTag";
import { ExperimentEntry, type ExperimentPart } from "./ExperimentEntry";
import styles from "./Portfolio.module.css";
import { Timeline } from "./Timeline";
import { Fact, ResumeCard, type CoursePart } from "./ResumeCard";
import { updatePortfolio, usePortfolio } from "./usePortfolio";

type Props = { part: CoursePart; messages: Messages["portfolio"]["records"]; worksheet: Messages["worksheet"]; experiment: ExperimentPart; practice: Messages["practice"] };

export function Portfolio({ part, messages: m, worksheet: w, experiment, practice: p }: Props) {
  const { locale, courseId, unit, sheetUnitId, block } = part;
  const { portfolio, ready, cannotSave } = usePortfolio();
  const { progress } = useProgress(courseId, unit);
  const unitKey = progressKey(courseId, unit.id);
  const unitStored = useSyncExternalStore(subscribe, () => read(unitKey) !== null, () => false);
  if (!ready) return <p role="status">{m.loading}</p>;

  const examples = examplesOf(block);
  const day = (value: string) => formatDay(value, locale);
  const unitHref = `/${locale}/courses/${courseId}/${unit.id}`;
  const sheetHref = `/${locale}/courses/${courseId}/${sheetUnitId}`;
  const unitStatus = progress.finished
    ? m.unitDone
    : m.unitStep.replace("{n}", String(progress.step + 1)).replace("{m}", String(unit.steps.length));
  const reflections = unit.steps
    .flatMap(({ blocks }) => blocks)
    .flatMap((item) => {
      const text = item.type === "reflection" ? progress.reflections[item.id]?.trim() : "";
      return item.type === "reflection" && text ? [{ prompt: item.prompt, text }] : [];
    });
  const lines: ProgressLine[] = unitStored ? [{ title: unit.title, status: unitStatus, notes: reflections }] : [];
  const nothing = portfolio.records.length === 0 && portfolio.experiments.length === 0 && !unitStored;
  const now = (record: MicroCourseRecord) => planNow(record.sheet, examples);

  // Newest first, whatever kind of record it is.
  const entries = [
    ...portfolio.records.map((record) => ({ id: record.id, at: record.created_at, item: entry(record) })),
    ...portfolio.experiments.map((record) => ({
      id: record.id,
      at: record.created_at,
      item: <ExperimentEntry locale={locale} record={record} part={experiment} remove={m.remove} />,
    })),
  ].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));

  if (nothing) {
    return (
      <section className="stack prose" aria-labelledby="records-title">
        <h2 id="records-title">{m.title}</h2>
        <p>{m.empty}</p>
        <p>
          <Link href={unitHref}>{m.emptyLink.replace("{unit}", unit.title)}</Link>
        </p>
      </section>
    );
  }

  return (
    <>
      <ResumeCard part={part} messages={w.resume} />

      <section className={styles.records} aria-labelledby="records-title">
        <h2 id="records-title">{m.title}</h2>
        {cannotSave && <p role="alert">{w.cannotSave}</p>}
        <ol className={styles.list}>
          {entries.map(({ id, item }) => (
            <Fragment key={id}>{item}</Fragment>
          ))}
          {unitStored && (
            <li>
              <p className="muted small">{m.course}</p>
              <h3>
                <Link href={unitHref}>{unit.title}</Link>
              </h3>
              <p>{unitStatus}</p>
              {reflections.length > 0 && (
                <dl className={styles.facts}>
                  {reflections.map(({ prompt, text }) => (
                    <Fact key={prompt} name={prompt} text={text} />
                  ))}
                </dl>
              )}
            </li>
          )}
        </ol>
      </section>

      <Timeline locale={locale} items={timeline(portfolio, { practice: p, experiment, untitled: w.labels.planTitle, day })} messages={p.timeline} />

      <section className="stack prose" aria-labelledby="export-title">
        <h2 id="export-title">{m.export.title}</h2>
        <p>{m.export.body}</p>
        <div className={buttons.actions}>
          <button
            type="button"
            className={buttons.main}
            onClick={() =>
              download(
                `oew-portfolio-${fileDate()}.md`,
                "text/markdown",
                portfolioMarkdown(portfolio, lines, block, w.labels, now, (iso) => formatDate(iso, locale), {
                  records: portfolio.experiments,
                  ...experiment,
                }, (record) => afterPlan(record)),
              )
            }
          >
            {m.export.text}
          </button>
          <button
            type="button"
            className={buttons.quiet}
            onClick={() =>
              download(
                `oew-portfolio-${fileDate()}.json`,
                "application/json",
                portfolioJson(portfolio, unitStored ? { [`${courseId}/${unit.id}`]: progress } : {}, now),
              )
            }
          >
            {m.export.data}
          </button>
        </div>
        <p className="muted small">{m.export.note}</p>
      </section>
    </>
  );

  /** For the text file: only what the teacher handed in. */
  function afterPlan({ practice }: MicroCourseRecord) {
    const report = practice?.report.saved;
    const reflection = practice?.reflection.saved;
    return [
      ...(practice ? [{ title: p.schedule.day, at: practice.started_at, facts: [{ name: p.schedule.day, text: day(practice.lesson_on) }] }] : []),
      ...(report ? [{ title: p.report.title, at: report.saved_at, facts: practiceFacts(report.fields, p, day) }] : []),
      ...(reflection ? [{ title: p.reflection.title, at: reflection.saved_at, facts: reflectionFacts(reflection.fields, p) }] : []),
    ];
  }

  function entry(record: MicroCourseRecord) {
    const plan = record.plan ?? now(record);
    const changed = changedSincePlan(record);
    return (
      <li>
        <p className="muted small">
          {record.plan
            ? w.finish.savedAt.replace("{date}", formatDate(record.plan.saved_at, locale))
            : m.startedAt.replace("{date}", formatDate(record.created_at, locale))}
        </p>
        <h3>{plan.fields.topic.trim() || w.labels.planTitle}</h3>
        <p>
          <StatusTag>{record.practice ? p.states.names[courseState(record, [])] : record.plan ? m.done : m.draft}</StatusTag>
        </p>
        <dl className={styles.facts}>
          <Fact name={w.labels.difficulty} text={record.difficulty} />
          {record.hypotheses.map((item) => (
            <Fact key={item.text} name={w.labels.hypothesis} text={item.text} />
          ))}
          <Fact name={w.resume.step} text={plan.fields.next_step} />
          <Fact name={w.resume.prediction} text={plan.fields.prediction} />
          <Fact name={w.resume.when} text={plan.fields.compare_later} />
        </dl>
        {changed && <p className="small">{m.changed}</p>}
        <div className={buttons.actions}>
          <Link
            href={sheetHref}
            onClick={() => updatePortfolio((stored) => setCurrent(stored, record.id))}
          >
            {record.plan ? m.open : m.continue}
          </Link>
          {record.plan && (
            <Link
              href={`/${locale}/courses/${courseId}/practice`}
              onClick={() => updatePortfolio((stored) => setCurrent(stored, record.id))}
            >
              {record.practice?.report.saved ? m.practiceOpen : m.practice}
            </Link>
          )}
          <Restart
            messages={m.remove}
            onRestart={() => updatePortfolio((stored) => removeRecord(stored, record.id))}
          />
        </div>
      </li>
    );
  }
}
