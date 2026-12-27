"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Messages } from "@/lib/i18n";
import { pendingReports, type Round } from "@/lib/learning/engine";
import { htmlLang, switchLocalePath, type Locale } from "@/lib/locale";
import { useLocalToday, useToday } from "./experiment/useToday";
import { usePortfolio } from "./portfolio/usePortfolio";
import styles from "./SiteHeader.module.css";

const areas = ["home", "pathway", "academy", "studio", "portfolio", "library", "community", "about"] as const;

/** Each language is named in itself, so readers can find their own. */
const other = {
  zh: { locale: "en", name: "English" },
  en: { locale: "zh", name: "中文" },
} as const;

type Props = {
  locale: Locale;
  messages: Pick<Messages["common"], "siteName" | "navLabel" | "nav" | "pending">;
  rounds: Round[];
};

export function SiteHeader({ locale, messages, rounds }: Props) {
  const pathname = usePathname();
  const target = other[locale];
  const { portfolio } = usePortfolio();
  const today = useLocalToday();
  const roundToday = useToday();
  const due = today && roundToday ? pendingReports({ portfolio, rounds, today, roundToday }).filter((item) => item.due).length : 0;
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
                    {area === "pathway" && due > 0 && (
                      <>
                        <span className={styles.due} aria-hidden="true">
                          {due}
                        </span>
                        <span className="visually-hidden">{messages.pending.replace("{n}", String(due))}</span>
                      </>
                    )}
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
