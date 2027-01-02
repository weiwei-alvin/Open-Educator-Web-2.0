import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import catalogJson from "@/content/catalog.json";
import { catalogDiscipline, type AcademyCatalog } from "@/lib/academy/catalog";
import { DISCIPLINES, DOMAIN_ORDER, type Layer } from "@/lib/academy/registry";
import type { SearchEntry } from "@/lib/academy/search";
import { courses, FLAGSHIP_COURSE_ID } from "@/lib/course/catalog";
import { localize } from "@/lib/course/localize";
import { courseHref, normalizeAcademyTrack, syllabusHref, withTrackQuery } from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/locale";
import { AcademySearch } from "./AcademySearch";
import styles from "./academy.module.css";
import { getPublicTracks } from "./structure";
import { pageMetadata } from "@/lib/seo";

const catalog = catalogJson as AcademyCatalog;
const LAYER_ORDER: Layer[] = ["universal", "cluster", "subject"];

/** Plain words teachers actually type, mapped to discipline codes. */
const DISCIPLINE_SYNONYMS: Record<string, string> = {
  "HUM-01": "歷史 人文 社會 史料 history humanities",
  "STEM-01": "數學 自然 科學 理化 生物 math science STEM",
  "06": "語言習得 SLA",
  "14": "評量 測驗 assessment",
};

