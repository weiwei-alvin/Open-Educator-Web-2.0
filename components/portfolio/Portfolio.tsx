"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { Fragment, useMemo, useSyncExternalStore } from "react";
import { read, subscribe } from "@/lib/browser-store";
import { conceptMarks, parseProgress, progressKey, understood } from "@/lib/course/progress";
import type { Course, Unit } from "@/lib/course/types";
import { unitHref as courseUnitHref } from "@/lib/course/routes";
import { flagshipState } from "@/lib/learning/flagship";
import { download, fileDate, formatDate, formatDay } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import { portfolioJson, portfolioMarkdown, type ProgressLine } from "@/lib/portfolio/export";
import { coursePracticeState, courseState } from "@/lib/portfolio/practice";
import { changedSincePlan, removeRecord, setCurrent, type MicroCourseRecord } from "@/lib/portfolio/record";
import { practiceFacts, reflectionFacts, timeline } from "@/lib/portfolio/timeline";
import { examplesOf, planNow } from "@/lib/portfolio/worksheet";
import buttons from "../course/UnitPlayer.module.css";
import { Restart } from "../course/Restart";
import { StatusTag } from "../StatusTag";
import { useCourseProgress } from "../learning/useCourseProgress";
import { ExperimentEntry, type ExperimentPart } from "./ExperimentEntry";
import styles from "./Portfolio.module.css";
import { Timeline } from "./Timeline";
import { Fact, ResumeCard, type CoursePart } from "./ResumeCard";
import { updatePortfolio, usePortfolio } from "./usePortfolio";

type Props = { part: CoursePart; messages: Messages["portfolio"]["records"]; worksheet: Messages["worksheet"]; experiment: ExperimentPart; practice: Messages["practice"]; concepts: string; flagship: Course<string>; pieceTitles: Record<string, string> };

