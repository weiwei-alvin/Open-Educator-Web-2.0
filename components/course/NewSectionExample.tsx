"use client";

/**
 * FIX-29: a new section assembled only from the teaching primitives.
 * Copy this shape when authoring a section; do not hand-write markup.
 * It is an example for authors, not a routed page, and its wording is
 * illustrative — real sections live in content/courses/<id>/units/.
 */
import { useState } from "react";
import {
  AlignmentMatrix,
  AnnotatedPair,
  ArtifactField,
  GatedReveal,
  RichProse,
  RubricBuilder,
} from "./primitives";

export function NewSectionExample() {
  const [judgement, setJudgement] = useState("");
  const [rubric, setRubric] = useState<Record<string, string>>({});
  return (
    <section className="stack">
      <RichProse body={"先看兩個版本。\n\n請您先寫下判斷，再打開參考解析。"} />
      <AnnotatedPair
        id="example-pair"
        title="兩個版本差在哪裡"
        columns={["原版", "改版"]}
        rows={[
          {
            label: "目標",
            cells: [
              { text: "學生理解現在完成式。" },
              { text: "學生能用現在完成式說自己的經驗。", mismatch: true },
            ],
          },
        ]}
      />
      <ArtifactField
        id="example-judge"
        label="您的判斷"
        hint="寫一句就可以。"
        value={judgement}
        onChange={setJudgement}
      />
      <GatedReveal
        id="example-answer"
        locked={!judgement.trim()}
        lockedText="先寫下您的判斷，參考解析才會打開。"
        showText="看參考解析"
        hideText="收起參考解析"
      >
        <RichProse body="改版把目標寫成學生做得到的事，證據才找得到。" />
      </GatedReveal>
      <AlignmentMatrix
        id="example-matrix"
        title="目標、證據、活動對得上嗎"
        columns={["目標", "證據", "活動"]}
        rows={[{ label: "這一課", cells: ["說自己的經驗", "自由造句", "先示範，再自己寫"] }]}
      />
      <RubricBuilder
        id="example-rubric"
        title="對照規準"
        criteria={[
          { id: "goal", label: "目標", levels: ["還看不出學生要做什麼", "寫得出學生要做的事"] },
        ]}
        value={rubric}
        onChange={(criterionId, level) => setRubric({ ...rubric, [criterionId]: level })}
      />
    </section>
  );
}
