import type { Metadata } from "next";
import { MyLearning } from "@/components/learning/MyLearning";
import { PageIntro } from "@/components/PageIntro";
import { courses, firstCoursePart, flagshipCourse, getCourse } from "@/lib/course/catalog";
import { rounds } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/pathway">): Promise<Metadata> {
  const { locale } = await params;
  const { common, learning: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/pathway", siteName: common.siteName, title: m.title, description: m.intro, noIndex: true });
}

export default async function PathwayPage({ params }: PageProps<"/[locale]/pathway">) {
  const { locale } = await params;
  const { learning: m, common, practice, experiment, home } = getMessages(locale);
  const course = getCourse(courses[0].id, locale);
  const part = firstCoursePart(locale);
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <p className="muted small prose">{m.privacy}</p>
      </div>
      {course && part && (
        <MyLearning
          locale={part.locale}
          course={course}
          flagship={flagshipCourse(locale)}
          block={part.block}
          sheetUnitId={part.sheetUnitId}
          rounds={rounds.map(({ id, startsOn }) => ({ id, startsOn }))}
          messages={m}
          states={practice.states.names}
          levels={{ observe: experiment.ways.observe.name, try: experiment.ways.try.name, full: experiment.ways.full.name }}
          topic={home.experiment.topic}
          planned={common.status.planned}
        />
      )}
    </div>
  );
}
