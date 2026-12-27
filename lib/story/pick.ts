import type { ShownStory, Story } from "./types.ts";

/** The first story approved in this language, or undefined: the flow then goes on without one. */
export function pickStory(stories: Story[], language: "zh" | "en"): ShownStory | undefined {
  for (const { teacher, source, texts } of stories) {
    const text = texts[language];
    const name = teacher.name[language];
    const how = source[language];
    if (text && name && how) {
      return { relation: teacher.relation, name, source: how, title: text.title, paragraphs: text.paragraphs };
    }
  }
  return undefined;
}
