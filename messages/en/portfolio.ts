import type { Translation } from "@/lib/fallback";
import type { portfolio as source } from "../zh/portfolio";

export const portfolio: Translation<typeof source> = {
  title: "Portfolio",
  intro:
    "How have I grown as a teacher? This is where what you tried, what you saw and what you thought at the time will come together, so you can look back on the path you have taken.",
  statusNote: "For now this keeps your difficulty, lesson plan, small step and prediction, and your reports from shared experiments, in this browser only. Classroom reports for courses, reflections and sharing are not available yet.",
  privacy: {
    title: "Written for you to read",
    body: "By default, only you can see your records. When you want to share, you choose one item at a time. Anything you don’t choose stays private.",
    noScores: "There are no scores and no rankings, and this is not an appraisal.",
  },
  layers: {
    title: "This will grow into a timeline",
    intro: "Four ways to look back on the same experience. Part of “What I did” is here now. “What happened” and “What I thought” hold only your shared experiment reports so far. The rest is coming soon.",
    items: [
      {
        name: "What I did",
        body: "Courses you took and experiments you joined. The site notes these for you, so there is nothing to organise.",
      },
      {
        name: "What happened",
        body: "Evidence from your classroom, such as how students responded and the changes you noticed.",
      },
      {
        name: "What I thought",
        body: "Your reflections, long or short. What matters is keeping the thought you had at the time.",
      },
      {
        name: "What I gave",
        body: "Experience and work you chose to share with other teachers.",
      },
    ],
  },
  prompts: {
    title: "Not sure where to start? Answer three questions",
    intro: "Reports for shared experiments use these three questions. You can’t write other reflections here yet.",
    questions: ["What happened?", "What surprised you?", "What will you change next time?"],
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
    continue: "Keep writing",
    remove: {
      restart: "Delete this record",
      restartQuestion: "This can’t be undone. Delete this record?",
      restartConfirm: "Delete",
      restartCancel: "Keep it",
    },
    export: {
      title: "Your records are yours to take",
      body: "This page makes the file and saves it to your device. Nothing is sent.",
      text: "Download as Markdown",
      data: "Download all data (JSON)",
      note: "Your records are only in this browser. Clearing browsing data, changing devices or closing a private window loses them, so download anything important. Files can’t be imported back yet.",
    },
  },
};
