import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse } from "@/lib/course/catalog";
import { getMessages } from "@/lib/i18n";
import { isLocale } from "@/lib/locale";
import { getStory } from "@/lib/story/catalog";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/[locale]/micro-course/story">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { common, microCourse } = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/micro-course/story",
    siteName: common.siteName,
    title: microCourse.story.title,
    description: microCourse.intro,
  });
}

/** One approved account, word for word. Without one this page does not exist and nothing links to it. */
export default async function StoryPage({ params }: Props) {
  const { locale } = await params;
  const story = isLocale(locale) ? getStory(locale) : undefined;
  const course = getCourse("teaching-present-perfect", locale);
  const unit = course?.units.find(({ id }) => id === "unit-1");
  if (!story || !course || !unit) notFound();
  const { microCourse } = getMessages(locale);
  const m = microCourse.story;
  return (
    <div className="page">
      <p className="small">
        <Link href={`/${locale}/micro-course`}>{microCourse.backToFlow}</Link>
      </p>
      <article className="stack prose">
        <h1>{story.title}</h1>
        <p className="muted">
          {story.name}
          {m.nameEnd} {m.relations[story.relation]}
        </p>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="muted small">{story.source}</p>
      </article>
      <p>
        <Link href={`/${locale}/courses/${course.id}/${unit.id}`}>{m.next.replace("{unit}", unit.title)}</Link>
      </p>
    </div>
  );
}
