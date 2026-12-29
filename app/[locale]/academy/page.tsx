import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import catalogData from "@/content/catalog.json";
import { getCourse } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";
import styles from "./academy.module.css";
import { domains, firstCourseId, mandarinDomains, tracks, type Track } from "./structure";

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
  const firstCourse = getCourse(firstCourseId, locale);
  const catalogByNumber = Object.fromEntries(catalogData.disciplines.map((d) => [d.number, d]));

  const disciplineName = (number: string) =>
    number.startsWith("C")
      ? m.mandarinDisciplines[number as keyof typeof m.mandarinDisciplines]
      : m.disciplines[number as keyof typeof m.disciplines];
  const disciplineRow = (number: string) => (
    <li key={number} className={firstCourse && number === firstCourse.discipline ? styles.row : `${styles.row} ${styles.rowQuiet}`}>
      <span className={styles.number}>{number}</span>
      <span className={styles.name}>{disciplineName(number)}</span>
      {!(firstCourse && number === firstCourse.discipline) && (
        <span className={styles.status}>
          <StatusTag>{common.status.comingSoon}</StatusTag>
        </span>
      )}
      {track === "english" && catalogByNumber[number] && (
        <details className={styles.catalog}>
          <summary>{m.catalog.browse}（{catalogByNumber[number].modules.reduce((n, mo) => n + mo.courses.length, 0)}）</summary>
          {catalogByNumber[number].modules.map((mo) => (
            <div key={mo.title} className={styles.module}>
              <h3>{mo.title}</h3>
              <ul>
                {mo.courses.map((c) => (
                  <li key={c.id} className={styles.catalogCourse}>
                    <span className={styles.number}>{c.id}</span>{" "}
                    {c.id === "11.2" ? (
                      <Link href={`/${locale}/academy/backward-design`}>{c.title}</Link>
                    ) : (
                      <span>{c.title}</span>
                    )}{" "}
                    <StatusTag>{c.id === "11.2" ? m.catalog.open : m.catalog.planned}</StatusTag>
                    <p>{c.description}</p>
                    <p className={styles.meta}>
                      {c.competency} · {m.catalog.prerequisite}：{c.prerequisite} · {m.catalog.suggested}：{c.suggested}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      )}
      {firstCourse && number === firstCourse.discipline && (
        <div className={styles.course}>
          <p>
            <span className={styles.courseLabel}>{m.firstCourse.label}</span>
            <Link className={styles.name} href={`/${locale}/courses/${firstCourse.id}`}>
              {firstCourse.title}
            </Link>
          </p>
          <StatusTag>{courseMessages.reviewStatus[firstCourse.reviewStatus]}</StatusTag>
        </div>
      )}
    </li>
  );

  return (
    <div className="page">
      <div className={styles.opening}>
        <PageIntro title={m.title} intro={m.intro} />
        <p>{track === "mandarin" ? m.tracks.mandarinStatus : m.courseStatus}</p>
        <p className="action-row">
          <Link className="btn-primary" href={`/${locale}/academy/backward-design`}>
            {m.firstCourse.syllabusLink}
            <Icon name="arrow" size={18} />
          </Link>
          <Link className="btn-secondary" href={`/${locale}/courses/${firstCourseId}`}>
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

      <section className={styles.paths} aria-labelledby="catalog-paths">
        <h2 id="catalog-paths">{m.catalog.title}</h2>
        <p>{m.catalog.summary}</p>
        {track === "mandarin" ? (
          <p>{m.catalog.mandarinNote}</p>
        ) : (
          <>
            <h3>{m.catalog.pathsTitle}</h3>
            <p>{m.catalog.pathsIntro}</p>
            <ol className={styles.pathList}>
              {catalogData.paths.map((path) => (
                <li key={path.title}>
                  <strong>{path.title}</strong>
                  <p>{path.steps.join(" → ")}</p>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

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
