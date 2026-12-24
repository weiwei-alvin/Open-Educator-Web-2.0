import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import { getMessages } from "@/lib/i18n";
import { defaultLocale, htmlLang, locales } from "@/lib/locale";
import "./globals.css";

export const metadata: Metadata = {
  title: getMessages(defaultLocale).common.notFound.title,
};

/** The URL may have no usable locale, so this page speaks both languages. */
export default function GlobalNotFound() {
  return (
    <html lang={htmlLang[defaultLocale]} className={fontVariables}>
      <body>
        <main className="page">
          {locales.map((locale) => {
            const { notFound } = getMessages(locale).common;
            const Heading = locale === defaultLocale ? "h1" : "h2";
            return (
              <section key={locale} lang={htmlLang[locale]} className="stack prose">
                <Heading>{notFound.title}</Heading>
                <p>{notFound.body}</p>
                <p>
                  <Link href={`/${locale}`}>{notFound.backHome}</Link>
                </p>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
