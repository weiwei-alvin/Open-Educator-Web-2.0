"use client";

import Link from "next/link";
import { punct } from "@/lib/punct";
import { useState, useSyncExternalStore } from "react";
import { read, subscribe, write } from "@/lib/browser-store";
import {
  backupConflicts,
  buildCapstone,
  capstoneMarkdown,
  makeBackup,
  parseBackup,
} from "@/lib/course/capstone";
import { parseProgress, progressKey, type Progress } from "@/lib/course/progress";
import type { Unit } from "@/lib/course/types";
import { download } from "@/lib/download";
import type { Messages } from "@/lib/i18n";

type Props = {
  courseId: string;
  locale: string;
  units: Unit<string>[];
  messages: Messages["course"]["capstone"];
};

/** The ten capstone pieces gathered from every module, with export and backup. */
export function CapstoneReport({ courseId, locale, units, messages: m }: Props) {
  const [note, setNote] = useState("");
  const raw = useSyncExternalStore(
    subscribe,
    () => units.map((unit) => read(progressKey(courseId, unit.id)) ?? "").join("\n"),
    () => "",
  );
  void raw;
  const byUnit: Record<string, Progress> = {};
  for (const unit of units) {
    byUnit[unit.id] = parseProgress(read(progressKey(courseId, unit.id)), unit);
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
      for (const unit of units) {
        const saved = backup.units[unit.id];
        if (saved) write(progressKey(courseId, unit.id), JSON.stringify(saved));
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
            <Link href={`/${locale}/academy/backward-design/${piece.from[0]}`}>{m.edit}</Link>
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
            download(`${m.fileName}-backup.json`, "application/json", JSON.stringify(makeBackup(byUnit), null, 2))
          }
        >
          {m.backup}
        </button>
        <label className="btn-secondary">
          {m.restore}
          <input
            type="file"
            accept="application/json"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) restore(file);
            }}
          />
        </label>
      </p>
      {note && <p role="status">{note}</p>}
    </section>
  );
}
