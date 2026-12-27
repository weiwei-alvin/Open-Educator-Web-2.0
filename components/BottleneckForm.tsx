"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type SubmitEvent } from "react";
import type { Messages } from "@/lib/i18n";
import { setDraft } from "@/lib/micro-course/draft";
import styles from "./BottleneckForm.module.css";

type Props = { messages: Messages["home"]["bottleneck"]; href: string };

/**
 * Door two. Takes the text to the micro-course page in memory; nothing is sent or stored here.
 * The textarea has no `name`, so even a submit before hydration sends no content.
 */
export function BottleneckForm({ messages, href }: Props) {
  const router = useRouter();
  const field = useRef<HTMLTextAreaElement>(null);
  const [notice, setNotice] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = field.current?.value.trim();
    if (text) {
      setDraft(text);
      router.push(href);
    } else {
      setNotice(messages.empty);
      field.current?.focus();
    }
  }

  return (
    <form className={styles.form} action={href} onSubmit={handleSubmit}>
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
