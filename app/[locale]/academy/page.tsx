import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { courses, FLAGSHIP_COURSE_ID } from "@/lib/course/catalog";
import { localize } from "@/lib/course/localize";
import { courseHref, syllabusHref } from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/locale";
import styles from "./academy.module.css";
import { domains, mandarinDomains, tracks, type Track } from "./structure";

export async function generateMetadata({ params }: PageProps<"/[locale]/academy">): Promise<Metadata> {
  return { title: getMessages((await params).locale).academy.title };
}

export default async function AcademyPage({
  params,
  searchParams,
}: PageProps<"/[locale]/academy"> & { searchParams: Promise<{ track?: string }> }) {
  const { locale } = await params;
  const requested = (await searchParams).track;
  const track: Track = tracks.includes(requested as Track) ? (requested as Track) : "english";
  const { academy: m, common, course: courseMessages } = getMessages(locale);
  const language = isLocale(locale) ? locale : defaultLocale;
  // Every catalog course appears under its discipline (FIX-25): a new
  // course is listed here by registering it, with no page edit.
  const catalog = courses.map((course) => ({
    id: course.id,
    discipline: course.discipline,
    reviewStatus: course.reviewStatus,
    hasSyllabus: Boolean(course.syllabus),
    title: localize<string>(course.title, language),
  }));
  const firstCourse = catalog[0];

  const disciplineName = (number: string) =>
    number.startsWith("C")
      ? m.mandarinDisciplines[number as keyof typeof m.mandarinDisciplines]
      : m.disciplines[number as keyof typeof m.disciplines];
  const disciplineRow = (number: string) => {
    const offered = catalog.filter((course) => course.discipline === number);
    return (
      <li key={number} className={offered.length > 0 ? styles.row : `${styles.row} ${styles.rowQuiet}`}>
        <span className={styles.number}>{number}</span>
        <span className={styles.name}>{disciplineName(number)}</span>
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
              <Link className={styles.name} href={courseHref(locale, course.id)}>
                {course.title}
              </Link>
              {course.hasSyllabus && (
                <>
                  {" "}
                  <Link href={syllabusHref(locale, course.id)}>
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
        <p>{track === "mandarin" ? m.tracks.mandarinStatus : m.courseStatus}</p>
        <p className="action-row">
          <Link className="btn-primary" href={syllabusHref(locale, FLAGSHIP_COURSE_ID)}>
            {m.firstCourse.syllabusLink}
            <Icon name="arrow" size={18} />
          </Link>
          <Link className="btn-secondary" href={courseHref(locale, firstCourse.id)}>
            {m.firstCourse.startLink}
          </Link>
        </p>
        <nav className={styles.tracks} aria-label={m.tracks.label}>
          <span>{m.tracks.label}</span>
          {tracks.map((value) => (
            <Link
              key={value}
              href={value === "english" ? `/${locale}/academy` : `/${locale}/academy?track=${value}`}
              aria-current={track === value ? "page" : undefined}
              className={track === value ? styles.trackCurrent : styles.track}
            >
              {m.tracks[value]}
            </Link>
          ))}
        </nav>
        <p>{track === "mandarin" ? m.tracks.mandarinIntro : m.tracks.englishIntro}</p>
      </div>

      <div className={styles.contents}>
        {(track === "english" ? domains : mandarinDomains).map(({ key, numeral, disciplines }) => (
          <section key={key} className={`${styles.domain}`} aria-labelledby={`domain-${key}`}>
            <div className={styles.heading}>
              <span className={styles.numeral} aria-hidden="true">
                {numeral}
              </span>
              <div>
                <h2 id={`domain-${key}`}>{m.domains[key]}</h2>
              </div>
            </div>
            <ol className={styles.list}>
              {disciplines.map((number) => disciplineRow(number))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
