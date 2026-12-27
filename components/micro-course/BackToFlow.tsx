"use client";

import Link from "next/link";
import { usePortfolio } from "@/components/portfolio/usePortfolio";
import { currentRecord } from "@/lib/portfolio/record";

/** At the end of a unit, for teachers who came from the micro-course. */
export function BackToFlow({ href, label }: { href: string; label: string }) {
  const { portfolio } = usePortfolio();
  if (!currentRecord(portfolio)?.hypotheses.length) return null;
  return (
    <p>
      <Link href={href}>{label}</Link>
    </p>
  );
}
