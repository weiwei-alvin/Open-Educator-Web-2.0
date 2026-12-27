import stories from "@/content/stories.json";
import { pickStory } from "./pick";
import type { Story } from "./types";

// Checked against content/story.schema.json by scripts/check-content.ts before each build.
export const getStory = (language: "zh" | "en") => pickStory(stories as unknown as Story[], language);