export async function generateMetadata({ params }: PageProps<"/[locale]/academy">): Promise<Metadata> {
  const { locale } = await params;
  const { common, academy: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/academy", siteName: common.siteName, title: m.title, description: m.intro });
}

/**
 * Academy as a search interface (user ruling 2027-01-01, ACAD-01–05):
 * one search box over courses, disciplines and paths, one results list,
 * no English/Mandarin/other-subject track classification. Track data
 * stays in the registry, and a legacy ?track= is still carried into
 * course links so worksheet examples keep their context (ACAD-01/03) —
 * it no longer filters or labels this page.
 */
export default async function AcademyPage({ params }: PageProps<"/[locale]/academy">) {
  const { locale } = await params;
  // ?track= is read in the browser by AcademySearch (static export has no
  // server searchParams); links below stay plain and gain the query there.
  const publicTracks = getPublicTracks();
  const trackQuery = normalizeAcademyTrack(undefined, publicTracks);
  const { academy: m, common, course: courseMessages } = getMessages(locale);
  const other = getMessages(locale === "zh" ? "en" : "zh").academy;
  const language = isLocale(locale) ? locale : defaultLocale;

  const disciplineName = (code: string) =>
    m.disciplines[code as keyof typeof m.disciplines] ?? code;
  const otherDisciplineName = (code: string) =>
    other.disciplines[code as keyof typeof other.disciplines] ?? code;
  // Catalog planning data carries both titles; the English page must not
  // show Chinese path, module or planned-course names (2027-01-02 fix).
  const catalogTitle = (entry: { title: string; titleEn: string }) =>
    language === "en" ? entry.titleEn : entry.title;
  const catalogCourseById = new Map(
    catalog.disciplines.flatMap((discipline) =>
      discipline.modules.flatMap((module) => module.courses.map((course) => [course.id, course])),
    ),
  );
  const pathSteps = (path: (typeof catalog.paths)[number]) =>
    language === "en"
      ? path.courseIds.map((id) => `${id} ${catalogCourseById.get(id)?.titleEn ?? id}`)
      : path.steps;

  // Every catalog course appears in search by registering it (FIX-25).
  const openCourses = courses.map((course) => ({
    id: course.id,
    discipline: course.discipline,
    reviewStatus: course.reviewStatus,
    hasSyllabus: Boolean(course.syllabus),
    title: localize<string>(course.title, language),
    otherTitle: localize<string>(course.title, language === "zh" ? "en" : "zh"),
  }));
  const firstCourse = openCourses[0];

  const entries: SearchEntry[] = [
    ...openCourses.map((course): SearchEntry => ({
      kind: "course",
      id: course.id,
      title: course.title,
      subtitle: `${course.discipline} ${disciplineName(course.discipline)}${
        course.id === firstCourse.id ? ` · ${m.firstCourse.englishExampleNote}` : ""
      }`,
      status: courseMessages.reviewStatus[course.reviewStatus],
      href: withTrackQuery(courseHref(locale, course.id), trackQuery, publicTracks),
      // The flagship course is catalog course 11.2: searching its catalog
      // id or title must land on the available course, not a planned entry.
      keywords: `${course.id} ${course.otherTitle} ${otherDisciplineName(course.discipline)}${
        course.id === FLAGSHIP_COURSE_ID
          ? ` ${catalog.disciplines
              .flatMap((discipline) => discipline.modules.flatMap((module) => module.courses))
              .filter((planned) => planned.status === "open")
              .map((planned) => `${planned.id} ${planned.title}`)
              .join(" ")}`
          : ""
      }`,
    })),
    ...DISCIPLINES.map((discipline): SearchEntry => {
      const planned = catalogDiscipline(catalog, discipline.code);
      return {
        kind: "discipline",
        id: discipline.code,
        title: disciplineName(discipline.code),
        subtitle: `${discipline.code} · ${m.domains[discipline.domain]}`,
        status:
          planned && planned.modules.length > 0 ? m.catalog.planned : common.status.comingSoon,
        href: `#discipline-${discipline.code}`,
        keywords: `${discipline.code} ${otherDisciplineName(discipline.code)} ${
          planned?.modules.map((module) => `${module.title} ${module.titleEn}`).join(" ") ?? ""
        } ${DISCIPLINE_SYNONYMS[discipline.code] ?? ""} ${
          discipline.trackId === "english"
            ? "英文 英語 English"
            : discipline.trackId === "mandarin"
              ? "華語 中文 Mandarin Chinese"
              : ""
        }`,
      };
    }),
    ...catalog.paths.map((path): SearchEntry => ({
      kind: "path",
      id: path.title,
      title: catalogTitle(path),
      subtitle: pathSteps(path).join(" → "),
      status: m.search.kinds.path,
      href: "#academy-paths",
      keywords: `${path.courseIds.join(" ")} ${path.title} ${path.titleEn}`,
    })),
    // Planned entries only: open catalog courses (11.2) already appear
    // above as available courses, never under the planned filter.
    ...catalog.disciplines.flatMap((discipline) =>
      discipline.modules.flatMap((module) =>
        module.courses
          .filter((course) => course.status !== "open")
          .map((course): SearchEntry => ({
            kind: "planned",
            id: course.id,
            title: catalogTitle(course),
            subtitle: `${course.id} · ${disciplineName(discipline.disciplineCode)} · ${catalogTitle(module)}`,
            status: m.catalog.planned,
            href: `#discipline-${discipline.disciplineCode}`,
            keywords: `${course.id} ${course.title} ${course.titleEn} ${course.description} ${course.competency} ${otherDisciplineName(discipline.disciplineCode)}`,
          })),
      ),
    ),
  ];

  const disciplineRow = (code: string) => {
    const offered = openCourses.filter((course) => course.discipline === code);
    const planned = catalogDiscipline(catalog, code);
    const modules = planned?.modules ?? [];
    return (
      <li
        key={code}
        id={`discipline-${code}`}
        className={offered.length > 0 ? styles.row : `${styles.row} ${styles.rowQuiet}`}
      >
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
                <span className={styles.courseLabel}>{m.firstCourse.englishExampleNote}</span>
              )}
              <Link
                className={styles.name}
                href={withTrackQuery(courseHref(locale, course.id), trackQuery, publicTracks)}
              >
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
        <details className={styles.plannedModules}>
          <summary>
            {modules.length > 0
              ? m.groups.plannedModules.replace("{count}", String(modules.length))
              : m.groups.researching}
          </summary>
          {modules.length > 0 ? (
            <>
              <p>{m.groups.plannedNote}</p>
              <ul className={styles.moduleList}>
                {modules.map((module) => (
                  <li key={module.title}>
                    {catalogTitle(module)}
                    <StatusTag>
                      {module.status === "open"
                        ? m.catalog.open
                        : module.status === "partially-open"
                          ? m.catalog.partiallyOpen
                          : m.catalog.planned}
                    </StatusTag>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>{m.groups.researching}</p>
          )}
        </details>
      </li>
    );
  };

  return (
    <div className="page">
      <div className={styles.opening}>
        <PageIntro title={m.title} intro={m.intro} />
        <AcademySearch entries={entries} copy={m.search} />
        <p className="action-row">
          <Link
            className="btn-primary"
            href={withTrackQuery(syllabusHref(locale, FLAGSHIP_COURSE_ID), trackQuery, publicTracks)}
          >
            {m.firstCourse.syllabusLink}
            <Icon name="arrow" size={18} />
          </Link>
          <Link
            className="btn-secondary"
            href={withTrackQuery(courseHref(locale, firstCourse.id), trackQuery, publicTracks)}
          >
            {m.firstCourse.startLinkEnglishExample}
          </Link>
        </p>
      </div>

      <div id="academy-browse">
      <section id="academy-paths" className={styles.domain} aria-labelledby="academy-paths-heading">
        <div className={styles.heading}>
          <span className={styles.numeral} aria-hidden="true">
            →
          </span>
          <div>
            <h2 id="academy-paths-heading">{m.catalog.pathsTitle}</h2>
            <p>{m.catalog.pathsIntro}</p>
          </div>
        </div>
        <ol className={styles.list}>
          {catalog.paths.map((path) => (
            <li key={path.title} className={styles.row}>
              <span className={styles.number}>{path.courseIds.length}</span>
              <div>
                <span className={styles.name}>{catalogTitle(path)}</span>
                <p className={styles.pathSteps}>{pathSteps(path).join(" → ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.contents}>
        <div>
          <h2>{m.groups.browseHeading}</h2>
          <p>{m.groups.browseIntro}</p>
          <p>{m.catalog.summary}</p>
        </div>
        {DOMAIN_ORDER.map(({ key, numeral }) => {
          const inDomain = DISCIPLINES.filter((discipline) => discipline.domain === key);
          const layersPresent = LAYER_ORDER.filter((layer) =>
            inDomain.some((discipline) => discipline.layer === layer),
          );
          return (
            <section key={key} className={styles.domain} aria-labelledby={`domain-${key}`}>
              <div className={styles.heading}>
                <span className={styles.numeral} aria-hidden="true">
                  {numeral}
                </span>
                <div>
                  <h2 id={`domain-${key}`}>{m.domains[key]}</h2>
                </div>
              </div>
              <div>
                {layersPresent.map((layer) => (
                  <div key={layer}>
                    {layersPresent.length > 1 && (
                      <h3 className={styles.layerHeading}>{m.groups[layer]}</h3>
                    )}
                    <ol className={styles.list}>
                      {inDomain
                        .filter((discipline) => discipline.layer === layer)
                        .map((discipline) => disciplineRow(discipline.code))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <section className={styles.tiers} aria-labelledby="academy-tiers-heading">
          <h2 id="academy-tiers-heading" className={styles.tiersHeading}>
            {m.layers.heading}
          </h2>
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
      </div>
      </div>
    </div>
  );
}
