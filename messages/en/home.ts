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
    body: "Write down one recent moment when you got stuck. Then look for possible causes, take a short lesson, and choose one small step to bring back to class.",
    label: "My students…",
    placeholder: "For example: get the grammar quiz right, but can’t use it in their writing…",
    hint: "Please leave out student names, classes and schools. The button takes your words to the next page. Nothing is sent yet; you decide there whether to use AI.",
    submit: "Look for possible causes",
    empty: "Nothing written yet. Start with one moment from class. One sentence is enough.",
  },
};
