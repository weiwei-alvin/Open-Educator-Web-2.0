"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  searchAcademy,
  type SearchEntry,
  type SearchKind,
  type SearchKindFilter,
} from "@/lib/academy/search";
import { withTrackQuery } from "@/lib/course/routes";
import styles from "./academy.module.css";

export type AcademySearchCopy = {
  label: string;
  placeholder: string;
  hint: string;
  results: string;
  empty: string;
  clear: string;
  examplesLabel: string;
  examples: string[];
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
  const track = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("track"),
    () => null,
  );
  const [text, setText] = useState("");
  const [kind, setKind] = useState<SearchKindFilter>("all");
  const composing = useRef(false);

  // While searching, hide the browse sections below so typing visibly
  // changes the whole page, not just this list (2027-01-01 user report:
  // search "did not work" because the page below never changed).
  useEffect(() => {
    const browse = document.getElementById("academy-browse");
    if (browse) browse.hidden = Boolean(query.trim());
  }, [query]);

  const [announced, setAnnounced] = useState<{ turn: number; text: string }>({ turn: 0, text: "" });
  const firstCount = useRef(true);

  const results = useMemo(() => {
    const found = searchAcademy(entries, query, kind);
    // Default view (nothing typed, all kinds): available courses, paths and
    // disciplines. Planned courses join once the teacher searches or
    // picks the planned filter, so the first screen stays readable.
    if (!query.trim() && kind === "all") {
      return found.filter((entry) => entry.kind !== "planned");
    }
    return found;
  }, [entries, query, kind]);

  // Announce the result count once typing pauses, not on every keystroke
  // (D-22). The first render is skipped: nothing changed yet.
  useEffect(() => {
    if (firstCount.current) {
      firstCount.current = false;
      return;
    }
    const timer = setTimeout(
      () =>
        setAnnounced((prev) => ({
          turn: prev.turn + 1,
          text: copy.results.replace("{count}", String(results.length)),
        })),
      600,
    );
    return () => clearTimeout(timer);
  }, [results.length, query, kind, copy.results]);

  return (
    <section className={styles.search} aria-label={copy.label}>
      <label className={styles.searchLabel} htmlFor="academy-search">
        {copy.label}
      </label>
      <div className={styles.searchBox}>
        <input
          id="academy-search"
          type="search"
          value={text}
          placeholder={copy.placeholder}
          onCompositionStart={() => {
            composing.current = true;
          }}
          onCompositionEnd={(event) => {
            composing.current = false;
            setText(event.currentTarget.value);
            setQuery(event.currentTarget.value);
          }}
          onChange={(event) => {
            setText(event.target.value);
            // Do not fight the IME while composing Chinese characters.
            if (!composing.current) setQuery(event.target.value);
          }}
          autoComplete="off"
        />
        {text && (
          <button type="button" className={styles.searchClear} onClick={() => { setText(""); setQuery(""); }}>
            {copy.clear}
          </button>
        )}
      </div>
      <p className={styles.searchHint}>{copy.hint}</p>
      <div className={styles.searchKinds}>
        <span className={styles.searchHint}>{copy.examplesLabel}</span>
        {copy.examples.map((example) => (
          <button
            key={example}
            type="button"
            className={styles.kind}
            onClick={() => { setText(example); setQuery(example); }}
          >
            {example}
          </button>
        ))}
      </div>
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
      <p className={styles.searchCount}>
        {copy.results.replace("{count}", String(results.length))}
      </p>
      <p className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        <span key={announced.turn}>{announced.text}</span>
      </p>
      {results.length === 0 ? (
        <p className={styles.emptyDomain}>{copy.empty}</p>
      ) : (
        <ol className={styles.results}>
          {results.map((entry) => (
            <li key={`${entry.kind}-${entry.id}`} className={styles.result}>
              <span className={styles.resultKind}>{copy.kinds[entry.kind as SearchKind]}</span>
              <div className={styles.resultBody}>
                <Link className={styles.resultTitle} href={withTrackQuery(entry.href, track)}>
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
