"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { usePathname } from "next/navigation";
import type { Messages } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { breadcrumbs } from "@/lib/navigation";
import styles from "./Navigation.module.css";

export function Breadcrumbs({ locale, messages }: { locale: Locale; messages: Messages["navigation"] }) {
  const pathname = usePathname();
  const crumbs = breadcrumbs(pathname, locale, messages.crumbs);
  if (crumbs.length === 0) return null;
  return (
    <nav aria-label={messages.breadcrumbLabel} className={`${styles.crumbs} site-breadcrumb`}>
      <ol>
        {crumbs.map((crumb) => (
          <li key={crumb.href}>
            {crumb.current ? (
              <span aria-current="page">
                <span className={styles.currentMark} aria-hidden="true">▸ </span>
                {crumb.label}
                <span className="visually-hidden">{punct(locale).open}{messages.currentHere}{punct(locale).close}</span>
              </span>
            ) : (
              <Link href={crumb.href}>{crumb.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
