import type { Metadata } from "next";
import { MicroCourseChat } from "@/components/MicroCourseChat";
import { PageIntro } from "@/components/PageIntro";
import { getMessages } from "@/lib/i18n";
import { isLocale } from "@/lib/locale";

export async function generateMetadata({ params }: PageProps<"/[locale]/micro-course">): Promise<Metadata> {
  return { title: getMessages((await params).locale).microCourse.title };
}

export default async function MicroCoursePage({ params }: PageProps<"/[locale]/micro-course">) {
  const { locale } = await params;
  const { microCourse: m } = getMessages(locale);
  const language = isLocale(locale) ? locale : "zh";
  return (
    <div className="page">
      {/* Lets other sites and the official check find the public agent network from this page. */}
      <link rel="agent-manifest" href="/agent-manifest.json" />
      <link rel="stylesheet" href="/agent/chat.css" precedence="default" />
      <PageIntro title={m.title} intro={m.intro} />
      <MicroCourseChat
        language={language}
        messages={m}
        unitUrl={`/${language}/courses/teaching-present-perfect/unit-1`}
      />
    </div>
  );
}
