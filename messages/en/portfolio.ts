import type { Translation } from "@/lib/fallback";
import type { portfolio as source } from "../zh/portfolio";

export const portfolio: Translation<typeof source> = {
  title: "Portfolio",
  intro:
    "How have I grown as a teacher? This is where what you tried, what you saw and what you thought at the time will come together, so you can look back on the path you have taken.",
  statusNote: "Nothing is being recorded yet. This page keeps no information about you.",
  privacy: {
    title: "Written for you to read",
    body: "By default, only you can see your records. When you want to share, you choose one item at a time. Anything you don’t choose stays private.",
    noScores: "There are no scores and no rankings, and this is not an appraisal.",
  },
  layers: {
    title: "One timeline, four layers",
    intro: "Four ways to look back on the same experience.",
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
    intro: "They are only prompts, and you can skip any of them. You can’t write here yet.",
    questions: ["What happened?", "What surprised you?", "What will you change next time?"],
  },
  export: {
    title: "Your records are yours to take",
    body: "You will be able to export all of your records as files and keep them yourself.",
  },
};
