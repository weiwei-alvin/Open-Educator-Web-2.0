import type { Translation } from "@/lib/fallback";
import type { syllabus as source } from "../zh/syllabus";

export const syllabus: Translation<typeof source> = {
  backToSyllabus: "Back to the syllabus",
  startCourse: "Start this course",
  startModule: "Start this module",
  openNow: "Available now",
  opening: "Opening over time",
  hoursUnit: "h",
  output: "Output",
  competencyHeading: "Which teaching competencies does this course practise?",
  courseInfo: "Course information",
  competencyIntro:
    "These are the competencies this course actually teaches, grouped by the site's 15 competency domains. This is a pilot mapping, not yet expert-reviewed; it only helps you see what the course practises. It is not a level, and finishing a module never upgrades it automatically.",
  competencyEvidence: "What counts as evidence",
  competencyModules: "Practised in",
  viewModules: "View course modules",
  allModulesOpen: "Every module below is available; tap one to start.",
  metaLine: "{modules} modules · about {hours} hours for the full course",
  metaWeeks: "suggested {weeks} weeks",
  cloAll: "See all {n} course learning outcomes",
  guidingQuestions: "Guiding question for each module",
  capstoneAll: "View all {n} deliverables",
};
