"use client";

/**
 * Teaching-widget library: the components a lesson page is assembled
 * from. Each widget takes already-localized strings, keeps native
 * keyboard behaviour (buttons, details), announces changes with
 * aria-live where content appears, and never hides content from a
 * screen reader behind a purely visual flip.
 *
 * Widgets: RichTextBlock （圖文）, KnowledgeCard （知識卡片）, FlipCards
 * （翻面卡）, Dialogue （對話框）, CompareTable （對照表， re-exported from
 * primitives), FoldBlock （摺疊）, StepReveal （分步展示）, Timeline
 * （時間軸／流程）, InlineQuiz shell （內嵌互動題）, and the reserved
 * media interface AudioPlayer / HotspotImage
 * （音訊／熱點圖） which renders a native player when a source
 * exists and an honest text fallback when it does not.
 */
import { useState, type ReactNode } from "react";
import { paragraphs } from "@/lib/course/paragraphs";
import type { Messages } from "@/lib/i18n";
import { punct } from "@/lib/punct";
import styles from "./teaching.module.css";

export type WidgetMessages = Messages["course"]["widgets"];
export { AnnotatedPair as CompareTable } from "./primitives";

export function WidgetShell({
  kind,
  label,
  title,
  ariaLabel,
  locale = "zh",
  showLabel = false,
  children,
}: {
  kind: string;
  label: string;
  title?: string;
  locale?: string;
  /**
   * The red kind label is hidden by default: most widgets explain
   * themselves through their title and controls, and a red tag on
   * every block is noise. Only labels a teacher needs to recognise
   * the block's role opt in (scene/demo marking, the version task).
   * The label always stays in the region's accessible name.
   */
  showLabel?: boolean;
  /**
   * Distinguishing accessible name for the region. Callers pass the
   * section context plus the block's own title/prompt, because several
   * widgets on one page share a title (two knowledge cards both titled
   * with the section name) or a generic label ("Your work"), and a
   * screen-reader region list must tell them apart.
   */
  ariaLabel?: string;
  children: ReactNode;
}) {
  return (
    <section className={`${styles.shell} ${styles[kind] ?? ""}`} aria-label={ariaLabel ?? (title ? `${label}${punct(locale).colon}${title}` : label)}>
      {showLabel && <p className={styles.kind}>{label}</p>}
      {title && <h3 className={styles.title}>{title}</h3>}
      {children}
    </section>
  );
}

