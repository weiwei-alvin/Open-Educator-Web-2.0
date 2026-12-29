"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { usePathname } from "next/navigation";
import type { Messages } from "@/lib/i18n";
import { pendingReports, type Round } from "@/lib/learning/engine";
import { htmlLang, switchLocalePath, type Locale } from "@/lib/locale";
import { currentArea } from "@/lib/navigation";
import { useLocalToday, useToday } from "./experiment/useToday";
import { BackupMenu } from "./BackupMenu";
import { usePortfolio } from "./portfolio/usePortfolio";
import styles from "./SiteHeader.module.css";

const areas = ["home", "pathway", "academy", "studio", "portfolio", "library", "community", "about", "help"] as const;

/** Each language is named in itself, so readers can find their own. */
const other = {
  zh: { locale: "en", name: "English" },
  en: { locale: "zh", name: "中文" },
} as const;

type Props = {
  locale: Locale;
  messages: Pick<Messages["common"], "siteName" | "navLabel" | "nav" | "pending" | "backup"> & { currentHere: string };
  rounds: Round[];
};

export function SiteHeader({ locale, messages, rounds }: Props) {
  const pathname = usePathname();
  const target = other[locale];
  const { portfolio } = usePortfolio();
  const today = useLocalToday();
  const roundToday = useToday();
  const here = currentArea(pathname, locale);
  const due = today && roundToday ? pendingReports({ portfolio, rounds, today, roundToday }).filter((item) => item.due).length : 0;
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${locale}`} className={styles.brand} translate="no">
          {/* eslint-disable-next-line @next/next/no-img-element -- static brand mark from the icon pack */}
          <img src="/logo/oew.svg" width={40} height={40} alt="" className={styles.logo} />
          {messages.siteName}
        </Link>
        <BackupMenu messages={messages.backup} />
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
              const isHere = here === area;
              return (
                <li key={area}>
                  <Link href={href} aria-current={isHere ? "page" : undefined} data-tour={area === "help" || area === "pathway" ? area : undefined}>
                    {isHere && <span aria-hidden="true">▸ </span>}
                    {messages.nav[area]}
                    {isHere && <span className="visually-hidden">{punct(locale).open}{messages.currentHere}{punct(locale).close}</span>}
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
