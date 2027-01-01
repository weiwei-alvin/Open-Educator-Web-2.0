"use client";

import { openAccess } from "@/lib/course/access";
import { rubricKey, rubricMark, type Progress } from "@/lib/course/progress";
import { isCheck, type Block, type CaseBlock, type ChoiceBlock, type MethodCardBlock, type DeepReadBlock, type GlossaryBlock, type MultiBlock, type ScaleBlock, type SortBlock, type TextBlock } from "@/lib/course/types";
import type { PlayerMessages } from "@/lib/course/player-messages";
import { Check } from "./Check";
import { splitExtended } from "@/lib/course/cognitive-load";
import { citationParts } from "@/lib/course/citation";
import { punct } from "@/lib/punct";
import { AnnotatedPair, ArtifactField, GatedReveal, RichProse } from "./primitives";
import {
  AnnotatedAnswerSheet, AudioPlayer, Dialogue, DotPlot, EditableWorksheet, FlipCards, FoldBlock,
  HotspotImage, InlineQuiz, KnowledgeCard, Prose, RichTextBlock, StepReveal, SubjectCaseCard,
  Timeline, VersionTaskCard, WidgetShell,
} from "./teaching";
import styles from "./BlockView.module.css";

type Props = {
  locale: string;
  block: Block<string>;
  /**
   * Section context (for example "5.1 真實評量", with an ordinal when
   * sibling blocks share a type and title). Prepended to region and
   * control accessible names so repeated generic names — flip buttons,
   * "next step", "Your work" regions — stay distinguishable in a
   * screen-reader list. Visible text is unchanged.
   */
  context?: string;
  progress: Progress;
  messages: PlayerMessages;
  /** key is the block id, or block:item for scale and sort answers. */
  onChoose: (key: string, option: string) => void;
  onWrite: (text: string) => void;
  /** Save writing under an explicit key (annotations, worksheet fields). */
  onWriteKey?: (key: string, text: string) => void;
  onTry: (option: string) => void;
  onReveal: () => void;
};

