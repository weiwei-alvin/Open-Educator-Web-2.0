"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Messages } from "@/lib/i18n";
import styles from "./MicroCourseChat.module.css";

type Props = { language: "zh" | "en"; messages: Messages["microCourse"]; unitUrl: string };
type ChatModule = {
  mountChat(root: HTMLElement, options: object): Promise<{ engine: unknown; dispose(): void }>;
};

/**
 * Runs the published network in this page. The chat and the reference runtime are static
 * files built by agent/build.mjs, shared with the demo caller, so they load at run time.
 */
export function MicroCourseChat({ language, messages, unitUrl }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let closed = false;
    let dispose: (() => void) | undefined;
    // The chat fills an element React does not manage.
    const root = document.createElement("div");
    host.current?.replaceChildren(root);
    const url = "/agent/chat.js";
    import(/* turbopackIgnore: true */ /* webpackIgnore: true */ url)
      .then((module: ChatModule) =>
        closed
          ? undefined
          : module.mountChat(root, { base: location.origin, language, strings: messages.chat, unitUrl }),
      )
      .then((chat) => {
        if (closed) chat?.dispose();
        else dispose = chat?.dispose;
      })
      .catch((error) => {
        console.error(error);
        if (!closed) setFailed(true);
      });
    return () => {
      closed = true;
      dispose?.();
    };
  }, [language, messages, unitUrl]);

  return (
    <>
      <div ref={host} className={styles.chat} hidden={failed} />
      {failed && (
        <p role="status">
          {messages.loadFailed} <Link href={unitUrl}>{messages.chat.openUnit}</Link>
        </p>
      )}
    </>
  );
}
