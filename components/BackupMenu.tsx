"use client";

import { useRef, useState } from "react";
import { makeSiteBackup, parseSiteBackup, planRestore } from "@/lib/backup";
import { exportRecords, write } from "@/lib/browser-store";
import { CONTENT_VERSION } from "@/lib/course/content-version";
import { download, fileDate } from "@/lib/download";
import type { Messages } from "@/lib/i18n";
import styles from "./BackupMenu.module.css";

/**
 * Header backup (FIX-20): export or restore everything this browser
 * remembers in two clicks. Restoring asks first whenever it would
 * overwrite different saved records; it never overwrites silently.
 */
export function BackupMenu({ messages: m }: { messages: Messages["common"]["backup"] }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function exportBackup() {
    const records = await exportRecords();
    download(`oew-backup-${fileDate()}.json`, "application/json", JSON.stringify(makeSiteBackup(records, CONTENT_VERSION), null, 2) + "\n");
    setOpen(false);
  }

  async function restore(file: File) {
    const backup = parseSiteBackup(await file.text());
    if (!backup) {
      setNote(m.bad);
      return;
    }
    const plan = planRestore(await exportRecords(), backup);
    if (plan.conflicts.length > 0 && !window.confirm(m.conflict.replace("{n}", String(plan.conflicts.length)))) {
      setNote(m.cancelled);
      return;
    }
    for (const [key, value] of [...plan.write, ...plan.conflicts]) write(key, value);
    setNote(m.restored);
    setOpen(false);
  }

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.toggle} aria-expanded={open} onClick={() => setOpen(!open)}>
        {m.menu}
      </button>
      {open && (
        <div className={styles.panel}>
          <button type="button" onClick={exportBackup}>
            {m.export}
          </button>
          <button type="button" onClick={() => fileRef.current?.click()}>
            {m.restore}
          </button>
          <p className="muted small">{m.note}</p>
        </div>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="visually-hidden"
        aria-label={m.restore}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) void restore(file);
        }}
      />
      {note && (
        <p role="status" className={styles.note}>
          {note}
        </p>
      )}
    </div>
  );
}
