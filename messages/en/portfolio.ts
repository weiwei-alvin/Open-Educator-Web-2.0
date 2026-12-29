import type { Translation } from "@/lib/fallback";
import type { portfolio as source } from "../zh/portfolio";

export const portfolio: Translation<typeof source> = {
  title: "Portfolio",
  intro:
    "How have I grown as a teacher? This is where what you tried, what you saw and what you thought at the time will come together, so you can look back on the path you have taken.",
  statusNote: "This keeps your difficulty, lesson plan, prediction, lesson reports and reflections, and your reports from shared experiments, in this browser only. Sharing is not available yet.",
  privacy: {
    title: "Written for you to read",
    body: "By default, only you can see your records. When you want to share, you choose one item at a time. Anything you don’t choose stays private.",
    noScores: "There are no scores and no rankings, and this is not an appraisal.",
  },
  records: {
    title: "Your records",
    loading: "Reading the records in this browser…",
    empty:
      "There are no records of yours in this browser yet. They will appear here once you take a unit and write a prediction, or join a shared experiment. Records don’t follow you to another device or browser, or survive clearing your browsing data.",
    emptyLink: "Start with “{unit}”",
    course: "Units you took",
    unitDone: "Finished",
    unitStep: "At step {n} of {m}",
    startedAt: "Started: {date}",
    done: "Plan finished, ready for your classroom",
    draft: "Draft",
    changed: "You have edited the worksheet since. This is still what you saved.",
    open: "Open the plan",
    practice: "Try it and report back",
    practiceOpen: "See report and reflection",
    continue: "Keep writing",
    remove: {
      restart: "Delete this record",
      restartQuestion: "This can’t be undone. Delete this record?",
      restartConfirm: "Delete",
      restartCancel: "Keep it",
    },
    flagship: {
      title: "Backward Design flagship course",
      summary: "{n} of {m} modules finished; {w} of 10 capstone pieces written. Finishing any module updates this right away.",
      modules: "Module progress",
      status: { "not-started": "Not started", started: "In progress", done: "Finished" },
      works: "Capstone pieces (ten)",
      workDraft: "Draft (written, awaiting your review)",
      workMissing: "Not yet done",
      openModule: "Open that module",
      practice: "Trial-teaching report",
    },
    export: {
      title: "Your records are yours to take",
      body: "This page makes the file and saves it to your device. Nothing is sent.",
      text: "Download as Markdown",
      data: "Download all data (JSON)",
      note: "Your records are only in this browser. Clearing browsing data, changing devices or closing a private window loses them, so download anything important. The Backup menu in the header exports everything and can restore a backup file.",
    },
  },
};
