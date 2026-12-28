import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback/FeedbackForm";
import { PageIntro } from "@/components/PageIntro";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/feedback">): Promise<Metadata> {
  return { title: getMessages((await params).locale).feedback.title };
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
