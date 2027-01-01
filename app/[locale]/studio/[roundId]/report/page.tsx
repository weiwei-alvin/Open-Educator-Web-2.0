import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Report } from "@/components/experiment/Report";
import { PageIntro } from "@/components/PageIntro";
import { getRound, rounds } from "@/lib/experiment/round";
import { getMessages } from "@/lib/i18n";
import { toLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return rounds.map(({ id }) => ({ roundId: id }));
}

type Props = PageProps<"/[locale]/studio/[roundId]/report">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, roundId } = await params;
  const { common, experiment } = getMessages(locale);
  return pageMetadata({
    locale,
    path: `/studio/${roundId}/report`,
    siteName: common.siteName,
    title: experiment.report.title,
    description: experiment.report.intro,
    noIndex: true,
  });
}

export default async function ReportPage({ params }: Props) {
  const { locale: value, roundId } = await params;
  const locale = toLocale(value);
  const round = getRound(roundId, locale);
  if (!round) notFound();
  const { experiment, worksheet } = getMessages(locale);
  const m = experiment.report;
  return (
    <div className="page">
      <div className="stack">
        <p>
          <Link href={`/${locale}/studio/${round.id}`}>{m.back}</Link>
        </p>
        <PageIntro title={m.title} intro={m.intro} />
      </div>
      <Report
        locale={locale}
        roundId={round.id}
        samples={round.samples.map(({ id, subject }) => ({ id, subject }))}
        messages={m}
        cannotSaveText={worksheet.cannotSave}
      />
    </div>
  );
}
