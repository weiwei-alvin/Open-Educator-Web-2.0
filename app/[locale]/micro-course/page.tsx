import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MicroCourseFlow } from "@/components/micro-course/MicroCourseFlow";
import { ContextHint } from "@/components/navigation/ContextHint";
import { PageIntro } from "@/components/PageIntro";
import { optionTree, type OptionTree } from "@/content/option-tree";
import { callerOrigin } from "@/lib/caller-origin";
import { getCourse } from "@/lib/course/catalog";
import { localize } from "@/lib/course/localize";
import { getMessages } from "@/lib/i18n";
import { isLocale } from "@/lib/locale";
import { getStory } from "@/lib/story/catalog";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/micro-course">): Promise<Metadata> {
  const { locale } = await params;
  const { common, microCourse: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/micro-course", siteName: common.siteName, title: m.title, description: m.intro });
}

export default async function MicroCoursePage({ params }: PageProps<"/[locale]/micro-course">) {
  const { locale } = await params;
  const { common, microCourse: m, navigation } = getMessages(locale);
  const language = isLocale(locale) ? locale : "zh";
  const course = getCourse("teaching-present-perfect", locale);
  const unit = course?.units.find(({ id }) => id === "unit-1");
  if (!course || !unit) notFound();
  return (
    <div className="page">
      {/* Lets other sites and the official check find the public agent network from this page. */}
      <link rel="agent-manifest" href="/agent-manifest.json" />
      <link rel="stylesheet" href="/agent/chat.css" precedence="default" />
      <PageIntro title={m.title} intro={m.intro} />
      <ContextHint purpose={navigation.hints.microCourse.purpose} next={navigation.hints.microCourse.next} />
      <MicroCourseFlow
        language={language}
        messages={m}
        comingSoon={common.status.comingSoon}
        tree={localize<OptionTree<string>>(optionTree, language)}
        courseId={course.id}
        unit={unit}
        callerOrigin={callerOrigin}
        hasStory={getStory(language) !== undefined}
      />
    </div>
  );
}
