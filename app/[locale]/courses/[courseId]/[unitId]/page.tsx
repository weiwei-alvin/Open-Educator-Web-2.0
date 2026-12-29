import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnitPlayer } from "@/components/course/UnitPlayer";
import { BackToFlow } from "@/components/micro-course/BackToFlow";
import { Worksheet } from "@/components/worksheet/Worksheet";
import { StatusTag } from "@/components/StatusTag";
import { courses, getCourse } from "@/lib/course/catalog";
import { worksheetOf } from "@/lib/course/types";
import { getMessages } from "@/lib/i18n";
import { playerMessages } from "@/lib/course/player-messages";
import { isLocale } from "@/lib/locale";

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
  const { course: m, worksheet, microCourse } = getMessages(locale);
  const block = worksheetOf(unit);
  const units = course.units.filter((item) => item.status === "open" && !worksheetOf(item));
  const back = <BackToFlow href={`/${locale}/micro-course`} label={microCourse.backToFlow} />;
  const next = course.units.slice(course.units.indexOf(unit) + 1).find(({ status }) => status === "open");

  return (
    <div className="page">
      <header className="stack">
        <p className="small">
          <Link href={`/${locale}/courses/${course.id}`}>{m.backToCourse}</Link>
        </p>
        <h1>{unit.title}</h1>
        {block && <p className="prose">{unit.summary}</p>}
        <p>
          <StatusTag>{m.reviewStatus[course.reviewStatus]}</StatusTag>
        </p>
      </header>
      {block ? (
        <>
          <Worksheet
          locale={isLocale(locale) ? locale : "zh"}
          courseId={course.id}
          units={units}
          block={block}
          closing={unit.closing}
          messages={worksheet}
        />
          {back}
        </>
      ) : (
        <UnitPlayer
          locale={locale}
          courseId={course.id}
          unit={unit}
          unitIds={units.map(({ id }) => id)}
          messages={playerMessages(m)}
          next={next && { href: `/${locale}/courses/${course.id}/${next.id}`, title: next.title }}
          afterFinish={back}
        />
      )}
    </div>
  );
}
