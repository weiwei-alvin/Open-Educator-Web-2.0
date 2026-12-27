import type { Translation } from "@/lib/fallback";
import type { studio as source } from "../zh/studio";

export const studio: Translation<typeof source> = {
  title: "Studio",
  intro:
    "How do I use this in my teaching? Here, teachers try the same idea at the same time, each in their own classroom, then come back to compare what happened.",
  statusNote: "You can join round one. Reports stay in your own browser. You can’t share them or see other teachers’ results yet.",
  round: {
    title: "Where does the AI answer go wrong?",
    lead: "This is the topic of the first shared experiment. Each round lasts two weeks.",
    task: "Students read an answer written by AI. It sounds fluent and credible, but it contains one key error that is easy to believe. They find the error and explain why it is wrong.",
    teacher:
      "The error is made easier or harder to suit the subject and the students’ age. A teacher checks every answer before it goes into the classroom.",
    link: "See the topic, examples and ways to take part",
  },
  later: {
    title: "Worksheets and lesson plans",
    body: "Unit 3 of the first course has a worksheet for turning an idea into a lesson plan you can use tomorrow.",
    link: "Open the worksheet",
  },
};
