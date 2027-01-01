"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { useMemo, type ReactNode } from "react";
import type { Course, WorksheetBlock } from "@/lib/course/types";
import { formatDay } from "@/lib/download";
import type { RoundState } from "@/lib/experiment/round";
import type { Messages } from "@/lib/i18n";
import {
  courseModules,
  courseOverview,
  dimensions,
  lastPlace,
  pendingReports,
  playedUnits,
  stalledAfter,
  suggestions,
  type LastPlace,
  type Learning,
  type Pending,
  type Round,
  type Suggestion,
} from "@/lib/learning/engine";
import { practiceHref, syllabusHref, unitHref } from "@/lib/course/routes";
import { flagshipEntry } from "@/lib/learning/flagship";
import type { Locale } from "@/lib/locale";
import type { Level } from "@/lib/portfolio/experiment";
import type { CourseState } from "@/lib/portfolio/practice";
import { setCurrent, type MicroCourseRecord } from "@/lib/portfolio/record";
import { examplesOf, planNow } from "@/lib/portfolio/worksheet";
import { useLocalToday, useToday } from "../experiment/useToday";
import { updatePortfolio, usePortfolio } from "../portfolio/usePortfolio";
import { StatusTag } from "../StatusTag";
import styles from "./MyLearning.module.css";
import { useCourseProgress } from "./useCourseProgress";

type Props = {
  locale: Locale;
  course: Course<string>;
  /** The flagship backward-design course, M0-M8 (FIX-19). */
  flagship: Course<string>;
  block: WorksheetBlock<string>;
  sheetUnitId: string;
  rounds: Round[];
  messages: Messages["learning"];
  states: Record<CourseState, string>;
  levels: Record<Level, string>;
  /** The shared experiment's topic. */
  topic: string;
  planned: string;
};

type Go = { href: string; record?: MicroCourseRecord };

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (slot, name: string) => String(values[name] ?? slot));

