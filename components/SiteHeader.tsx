"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Messages } from "@/lib/i18n";
import { htmlLang, switchLocalePath, type Locale } from "@/lib/locale";
import styles from "./SiteHeader.module.css";

const areas = ["home", "academy", "studio", "portfolio", "library", "community", "about"] as const;

/** Each language is named in itself, so readers can find their own. */
const other = {
  zh: { locale: "en", name: "English" },
  en: { locale: "zh", name: "中文" },
} as const;

type Props = {
  locale: Locale;
  messages: Pick<Messages["common"], "siteName" | "navLabel" | "nav">;
};

export function SiteHeader({ locale, messages }: Props) {
  const pathname = usePathname();
  const target = other[locale];
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${locale}`} className={styles.brand} translate="no">
          {messages.siteName}
        </Link>
        <Link
          href={switchLocalePath(pathname, target.locale)}
          hrefLang={htmlLang[target.locale]}
          lang={htmlLang[target.locale]}
          className={styles.language}
        >
          {target.name}
        </Link>
        <nav aria-label={messages.navLabel} className={styles.nav}>
          <ul>
            {areas.map((area) => {
              const href = area === "home" ? `/${locale}` : `/${locale}/${area}`;
              return (
                <li key={area}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined}>
                    {messages.nav[area]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
