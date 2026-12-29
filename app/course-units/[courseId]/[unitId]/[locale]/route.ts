import { backwardDesignCourse, moduleUnit } from "@/lib/course/modules";
import { locales } from "@/lib/locale";

/**
 * One module's full content as JSON, loaded on demand by the player
 * (FIX-21). Module pages send only the first section in their HTML/RSC;
 * the rest arrives through here, prerendered per module and language so
 * it is a static file on the CDN, not a server computation.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return backwardDesignCourse.units
    .filter((unit) => unit.status === "open")
    .flatMap((unit) =>
      locales.map((locale) => ({
        courseId: backwardDesignCourse.id,
        unitId: unit.id,
        locale,
      })),
    );
}

type Props = { params: Promise<{ courseId: string; unitId: string; locale: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { courseId, unitId, locale } = await params;
  const unit = courseId === backwardDesignCourse.id ? moduleUnit(unitId, locale) : undefined;
  if (!unit) return new Response("Not found", { status: 404 });
  return Response.json(unit, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
