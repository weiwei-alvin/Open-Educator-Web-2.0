import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Motion } from "@/components/Motion";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { courses } from "@/lib/course/catalog";
import { courseCrumbLabels } from "@/lib/course/routes";
import { rounds } from "@/lib/experiment/round";
import { fontVariables } from "@/lib/fonts";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, htmlLang, isLocale, locales } from "@/lib/locale";
import { siteUrl } from "@/lib/seo";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#fbfcfa" };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { siteName, siteDescription } = getMessages((await params).locale).common;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: siteName, template: `%s | ${siteName}` },
    description: siteDescription,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [{ url: "/logo/oew.svg", type: "image/svg+xml" }],
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale: segment } = await params;
  const locale = isLocale(segment) ? segment : defaultLocale;
  const { common, navigation } = getMessages(locale);
  return (
    <html lang={htmlLang[locale]} className={fontVariables}>
      <body>
        <a className="skip-link" href="#main">
          {common.skipToContent}
        </a>
        <SiteHeader
          locale={locale}
          messages={{ siteName: common.siteName, navLabel: common.navLabel, menuButton: common.menuButton, nav: common.nav, pending: common.pending, backup: common.backup, currentHere: navigation.currentHere }}
          rounds={rounds.map(({ id, startsOn }) => ({ id, startsOn }))}
        />
        <Suspense fallback={null}><Motion /></Suspense>
        <main id="main" tabIndex={-1}>
          <Breadcrumbs
            locale={locale}
            messages={navigation}
            courseLabels={courseCrumbLabels(courses, locale)}
          />
          {children}
        </main>
        <SiteFooter messages={common} locale={locale} />
      </body>
    </html>
  );
}
