"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { academyHref } from "@/lib/course/routes";

/** Keeps a validated ?track= parameter when returning to the Academy from static course pages. */
export function BackToAcademyLink({ locale, label }: { locale: string; label: string }) {
  const track = useSearchParams().get("track");
  return <Link href={academyHref(locale, track)}>{label}</Link>;
}
