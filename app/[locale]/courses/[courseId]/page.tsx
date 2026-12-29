import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { ContextHint } from "@/components/navigation/ContextHint";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { H5pDemo } from "@/components/course/H5pDemo";
import { ResumeCard } from "@/components/portfolio/ResumeCard";
import { courses, firstCoursePart } from "@/lib/course/catalog";
import {
  coursePageData,
  courseParams,
  syllabusHref,
  unitHref,
} from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/locale";
import styles from "./course.module.css";

/** The generic course landing page (FIX-25): derived from the catalog. */
export const dynamicParams = false;

export function generateStaticParams() {
  return courseParams(courses);
}

type Props = PageProps<"/[locale]/courses/[courseId]">;

function load(locale: string, courseId: string) {
  const course = courses.find(({ id }) => id === courseId);
  return course && coursePageData(course, isLocale(locale) ? locale : defaultLocale);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, courseId } = await params;
  return { title: load(locale, courseId)?.title };
}

export default async function CoursePage({ params }: Props) {
  const { locale, courseId } = await params;
  const course = load(locale, courseId);
  if (!course) notFound();
  const { course: m, common, worksheet, navigation } = getMessages(locale);
  const part = firstCoursePart(locale);

  return (
    <div className="page">
      <div className="stack">
        <p className="small">
          <Link href={`/${locale}/academy`}>{m.backToAcademy}</Link>
        </p>
        <PageIntro title={course.title} intro={course.intro} />
        <p className="action-row">
          {course.firstOpenUnitId && (
            <Link
              className="btn-primary"
              href={unitHref(locale, course.courseId, course.firstOpenUnitId)}
            >
              {m.startFirst}
              <Icon name="arrow" size={18} />
            </Link>
          )}
          {course.hasSyllabus && (
            <Link className="btn-secondary" href={syllabusHref(locale, course.courseId)}>
              {m.syllabusLink}
            </Link>
          )}
          <StatusTag>{m.reviewStatus[course.reviewStatus]}</StatusTag>
        </p>
      </div>
      <ContextHint purpose={navigation.hints.course.purpose} next={navigation.hints.course.next} />
      {part?.courseId === course.courseId && (
        <ResumeCard part={part} messages={worksheet.resume} />
      )}
      <section className="stack" aria-labelledby="units">
        <h2 id="units">{course.unitsHeading ?? m.unitsHeading}</h2>
        <ol className={styles.units}>
          {course.units.map((unit) => (
            <li key={unit.id} className={`${styles.unit} reveal`}>
              <span className={styles.label}>{unit.label}</span>
              <div className={styles.text}>
                <h3>
                  {unit.status === "open" ? (
                    <Link href={unitHref(locale, course.courseId, unit.id)}>{unit.title}</Link>
                  ) : (
                    unit.title
                  )}
                </h3>
                <p>{unit.summary}</p>
              </div>
              {unit.status === "coming-soon" && (
                <StatusTag>{common.status.comingSoon}</StatusTag>
              )}
            </li>
          ))}
        </ol>
        <p className="muted small">{m.privacy}</p>
      </section>
      <section className="stack" aria-labelledby="h5p-demo">
        <h2 id="h5p-demo">{m.h5p.title}</h2>
        <p className="muted small">{m.h5p.note}</p>
        <H5pDemo />
      </section>
    </div>
  );
}
