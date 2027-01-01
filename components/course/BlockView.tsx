"use client";

import { openAccess } from "@/lib/course/access";
import { rubricKey, rubricMark, type Progress } from "@/lib/course/progress";
import { isCheck, type Block, type CaseBlock, type ChoiceBlock, type MethodCardBlock, type GlossaryBlock, type MultiBlock, type ScaleBlock, type SortBlock, type TextBlock } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import type { PlayerMessages } from "@/lib/course/player-messages";
import { Check } from "./Check";
import { splitExtended } from "@/lib/course/cognitive-load";
import { AnnotatedPair, ArtifactField, GatedReveal, RichProse } from "./primitives";
import styles from "./BlockView.module.css";

type Props = {
  locale: string;
  block: Block<string>;
  progress: Progress;
  messages: PlayerMessages;
  /** key is the block id, or block:item for scale and sort answers. */
  onChoose: (key: string, option: string) => void;
  onWrite: (text: string) => void;
  onTry: (option: string) => void;
  onReveal: () => void;
};

/** Types without a case here are rejected in open units by lib/course/validate.ts. */
export function BlockView({ locale, block, progress, messages, onChoose, onWrite, onTry, onReveal }: Props) {
  switch (block.type) {
    case "text": {
      if (isReferenceAnswer(block.id)) {
        return <ReferenceAnswer block={block} progress={progress} messages={messages.referenceAnswer} />;
      }
      return <TextBody block={block} progress={progress} extendedLabel={messages.extendedReading} />;
    }
    case "case":
      return <Case block={block} />;
    case "choice":
      if (isCheck(block)) {
        return <Check locale={locale} block={block} progress={progress} messages={messages.tutor} onTry={onTry} onReveal={onReveal} />;
      }
      return (
        <Choice
          block={block}
          picked={progress.choices[block.id]}
          messages={messages}
          onChoose={(option) => onChoose(block.id, option)}
        />
      );
    case "compare":
      return <AnnotatedPair id={block.id} title={block.title} columns={block.columns} rows={block.rows} sampleNote={messages.sampleNote} />;
    case "reflection": {
      // FIX-15: the rubric check lives in the task hint, but the
      // 做到 / 還沒做到 mark itself is pickable and saved to progress.
      const hasRubric = block.hint.includes("規準對照") || block.hint.includes("Rubric check");
      const mark = rubricMark(progress, block.id);
      return (
        <div className="stack">
          <ArtifactField
            id={block.id}
            label={block.prompt}
            hint={block.hint}
            value={progress.reflections[block.id] ?? ""}
            onChange={onWrite}
          />
          {hasRubric && (
            <fieldset className={styles.choice}>
              <legend>{messages.rubric.label}</legend>
              {(
                [
                  ["done", messages.rubric.done],
                  ["not-yet", messages.rubric.notYet],
                ] as const
              ).map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={`${block.id}-rubric`}
                    value={value}
                    checked={mark === value}
                    onChange={() => onChoose(rubricKey(block.id), value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
          )}
        </div>
      );
    }
    case "scale":
      return <Scale block={block} progress={progress} onChoose={onChoose} />;
    case "multi":
      return <Multi block={block} picked={progress.choices[block.id]} onChoose={(value) => onChoose(block.id, value)} />;
    case "sort":
      return <Sort block={block} progress={progress} messages={messages} onChoose={onChoose} />;
    case "glossary":
      return <Glossary block={block} messages={messages.glossary} />;
    case "method-card":
      return (
        <details className={styles.extended}>
          <summary>{messages.extendedReading}：{block.name}</summary>
          <MethodCard block={block} messages={messages.method} />
        </details>
      );
    default:
      return null;
  }
}

function TextBody({ block, progress, extendedLabel }: { block: TextBlock<string>; progress: Progress; extendedLabel?: string }) {
  const reply = block.byChoice?.options[progress.choices[block.byChoice.choice]];
  const { core, extended } = splitExtended(block.body);
  if (!extended.length) return <RichProse body={block.body} reply={reply} />;
  return (
    <div className="stack">
      <RichProse body={core.join("\n\n")} reply={reply} />
      <details className={styles.extended}>
        <summary>{extendedLabel}</summary>
        <RichProse body={extended.join("\n\n")} />
      </details>
    </div>
  );
}

/**
 * Package reference analyses (`…-pkg-…-answer`) stay collapsed until the
 * teacher has written the matching `…-judge` reflection in the same
 * section. While locked or collapsed the body is not rendered at all, so
 * it is neither visible nor readable by a screen reader. Under open
 * access (development period, see lib/course/access.ts) the teacher may
 * open it by hand without answering, but it still starts collapsed.
 */
export function isReferenceAnswer(id: string): boolean {
  return id.includes("-pkg-") && id.endsWith("-answer");
}

export function canOpenReferenceAnswer(id: string, progress: Progress, open: boolean = openAccess): boolean {
  if (open) return true;
  const judgeId = id.replace(/-answer$/, "-judge");
  return Boolean(progress.reflections[judgeId]?.trim());
}

function ReferenceAnswer({
  block,
  progress,
  messages: m,
}: {
  block: TextBlock<string>;
  progress: Progress;
  messages: Messages["course"]["referenceAnswer"];
}) {
  return (
    <GatedReveal
      id={block.id}
      locked={!canOpenReferenceAnswer(block.id, progress)}
      lockedText={m.locked}
      showText={m.show}
      hideText={m.hide}
    >
      <TextBody block={block} progress={progress} />
    </GatedReveal>
  );
}

function Case({ block }: { block: CaseBlock<string> }) {
  return (
    <div className="stack">
      <div className="stack prose">
        {block.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <dl className={styles.figures}>
        {block.figures.map(({ value, label }) => (
          <div key={value}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <p className="muted small">{block.dataNote}</p>
    </div>
  );
}

type ChoiceProps = {
  block: ChoiceBlock<string>;
  picked: string | undefined;
  messages: PlayerMessages;
  /** key is the block id, or block:item for scale and sort answers. */
  onChoose: (option: string) => void;
};

function Choice({ block, picked, messages, onChoose }: ChoiceProps) {
  const answer = block.options.find((option) => option.id === picked);
  return (
    <fieldset id={`block-${block.id}`} tabIndex={-1} className={styles.choice}>
      <legend>{block.prompt}</legend>
      {block.options.map(({ id, label }) => (
        <label key={id}>
          <input
            type="radio"
            name={block.id}
            value={id}
            checked={id === picked}
            onChange={() => onChoose(id)}
          />
          <span>{label}</span>
        </label>
      ))}
      <div role="status" className={styles.feedback}>
        {answer && (
          <>
            <p className={styles.feedbackTitle}>{messages.feedback}</p>
            <p>{answer.feedback}</p>
          </>
        )}
      </div>
    </fieldset>
  );
}

function MethodCard({ block, messages: m }: { block: MethodCardBlock<string>; messages: Messages["course"]["method"] }) {
  const list = (items: string[]) => (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  return (
    <section className={`stack prose ${styles.method}`} aria-labelledby={`title-${block.id}`}>
      <h3 id={`title-${block.id}`}>{block.name}</h3>
      <ol className={styles.list}>
        {block.how.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <h4>{m.why}</h4>
      <p>{block.why}</p>
      <h4>{m.when}</h4>
      {list(block.when)}
      <h4>{m.notWhen}</h4>
      {list(block.notWhen)}
      <h4>{m.sources}</h4>
      <ul className={styles.list}>
        {block.sources.map(({ citation, supports, url }) => (
          <li key={citation}>
            <span lang="en">{url ? <a href={url}>{citation}</a> : citation}</span>
            <br />
            {supports}
          </li>
        ))}
      </ul>
      <p className="muted small">{m.note}</p>
    </section>
  );
}

function Scale({ block, progress, onChoose }: { block: ScaleBlock<string>; progress: Progress; onChoose: Props["onChoose"] }) {
  const total = block.groups.reduce((sum, group) => sum + group.items.length, 0);
  const done = block.groups.flatMap((group) => group.items).filter((item) => progress.choices[`${block.id}:${item.id}`]).length;
  return (
    <div id={`block-${block.id}`} tabIndex={-1} className="stack">
      <h3 className={styles.prompt}>{block.prompt}</h3>
      {block.note && <p className="muted small">{block.note}</p>}
      <ol className={styles.levels}>
        {block.levels.map((level, index) => (
          <li key={level}>{index + 1}：{level}</li>
        ))}
      </ol>
      <p role="status" className="muted small">{done} / {total}</p>
      {block.groups.map((group) => (
        <fieldset key={group.id} className={styles.choice}>
          <legend>{group.label}</legend>
          {group.items.map((item) => (
            <div key={item.id} className={styles.scaleItem}>
              <p>{item.label}</p>
              <div className={styles.scaleRow} role="radiogroup" aria-label={item.label}>
                {block.levels.map((level, index) => (
                  <label key={level} className={styles.scaleOption}>
                    <input
                      type="radio"
                      name={`${block.id}-${item.id}`}
                      value={index + 1}
                      checked={progress.choices[`${block.id}:${item.id}`] === String(index + 1)}
                      onChange={() => onChoose(`${block.id}:${item.id}`, String(index + 1))}
                    />
                    <span>{index + 1}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </fieldset>
      ))}
    </div>
  );
}

function Multi({ block, picked, onChoose }: { block: MultiBlock<string>; picked: string | undefined; onChoose: (value: string) => void }) {
  const chosen = new Set((picked ?? "").split(",").filter(Boolean));
  return (
    <fieldset id={`block-${block.id}`} tabIndex={-1} className={styles.choice}>
      <legend>{block.prompt}</legend>
      {block.options.map(({ id, label }) => (
        <label key={id}>
          <input
            type="checkbox"
            checked={chosen.has(id)}
            onChange={(event) => {
              const next = new Set(chosen);
              if (event.target.checked) next.add(id); else next.delete(id);
              onChoose(block.options.map((option) => option.id).filter((optionId) => next.has(optionId)).join(","));
            }}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Sort({ block, progress, messages, onChoose }: { block: SortBlock<string>; progress: Progress; messages: PlayerMessages; onChoose: Props["onChoose"] }) {
  const allAnswered = block.items.every((item) => progress.choices[`${block.id}:${item.id}`]);
  return (
    <div id={`block-${block.id}`} tabIndex={-1} className="stack">
      <h3 className={styles.prompt}>{block.prompt}</h3>
      {block.items.map((item) => {
        const picked = progress.choices[`${block.id}:${item.id}`];
        return (
          <fieldset key={item.id} className={styles.choice}>
            <legend>{item.label}</legend>
            {block.categories.map((category) => (
              <label key={category.id}>
                <input
                  type="radio"
                  name={`${block.id}-${item.id}`}
                  value={category.id}
                  checked={picked === category.id}
                  onChange={() => onChoose(`${block.id}:${item.id}`, category.id)}
                />
                <span>{category.label}</span>
              </label>
            ))}
            {allAnswered && (
              <div role="status" className={styles.feedback}>
                <p className={styles.feedbackTitle}>{messages.feedback}</p>
                <p>{item.feedback}</p>
              </div>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}

function Glossary({ block, messages: m }: { block: GlossaryBlock<string>; messages: Messages["course"]["glossary"] }) {
  return (
    <section className="stack" aria-labelledby={`title-${block.id}`}>
      <h3 id={`title-${block.id}`} className={styles.prompt}>{block.title}</h3>
      {block.note && <p className="muted small">{block.note}</p>}
      <div className={styles.glossary}>
        {block.terms.map((term) => (
          <details key={term.id} className={styles.term}>
            <summary>
              <span lang="en">{term.term}</span>
              <span>{term.name}</span>
            </summary>
            <div className="stack prose">
              <p>{term.plain}</p>
              {term.example && <p><strong>{m.example}</strong>{term.example}</p>}
              {term.confusion && <p><strong>{m.confusion}</strong>{term.confusion}</p>}
              {term.later && <p className="muted small"><strong>{m.later}</strong>{term.later}</p>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
