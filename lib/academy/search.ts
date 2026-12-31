/**
 * Academy search (user ruling 2027-01-01): the Academy is a search
 * interface over courses, disciplines and paths in one unified list —
 * no English/Mandarin/other-subject track classification in the UI.
 * Track data stays in the registry; it just no longer sorts teachers.
 *
 * Relative imports only so both Next.js and `node --test` can load this file.
 */

export type SearchKind = "course" | "discipline" | "path" | "planned";

export type SearchEntry = {
  kind: SearchKind;
  /** Stable id: course id, discipline code, path title, or planned course id. */
  id: string;
  title: string;
  subtitle: string;
  status: string;
  href: string;
  /** Extra match text (codes, other-locale names, module titles, steps). */
  keywords: string;
};

export type SearchKindFilter = SearchKind | "all";

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

const KIND_ORDER: Record<SearchKind, number> = {
  course: 0,
  discipline: 1,
  path: 2,
  planned: 3,
};

function score(entry: SearchEntry, tokens: string[]): number {
  const title = normalize(entry.title);
  const haystack = normalize(`${entry.title} ${entry.subtitle} ${entry.keywords} ${entry.id}`);
  let total = 0;
  for (const token of tokens) {
    if (!haystack.includes(token)) return -1;
    if (title === token) total += 100;
    else if (title.startsWith(token)) total += 50;
    else if (title.includes(token)) total += 25;
    else if (normalize(entry.id) === token) total += 40;
    else total += 5;
  }
  return total;
}

/**
 * Ranked search over the unified index. Every query token must match.
 * With an empty query the caller decides the default list; this returns
 * the kind-filtered entries in kind order.
 */
export function searchAcademy(
  entries: readonly SearchEntry[],
  query: string,
  kind: SearchKindFilter = "all",
): SearchEntry[] {
  const pool = kind === "all" ? entries : entries.filter((entry) => entry.kind === kind);
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (tokens.length === 0) {
    return [...pool].sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
  }
  return pool
    .map((entry) => ({ entry, value: score(entry, tokens) }))
    .filter(({ value }) => value >= 0)
    .sort(
      (a, b) =>
        b.value - a.value || KIND_ORDER[a.entry.kind] - KIND_ORDER[b.entry.kind],
    )
    .map(({ entry }) => entry);
}
