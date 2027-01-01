import type { Metadata } from "next";
import { AccountSync } from "@/components/account/AccountSync";
import { PageIntro } from "@/components/PageIntro";
import { getMessages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/account">): Promise<Metadata> {
  const { locale } = await params;
  const { common, account: m } = getMessages(locale);
  return pageMetadata({ locale, path: "/account", siteName: common.siteName, title: m.title, description: m.intro, noIndex: true });
}

export default async function AccountPage({ params }: PageProps<"/[locale]/account">) {
  const { locale } = await params;
  const { account: m } = getMessages(locale);
  return (
    <div className="page">
      <div className="stack">
        <PageIntro title={m.title} intro={m.intro} />
        <AccountSync locale={locale} messages={m} />
      </div>
    </div>
  );
}
