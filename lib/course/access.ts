/**
 * Development-period open access (戴良維裁示 2026-12-29): while the course is
 * being built and reviewed, teachers can move to the next section, finish a
 * unit, and open the next module without answering everything first, so the
 * whole course can be walked through for acceptance. Answers and progress
 * are still recorded exactly as before; only the gating is lifted.
 *
 * Open by default. To restore gating for the formal release, set the
 * environment variable NEXT_PUBLIC_OEW_OPEN_ACCESS=0 (or "false") and
 * redeploy. No code change is needed, and the gating logic stays in place.
 */
export function openAccessFrom(value: string | undefined): boolean {
  const normalized = value?.trim().toLowerCase();
  return normalized !== "0" && normalized !== "false";
}

export const openAccess: boolean = openAccessFrom(process.env.NEXT_PUBLIC_OEW_OPEN_ACCESS);
