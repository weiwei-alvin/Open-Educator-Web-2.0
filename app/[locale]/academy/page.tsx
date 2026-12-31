import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { courses, FLAGSHIP_COURSE_ID } from "@/lib/course/catalog";
import { localize } from "@/lib/course/localize";
import { courseHref, normalizeAcademyTrack, syllabusHref, withTrackQuery } from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/locale";
import styles from "./academy.module.css";
import { courseMatchesTrack, getPublicTracks, resolveTrackDomains } from "./structure";

export async function generateMetadata({ params }: PageProps<"/[locale]/academy">): Promise<Metadata> {
  return { title: getMessages((await params).locale).academy.title };
}

export default async function AcademyPage({
  params,
  searchParams,
}: PageProps<"/[locale]/academy"> & { searchParams: Promise<{ track?: string }> }) {
  const { locale } = await params;
  const publicTracks = getPublicTracks();
  const requested = (await searchParams).track;
  const activeTrack =
    publicTracks.find((item) => item.id === requested) ?? publicTracks[0];
  const trackQuery = normalizeAcademyTrack(activeTrack.id, publicTracks);
  const { academy: m, common, course: courseMessages } = getMessages(locale);
  const language = isLocale(locale) ? locale : defaultLocale;
  const trackCopy = m.tracks.byId[activeTrack.id as keyof typeof m.tracks.byId];
  const activeDomains = resolveTrackDomains(activeTrack);

  // Every catalog course appears under its discipline (FIX-25): a new
  // course is listed here by registering it, with no page edit.
  const allCatalog = courses.map((course) => ({
    id: course.id,
    discipline: course.discipline,
    tracks: course.tracks,
    reviewStatus: course.reviewStatus,
    hasSyllabus: Boolean(course.syllabus),
    title: localize<string>(course.title, language),
  }));
  const firstCourse = allCatalog[0];
  const catalog = allCatalog.filter((course) => courseMatchesTrack(course, activeTrack));

  const disciplineName = (code: string) =>
    m.disciplines[code as keyof typeof m.disciplines] ?? code;
  const disciplineRow = (code: string) => {
    const offered = catalog.filter((course) => course.discipline === code);
    return (
      <li key={code} className={offered.length > 0 ? styles.row : `${styles.row} ${styles.rowQuiet}`}>
        <span className={styles.number}>{code}</span>
        <span className={styles.name}>{disciplineName(code)}</span>
        {offered.length === 0 && (
          <span className={styles.status}>
            <StatusTag>{common.status.comingSoon}</StatusTag>
          </span>
        )}
        {offered.map((course) => (
          <div key={course.id} className={styles.course}>
            <p>
              {course.id === firstCourse.id && (
                <span className={styles.courseLabel}>{m.firstCourse.label}</span>
              )}
              <Link className={styles.name} href={withTrackQuery(courseHref(locale, course.id), trackQuery, publicTracks)}>
                {course.title}
              </Link>
              {course.hasSyllabus && (
                <>
                  {" "}
                  <Link href={withTrackQuery(syllabusHref(locale, course.id), trackQuery, publicTracks)}>
                    {courseMessages.syllabusLink}
                  </Link>
                </>
              )}
            </p>
            <StatusTag>{courseMessages.reviewStatus[course.reviewStatus]}</StatusTag>
          </div>
        ))}
      </li>
    );
  };

  return (
    <div className="page">
      <div className={styles.opening}>
        <PageIntro title={m.title} intro={m.intro} />
        <p>{trackCopy.status}</p>
        <p className="action-row">
          <Link className="btn-primary" href={withTrackQuery(syllabusHref(locale, FLAGSHIP_COURSE_ID), trackQuery, publicTracks)}>
            {m.firstCourse.syllabusLink}
            <Icon name="arrow" size={18} />
          </Link>
          <Link className="btn-secondary" href={withTrackQuery(courseHref(locale, firstCourse.id), trackQuery, publicTracks)}>
            {m.firstCourse.startLink}
          </Link>
        </p>
        <section className={styles.tiers} aria-labelledby="academy-tiers-heading">
          <h2 id="academy-tiers-heading" className={styles.tiersHeading}>{m.layers.heading}</h2>
          <dl className={styles.tierList}>
            <div className={styles.tierItem}>
              <dt>{m.layers.universal.title}</dt>
              <dd>{m.layers.universal.summary}</dd>
            </div>
            <div className={styles.tierItem}>
              <dt>{m.layers.cluster.title}</dt>
              <dd>{m.layers.cluster.summary}</dd>
            </div>
            <div className={styles.tierItem}>
              <dt>{m.layers.subject.title}</dt>
              <dd>{m.layers.subject.summary}</dd>
            </div>
          </dl>
        </section>
        <nav className={styles.tracks} aria-label={m.tracks.label}>
          <span>{m.tracks.label}</span>
          {publicTracks.map((item) => {
            const itemCopy = m.tracks.byId[item.id as keyof typeof m.tracks.byId];
            return (
              <Link
                key={item.id}
                href={item.id === publicTracks[0].id ? `/${locale}/academy` : `/${locale}/academy?track=${item.id}`}
                aria-current={activeTrack.id === item.id ? "page" : undefined}
                className={activeTrack.id === item.id ? styles.trackCurrent : styles.track}
              >
                {itemCopy.label}
              </Link>
            );
          })}
        </nav>
        <p>{trackCopy.intro}</p>
      </div>

      <div className={styles.contents}>
        {activeDomains.map(({ key, numeral, disciplines }) => {
          const domainTitle =
            key === "specialization" ? trackCopy.specializationDomain : m.domains[key];
          return (
            <section key={key} className={`${styles.domain}`} aria-labelledby={`domain-${key}`}>
              <div className={styles.heading}>
                <span className={styles.numeral} aria-hidden="true">
                  {numeral}
                </span>
                <div>
                  <h2 id={`domain-${key}`}>{domainTitle}</h2>
                </div>
              </div>
              <ol className={styles.list}>
                {disciplines.map((code) => disciplineRow(code))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
