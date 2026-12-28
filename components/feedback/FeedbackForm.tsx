"use client";

import { useState, type SubmitEvent } from "react";
import type { Messages } from "@/lib/i18n";
import styles from "./FeedbackForm.module.css";

type Props = { messages: Messages["feedback"]; locale: string };
type Status = "idle" | "sending" | "done";

/**
 * Three questions, subject and contact optional, anonymous by default.
 * On failure the text stays on the page; nothing is cleared until the server confirms.
 */
export function FeedbackForm({ messages: m, locale }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = {
      unclear: String(data.get("unclear") ?? ""),
      unnatural: String(data.get("unnatural") ?? ""),
      stay: String(data.get("stay") ?? ""),
      subject: String(data.get("subject") ?? ""),
      contact: String(data.get("contact") ?? ""),
      locale,
    };
    if (!payload.unclear.trim() && !payload.unnatural.trim() && !payload.stay.trim()) {
      setNotice(m.needOne);
      return;
    }
    setStatus("sending");
    setNotice("");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setStatus("done");
        setNotice(m.thanks);
        return;
      }
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus("idle");
      if (body?.error === "need-one") setNotice(m.needOne);
      else if (body?.error === "too-long") setNotice(m.tooLong);
      else if (response.status === 503) setNotice(m.unavailable);
      else setNotice(m.failed);
    } catch {
      setStatus("idle");
      setNotice(m.failed);
    }
  }

  if (status === "done") {
    return (
      <p role="status" className={styles.thanks}>
        {notice}
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="feedback-unclear">{m.questions.unclear}</label>
        <textarea id="feedback-unclear" name="unclear" rows={4} maxLength={2000} />
      </div>
      <div className={styles.field}>
        <label htmlFor="feedback-unnatural">{m.questions.unnatural}</label>
        <textarea id="feedback-unnatural" name="unnatural" rows={4} maxLength={2000} />
      </div>
      <div className={styles.field}>
        <label htmlFor="feedback-stay">{m.questions.stay}</label>
        <textarea id="feedback-stay" name="stay" rows={4} maxLength={2000} />
      </div>
      <div className={styles.field}>
        <label htmlFor="feedback-subject">{m.subject}</label>
        <input id="feedback-subject" name="subject" type="text" maxLength={100} autoComplete="off" />
      </div>
      <div className={styles.field}>
        <label htmlFor="feedback-contact">{m.contact}</label>
        <input
          id="feedback-contact"
          name="contact"
          type="text"
          maxLength={200}
          autoComplete="off"
          aria-describedby="feedback-contact-hint"
        />
        <p id="feedback-contact-hint" className={styles.hint}>
          {m.contactHint}
        </p>
      </div>
      <p className={styles.disclosure}>{m.disclosure}</p>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? m.sending : m.submit}
      </button>
      <p role="status" className={styles.notice}>
        {notice}
      </p>
    </form>
  );
}
