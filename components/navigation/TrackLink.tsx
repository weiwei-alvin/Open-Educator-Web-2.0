"use client";

import { Suspense, type ComponentProps } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { withTrackQuery } from "@/lib/course/routes";

type TrackLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

function TrackLinkInner({ href, ...rest }: TrackLinkProps) {
  const track = useSearchParams().get("track");
  return <Link href={withTrackQuery(href, track)} {...rest} />;
}

/** Preserves validated ?track= across static course, syllabus, and unit links without dropping SSG markup. */
export function TrackLink({ href, ...rest }: TrackLinkProps) {
  return (
    <Suspense fallback={<Link href={href} {...rest} />}>
      <TrackLinkInner href={href} {...rest} />
    </Suspense>
  );
}
