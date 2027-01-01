import type { Metadata } from "next";
import { punct } from "@/lib/punct";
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
 *
 * Reading order (2027-01-01 redesign): first screen says what the
 * teacher takes away and offers two entries; the three learning routes
 * come next as single comparable rows; the modules are a scannable
 * roadmap in four groups; formal detail (CLOs, competency mapping,
 * capstone parts, course facts) stays on the page inside disclosures
 * whose headings answer why to open them.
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
  // Counts come from the data, never from copy (Codex syllabus spec):
  // module count and total hours are computed, weeks is the only
  // declared number, and a missing optional part drops its separator.
  const totalHours = view.modules.reduce((sum, mod) => sum + mod.hours, 0);
  const metaLine = [
    m.metaLine
      .replace("{modules}", String(view.modules.length))
      .replace("{hours}", String(totalHours)),
    ...(s.weeks ? [m.metaWeeks.replace("{weeks}", String(s.weeks))] : []),
  ].join(" · ");

  const groups = (s.moduleGroups ?? [])
    .map((group) => ({
      ...group,
      modules: group.unitIds
        .map((unitId) => view.modules.find((mod) => mod.unitId === unitId))
        .filter((mod) => mod !== undefined),
    }))
    .filter((group) => group.modules.length > 0);
  const groupedIds = new Set(groups.flatMap((g) => g.modules.map((mod) => mod.unitId)));
  const ungrouped = view.modules.filter((mod) => !groupedIds.has(mod.unitId));

  const moduleRow = (mod: (typeof view.modules)[number]) => {
    const inner = (
      <>
        <span className={styles.moduleHead}>
          <span className={styles.code}>{mod.label.replace(/^模組\s*|^Module\s*/, "")}</span>
          <span className={styles.moduleName}>{mod.name}</span>
          {mod.open ? (
            <span aria-hidden="true" className={styles.chevron}>›</span>
          ) : (
            <StatusTag>{m.opening}</StatusTag>
          )}
        </span>
        <span className={styles.moduleMeta}>
          {mod.hours} {m.hoursUnit}
          {mod.output && <> · {mod.output}</>}
        </span>
      </>
    );
    return (
      <li key={mod.unitId} className={styles.moduleRow}>
        {mod.open ? (
          <TrackLink className={styles.moduleLink} href={unitHref(locale, courseId, mod.unitId)}>
            {inner}
          </TrackLink>
        ) : (
          <p className={styles.moduleLink}>{inner}</p>
        )}
      </li>
    );
  };

  return (
    <div className={`page ${styles.syllabusPage}`}>
      <header className={styles.opening}>
        <p className={styles.eyebrow}>{s.eyebrow}</p>
        <h1>{view.title}</h1>
        {s.outcome && <p className={styles.outcome}>{s.outcome}</p>}
        <p className={styles.meta}>{metaLine}</p>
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
          <a className="btn-secondary" href="#modules">
            {m.viewModules}
          </a>
        </p>
        {s.prerequisites && <p className={styles.prerequisites}>{s.prerequisites}</p>}
        <p className={styles.statusLine}>
          <StatusTag>{s.status ?? courseMessages.reviewStatus[view.reviewStatus]}</StatusTag>
        </p>
      </header>

      {s.entries && (
        <section className={`${styles.section} reveal`} aria-labelledby="entries-heading">
          <h2 id="entries-heading">{s.entriesHeading}</h2>
          <p>{s.entriesIntro}</p>
          <ul className={styles.routes}>
            {s.entries.map((entry) => {
              const href = entry.unitId
                ? unitHref(locale, courseId, entry.unitId)
                : entry.courseId
                  ? courseHref(locale, entry.courseId)
                  : undefined;
              const row = (
                <>
                  <span className={styles.routeName}>
                    {entry.name} · {entry.hours}
                    {href && <span aria-hidden="true" className={styles.chevron}>›</span>}
                  </span>
                  <span className={styles.routeIntent}>{entry.intent ?? entry.detail}</span>
                </>
              );
              return (
                <li key={entry.name} className={styles.route}>
                  {href ? (
                    <TrackLink className={styles.routeLink} href={href}>{row}</TrackLink>
                  ) : (
                    <p className={styles.routeLink}>{row}</p>
                  )}
                  {entry.courseId && s.taster && (
                    <p className={styles.routeTaster}>
                      <TrackLink href={courseHref(locale, s.taster.courseId)}>
                        {s.taster.label}
                        <Icon name="arrow" size={16} />
                      </TrackLink>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {s.note && <p className={styles.note}>{s.note}</p>}
        </section>
      )}

      <section id="modules" className={`${styles.section} ${styles.modules}`} aria-labelledby="modules-heading">
        <h2 id="modules-heading">{s.modulesHeading}</h2>
        <p>{s.modulesIntro}</p>
        {view.modules.every((mod) => mod.open) && <p className={styles.note}>{m.allModulesOpen}</p>}
        {groups.map((group) => (
          <div key={group.heading} className={styles.moduleGroup}>
            <h3>{group.heading}</h3>
            <p className={styles.groupSummary}>{group.summary}</p>
            <ol className={styles.moduleRows}>{group.modules.map(moduleRow)}</ol>
          </div>
        ))}
        {ungrouped.length > 0 && (
          <ol className={styles.moduleRows}>{ungrouped.map(moduleRow)}</ol>
        )}
      </section>

      {s.capstone && (
        <section className={`${styles.section} reveal`} aria-labelledby="capstone-heading">
          <h2 id="capstone-heading">{s.capstoneHeading}</h2>
          {s.capstoneLead && <p>{s.capstoneLead}</p>}
          <details className={styles.details}>
            <summary>{m.capstoneAll.replace("{n}", String(s.capstone.length))}</summary>
            <p>{s.capstoneIntro}</p>
            <ol className={styles.list}>
              {s.capstone.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </details>
        </section>
      )}

      <section className={`${styles.section} reveal`} aria-labelledby="transfer-heading">
        <h2 id="transfer-heading">{s.transferHeading}</h2>
        <ul className={styles.list}>
          {s.transfer.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <details className={`${styles.section} ${styles.details}`}>
          <summary id="clo-heading">{m.cloAll.replace("{n}", String(s.clo.length))}</summary>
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
                  {localize(c.label, lang)}
                  <br />
                  {m.competencyEvidence}{punct(lang).colon}{localize(c.evidenceHint, lang)}
                  {modules.length > 0 && (
                    <>
                      <br />
                      {m.competencyModules}{punct(lang).colon}
                      {modules.map((mod) => mod.label).join(punct(lang).join)}
                    </>
                  )}
                  <br />
                  <span className={styles.code}>
                    {c.competencyId}
                    {domain && <> · {domain.code} {localize(domain.name, lang)}</>}
                  </span>
                </li>
              );
            })}
          </ul>
        </details>
      )}

      {s.assessment && s.assessmentHeading && (
        <details className={`${styles.section} ${styles.details}`}>
          <summary id="assessment-heading">{s.assessmentHeading}</summary>
          {s.assessmentIntro && <p>{s.assessmentIntro}</p>}
          <ul className={styles.list}>
            {s.assessment.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      )}

      <details className={`${styles.section} ${styles.details}`}>
        <summary id="guiding-questions-heading">{m.guidingQuestions}</summary>
        <ol className={styles.list}>
          {view.modules.map((mod) => (
            <li key={mod.unitId}>
              <span className={styles.code}>{mod.label}</span>
              {mod.name}{punct(lang).colon}{mod.question}
            </li>
          ))}
        </ol>
      </details>

      <details className={`${styles.section} ${styles.details}`}>
        <summary>{m.courseInfo}</summary>
        <p className={styles.prose}>{s.intro}</p>
        <dl className={styles.facts}>
          {s.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