export function Portfolio({ part, messages: m, worksheet: w, experiment, practice: p, concepts, flagship: flagshipCourse, pieceTitles }: Props) {
  const { locale, courseId, unit, units, sheetUnitId, block } = part;
  const { portfolio, ready, cannotSave } = usePortfolio();
  const taken = useTakenUnits(courseId, units);
  const flagshipUnits = useMemo(() => flagshipCourse.units.filter(({ status }) => status === "open"), [flagshipCourse]);
  const flagshipProgress = useCourseProgress(flagshipCourse.id, flagshipUnits);
  const flagship = flagshipState(flagshipCourse, flagshipProgress);
  const flagshipPractice = portfolio.coursePractice[flagshipCourse.id];
  const flagshipMarks = flagship.modules.map(({ unit, status }) => ({
    id: unit.id,
    started: status !== "not-started",
    finished: status === "done",
  }));
  const flagshipOwnWork = [
    flagshipProgress[flagshipUnits[flagshipUnits.length - 1]?.id]?.reflections["m8-task-8-1"],
    flagship.works.find(({ id }) => id === "trial-revision")?.text,
  ]
    .filter(Boolean)
    .join("\n\n");
  if (!ready) return <p role="status">{m.loading}</p>;

  const examples = examplesOf(block);
  const day = (value: string) => formatDay(value, locale);
  const unitHref = `/${locale}/courses/${courseId}/${unit.id}`;
  const sheetHref = `/${locale}/courses/${courseId}/${sheetUnitId}`;
  const lines = taken.map(({ unit: item, progress }): ProgressLine & { id: string } => {
    const marks = conceptMarks(item, progress);
    return {
      id: item.id,
      title: item.title,
      status: [
        progress.finished
          ? m.unitDone
          : m.unitStep.replace("{n}", String(progress.step + 1)).replace("{m}", String(item.steps.length)),
        ...(marks.length > 0 ? [concepts.replace("{n}", String(understood(marks))).replace("{m}", String(marks.length))] : []),
      ].join(locale === "zh" ? "，" : ", "),
      notes: item.steps.flatMap(({ blocks }) => blocks).flatMap((block) => {
        const text = block.type === "reflection" ? progress.reflections[block.id]?.trim() : "";
        return block.type === "reflection" && text ? [{ prompt: block.prompt, text }] : [];
      }),
    };
  });
  const nothing = portfolio.records.length === 0 && portfolio.experiments.length === 0 && lines.length === 0 && !flagship.started;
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
          {lines.map(({ id, title, status, notes }) => (
            <li key={id}>
              <p className="muted small">{m.course}</p>
              <h3>
                <Link href={`/${locale}/courses/${courseId}/${id}`}>{title}</Link>
              </h3>
              <p>{status}</p>
              {notes.length > 0 && (
                <dl className={styles.facts}>
                  {notes.map(({ prompt, text }) => (
                    <Fact key={prompt} name={prompt} text={text} />
                  ))}
                </dl>
              )}
            </li>
          ))}
        </ol>
      </section>


      {flagship.started && (
        <section className={styles.records} aria-labelledby="flagship-title">
          <h2 id="flagship-title">{m.flagship.title}</h2>
          <p className="prose">
            {m.flagship.summary
              .replace("{n}", String(flagship.done))
              .replace("{m}", String(flagship.total))
              .replace("{w}", String(flagship.worksWritten))}
          </p>
          <h3>{m.flagship.modules}</h3>
          <ol className={styles.list}>
            {flagship.modules.map(({ unit, status }) => (
              <li key={unit.id}>
                <p>
                  <Link href={courseUnitHref(locale, flagshipCourse.id, unit.id)}>
                    {unit.label}{punct(locale).colon}{unit.title}
                  </Link>{" "}
                  <StatusTag>{m.flagship.status[status]}</StatusTag>
                </p>
              </li>
            ))}
          </ol>
          <h3>{m.flagship.works}</h3>
          <ol className={styles.list}>
            {flagship.works.map((work) => (
              <li key={work.id}>
                <p>
                  {pieceTitles[work.id] ?? work.id}{" "}
                  <StatusTag>{work.status === "draft" ? m.flagship.workDraft : m.flagship.workMissing}</StatusTag>
                </p>
                {work.text && <p className={styles.words}>{work.text}</p>}
                <p>
                  <Link href={courseUnitHref(locale, flagshipCourse.id, work.from[work.from.length - 1])}>{m.flagship.openModule}</Link>
                </p>
              </li>
            ))}
          </ol>
          <h3>{m.flagship.practice}</h3>
          <p>
            <StatusTag>{p.states.names[coursePracticeState(flagshipPractice, flagshipMarks, flagshipOwnWork)]}</StatusTag>
          </p>
          {flagshipPractice && (
            <dl className={styles.facts}>
              <Fact name={p.schedule.day} text={day(flagshipPractice.lesson_on)} />
              {flagshipPractice.report.saved &&
                practiceFacts(flagshipPractice.report.saved.fields, p, day).map((fact) => (
                  <Fact key={fact.name} name={fact.name} text={fact.text} />
                ))}
              {flagshipPractice.reflection.saved &&
                reflectionFacts(flagshipPractice.reflection.saved.fields, p).map((fact) => (
                  <Fact key={fact.name} name={fact.name} text={fact.text} />
                ))}
            </dl>
          )}
          <p>
            <Link href={`/${locale}/courses/${flagshipCourse.id}/practice`}>{m.flagship.practice}</Link>
          </p>
        </section>
      )}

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
                portfolioJson(portfolio, Object.fromEntries(taken.map(({ unit: item, progress }) => [`${courseId}/${item.id}`, progress])), now),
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

/** The units this browser has anything saved for, with their progress. */
function useTakenUnits(courseId: string, units: Unit<string>[]) {
  // A string, because the snapshot has to stay equal while nothing changes.
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(units.map(({ id }) => read(progressKey(courseId, id)))),
    () => "[]",
  );
  return useMemo(() => {
    const saved: (string | null)[] = JSON.parse(snapshot);
    return units.flatMap((unit, i) => (saved[i] ? [{ unit, progress: parseProgress(saved[i], unit) }] : []));
  }, [snapshot, units]);
}