/** Everything here is worked out in the browser by lib/learning/engine.ts. */
export function MyLearning(props: Props) {
  const { locale, course, flagship: flagshipCourse, block, sheetUnitId, rounds, messages: m, states, levels, topic, planned } = props;
  const { portfolio, ready } = usePortfolio();
  const units = useMemo(() => playedUnits(course), [course]);
  const progress = useCourseProgress(course.id, units);
  const flagshipUnits = useMemo(() => flagshipCourse.units.filter(({ status }) => status === "open"), [flagshipCourse]);
  const flagshipProgress = useCourseProgress(flagshipCourse.id, flagshipUnits);
  const today = useLocalToday();
  const roundToday = useToday();
  if (!ready || !today || !roundToday) return <p role="status">{m.loading}</p>;

  const examples = examplesOf(block);
  const flagshipCourseEntry = flagshipEntry(flagshipCourse, flagshipProgress);
  const learning: Learning = {
    courses: [{ course, progress, kind: "micro" }, flagshipCourseEntry],
    portfolio,
    examples,
    rounds,
    today,
    roundToday,
  };
  const pending = pendingReports(learning);
  const tasks = suggestions(learning);
  const overview = courseOverview(learning);
  const counts = dimensions(learning);
  const flagship = courseModules(flagshipCourseEntry);
  const moduleHref = (id: string) => unitHref(locale, flagshipCourse.id, id);

  const day = (value: string) => formatDay(value, locale);
  const list = (items: string[]) => items.join(locale === "zh" ? "、" : ", ");
  const courseHref = `/${locale}/courses/${course.id}`;
  const sheet = (record?: MicroCourseRecord): Go => ({ href: `${courseHref}/${sheetUnitId}`, record });
  const practice = (record: MicroCourseRecord): Go => ({ href: `${courseHref}/practice`, record });
  const report = (round: string): Go => ({ href: `/${locale}/studio/${round}/report` });
  const nameOf = (record: MicroCourseRecord) => (record.plan ?? planNow(record.sheet, examples)).fields.topic.trim() || m.course.untitled;
  const last = placeText(lastPlace(learning));

  return (
    <>
      <section className={styles.last} aria-labelledby="last-title">
        <h2 id="last-title">{m.last.title}</h2>
        {last ? (
          <>
            <p className={styles.place}>{last.text}</p>
            <p>
              <GoLink go={last.go} className={styles.go}>
                {last.link}
              </GoLink>
            </p>
          </>
        ) : (
          <>
            <p>{m.last.none}</p>
            <p className="action-row">
              <Link className="btn-primary" href={courseHref}>
                {m.last.start}
              </Link>
            </p>
          </>
        )}
      </section>

      <section className={styles.section} aria-labelledby="today-title">
        <h2 id="today-title">{m.today.title}</h2>
        {tasks.length === 0 ? (
          <p>{pending.length > 0 ? m.today.noneWaiting : m.today.none}</p>
        ) : (
          <ol className={styles.tasks}>
            {tasks.map((task) => {
              const { key, name, why, go } = taskText(task);
              return (
                <li key={key}>
                  <h3>
                    <GoLink go={go}>{name}</GoLink>
                  </h3>
                  <p className={styles.words}>
                    {why}
                    {task.idle !== undefined && ` ${fill(m.today.idle, { n: task.idle })}`}
                  </p>
                </li>
              );
            })}
          </ol>
        )}
        <p className="muted small prose">{fill(m.today.note, { days: stalledAfter })}</p>
      </section>

      <section className={styles.section} aria-labelledby="pending-title">
        <h2 id="pending-title">{m.pending.title}</h2>
        {pending.length === 0 ? <p className="prose">{m.pending.none}</p> : <ul className={styles.rows}>{pending.map(pendingRow)}</ul>}
      </section>

      <section className={styles.section} aria-labelledby="course-title">
        <h2 id="course-title">{m.course.title}</h2>
        <div className={styles.course}>
          <h3>
            <Link href={courseHref}>{course.title}</Link>
          </h3>
          <StatusTag>{states[overview.state]}</StatusTag>
        </div>
        <ol className={styles.rows} aria-label={m.course.units}>
          {overview.units.map(({ unit, status, step }) => (
            <li key={unit.id}>
              <span>{status === "coming-soon" ? unit.title : <Link href={`${courseHref}/${unit.id}`}>{unit.title}</Link>}</span>
              <span className={styles.state}>
                {m.course.status[status]}
                {status === "started" && unit.id !== sheetUnitId && ` · ${fill(m.course.step, { n: step + 1, m: unit.steps.length })}`}
              </span>
            </li>
          ))}
        </ol>
        {overview.plans.length > 0 && (
          <>
            <h3>{m.course.plans}</h3>
            <ul className={styles.rows}>
              {overview.plans.map(({ record, state }) => (
                <li key={record.id}>
                  <GoLink go={record.plan ? practice(record) : sheet(record)}>{nameOf(record)}</GoLink>
                  <span className={styles.state}>{states[state]}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>


      <section className={styles.section} aria-labelledby="flagship-title">
        <h2 id="flagship-title">{m.flagship.title}</h2>
        <div className={styles.course}>
          <h3>
            <Link href={syllabusHref(locale, flagshipCourse.id)}>{flagshipCourse.title}</Link>
          </h3>
          <StatusTag>{fill(m.flagship.summary, { n: flagship.done, m: flagship.total, w: flagship.worksWritten })}</StatusTag>
        </div>
        {!flagship.started && (
          <>
            <p className="prose">{m.flagship.none}</p>
            <p className="action-row">
              <Link className="btn-primary" href={moduleHref(flagship.modules[0].unit.id)}>
                {m.flagship.start}
              </Link>
            </p>
          </>
        )}
        {flagship.started && flagship.next && (
          <p>
            <Link href={moduleHref(flagship.next.unit.id)}>
              {fill(m.flagship.continueNext, { module: `${flagship.next.unit.label}${punct(locale).colon}${flagship.next.unit.title}` })}
            </Link>
          </p>
        )}
        <ol className={styles.rows} aria-label={m.flagship.modules}>
          {flagship.modules.map(({ unit, status, step, steps, written }) => (
            <li key={unit.id}>
              <span>
                <Link href={moduleHref(unit.id)}>
                  {unit.label}{punct(locale).colon}{unit.title}
                </Link>
              </span>
              <span className={styles.state}>
                {m.flagship.status[status]}
                {status === "started" && ` · ${fill(m.flagship.step, { n: step + 1, m: steps })}`}
                {written > 0 && ` · ${fill(m.flagship.written, { n: written })}`}
              </span>
            </li>
          ))}
        </ol>
        <p className="prose">
          <Link href={practiceHref(locale, flagshipCourse.id)}>{m.flagship.practice}</Link>
          {locale === "zh" ? "。" : ". "}
          {m.flagship.practiceNote}
        </p>
      </section>

      <details className={`${styles.section} ${styles.details}`}>
        <summary id="dimensions-title">{m.dimensions.title}</summary>
        <p className="prose">{m.dimensions.intro}</p>
        <dl className={styles.dimensions}>{dimensionRows()}</dl>
      </details>
    </>
  );

  function placeText(place: LastPlace | null): { text: string; link: string; go: Go } | null {
    if (!place) return null;
    const { links, record: texts } = m.last;
    if (place.at === "unit") {
      const { unit, step } = place;
      return {
        text: fill(m.last.unit, { unit: unit.title, n: step + 1, m: unit.steps.length }),
        link: links.unit,
        go: { href: `${courseHref}/${unit.id}` },
      };
    }
    if (place.at === "experiment") return { text: fill(m.last.experiment, { topic }), link: links.experiment, go: report(place.record.round) };
    const { ask, record } = place.resume;
    if (!record) return { text: texts.sheetNew, link: links.sheetNew, go: sheet() };
    return {
      text: fill(texts[ask], { topic: nameOf(record), date: day(record.practice?.lesson_on ?? "") }),
      link: links[ask],
      go: ask === "sheet" ? sheet(record) : practice(record),
    };
  }

  function taskText(item: Suggestion): { key: string; name: string; why: string; go: Go } {
    const t = m.today.tasks;
    switch (item.task) {
      case "report":
        return {
          key: item.record.id,
          name: fill(t.report.name, { topic: nameOf(item.record) }),
          why: item.daysLate > 0 ? fill(t.report.late, { n: item.daysLate }) : t.report.today,
          go: practice(item.record),
        };
      case "experiment-report":
        return {
          key: item.record.id,
          name: t.experiment.name,
          why: item.round.is === "running" ? fill(t.experiment.running, { n: item.round.left }) : t.experiment.ended,
          go: report(item.record.round),
        };
      case "reflect":
        return { key: item.record.id, name: fill(t.reflect.name, { topic: nameOf(item.record) }), why: t.reflect.why, go: practice(item.record) };
      case "unit":
        return {
          key: item.unit.id,
          name: fill(t.unit.name, { unit: item.unit.title }),
          why: fill(t.unit[item.is], { n: item.left }),
          go: { href: `${courseHref}/${item.unit.id}` },
        };
      case "sheet": {
        const labels = item.missing.map((field) => block.fields.find(({ id }) => id === field)?.label ?? field);
        return {
          key: item.record?.id ?? "sheet",
          name: item.record ? fill(t.sheet.name, { topic: nameOf(item.record) }) : t.sheet.nameNew,
          why: !item.record ? t.sheet.why : labels.length > 0 ? fill(t.sheet.missing, { n: labels.length, fields: list(labels) }) : t.sheet.ready,
          go: sheet(item.record),
        };
      }
      case "schedule":
        return { key: item.record.id, name: fill(t.schedule.name, { topic: nameOf(item.record) }), why: t.schedule.why, go: practice(item.record) };
      case "again":
        return {
          key: item.record.id,
          name: t.again.name,
          why: fill(t.again.why, { change: item.record.practice?.reflection.saved?.fields.change?.trim() ?? "" }),
          go: practice(item.record),
        };
      case "join":
        return { key: item.round.id, name: t.join.name, why: fill(t.join.why, { topic, n: item.left }), go: { href: `/${locale}/studio/${item.round.id}` } };
    }
  }

  function pendingRow(item: Pending) {
    const lesson = item.kind === "lesson";
    const go = lesson ? practice(item.record) : report(item.record.round);
    return (
      <li key={item.record.id}>
        <div className="stack">
          <h3>{lesson ? nameOf(item.record) : topic}</h3>
          <p className="small">
            {lesson
              ? fill(m.pending.lesson, { date: day(item.lessonOn) })
              : `${fill(m.pending.experiment, { level: levels[item.record.level] })} · ${roundText(item.round)}`}
          </p>
          {lesson && (
            <div>
              <p className="muted small">{m.pending.prediction}</p>
              <p className={styles.words}>{item.record.plan?.fields.prediction}</p>
            </div>
          )}
          <p>
            <GoLink go={go}>{item.due ? m.pending.write : m.pending.look}</GoLink>
          </p>
        </div>
        <StatusTag>{item.due ? m.pending.due : m.pending.ahead}</StatusTag>
      </li>
    );
  }

  function roundText(round: RoundState): string {
    switch (round.is) {
      case "before":
        return fill(m.pending.before, { n: round.daysUntil });
      case "running":
        return fill(m.pending.running, { n: round.left });
      default:
        return m.pending[round.is];
    }
  }

  function dimensionRows() {
    const d = m.dimensions;
    const { learning: units, mastery, making, practice: tried } = counts;
    return (
      <>
        <Dimension {...d.learning} value={fill(d.learning.value, { n: units.done, m: units.open })}>
          {units.coming.length > 0 && fill(d.learning.coming, { units: list(units.coming.map(({ title }) => title)) })}
        </Dimension>
        <Dimension {...d.mastery} value={mastery.total > 0 ? fill(d.mastery.value, { n: mastery.passed, m: mastery.total }) : d.mastery.none}>
          {mastery.total === 0 && d.mastery.note}
        </Dimension>
        <Dimension {...d.making} value={fill(d.making.value, { n: making.plans })}>
          {making.drafts > 0 && fill(d.making.drafts, { n: making.drafts })}
        </Dimension>
        <Dimension {...d.practice} value={fill(d.practice.value, { w: tried.waiting, r: tried.reported })}>
          {tried.experiments > 0 && fill(d.practice.experiments, { n: tried.experiments })}
        </Dimension>
        <Dimension {...d.competency} value={d.competency.value} tag={planned}>
          {d.competency.note}
        </Dimension>
      </>
    );
  }
}

/** Opens the page on the record it was offered for. */
function GoLink({ go, className, children }: { go: Go; className?: string; children: ReactNode }) {
  const { href, record } = go;
  return (
    <Link href={href} className={className} onClick={() => record && updatePortfolio((stored) => setCurrent(stored, record.id))}>
      {children}
    </Link>
  );
}

function Dimension({ name, ask, value, tag, children }: { name: string; ask: string; value: string; tag?: string; children: ReactNode }) {
  return (
    <div>
      <dt>
        {name}
        <span className="muted small">{ask}</span>
      </dt>
      <dd>
        <p className={styles.value}>
          {value} {tag && <StatusTag>{tag}</StatusTag>}
        </p>
        {children && <p className="muted small">{children}</p>}
      </dd>
    </div>
  );
}
