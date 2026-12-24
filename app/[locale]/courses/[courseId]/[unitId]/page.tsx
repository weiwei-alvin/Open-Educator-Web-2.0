import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnitPlayer } from "@/components/course/UnitPlayer";
import { StatusTag } from "@/components/StatusTag";
import { courses, getCourse } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";

export const dynamicParams = false;

/** Only open units get a page; the others return 404 instead of an empty shell. */
export function generateStaticParams() {
  return courses.flatMap(({ id, units }) =>
    units
      .filter((unit) => unit.status === "open")
      .map((unit) => ({ courseId: id, unitId: unit.id })),
  );
}

type Props = PageProps<"/[locale]/courses/[courseId]/[unitId]">;

async function load(params: Props["params"]) {
  const { locale, courseId, unitId } = await params;
  const course = getCourse(courseId, locale);
  const unit = course?.units.find(({ id, status }) => id === unitId && status === "open");
  return { locale, course, unit };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await load(params)).unit?.title };
}

export default async function UnitPage({ params }: Props) {
  const { locale, course, unit } = await load(params);
  if (!course || !unit) notFound();
  const { course: m } = getMessages(locale);

  return (
    <div className="page">
      <header className="stack">
        <p className="small">
          <Link href={`/${locale}/courses/${course.id}`}>{m.backToCourse}</Link>
        </p>
        <h1>{unit.title}</h1>
        <p>
          <StatusTag>{m.reviewStatus[course.reviewStatus]}</StatusTag>
        </p>
      </header>
      <UnitPlayer courseId={course.id} unit={unit} messages={m} />
    </div>
  );
}
