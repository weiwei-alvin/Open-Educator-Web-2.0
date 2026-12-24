import type { Progress } from "@/lib/course/progress";
import type { Block, CaseBlock, ChoiceBlock, CompareBlock } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import styles from "./BlockView.module.css";

type Props = {
  block: Block<string>;
  progress: Progress;
  messages: Messages["course"];
  onChoose: (option: string) => void;
  onWrite: (text: string) => void;
};

/** Types without a case here are rejected in open units by lib/course/validate.ts. */
export function BlockView({ block, progress, messages, onChoose, onWrite }: Props) {
  switch (block.type) {
    case "text": {
      const reply = block.byChoice?.options[progress.choices[block.byChoice.choice]];
      return (
        <div className="stack prose">
          {block.body && <p>{block.body}</p>}
          {reply && <p className={styles.reply}>{reply}</p>}
        </div>
      );
    }
    case "case":
      return <Case block={block} />;
    case "choice":
      return (
        <Choice
          block={block}
          picked={progress.choices[block.id]}
          messages={messages}
          onChoose={onChoose}
        />
      );
    case "compare":
      return <Compare block={block} sampleNote={messages.sampleNote} />;
    case "reflection":
      return (
        <div className={`stack prose ${styles.reflection}`}>
          <label htmlFor={`block-${block.id}`}>{block.prompt}</label>
          <textarea
            id={`block-${block.id}`}
            rows={5}
            autoComplete="off"
            aria-describedby={`hint-${block.id}`}
            value={progress.reflections[block.id] ?? ""}
            onChange={(event) => onWrite(event.target.value)}
          />
          <p id={`hint-${block.id}`} className="muted small">
            {block.hint}
          </p>
        </div>
      );
    default:
      return null;
  }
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
  messages: Messages["course"];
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

function Compare({ block, sampleNote }: { block: CompareBlock<string>; sampleNote: string }) {
  const hasSample = block.rows.some(({ cells }) => cells.some((cell) => cell.sample));
  return (
    <div className="stack">
      <h3 id={`title-${block.id}`}>{block.title}</h3>
      {/* Explicit roles keep the table semantics when CSS stacks the cells on phones. */}
      <table role="table" className={styles.compare} aria-labelledby={`title-${block.id}`}>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" />
            {block.columns.map((column) => (
              <th key={column} role="columnheader" scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {block.rows.map(({ label, cells }) => (
            <tr key={label} role="row">
              <th role="rowheader" scope="row">
                {label}
              </th>
              {cells.map(({ text, sample, mismatch }, index) => (
                <td key={block.columns[index]} role="cell">
                  <span className={styles.cellColumn} aria-hidden="true">
                    {block.columns[index]}
                  </span>
                  <span className={mismatch ? styles.mismatch : undefined}>{text}</span>
                  {sample && (
                    <span lang="en" className={styles.sample}>
                      {sample}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {hasSample && <p className="muted small">{sampleNote}</p>}
    </div>
  );
}
