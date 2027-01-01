import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { BackToAcademyLink } from "@/components/navigation/BackToAcademyLink";
import { ContextHint } from "@/components/navigation/ContextHint";
import { TrackLink } from "@/components/navigation/TrackLink";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { ResumeCard } from "@/components/portfolio/ResumeCard";
import { courses, firstCoursePart } from "@/lib/course/catalog";
import {
  academyHref,
  coursePageData,
  courseParams,
  resolveCourseHint,
  syllabusHref,
  unitHref,
} from "@/lib/course/routes";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/locale";
import styles from "./course.module.css";
import { pageMetadata } from "@/lib/seo";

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
  const course = load(locale, courseId);
  return pageMetadata({
    locale,
    path: `/courses/${courseId}`,
    siteName: getMessages(locale).common.siteName,
    title: course?.title,
    description: course?.intro,
  });
}

export default async function CoursePage({ params }: Props) {
  const { locale, courseId } = await params;
  const course = load(locale, courseId);
  if (!course) notFound();
  const { course: m, common, worksheet, navigation } = getMessages(locale);
  const part = firstCoursePart(locale);
  const hint = resolveCourseHint(course.hintKind, navigation.hints);

  return (
    <div className="page">
      <div className="stack">
        <p className="small">
          <Suspense fallback={<Link href={academyHref(locale)}>{m.backToAcademy}</Link>}>
            <BackToAcademyLink locale={locale} label={m.backToAcademy} />
          </Suspense>
        </p>
        <PageIntro title={course.title} intro={course.intro} />
        <p className="action-row">
          {course.firstOpenUnitId && (
            <TrackLink
              className="btn-primary"
              href={unitHref(locale, course.courseId, course.firstOpenUnitId)}
            >
              {m.startFirst}
              <Icon name="arrow" size={18} />
            </TrackLink>
          )}
          {course.hasSyllabus && (
            <TrackLink className="btn-secondary" href={syllabusHref(locale, course.courseId)}>
              {m.syllabusLink}
            </TrackLink>
          )}
          <StatusTag>{m.reviewStatus[course.reviewStatus]}</StatusTag>
        </p>
      </div>
      <ContextHint purpose={hint.purpose} next={hint.next} />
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
                    <TrackLink href={unitHref(locale, course.courseId, unit.id)}>{unit.title}</TrackLink>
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
    </div>
  );
}
