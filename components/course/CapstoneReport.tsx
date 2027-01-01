"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { useRef, useState, useSyncExternalStore } from "react";
import { read, subscribe, write } from "@/lib/browser-store";
import {
  backupConflicts,
  buildCapstone,
  capstoneMarkdown,
  makeBackup,
  parseBackup,
} from "@/lib/course/capstone";
import { CONTENT_VERSION } from "@/lib/course/content-version";
import { progressKey, storedProgress, type Progress } from "@/lib/course/progress";
import { unitHref } from "@/lib/course/routes";
import { download } from "@/lib/download";
import type { Messages } from "@/lib/i18n";

type Props = {
  courseId: string;
  locale: string;
  /** Bare module ids; the pieces are gathered from saved writing alone (FIX-21). */
  unitIds: readonly string[];
  messages: Messages["course"]["capstone"];
};

/** The ten capstone pieces gathered from every module, with export and backup. */
export function CapstoneReport({ courseId, locale, unitIds, messages: m }: Props) {
  const [note, setNote] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const raw = useSyncExternalStore(
    subscribe,
    () => unitIds.map((id) => read(progressKey(courseId, id)) ?? "").join("\n"),
    () => "",
  );
  void raw;
  const byUnit: Record<string, Progress> = {};
  for (const id of unitIds) {
    byUnit[id] = storedProgress(read(progressKey(courseId, id)));
  }
  const pieces = buildCapstone(byUnit);

  function restore(file: File) {
    void file.text().then((text) => {
      const backup = parseBackup(text);
      if (!backup) {
        setNote(m.restoreBad);
        return;
      }
      if (backupConflicts(byUnit, backup).length > 0 && !window.confirm(m.restoreConflict)) return;
      for (const id of unitIds) {
        const saved = backup.units[id];
        if (saved) write(progressKey(courseId, id), JSON.stringify(saved));
      }
      setNote(m.restored);
    });
  }

  return (
    <section className="stack prose">
      <h3>{m.title}</h3>
      <p>{m.note}</p>
      <ol className="stack">
        {pieces.map((piece) => (
          <li key={piece.id}>
            <strong>{m.pieces[piece.id as keyof typeof m.pieces]}</strong>
            {" · "}
            {piece.status === "missing" ? m.missing : m.draft}
            {" · "}
            {m.from} {piece.from.map((id) => id.toUpperCase()).join(punct(locale).join)}{" "}
            <Link href={unitHref(locale, courseId, piece.from[0])} aria-label={`${m.edit}${punct(locale).colon}${m.pieces[piece.id as keyof typeof m.pieces]}`}>{m.edit}</Link>
            {piece.text && <p style={{ whiteSpace: "pre-wrap" }}>{piece.text}</p>}
          </li>
        ))}
      </ol>
      <p className="action-row">
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            download(`${m.fileName}.md`, "text/markdown", `# ${m.title}\n\n${capstoneMarkdown(pieces, m.pieces, m.missing)}\n`)
          }
        >
          {m.download}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            download(`${m.fileName}-backup.json`, "application/json", JSON.stringify(makeBackup(byUnit, CONTENT_VERSION), null, 2))
          }
        >
          {m.backup}
        </button>
        {/* A real button, so keyboard focus lands on a visible control
            with the global :focus-visible ring. The old label wrapped a
            `hidden` input, which keyboard users could not reach at all;
            the input stays out of the tab order and accessibility tree,
            as in BackupMenu. */}
        <button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>
          {m.restore}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="visually-hidden"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) restore(file);
          }}
        />
      </p>
      {note && <p role="status">{note}</p>}
    </section>
  );
}
