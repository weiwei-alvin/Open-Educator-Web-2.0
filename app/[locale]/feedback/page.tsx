import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback/FeedbackForm";
import { PageIntro } from "@/components/PageIntro";
import { getMessages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/feedback">): Promise<Metadata> {
  const { locale } = await params;
  const { common, feedback: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/feedback", siteName: common.siteName, title: m.title, description: m.intro });
}

export default async function FeedbackPage({ params }: PageProps<"/[locale]/feedback">) {
  const { locale } = await params;
  const m = getMessages(locale).feedback;
  return (
    <div className="page">
      <PageIntro title={m.title} intro={m.intro} />
      <FeedbackForm messages={m} locale={locale} />
    </div>
  );
}
