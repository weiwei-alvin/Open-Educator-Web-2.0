"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { Messages } from "@/lib/i18n";
import type { Hypothesis } from "@/lib/portfolio/record";
import styles from "./MicroCourseChat.module.css";

export type Chosen = {
  /** What the teacher typed, in order. */
  messages: string[];
  /** Undefined when the teacher wrote a hypothesis without picking one. */
  picked: Omit<Hypothesis, "edited"> | undefined;
  text: string;
};

type Props = {
  language: "zh" | "en";
  messages: Messages["microCourse"];
  unitUrl: string;
  initialText: string;
  onChosen(choice: Chosen): void;
  /** No AI hypotheses to offer; the page shows the fixed options instead. */
  onScripted(difficulty: string): void;
};
type ChatModule = {
  mountChat(root: HTMLElement, options: object): Promise<{ engine: unknown; dispose(): void }>;
};

/**
 * Runs the published network in this page. The chat and the reference runtime are static
 * files built by agent/build.mjs, shared with the demo caller, so they load at run time.
 */
export function MicroCourseChat({ language, messages, unitUrl, initialText, onChosen, onScripted }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const chosen = useEffectEvent(onChosen);
  const scripted = useEffectEvent(onScripted);
  const firstText = useEffectEvent(() => initialText);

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
          : module.mountChat(root, {
              base: location.origin,
              language,
              strings: messages.chat,
              unitUrl,
              initialText: firstText(),
              onChosen: (choice: Chosen) => {
                if (!closed) chosen(choice);
              },
              onScripted: ({ messages: said, unsent }: { messages: string[]; unsent: string }) => {
                if (!closed) scripted([...said, unsent].filter(Boolean).join("\n"));
              },
            }),
      )
      .then((chat) => {
        if (closed) chat?.dispose();
        else dispose = chat?.dispose;
      })
      .catch((error) => {
        console.error(error);
        if (closed) return;
        setFailed(true);
        scripted(root.querySelector("textarea")?.value || firstText());
      });
    return () => {
      closed = true;
      dispose?.();
    };
  }, [language, messages, unitUrl]);

  return (
    <>
      <div ref={host} className={styles.chat} hidden={failed} />
      {failed && <p role="status">{messages.loadFailed}</p>}
    </>
  );
}
