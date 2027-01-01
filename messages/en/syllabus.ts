import type { Translation } from "@/lib/fallback";
import type { syllabus as source } from "../zh/syllabus";

export const syllabus: Translation<typeof source> = {
  backToSyllabus: "Back to the syllabus",
  startCourse: "Start this course",
  startModule: "Start this module",
  openNow: "Open now",
  opening: "Opening over time",
  hoursUnit: "h",
  output: "Output",
  competencyHeading: "Competencies this course addresses (pilot mapping)",
  competencyIntro:
    "These are the competencies this course actually teaches, grouped by the site's 15 competency domains. This is a pilot mapping, not yet expert-reviewed; it only helps you see what the course practises. It is not a level, and finishing a module never upgrades it automatically.",
  competencyEvidence: "What counts as evidence",
  competencyModules: "Practised in",
};
