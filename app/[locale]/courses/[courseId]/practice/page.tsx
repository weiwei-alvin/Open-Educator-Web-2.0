import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { Practice } from "@/components/practice/Practice";
import { coursePart, courses } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

/** Only courses with a worksheet have something to take into the classroom. */
export function generateStaticParams() {
  return courses.filter(({ id }) => coursePart(id, "zh")).map(({ id }) => ({ courseId: id }));
}

type Props = PageProps<"/[locale]/courses/[courseId]/practice">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, courseId } = await params;
  const { common, practice: m } = getMessages(locale);
  return pageMetadata({
    locale,
    path: `/courses/${courseId}/practice`,
    siteName: common.siteName,
    title: m.title,
    description: m.intro,
  });
}

export default async function PracticePage({ params }: Props) {
  const { locale, courseId } = await params;
  const part = coursePart(courseId, locale);
  if (!part) notFound();
  const { practice: m, common, worksheet } = getMessages(locale);
  return (
    <div className="page">
      <div className="stack">
        <p className="small">
          <Link href={`/${locale}/courses/${courseId}`}>{m.back}</Link>
        </p>
        <PageIntro title={m.title} intro={m.intro} />
      </div>
      <Practice
        part={part}
        messages={m}
        planned={common.status.planned}
        resume={worksheet.resume}
        cannotSaveText={worksheet.cannotSave}
      />
    </div>
  );
}
