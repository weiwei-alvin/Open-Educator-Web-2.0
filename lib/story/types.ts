import type { Localized } from "../course/types.ts";

type Approval = { by: string; date: string };
type StoryText = { title: string; paragraphs: string[]; approved: Approval };

/**
 * A real teacher's account (SPEC §5.5, §9). Each language is approved separately, because a
 * translation is a new text. Format: content/story.schema.json.
 */
export type Story = {
  id: string;
  teacher: { relation: "founder" | "teacher"; anonymous: boolean; name: Localized };
  /** How the words were collected and who edited them. Shown to readers. */
  source: Localized;
  consent: Approval & { scope: string };
  texts: { zh?: StoryText; en?: StoryText };
};

export type ShownStory = {
  relation: Story["teacher"]["relation"];
  name: string;
  source: string;
  title: string;
  paragraphs: string[];
};
