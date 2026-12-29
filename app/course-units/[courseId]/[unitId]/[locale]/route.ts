import { courses } from "@/lib/course/catalog";
import { localizedUnit, unitContentParams } from "@/lib/course/routes";
import { isLocale, locales } from "@/lib/locale";

/**
 * One unit's full content as JSON, loaded on demand by the player
 * (FIX-21, generalized to every catalog course in FIX-25). Unit pages
 * send only the first section in their HTML/RSC; the rest arrives
 * through here, prerendered per unit and language so it is a static
 * file on the CDN, not a server computation.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return unitContentParams(courses, locales);
}

type Props = { params: Promise<{ courseId: string; unitId: string; locale: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { courseId, unitId, locale } = await params;
  const course = courses.find(({ id }) => id === courseId);
  const unit = isLocale(locale) ? localizedUnit(course, unitId, locale) : undefined;
  if (!unit) return new Response("Not found", { status: 404 });
  return Response.json(unit, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
