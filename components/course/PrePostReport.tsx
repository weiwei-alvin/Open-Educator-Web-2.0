"use client";

import { buildPrePost } from "@/lib/course/prepost";
import type { Unit } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import { useProgress } from "./useProgress";

type Props = {
  courseId: string;
  /** Slim M0 unit: only the six scenario items (FIX-21). */
  preUnit: Unit<string>;
  /** Slim M8 unit: only the six parallel post-test items. */
  postUnit: Unit<string>;
  messages: Messages["course"]["prepost"];
};

/**
 * The teacher's own M0 and M8 first judgements, side by side per construct
 * (D-15). No total score: each row stands alone, and unanswered items say so.
 */
export function PrePostReport({ courseId, preUnit, postUnit, messages: m }: Props) {
  const { progress: preProgress } = useProgress(courseId, preUnit);
  const { progress: postProgress } = useProgress(courseId, postUnit);
  const rows = buildPrePost(preUnit, preProgress, postUnit, postProgress);
  const anyAnswered = rows.some(({ pre, post }) => pre.aligned !== null || post.aligned !== null);

  return (
    <section className="stack prose" aria-labelledby="prepost-title">
      <h3 id="prepost-title">{m.title}</h3>
      <p>{m.note}</p>
      {!anyAnswered ? (
        <p>{m.empty}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">{m.construct}</th>
              <th scope="col">{m.pre}</th>
              <th scope="col">{m.post}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.construct}>
                <th scope="row">{row.concept}</th>
                {[row.pre, row.post].map((side, i) => (
                  <td key={i}>
                    {side.aligned === null ? (
                      m.unanswered
                    ) : (
                      <>
                        {side.firstLabel}
                        <br />
                        <span className="muted small">{side.aligned ? m.aligned : m.notYet}</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
