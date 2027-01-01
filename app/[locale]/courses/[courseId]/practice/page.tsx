import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { CoursePractice } from "@/components/practice/CoursePractice";
import { Practice } from "@/components/practice/Practice";
import { courses, practicePart } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

/**
 * Worksheet courses practice from their saved plan; a full course practices
 * its own redesigned unit (D-15). Both are derived from the catalog.
 */
export function generateStaticParams() {
  return courses.filter(({ id }) => practicePart(id, "zh")).map(({ id }) => ({ courseId: id }));
}

type Props = PageProps<"/[locale]/courses/[courseId]/practice">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, courseId } = await params;
  const { common, practice } = getMessages(locale);
  const m = practicePart(courseId, locale)?.kind === "course" ? practice.course : practice;
  return pageMetadata({
    locale,
    path: `/courses/${courseId}/practice`,
    siteName: common.siteName,
    title: m.title,
    description: m.intro,
    noIndex: true,
  });
}

export default async function PracticePage({ params }: Props) {
  const { locale, courseId } = await params;
  const part = practicePart(courseId, locale);
  if (!part) notFound();
  const { practice: m, common, worksheet, course } = getMessages(locale);
  return (
    <div className="page">
      <div className="stack">
        <p className="small">
          <Link href={`/${locale}/courses/${courseId}`}>{m.back}</Link>
        </p>
        <PageIntro title={part.kind === "course" ? m.course.title : m.title} intro={part.kind === "course" ? m.course.intro : m.intro} />
      </div>
      {part.kind === "course" ? (
        <CoursePractice
          locale={part.locale}
          courseId={part.courseId}
          units={part.units}
          pieceTitles={course.capstone.pieces}
          messages={m}
          planned={common.status.planned}
          cannotSaveText={worksheet.cannotSave}
        />
      ) : (
        <Practice
          part={part}
          messages={m}
          planned={common.status.planned}
          resume={worksheet.resume}
          cannotSaveText={worksheet.cannotSave}
        />
      )}
    </div>
  );
}
