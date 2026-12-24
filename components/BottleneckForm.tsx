"use client";

import { useRef, useState, type SubmitEvent } from "react";
import type { Messages } from "@/lib/i18n";
import styles from "./BottleneckForm.module.css";

/**
 * Shell only: diagnosis arrives in ticket 06. Nothing typed here leaves the page.
 * The textarea has no `name`, so even a submit before hydration sends no content.
 */
export function BottleneckForm({ messages }: { messages: Messages["home"]["bottleneck"] }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const [notice, setNotice] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (field.current?.value.trim()) {
      setNotice(messages.result);
    } else {
      setNotice(messages.empty);
      field.current?.focus();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="bottleneck">{messages.label}</label>
      <textarea
        ref={field}
        id="bottleneck"
        rows={6}
        autoComplete="off"
        placeholder={messages.placeholder}
        aria-describedby="bottleneck-hint"
        onChange={() => setNotice("")}
      />
      <p id="bottleneck-hint" className={styles.hint}>
        {messages.hint}
      </p>
      <button type="submit">{messages.submit}</button>
      <p role="status" className={styles.notice}>
        {notice}
      </p>
    </form>
  );
}
