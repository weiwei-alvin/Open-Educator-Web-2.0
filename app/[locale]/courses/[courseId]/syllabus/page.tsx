import type { Metadata } from "next";
import { TrackLink } from "@/components/navigation/TrackLink";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { StatusTag } from "@/components/StatusTag";
import { courses } from "@/lib/course/catalog";
import { courseHref, syllabusParams, syllabusView, unitHref } from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { isLocale, defaultLocale } from "@/lib/locale";
import styles from "./syllabus.module.css";
import { pageMetadata } from "@/lib/seo";
import {
  competenciesForCourse,
  competenciesForModule,
  siteDomain,
} from "@/lib/competency/mapping";
import { localize } from "@/lib/course/localize";

/**
 * The generic syllabus page (FIX-25): any catalog course that declares a
 * syllabus in its course file gets this page; there is no per-course
 * syllabus route or copy left in the UI messages.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return syllabusParams(courses);
}

type Props = PageProps<"/[locale]/courses/[courseId]/syllabus">;

function load(locale: string, courseId: string) {
  const course = courses.find(({ id }) => id === courseId);
  return course && syllabusView(course, isLocale(locale) ? locale : defaultLocale);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, courseId } = await params;
  const view = load(locale, courseId);
  return pageMetadata({
    locale,
    path: `/courses/${courseId}/syllabus`,
    siteName: getMessages(locale).common.siteName,
    title: view?.title,
    description: view?.syllabus.intro,
  });
}

export default async function SyllabusPage({ params }: Props) {
  const { locale, courseId } = await params;
  const view = load(locale, courseId);
  if (!view) notFound();
  const { syllabus: m, course: courseMessages } = getMessages(locale);
  const s = view.syllabus;
  const lang = isLocale(locale) ? locale : defaultLocale;
  const competencies = competenciesForCourse(courseId);

  return (
    <div className="page">
      <header className={styles.opening}>
        <p className={styles.eyebrow}>{s.eyebrow}</p>
        <h1>{view.title}</h1>
        <p>{s.intro}</p>
        <p className="action-row">
          {view.firstOpenUnitId && (
            <TrackLink
              className="btn-primary"
              href={unitHref(locale, courseId, view.firstOpenUnitId)}
            >
              {s.startLabel ?? m.startCourse}
              <Icon name="arrow" size={18} />
            </TrackLink>
          )}
          <StatusTag>{s.status ?? courseMessages.reviewStatus[view.reviewStatus]}</StatusTag>
        </p>
        <dl className={styles.facts}>
          {s.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className={`${styles.section} reveal`} aria-labelledby="transfer-heading">
        <h2 id="transfer-heading">{s.transferHeading}</h2>
        <ul className={styles.list}>
          {s.transfer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <details className={`${styles.section} ${styles.details}`}>
        <summary id="clo-heading">{s.cloHeading}</summary>
        <p>{s.cloIntro}</p>
        <ol className={styles.list}>
          {s.clo.map((item, index) => (
            <li key={item}>
              <span className={styles.code}>CLO-{String(index + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
      </details>

      <section className={`${styles.section} reveal`} aria-labelledby="modules-heading">
        <h2 id="modules-heading">{s.modulesHeading}</h2>
        <p>{s.modulesIntro}</p>
        <ol className={styles.moduleCards}>
          {view.modules.map((mod, index) => (
            <li
              key={mod.unitId}
              className={`${styles.moduleCard} reveal`}
              style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
            >
              <p className={styles.moduleHead}>
                <span className={styles.code}>{mod.label}</span>
                <span className={styles.hours}>
                  {mod.hours} {m.hoursUnit}
                </span>
              </p>
              <h3>{mod.name}</h3>
              <p className={styles.moduleQuestion}>{mod.question}</p>
              <p className={styles.moduleOutput}>
                <span>{m.output}</span>
                {mod.output}
              </p>
              {mod.open ? (
                <p className="action-row">
                  <TrackLink className="btn-secondary" href={unitHref(locale, courseId, mod.unitId)}>
                    {m.startModule}
                    <Icon name="arrow" size={18} />
                  </TrackLink>
                  <StatusTag>{m.openNow}</StatusTag>
                </p>
              ) : (
                <StatusTag>{m.opening}</StatusTag>
              )}
            </li>
          ))}
        </ol>
      </section>

      {competencies.length > 0 && (
        <details className={`${styles.section} ${styles.details}`}>
          <summary id="competency-heading">{m.competencyHeading}</summary>
          <p>{m.competencyIntro}</p>
          <ul className={styles.list}>
            {competencies.map((c) => {
              const domain = siteDomain(c.siteDomain);
              const modules = view.modules.filter((mod) =>
                competenciesForModule(courseId, mod.unitId).some(
                  (x) => x.competencyId === c.competencyId,
                ),
              );
              return (
                <li key={c.competencyId}>
                  <span className={styles.code}>{c.competencyId}</span>
                  {localize(c.label, lang)}
                  {domain && <>（{domain.code} {localize(domain.name, lang)}）</>}
                  <br />
                  {m.competencyEvidence}：{localize(c.evidenceHint, lang)}
                  {modules.length > 0 && (
                    <>
                      <br />
                      {m.competencyModules}：
                      {modules.map((mod) => mod.label).join("、")}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </details>
      )}

      {s.capstone && (
        <details className={`${styles.section} ${styles.details}`}>
          <summary id="capstone-heading">{s.capstoneHeading}</summary>
          <p>{s.capstoneIntro}</p>
          <ol className={styles.list}>
            {s.capstone.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </details>
      )}

      {s.entries && (
        <section className={`${styles.section} reveal`} aria-labelledby="entries-heading">
          <h2 id="entries-heading">{s.entriesHeading}</h2>
          <p>{s.entriesIntro}</p>
          <div className={styles.entries}>
            {s.entries.map((entry) => (
              <article key={entry.name} className={styles.entry}>
                <h3>{entry.name}</h3>
                <p className={styles.entryHours}>{entry.hours}</p>
                <p>{entry.detail}</p>
              </article>
            ))}
          </div>
          {s.taster && (
            <p className="action-row">
              <TrackLink className="btn-secondary" href={courseHref(locale, s.taster.courseId)}>
                {s.taster.label}
                <Icon name="arrow" size={18} />
              </TrackLink>
            </p>
          )}
          {s.note && <p className={styles.note}>{s.note}</p>}
        </section>
      )}
    </div>
  );
}
