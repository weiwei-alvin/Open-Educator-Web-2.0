import type { Messages } from "../i18n.ts";

/**
 * Only the course messages the unit player itself shows. The rest of
 * Messages["course"] (syllabus links, the diagnostic / analysis / capstone / pre-post
 * reports) is used by other components, and sending all of it
 * to the browser on every module page is payload nobody reads (FIX-21).
 */
export type PlayerMessages = Omit<
  Messages["course"],
  | "reviewStatus"
  | "backToAcademy"
  | "startFirst"
  | "syllabusLink"
  | "unitsHeading"
  | "backToCourse"
  | "diagnostic"
  | "analysisReport"
  | "capstone"
  | "practiceReport"
  | "prepost"
>;

const playerKeys = [
  "privacy",
  "stepsLabel",
  "stepCount",
  "feedback",
  "feedbackNote",
  "sampleNote",
  "method",
  "tutor",
  "concepts",
  "back",
  "next",
  "finish",
  "needChoice",
  "needCheck",
  "needReflection",
  "referenceAnswer",
  "finished",
  "nextUnit",
  "cannotSave",
  "autoSaved",
  "autoSaveNote",
  "restart",
  "restartQuestion",
  "restartConfirm",
  "restartCancel",
  "minutesLeft",
  "stepMinutes",
  "rubric",
  "resumeHere",
  "doneStep",
  "focusMode",
  "glossary",
  "extendedReading",
  "widgets",
  "loadingStep",
  "loadFailed",
  "retryLoad",
  "timer",
] as const satisfies readonly (keyof PlayerMessages)[];

export function playerMessages(messages: Messages["course"]): PlayerMessages {
  return Object.fromEntries(playerKeys.map((key) => [key, messages[key]])) as PlayerMessages;
}