export function Prose({ body }: { body?: string }) {
  return (
    <div className="stack prose">
      {paragraphs(body).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

/** 圖文區塊： title, optional illustration, body, optional highlighted line. */
export function RichTextBlock({
  locale = "zh",
  label,
  title,
  body,
  image,
  highlight,
  reply,
  ariaLabel,
  showLabel,
  children,
}: {
  locale?: string;
  label: string;
  title?: string;
  ariaLabel?: string;
  showLabel?: boolean;
  body?: string;
  image?: { src: string; alt: string; caption?: string };
  highlight?: string;
  reply?: string;
  children?: ReactNode;
}) {
  return (
    <WidgetShell kind="richText" locale={locale} label={label} title={title} ariaLabel={ariaLabel} showLabel={showLabel}>
      {image && (
        <figure className={styles.figure}>
          {/* Course illustrations are authored assets; plain img keeps static export simple. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} loading="lazy" />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      )}
      <Prose body={body} />
      {highlight && <p className={styles.highlight}>{highlight}</p>}
      {reply && <p className={styles.reply}>{reply}</p>}
      {children}
    </WidgetShell>
  );
}

/** 知識卡片： one point per card. */
export function KnowledgeCard({
  locale = "zh",
  label,
  title,
  body,
  points,
  ariaLabel,
}: {
  locale?: string;
  label: string;
  title: string;
  body: string;
  points?: string[];
  ariaLabel?: string;
}) {
  return (
    <WidgetShell kind="knowledge" locale={locale} label={label} title={title} ariaLabel={ariaLabel}>
      <Prose body={body} />
      {points && points.length > 0 && (
        <ul className={styles.points}>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </WidgetShell>
  );
}

export type FlipCardData = {
  id: string;
  front: ReactNode;
  back: ReactNode;
  hint?: string;
  /** Short name of this card's question, for the flip button's aria-label. */
  label?: string;
};

/** 翻面卡： recall first; the back is not rendered until flipped. */
export function FlipCards({ locale = "zh", messages: m, title, cards, ariaLabel }: { locale?: string; messages: WidgetMessages; title?: string; cards: FlipCardData[]; ariaLabel?: string }) {
  return (
    <WidgetShell kind="flip" locale={locale} label={m.flipCard} title={title} ariaLabel={ariaLabel}>
      <div className={styles.flipGrid}>
        {cards.map((card, index) => (
          <FlipCard key={card.id} locale={locale} messages={m} card={card} fallbackLabel={title ? `${title} ${index + 1}` : String(index + 1)} />
        ))}
      </div>
    </WidgetShell>
  );
}

function FlipCard({ locale, messages: m, card, fallbackLabel }: { locale: string; messages: WidgetMessages; card: FlipCardData; fallbackLabel: string }) {
  const [flipped, setFlipped] = useState(false);
  const panelId = `flip-${card.id}`;
  return (
    <div className={styles.flipCard}>
      <div className={styles.flipFront}>{card.front}</div>
      {card.hint && <p className="muted small">{card.hint}</p>}
      <button
        type="button"
        className="btn-secondary"
        aria-expanded={flipped}
        aria-controls={panelId}
        aria-label={`${flipped ? m.flipHide : m.flipShow}${punct(locale).colon}${card.label ?? fallbackLabel}`}
        onClick={() => setFlipped(!flipped)}
      >
        {flipped ? m.flipHide : m.flipShow}
      </button>
      {flipped && (
        <div id={panelId} role="status" className={styles.flipBack}>
          {card.back}
        </div>
      )}
    </div>
  );
}

/** 對話框： speakers alternate sides in order of first appearance. */
export function Dialogue({
  locale = "zh",
  messages: m,
  title,
  lines,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title?: string;
  ariaLabel?: string;
  lines: { id: string; speaker: string; text: string; note?: string }[];
}) {
  const speakers = [...new Set(lines.map((line) => line.speaker))];
  return (
    <WidgetShell kind="dialogue" locale={locale} label={m.dialogue} title={title} ariaLabel={ariaLabel}>
      <ol className={styles.dialogue}>
        {lines.map((line) => (
          <li key={line.id} className={speakers.indexOf(line.speaker) % 2 ? styles.bubbleOther : styles.bubbleSelf}>
            <p className={styles.speaker}>{line.speaker}</p>
            <p>{line.text}</p>
            {line.note && <p className="muted small">{line.note}</p>}
          </li>
        ))}
      </ol>
    </WidgetShell>
  );
}

/** 摺疊區塊： read or judge first, expand when ready. */
export function FoldBlock({ locale = "zh", label, title, context, children }: { locale?: string; label: string; title: string; context?: string; children: ReactNode }) {
  return (
    <details className={styles.fold}>
      <summary>
        {/* The red kind label is gone visually; the title (for example
            「想深讀看這篇」) carries the summary, and the label stays
            available to screen readers. */}
        <span className="visually-hidden">{label}{punct(locale).colon}</span>
        {title}
        {/* Several folds share a title ("Extended reading"); the hidden
            context keeps each summary's accessible name distinct. */}
        {context && <span className="visually-hidden">{punct(locale).open}{context}{punct(locale).close}</span>}
      </summary>
      <div className={styles.foldBody}>{children}</div>
    </details>
  );
}

/** 分步展示： one action at a time, with show-all for review. */
export function StepReveal({
  locale = "zh",
  messages: m,
  title,
  items,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  items: { id: string; title?: string; body: ReactNode }[];
}) {
  const [shown, setShown] = useState(1);
  const all = shown >= items.length;
  return (
    <WidgetShell kind="steps" locale={locale} label={m.stepReveal} title={title} ariaLabel={ariaLabel}>
      <p role="status" className="muted small">
        {m.stepOf.replace("{n}", String(Math.min(shown, items.length))).replace("{m}", String(items.length))}
      </p>
      <ol className={styles.stepList}>
        {items.slice(0, shown).map((item, index) => (
          <li key={item.id}>
            <p className={styles.stepNumber} aria-hidden="true">
              {index + 1}
            </p>
            <div className="stack">
              {item.title && <h4 className={styles.stepTitle}>{item.title}</h4>}
              {typeof item.body === "string" ? <Prose body={item.body} /> : item.body}
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.stepControls}>
        {!all && (
          <>
            <button
              type="button"
              className="btn-secondary"
              aria-label={`${m.nextStep}${punct(locale).colon}${title}${items[shown]?.title ? `${punct(locale).open}${items[shown].title}${punct(locale).close}` : ""}`}
              onClick={() => setShown(shown + 1)}
            >
              {m.nextStep}
            </button>
            <button type="button" className="btn-secondary" aria-label={`${m.showAllSteps}${punct(locale).colon}${title}`} onClick={() => setShown(items.length)}>
              {m.showAllSteps}
            </button>
          </>
        )}
        {all && items.length > 1 && (
          <button type="button" className="btn-secondary" aria-label={`${m.restartSteps}${punct(locale).colon}${title}`} onClick={() => setShown(1)}>
            {m.restartSteps}
          </button>
        )}
      </div>
    </WidgetShell>
  );
}

/** 互動時間軸／流程圖： pick a node to read its detail. */
export function Timeline({
  locale = "zh",
  messages: m,
  title,
  items,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  items: { id: string; label: string; title?: string; body: string }[];
}) {
  const [active, setActive] = useState(items[0]?.id);
  const current = items.find((item) => item.id === active) ?? items[0];
  return (
    <WidgetShell kind="timeline" locale={locale} label={m.timeline} title={title} ariaLabel={ariaLabel}>
      <ol className={styles.timeline}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-label={`${item.label}${punct(locale).open}${title}${punct(locale).close}`}
              aria-pressed={item.id === current?.id}
              className={item.id === current?.id ? styles.nodeActive : styles.node}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ol>
      {current && (
        <div role="status" className={styles.timelineDetail}>
          {current.title && <h4 className={styles.stepTitle}>{current.title}</h4>}
          <Prose body={current.body} />
        </div>
      )}
    </WidgetShell>
  );
}

/** 內嵌互動題外殼： the question itself stays the existing choice/sort/scale. */
export function InlineQuiz({ locale = "zh", messages: m, ariaLabel, children }: { locale?: string; messages: WidgetMessages; ariaLabel?: string; children: ReactNode }) {
  return (
    <WidgetShell kind="quiz" locale={locale} label={m.inlineQuiz} ariaLabel={ariaLabel}>
      {children}
    </WidgetShell>
  );
}

/* Reserved media interface ------------------------------------------- */

type MediaProps = {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  src?: string;
  caption?: string;
  transcript?: string;
};

function MediaFallback({ messages: m, caption, transcript }: Omit<MediaProps, "title" | "src">) {
  return (
    <div className="stack">
      <p className="muted small">{m.mediaPending}</p>
      {caption && <Prose body={caption} />}
      {transcript && <Prose body={transcript} />}
    </div>
  );
}

export function AudioPlayer({ locale = "zh", messages: m, title, ariaLabel, src, caption, transcript }: MediaProps) {
  return (
    <WidgetShell kind="media" locale={locale} label={title} ariaLabel={ariaLabel}>
      {src ? (
        <figure className={styles.figure}>
          <audio controls preload="metadata" aria-label={title} src={src} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      ) : (
        <MediaFallback messages={m} caption={caption} transcript={transcript} />
      )}
      {src && transcript && <FoldBlock locale={locale} label={m.fold} title={title}><Prose body={transcript} /></FoldBlock>}
    </WidgetShell>
  );
}

export function HotspotImage({
  locale = "zh",
  messages: m,
  title,
  ariaLabel,
  src,
  caption,
  transcript,
  points = [],
}: MediaProps & { points?: { id: string; x: number; y: number; label: string; body: string }[] }) {
  const [active, setActive] = useState<string>();
  const current = points.find((point) => point.id === active);
  return (
    <WidgetShell kind="media" locale={locale} label={title} ariaLabel={ariaLabel}>
      {src ? (
        <figure className={`${styles.figure} ${styles.hotspot}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={caption ?? title} loading="lazy" />
          {points.map((point) => (
            <button
              key={point.id}
              type="button"
              className={styles.hotspotPoint}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
              aria-pressed={point.id === active}
              aria-label={`${point.label}${punct(locale).open}${title}${punct(locale).close}`}
              onClick={() => setActive(point.id)}
            >
              +
            </button>
          ))}
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      ) : (
        <MediaFallback messages={m} caption={caption} transcript={transcript} />
      )}
      {current && (
        <div role="status" className={styles.timelineDetail}>
          <h4 className={styles.stepTitle}>{current.label}</h4>
          <Prose body={current.body} />
        </div>
      )}
    </WidgetShell>
  );
}

/* M3 priority widgets ------------------------------------------------- */

/** 可批註作答卷： student work line by line, authored annotation per line,
 * plus the teacher's own annotation saved per line. */
export function AnnotatedAnswerSheet({
  locale = "zh",
  messages: m,
  title,
  intro,
  lines,
  note,
  annotations,
  onAnnotate,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  intro?: string;
  lines: { id: string; label?: string; text: string; annotation?: string }[];
  note?: string;
  annotations: Record<string, string>;
  onAnnotate: (lineId: string, text: string) => void;
}) {
  const [open, setOpen] = useState<string>();
  return (
    <WidgetShell kind="annotated" locale={locale} label={m.annotatedAnswer} title={title} ariaLabel={ariaLabel}>
      {intro && <Prose body={intro} />}
      <ol className={styles.answerLines}>
        {lines.map((line) => (
          <li key={line.id} className={styles.answerLine}>
            {line.label && <p className={styles.speaker}>{line.label}</p>}
            <Prose body={line.text} />
            {line.annotation && (
              <>
                <button
                  type="button"
                  className="btn-secondary"
                  aria-label={`${m.annotation}${punct(locale).colon}${line.label ?? line.text.slice(0, 40)}`}
                  aria-expanded={open === line.id}
                  aria-controls={`annotation-${line.id}`}
                  onClick={() => setOpen(open === line.id ? undefined : line.id)}
                >
                  {m.annotation}
                </button>
                {open === line.id && (
                  <div id={`annotation-${line.id}`} role="status" className={styles.annotation}>
                    <Prose body={line.annotation} />
                  </div>
                )}
              </>
            )}
            <label className={styles.annotateField}>
              <span>
                {m.yourAnnotation}
                <span className="visually-hidden">{punct(locale).open}{line.label ?? line.text.slice(0, 40)}{punct(locale).close}</span>
              </span>
              <textarea
                rows={2}
                value={annotations[line.id] ?? ""}
                onChange={(event) => onAnnotate(line.id, event.target.value)}
              />
            </label>
          </li>
        ))}
      </ol>
      {note && <p className="muted small">{note}</p>}
    </WidgetShell>
  );
}

/** 可切換版本任務卡： one task, several versions, judgment per version. */
export function VersionTaskCard({
  locale = "zh",
  messages: m,
  title,
  versions,
  note,
  picked,
  onPick,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  versions: { id: string; label: string; body: string; judgment?: string }[];
  note?: string;
  picked?: string;
  onPick: (versionId: string) => void;
}) {
  const current = versions.find((version) => version.id === picked) ?? versions[0];
  return (
    <WidgetShell kind="versionTask" locale={locale} label={m.versionTask} title={title} ariaLabel={ariaLabel} showLabel>
      <div className={styles.timeline} role="group" aria-label={`${title}${punct(locale).open}${m.versionTask}${punct(locale).close}`}>
        {versions.map((version) => (
          <button
            key={version.id}
            type="button"
            aria-label={`${version.label}${punct(locale).open}${title}${punct(locale).close}`}
            aria-pressed={version.id === current?.id}
            className={version.id === current?.id ? styles.nodeActive : styles.node}
            onClick={() => onPick(version.id)}
          >
            {version.label}
          </button>
        ))}
      </div>
      {current && (
        <div role="status" className={styles.timelineDetail}>
          <Prose body={current.body} />
          {current.judgment && <p className={styles.highlight}>{current.judgment}</p>}
        </div>
      )}
      {note && <p className="muted small">{note}</p>}
    </WidgetShell>
  );
}

/** 可修改作業單： original text stays visible; the rewrite field starts
 * from the original and saves per field. */
export function EditableWorksheet({
  locale = "zh",
  messages: m,
  title,
  intro,
  fields,
  note,
  values,
  onEdit,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  intro?: string;
  fields: { id: string; label: string; original: string; hint?: string }[];
  note?: string;
  values: Record<string, string>;
  onEdit: (fieldId: string, text: string) => void;
}) {
  return (
    <WidgetShell kind="worksheet" locale={locale} label={m.editableWorksheet} title={title} ariaLabel={ariaLabel}>
      {intro && <Prose body={intro} />}
      {fields.map((field) => (
        <div key={field.id} className={styles.worksheetField}>
          <h4 className={styles.stepTitle}>{field.label}</h4>
          <p className="muted small">{m.originalText}</p>
          <Prose body={field.original} />
          <label className={styles.annotateField}>
            <span>
              {m.rewriteHere}
              <span className="visually-hidden">{punct(locale).open}{field.label}{punct(locale).close}</span>
            </span>
            <textarea
              rows={3}
              value={values[field.id] ?? field.original}
              onChange={(event) => onEdit(field.id, event.target.value)}
            />
          </label>
          {field.hint && <p className="muted small">{field.hint}</p>}
        </div>
      ))}
      {note && <p className="muted small">{note}</p>}
    </WidgetShell>
  );
}

/** 28 人點陣圖： one dot per person; switching series re-highlights. */
export function DotPlot({
  locale = "zh",
  messages: m,
  title,
  total,
  series,
  note,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  total: number;
  series: { id: string; label: string; count: number; note?: string }[];
  note?: string;
}) {
  const [active, setActive] = useState(series[0]?.id);
  const current = series.find((item) => item.id === active) ?? series[0];
  return (
    <WidgetShell kind="dotPlot" locale={locale} label={m.dotPlot} title={title} ariaLabel={ariaLabel}>
      <div className={styles.timeline} role="group" aria-label={`${title}${punct(locale).open}${m.dotPlot}${punct(locale).close}`}>
        {series.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.label}${punct(locale).open}${title}${punct(locale).close}`}
            aria-pressed={item.id === current?.id}
            className={item.id === current?.id ? styles.nodeActive : styles.node}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {current && (
        <div role="status" className="stack">
          <p className={styles.dotCount}>
            {m.peopleOf.replace("{count}", String(current.count)).replace("{total}", String(total))}
          </p>
          <div className={styles.dots} aria-hidden="true">
            {Array.from({ length: total }, (_, index) => (
              <span key={index} className={index < current.count ? styles.dotOn : styles.dotOff} />
            ))}
          </div>
          {current.note && <Prose body={current.note} />}
        </div>
      )}
      {note && <p className="muted small">{note}</p>}
    </WidgetShell>
  );
}

/** 科目切換案例卡： same ruler, switch the subject. */
export function SubjectCaseCard({
  locale = "zh",
  messages: m,
  title,
  columns,
  subjects,
  ariaLabel,
}: {
  locale?: string;
  messages: WidgetMessages;
  title: string;
  ariaLabel?: string;
  columns: [string, string];
  subjects: { id: string; label: string; cells: [string, string] }[];
}) {
  const [active, setActive] = useState(subjects[0]?.id);
  const current = subjects.find((subject) => subject.id === active) ?? subjects[0];
  return (
    <WidgetShell kind="subjectCase" locale={locale} label={m.subjectCase} title={title} ariaLabel={ariaLabel}>
      <div className={styles.timeline} role="group" aria-label={`${title}${punct(locale).open}${m.subjectCase}${punct(locale).close}`}>
        {subjects.map((subject) => (
          <button
            key={subject.id}
            type="button"
            aria-label={`${subject.label}${punct(locale).open}${title}${punct(locale).close}`}
            aria-pressed={subject.id === current?.id}
            className={subject.id === current?.id ? styles.nodeActive : styles.node}
            onClick={() => setActive(subject.id)}
          >
            {subject.label}
          </button>
        ))}
      </div>
      {current && (
        <div role="status" className={styles.subjectCells}>
          {columns.map((column, index) => (
            <div key={column} className={styles.subjectCell}>
              <h4 className={styles.stepTitle}>{column}</h4>
              <Prose body={current.cells[index]} />
            </div>
          ))}
        </div>
      )}
    </WidgetShell>
  );
}
