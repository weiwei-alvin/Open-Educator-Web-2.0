/**
 * Navigation destinations and guidance state (NAV-01..05, spec 2026-12-28).
 * Guidance progress lives under its own key and never touches learning
 * progress: dismissing or replaying a tour cannot change course state.
 */

export const GUIDANCE_KEY = "oew:guidance:v1";

export type GuidanceStatus = "not_started" | "in_progress" | "completed" | "dismissed";
/** Welcome tasks and the spotlight tour track separately: finishing or
 * skipping one never hides or replays the other. */
export type GuidanceState = { status: GuidanceStatus; step: number; tour: GuidanceStatus };

export const initialGuidance: GuidanceState = { status: "not_started", step: 0, tour: "not_started" };

export function parseGuidance(raw: string | null): GuidanceState {
  if (!raw) return initialGuidance;
  try {
    const data = JSON.parse(raw) as Partial<GuidanceState>;
    const statuses: GuidanceStatus[] = ["not_started", "in_progress", "completed", "dismissed"];
    if (!statuses.includes(data.status as GuidanceStatus)) return initialGuidance;
    const step = Number.isInteger(data.step) && (data.step as number) >= 0 ? (data.step as number) : 0;
    const tour = statuses.includes(data.tour as GuidanceStatus)
      ? (data.tour as GuidanceStatus)
      : "not_started";
    return { status: data.status as GuidanceStatus, step, tour };
  } catch {
    return initialGuidance;
  }
}

export const serializeGuidance = (state: GuidanceState) => JSON.stringify(state);

/** Spotlight tour anchors, in step order. Missing anchors are skipped. */
export const TOUR_ANCHORS = ["doors", "first-course", "academy", "help", "pathway"] as const;

/** The tour never auto-starts (FIX-17). It opens only on an explicit request:
 * the help-centre replay marks it in_progress, and that request opens it once. */
export const shouldAutoStartTour = (state: GuidanceState) => state.tour === "in_progress";

/** The welcome guide shows until dismissed or completed; replay resets it. */
export const shouldShowWelcome = (state: GuidanceState) =>
  state.status === "not_started" || state.status === "in_progress";

/** Real, available destinations only. No placeholder entries. */
export const destinations = [
  { id: "home", path: "" },
  { id: "pathway", path: "/pathway" },
  { id: "academy", path: "/academy" },
  { id: "studio", path: "/studio" },
  { id: "portfolio", path: "/portfolio" },
  { id: "library", path: "/library" },
  { id: "community", path: "/community" },
  { id: "about", path: "/about" },
  { id: "help", path: "/help" },
  { id: "micro-course", path: "/micro-course" },
  { id: "feedback", path: "/feedback" },
] as const;

export type AreaId = (typeof destinations)[number]["id"];

/** Which top-level area a pathname belongs to, including nested pages. */
export function currentArea(pathname: string, locale: string): AreaId {
  const rest = pathname.replace(new RegExp(`^/${locale}`), "").replace(/^\//, "");
  const [first] = rest.split("/");
  if (!first) return "home";
  if (first === "courses") return "academy";
  if (first === "micro-course") return "pathway";
  const match = destinations.find((d) => d.id === first);
  return match ? match.id : "home";
}

export type Crumb = { href: string; label: string; current: boolean };

/**
 * Breadcrumbs for multi-level pages. Unknown segments (ids) use the
 * generic label supplied by the caller so ids never leak as copy.
 */
export function breadcrumbs(
  pathname: string,
  locale: string,
  labels: Record<string, string>,
): Crumb[] {
  const rest = pathname.replace(new RegExp(`^/${locale}`), "").replace(/^\//, "");
  const segments = rest ? rest.split("/").filter(Boolean) : [];
  if (segments.length < 2) return [];
  const crumbs: Crumb[] = [{ href: `/${locale}`, label: labels.home ?? "Home", current: false }];
  let href = `/${locale}`;
  segments.forEach((segment, index) => {
    href += `/${segment}`;
    const known = labels[segment];
    // Course and unit ids: name the level, not the raw id.
    const fallback =
      segments[0] === "courses" && index === 1
        ? labels.course
        : segments[0] === "courses" && index === 2
          ? labels.unit
          : segments[0] === "studio" && index >= 1
            ? labels.round
            : segment;
    crumbs.push({
      // There is no /courses index page; the "courses" level lives in the Academy.
      href: segment === "courses" && index === 0 ? `/${locale}/academy` : href,
      label: known ?? fallback ?? segment,
      current: index === segments.length - 1,
    });
  });
  return crumbs;
}
