/**
 * Carries what a teacher typed on the home page to the micro-course page.
 * Held in memory only: never in the address, never stored, gone after a reload.
 */
let draft = "";

export const readDraft = () => draft;
export const setDraft = (text: string) => {
  draft = text;
};