/** Types without a case here are rejected in open units by lib/course/validate.ts. */
export function BlockView({ locale, block, context, progress, messages, onChoose, onWrite, onWriteKey, onTry, onReveal }: Props) {
  const sep = locale === "en" ? " | " : "｜";
  /** Join context, widget kind and the block's own title/prompt, dropping repeats. */
  const region = (...parts: (string | undefined)[]) => {
    const kept: string[] = [];
    for (const part of parts) {
      const value = part?.trim();
      if (!value || kept.includes(value)) continue;
      if (kept.some((earlier) => earlier.startsWith(value))) continue;
      kept.push(value);
    }
    return kept.join(sep);
  };
  switch (block.type) {
    case "text": {
      if (isReferenceAnswer(block.id)) {
        return <ReferenceAnswer locale={locale} block={block} context={context} progress={progress} messages={messages} />;
      }
      return <TextBody locale={locale} block={block} context={context} progress={progress} messages={messages} />;
    }
    case "case":
      return <Case block={block} />;
    case "choice":
      if (isCheck(block)) {
        return (
          <InlineQuiz locale={locale} messages={messages.widgets} ariaLabel={region(context, messages.widgets.inlineQuiz, block.prompt)}>
            <Check locale={locale} block={block} progress={progress} messages={messages.tutor} onTry={onTry} onReveal={onReveal} />
          </InlineQuiz>
        );
      }
      return (
        <InlineQuiz locale={locale} messages={messages.widgets} ariaLabel={region(context, messages.widgets.inlineQuiz, block.prompt)}>
        <Choice
          block={block}
          picked={progress.choices[block.id]}
          messages={messages}
          onChoose={(option) => onChoose(block.id, option)}
        />
        </InlineQuiz>
      );
    case "compare":
      return (
        <WidgetShell kind="compare" label={messages.widgets.compare} ariaLabel={region(context, messages.widgets.compare, block.title)}>
          <AnnotatedPair id={block.id} title={block.title} columns={block.columns} rows={block.rows} sampleNote={messages.sampleNote} />
        </WidgetShell>
      );
    case "reflection": {
      // FIX-15: the rubric check lives in the task hint, but the
      // 做到 / 還沒做到 mark itself is pickable and saved to progress.
      const hasRubric = block.hint.includes("規準對照") || block.hint.includes("Rubric check");
      const mark = rubricMark(progress, block.id);
      return (
        <WidgetShell kind="writing" label={messages.widgets.writing} ariaLabel={region(context, messages.widgets.writing, block.prompt)}>
          <ArtifactField
            id={block.id}
            label={block.prompt}
            hint={block.hint}
            value={progress.reflections[block.id] ?? ""}
            onChange={onWrite}
          />
          {hasRubric && (
            <fieldset className={styles.choice} aria-label={`${block.prompt}${locale === "en" ? " | " : "｜"}${messages.rubric.label}`}>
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
        </WidgetShell>
      );
    }
    case "scale":
      return <InlineQuiz locale={locale} messages={messages.widgets} ariaLabel={region(context, messages.widgets.inlineQuiz, block.prompt)}><Scale locale={locale} block={block} progress={progress} onChoose={onChoose} /></InlineQuiz>;
    case "multi":
      return <InlineQuiz locale={locale} messages={messages.widgets} ariaLabel={region(context, messages.widgets.inlineQuiz, block.prompt)}><Multi block={block} picked={progress.choices[block.id]} onChoose={(value) => onChoose(block.id, value)} /></InlineQuiz>;
    case "sort":
      return <InlineQuiz locale={locale} messages={messages.widgets} ariaLabel={region(context, messages.widgets.inlineQuiz, block.prompt)}><Sort locale={locale} block={block} progress={progress} messages={messages} onChoose={onChoose} /></InlineQuiz>;
    case "glossary":
      return <Glossary locale={locale} block={block} context={context} messages={messages} />;
    case "method-card":
      return (
        <FoldBlock locale={locale} label={messages.extendedReading} title={block.name} context={context}>
          <MethodCard locale={locale} block={block} messages={messages} />
        </FoldBlock>
      );
    case "deep-read":
      return (
        <FoldBlock locale={locale} label={messages.extendedReading} title={block.title} context={context}>
          <DeepRead block={block} messages={messages} />
        </FoldBlock>
      );
    case "knowledge-card":
      return <KnowledgeCard locale={locale} label={messages.widgets.knowledgeCard} title={block.title} body={block.body} points={block.points} ariaLabel={region(context, messages.widgets.knowledgeCard, block.title)} />;
    case "flip-card":
      return (
        <FlipCards
          locale={locale}
          messages={messages.widgets}
          title={block.title}
          ariaLabel={region(context, messages.widgets.flipCard, block.title)}
          cards={block.cards.map((card) => ({
            id: card.id,
            front: <Prose body={card.front} />,
            back: <Prose body={card.back} />,
            hint: card.hint,
            label: cardLabel(card.front),
          }))}
        />
      );
    case "dialogue":
      return <Dialogue locale={locale} messages={messages.widgets} title={block.title} lines={block.lines} ariaLabel={region(context, messages.widgets.dialogue, block.title)} />;
    case "step-reveal":
      return <StepReveal locale={locale} messages={messages.widgets} title={block.title} items={block.items} ariaLabel={region(context, messages.widgets.stepReveal, block.title)} />;
    case "timeline":
      return <Timeline locale={locale} messages={messages.widgets} title={block.title} items={block.items} ariaLabel={region(context, messages.widgets.timeline, block.title)} />;
    case "media":
      if (block.kind === "audio") return <AudioPlayer messages={messages.widgets} {...block} locale={locale} ariaLabel={region(context, block.title)} />;
      return <HotspotImage messages={messages.widgets} {...block} locale={locale} ariaLabel={region(context, block.title)} />;
    case "annotated-answer":
      return (
        <AnnotatedAnswerSheet
          locale={locale}
          messages={messages.widgets}
          title={block.title}
          ariaLabel={region(context, messages.widgets.annotatedAnswer, block.title)}
          intro={block.intro}
          lines={block.lines}
          note={block.note}
          annotations={Object.fromEntries(block.lines.map((line) => [line.id, progress.reflections[`${block.id}:${line.id}`] ?? ""]))}
          onAnnotate={(lineId, text) => onWriteKey?.(`${block.id}:${lineId}`, text)}
        />
      );
    case "version-task":
      return (
        <VersionTaskCard
          locale={locale}
          messages={messages.widgets}
          title={block.title}
          ariaLabel={region(context, messages.widgets.versionTask, block.title)}
          versions={block.versions}
          note={block.note}
          picked={progress.choices[block.id]}
          onPick={(versionId) => onChoose(block.id, versionId)}
        />
      );
    case "editable-worksheet":
      return (
        <EditableWorksheet
          locale={locale}
          messages={messages.widgets}
          title={block.title}
          ariaLabel={region(context, messages.widgets.editableWorksheet, block.title)}
          intro={block.intro}
          fields={block.fields}
          note={block.note}
          values={Object.fromEntries(block.fields.map((field) => [field.id, progress.reflections[`${block.id}:${field.id}`] ?? field.original]))}
          onEdit={(fieldId, text) => onWriteKey?.(`${block.id}:${fieldId}`, text)}
        />
      );
    case "dot-plot":
      return <DotPlot locale={locale} messages={messages.widgets} title={block.title} ariaLabel={region(context, messages.widgets.dotPlot, block.title)} total={block.total} series={block.series} note={block.note} />;
    case "subject-case":
      return <SubjectCaseCard locale={locale} messages={messages.widgets} title={block.title} ariaLabel={region(context, messages.widgets.subjectCase, block.title)} columns={block.columns} subjects={block.subjects} />;
    default:
      return null;
  }
}

/** Short distinguishing name for a flip card, from its front text. */
function cardLabel(front: string): string {
  const firstLine = front.split("\n").map((line) => line.trim()).find(Boolean) ?? front.trim();
  const head = firstLine.split(/[：:]/)[0]?.trim();
  const label = head && head.length >= 2 && head.length <= 40 ? head : firstLine;
  return label.length > 60 ? `${label.slice(0, 60)}…` : label;
}

function TextBody({ locale, block, context, progress, messages }: { locale: string; block: TextBlock<string>; context?: string; progress: Progress; messages: PlayerMessages }) {
  const reply = block.byChoice?.options[progress.choices[block.byChoice.choice]];
  const { core, extended } = splitExtended(block.body);
  const extendedFold = extended.length ? (
    <FoldBlock locale={locale} label={messages.widgets.fold} title={messages.extendedReading} context={context}>
      <RichProse body={extended.join("\n\n")} />
    </FoldBlock>
  ) : undefined;
  if (block.variant || block.title || block.image || block.highlight) {
    const label = block.variant ? messages.widgets[block.variant] : messages.widgets.note;
    return (
      <RichTextBlock
        locale={locale}
        label={label}
        showLabel={block.variant === "scene" || block.variant === "demo"}
        title={block.title}
        ariaLabel={context ? `${context}${block.title && !context.startsWith(block.title) ? `${locale === "en" ? " | " : "｜"}${block.title}` : ""}${locale === "en" ? " | " : "｜"}${label}` : undefined}
        body={core.join("\n\n")}
        image={block.image}
        highlight={block.highlight}
        reply={reply}
      >
        {extendedFold}
      </RichTextBlock>
    );
  }
  if (!extended.length) return <RichProse body={block.body} reply={reply} />;
  return (
    <div className="stack">
      <RichProse body={core.join("\n\n")} reply={reply} />
      {extendedFold}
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
  locale,
  block,
  context,
  progress,
  messages,
}: {
  locale: string;
  block: TextBlock<string>;
  context?: string;
  progress: Progress;
  messages: PlayerMessages;
}) {
  const m = messages.referenceAnswer;
  return (
    <GatedReveal
      locale={locale}
      id={block.id}
      locked={!canOpenReferenceAnswer(block.id, progress)}
      lockedText={m.locked}
      showText={m.show}
      hideText={m.hide}
      label={context}
    >
      <TextBody locale={locale} block={block} context={context} progress={progress} messages={messages} />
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

/** Citation with *journal/book titles* rendered as italics. */
function CitationText({ citation }: { citation: string }) {
  return (
    <>
      {citationParts(citation).map((part, index) =>
        part.italic ? <em key={index}>{part.text}</em> : <span key={index}>{part.text}</span>,
      )}
    </>
  );
}

function MethodCard({ locale, block, messages }: { locale: string; block: MethodCardBlock<string>; messages: PlayerMessages }) {
  const m = messages.method;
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
      <StepReveal
        messages={messages.widgets}
        title={block.name}
        ariaLabel={`${messages.widgets.stepReveal}${punct(locale).colon}${block.name}`}
        items={block.how.map((item, index) => ({ id: `${block.id}-how-${index}`, body: item }))}
      />
      <h4>{m.why}</h4>
      <p>{block.why}</p>
      <FoldBlock locale={locale} label={messages.widgets.fold} title={m.when} context={block.name}>{list(block.when)}</FoldBlock>
      <FoldBlock locale={locale} label={messages.widgets.fold} title={m.notWhen} context={block.name}>{list(block.notWhen)}</FoldBlock>
      <h4>{m.sources}</h4>
      <ul className={styles.list}>
        {block.sources.map(({ citation, supports, url }) => (
          <li key={citation}>
            <span lang="en">{url ? <a href={url}><CitationText citation={citation} /></a> : <CitationText citation={citation} />}</span>
            <br />
            {supports}
          </li>
        ))}
      </ul>
      <p className="muted small">{m.note}</p>
    </section>
  );
}

function DeepRead({ block, messages }: { block: DeepReadBlock<string>; messages: PlayerMessages }) {
  return (
    <section className="stack prose" aria-labelledby={`title-${block.id}`}>
      <h3 id={`title-${block.id}`}>{block.title}</h3>
      <p>
        <span lang="en"><a href={block.url}><CitationText citation={block.citation} /></a></span>
      </p>
      <p>{block.supports}</p>
      <p className="muted small">{messages.method.note}</p>
    </section>
  );
}

function Scale({ locale, block, progress, onChoose }: { locale: string; block: ScaleBlock<string>; progress: Progress; onChoose: Props["onChoose"] }) {
  const total = block.groups.reduce((sum, group) => sum + group.items.length, 0);
  const done = block.groups.flatMap((group) => group.items).filter((item) => progress.choices[`${block.id}:${item.id}`]).length;
  return (
    <div id={`block-${block.id}`} tabIndex={-1} className="stack">
      <h3 className={styles.prompt}>{block.prompt}</h3>
      {block.note && <p className="muted small">{block.note}</p>}
      <ol className={styles.levels}>
        {block.levels.map((level, index) => (
          <li key={level}>{index + 1}{punct(locale).colon}{level}</li>
        ))}
      </ol>
      <p role="status" className="muted small">{done} / {total}</p>
      {block.groups.map((group) => (
        <fieldset key={group.id} className={styles.choice}>
          <legend>{group.label}</legend>
          {group.items.map((item) => (
            <div key={item.id} className={styles.scaleItem}>
              <p>{item.label}</p>
              <div className={styles.scaleRow} role="radiogroup" aria-label={`${block.prompt}${locale === "en" ? " | " : "｜"}${group.label}${locale === "en" ? " | " : "｜"}${item.label}`}>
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

function Sort({ locale, block, progress, messages, onChoose }: { locale: string; block: SortBlock<string>; progress: Progress; messages: PlayerMessages; onChoose: Props["onChoose"] }) {
  const allAnswered = block.items.every((item) => progress.choices[`${block.id}:${item.id}`]);
  return (
    <div id={`block-${block.id}`} tabIndex={-1} className="stack">
      <h3 className={styles.prompt}>{block.prompt}</h3>
      {block.items.map((item) => {
        const picked = progress.choices[`${block.id}:${item.id}`];
        return (
          <fieldset key={item.id} className={styles.choice} aria-label={`${block.prompt}${locale === "en" ? " | " : "｜"}${item.label}`}>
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

function Glossary({ locale, block, context, messages }: { locale: string; block: GlossaryBlock<string>; context?: string; messages: PlayerMessages }) {
  const m = messages.glossary;
  return (
    <div className="stack">
      {block.note && <p className="muted small">{block.note}</p>}
      <FlipCards
        locale={locale}
        messages={messages.widgets}
        title={block.title}
        ariaLabel={context ? `${context}${locale === "en" ? " | " : "｜"}${messages.widgets.flipCard}${locale === "en" ? " | " : "｜"}${block.title}` : undefined}
        cards={block.terms.map((term) => ({
          id: term.id,
          label: `${term.name}${punct(locale).open}${term.term}${punct(locale).close}`,
          front: (
            <p>
              <span lang="en">{term.term}</span> {term.name}
            </p>
          ),
          back: (
            <div className="stack prose">
              <p>{term.plain}</p>
              {term.example && <p><strong>{m.example}</strong>{term.example}</p>}
              {term.confusion && <p><strong>{m.confusion}</strong>{term.confusion}</p>}
              {term.later && <p className="muted small"><strong>{m.later}</strong>{term.later}</p>}
            </div>
          ),
        }))}
      />
    </div>
  );
}
