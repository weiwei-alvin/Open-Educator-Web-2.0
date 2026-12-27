import type { WorksheetBlock } from "@/lib/course/types";
import type { Messages } from "@/lib/i18n";
import type { MicroCourseRecord, SheetField } from "@/lib/portfolio/record";
import styles from "./Worksheet.module.css";

type Props = {
  plan: { fields: Record<SheetField, string>; from_example: readonly SheetField[] };
  record?: MicroCourseRecord;
  status: string;
  block: WorksheetBlock<string>;
  labels: Messages["worksheet"]["labels"];
};

/** Paper version: form controls would cut off long text. Hidden on screen. */
export function PlanPrint({ plan, record, status, block, labels }: Props) {
  return (
    <article className={`print-only ${styles.paper}`}>
      <h1>{plan.fields.topic.trim() || labels.planTitle}</h1>
      <p>{status}</p>
      <dl>
        {record?.difficulty.trim() && (
          <div>
            <dt>{labels.difficulty}</dt>
            <dd>{record.difficulty}</dd>
          </div>
        )}
        {record?.hypotheses.map((item) => (
          <div key={item.text}>
            <dt>{labels.hypothesis}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
        {block.fields.map(({ id, label }) => (
          <div key={id}>
            <dt>
              {label}
              {plan.from_example.includes(id as SheetField) && ` (${labels.fromExample})`}
            </dt>
            <dd>{plan.fields[id as SheetField].trim() || labels.blank}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
