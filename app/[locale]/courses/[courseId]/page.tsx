import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { ContextHint } from "@/components/navigation/ContextHint";
import { PageIntro } from "@/components/PageIntro";
import { StatusTag } from "@/components/StatusTag";
import { H5pDemo } from "@/components/course/H5pDemo";
import { ResumeCard } from "@/components/portfolio/ResumeCard";
import { courses, firstCoursePart, getCourse } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";
import styles from "./course.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map(({ id }) => ({ courseId: id }));
}

type Props = PageProps<"/[locale]/courses/[courseId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, courseId } = await params;
  return { title: getCourse(courseId, locale)?.title };
}

export default async function CoursePage({ params }: Props) {
  const { locale, courseId } = await params;
  const course = getCourse(courseId, locale);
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
          <Link className="btn-primary" href={`/${locale}/courses/${course.id}/${course.units[0].id}`}>
            {m.startFirst}
            <Icon name="arrow" size={18} />
          </Link>
          <Link className="btn-secondary" href={`/${locale}/academy/backward-design`}>
            {m.syllabusLink}
          </Link>
          <StatusTag>{m.reviewStatus[course.reviewStatus]}</StatusTag>
        </p>
      </div>
      <ContextHint purpose={navigation.hints.course.purpose} next={navigation.hints.course.next} />
      {part?.courseId === course.id && <ResumeCard part={part} messages={worksheet.resume} />}
      <section className="stack" aria-labelledby="units">
        <h2 id="units">{m.unitsHeading}</h2>
        <ol className={styles.units}>
          {course.units.map((unit) => (
            <li key={unit.id} className={`${styles.unit} reveal`}>
              <span className={styles.label}>{unit.label}</span>
              <div className={styles.text}>
                <h3>
                  {unit.status === "open" ? (
                    <Link href={`/${locale}/courses/${course.id}/${unit.id}`}>{unit.title}</Link>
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
