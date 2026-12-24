import type { Translation } from "@/lib/fallback";
import type { home as source } from "../zh/home";

export const home: Translation<typeof source> = {
  title: "Bring a question and try it with other teachers.",
  experiment: {
    heading: "Try this round with us",
    topic: "Where does the AI answer go wrong?",
    topicMark: "wrong",
    body: "Give students an answer written by AI. It reads smoothly and sounds credible, but hides one plausible key error. Ask them to find it and explain why it is wrong.",
    notOpen: "Round one hasn’t started, so there are no participants or past summaries to show. Have a look at the three ways to take part. Any of them is a good choice.",
    levelsLabel: "Three ways to take part",
    levels: {
      observe: { name: "Watch", action: "Read the topic, articles and summary" },
      try: { name: "Try once", action: "Take one small step in class and report in three sentences" },
      full: { name: "Full experiment", action: "Try twice, with evidence and reflection" },
    },
  },
  bottleneck: {
    heading: "I’m stuck in my class",
    body: "Write down one recent moment when you got stuck. In time, this will help you find possible causes and choose one small step to try tomorrow.",
    label: "My students…",
    placeholder: "For example: get the grammar quiz right, but can’t use it in their writing…",
    hint: "Please leave out student names, classes and schools.",
    submit: "Send my problem",
    empty: "Nothing written yet. Start with one moment from class. One sentence is enough.",
    result: "Diagnosis is coming soon and can’t look at your problem yet. What you wrote was not sent or saved, and it disappears when you leave this page.",
  },
};
