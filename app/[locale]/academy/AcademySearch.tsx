"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  searchAcademy,
  type SearchEntry,
  type SearchKind,
  type SearchKindFilter,
} from "@/lib/academy/search";
import styles from "./academy.module.css";

export type AcademySearchCopy = {
  label: string;
  placeholder: string;
  hint: string;
  results: string;
  empty: string;
  clear: string;
  kinds: Record<SearchKindFilter, string>;
};

const KIND_FILTERS: SearchKindFilter[] = ["all", "course", "discipline", "path", "planned"];

/**
 * Search-engine interface for the Academy (user ruling 2027-01-01): one
 * search box over courses, disciplines and paths, one results list, no
 * subject-track classification. Type filters only narrow by result kind.
 */
export function AcademySearch({
  entries,
  copy,
}: {
  entries: SearchEntry[];
  copy: AcademySearchCopy;
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<SearchKindFilter>("all");

  const results = useMemo(() => {
    const found = searchAcademy(entries, query, kind);
    // Default view (nothing typed, all kinds): open courses, paths and
    // disciplines. Planned courses join once the teacher searches or
    // picks the planned filter, so the first screen stays readable.
    if (!query.trim() && kind === "all") {
      return found.filter((entry) => entry.kind !== "planned");
    }
    return found;
  }, [entries, query, kind]);

  return (
    <section className={styles.search} aria-label={copy.label}>
      <label className={styles.searchLabel} htmlFor="academy-search">
        {copy.label}
      </label>
      <div className={styles.searchBox}>
        <input
          id="academy-search"
          type="search"
          value={query}
          placeholder={copy.placeholder}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
        {query && (
          <button type="button" className={styles.searchClear} onClick={() => setQuery("")}>
            {copy.clear}
          </button>
        )}
      </div>
      <p className={styles.searchHint}>{copy.hint}</p>
      <div className={styles.searchKinds} role="group" aria-label={copy.label}>
        {KIND_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={kind === item}
            className={kind === item ? styles.kindCurrent : styles.kind}
            onClick={() => setKind(item)}
          >
            {copy.kinds[item]}
          </button>
        ))}
      </div>
      <p className={styles.searchCount} role="status">
        {copy.results.replace("{count}", String(results.length))}
      </p>
      {results.length === 0 ? (
        <p className={styles.emptyDomain}>{copy.empty}</p>
      ) : (
        <ol className={styles.results}>
          {results.map((entry) => (
            <li key={`${entry.kind}-${entry.id}`} className={styles.result}>
              <span className={styles.resultKind}>{copy.kinds[entry.kind as SearchKind]}</span>
              <div className={styles.resultBody}>
                <Link className={styles.resultTitle} href={entry.href}>
                  {entry.title}
                </Link>
                <p className={styles.resultSubtitle}>{entry.subtitle}</p>
              </div>
              <span className={styles.resultStatus}>{entry.status}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
