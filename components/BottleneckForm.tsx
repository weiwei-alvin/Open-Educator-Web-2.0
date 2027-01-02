"use client";

import Link from "next/link";
import { useState } from "react";
import { MicroCourseChat } from "@/components/micro-course/MicroCourseChat";
import { updatePortfolio } from "@/components/portfolio/usePortfolio";
import type { Messages } from "@/lib/i18n";
import { setDraft } from "@/lib/micro-course/draft";
import { agentStart } from "@/lib/micro-course/tree";
import { defaultMicroCourse, startRecord } from "@/lib/portfolio/record";
import styles from "./BottleneckForm.module.css";

type Props = {
  messages: Messages["home"]["bottleneck"];
  chatMessages: Messages["microCourse"];
  language: "zh" | "en";
  href: string;
};

/**
 * Door two, on the home page itself (OPT-01): the published agent network runs
 * here, so the home page has a visible input and send button and the first
 * message reaches the model without leaving the page. Sending is the consent
 * step, and the chat disclosure says so above the button. Nothing is sent
 * until the teacher presses send.
 */
export function BottleneckForm({ messages, chatMessages, language, href }: Props) {
  const [next, setNext] = useState<"chosen" | "scripted" | "">("");
  return (
    <div className={styles.form}>
      <MicroCourseChat
        language={language}
        messages={chatMessages}
        unitUrl={`/${language}/courses/teaching-present-perfect/unit-1`}
        initialText=""
        onChosen={({ messages: said, picked, text }) => {
          updatePortfolio((now) =>
            startRecord(now, { ...agentStart(said, picked, text, language), micro_course: defaultMicroCourse }),
          );
          setDraft("");
          setNext("chosen");
        }}
        onScripted={(difficulty) => {
          setDraft(difficulty);
          setNext("scripted");
        }}
      />
      {next && (
        <p role="status" className={styles.notice}>
          {next === "chosen" ? messages.chosen : messages.scripted}{" "}
          <Link href={href}>{messages.continue}</Link>
        </p>
      )}
    </div>
  );
}
