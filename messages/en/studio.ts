import type { Translation } from "@/lib/fallback";
import type { studio as source } from "../zh/studio";

export const studio: Translation<typeof source> = {
  title: "Studio",
  intro:
    "How do I use this in my teaching? Here, teachers try the same idea at the same time, each in their own classroom, then come back to compare what happened.",
  statusNote: "Round one has not started. You can’t join or send a report yet.",
  round: {
    title: "Where does the AI answer go wrong?",
    lead: "This is the topic of the first shared experiment. Each round lasts two weeks.",
    task: "Students read an answer written by AI. It sounds fluent and credible, but it contains one key error that is easy to believe. They find the error and explain why it is wrong.",
    teacher:
      "The error is made easier or harder to suit the subject and the students’ age. A teacher checks every answer before it goes into the classroom.",
  },
  ways: {
    title: "Three ways to take part, and all of them count",
    intro:
      "Choose what fits the two weeks you have. Any of the three is a good choice, and you don’t need to work up from the first to the last.",
    keepsLabel: "What is kept",
    observe: {
      name: "Watch",
      body: "Read the topic, the background articles and the closing summary. There is nothing to try in class and nothing to hand in.",
      keeps: "What you have read, if you choose to keep it.",
    },
    try: {
      name: "Try once",
      body: "Take one small step in class, then report back in three sentences: what happened, what surprised you, and what you would change next time.",
      keeps: "One short report from your classroom.",
    },
    full: {
      name: "Full experiment",
      body: "Write down a prediction and try it. Look at other teachers’ early results, adjust, and try again. Then gather your classroom evidence and write a reflection.",
      keeps: "Two attempts, your classroom evidence and your reflection.",
    },
  },
  flow: {
    title: "How the fourteen days run",
    intro:
      "Different ages, subjects and classes may lead to different results. Those differences are what we want to compare.",
    phases: [
      {
        days: "Days 1–3",
        name: "Meet the topic",
        body: "The topic is announced. Read the background, choose a version that suits your class and write down a prediction.",
      },
      {
        days: "Days 4–7",
        name: "First try",
        body: "Try it once in class and note how students respond.",
      },
      {
        days: "Days 8–11",
        name: "Adjust and try again",
        body: "Look at other teachers’ early results, change one thing and try again.",
      },
      {
        days: "Days 12–14",
        name: "Report and sum up",
        body: "Send in your results. Agents (the site’s AI helpers) sort out the shared patterns, the editors write a one-page summary, and the next topic is announced.",
      },
    ],
  },
  later: {
    title: "Worksheets and lesson plans",
    body: "Unit 3 of the first course has a worksheet for turning an idea into a lesson plan you can use tomorrow.",
    link: "Open the worksheet",
  },
};
