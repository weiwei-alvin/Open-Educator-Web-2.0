"use client";

/**
 * The check question's options, rendered by SurveyJS (MIT).
 * Picking is not answering: the tutor's submit, hints and explanation
 * stay in Check.tsx; this only reports which option is picked.
 */
import { useEffect, useMemo } from "react";
import { punct } from "@/lib/punct";
import { Model } from "survey-core";
import { Survey } from "survey-react-ui";
import "survey-core/survey-core.min.css";

type Props = {
  locale: string;
  id: string;
  prompt: string;
  options: { id: string; label: string; note?: string }[];
  value?: string;
  disabled: boolean;
  onPick: (option: string) => void;
};

export function SurveyChoice({ locale, id, prompt, options, value, disabled, onPick }: Props) {
  const model = useMemo(() => {
    const survey = new Model({
      showNavigationButtons: false,
      showQuestionNumbers: "off",
      elements: [
        {
          type: "radiogroup",
          name: id,
          title: prompt,
          choices: options.map((option) => ({
            value: option.id,
            text: option.note ? `${option.label}${punct(locale).open}${option.note}${punct(locale).close}` : option.label,
          })),
        },
      ],
    });
    survey.onValueChanged.add((_sender, changed) => {
      if (typeof changed.value === "string") onPick(changed.value);
    });
    if (disabled) survey.mode = "display";
    if (value !== undefined) survey.setValue(id, value);
    return survey;
    // Rebuilt when the question ends (disabled) so the answer locks in;
    // option notes update through choices below without a rebuild.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, prompt, disabled]);

  useEffect(() => {
    const question = model.getQuestionByName(id);
    if (question) {
      question.choices = options.map((option) => ({
        value: option.id,
        text: option.note ? `${option.label}${punct(locale).open}${option.note}${punct(locale).close}` : option.label,
      }));
    }
  }, [model, id, options, locale]);

  return <Survey model={model} />;
}
