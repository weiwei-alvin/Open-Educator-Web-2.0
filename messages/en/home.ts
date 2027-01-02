import type { Translation } from "@/lib/fallback";
import type { home as source } from "../zh/home";

export const home: Translation<typeof source> = {
  title: "Bring a question and try it with other teachers.",
  intro:
    "Open Educator Web is a training and shared-experiment space for teachers: learn a teaching method here, try it in your classroom, and experiment alongside fellow teachers.",
  todayOne: "Just one thing today",
  todayNote: "About 10 minutes. Stop when it is done; the other entries are below, no need to read them all.",
  directEntry: "Check my assessment",
  firstCourse: {
    heading: "First course",
    title: "Backward design, through the present perfect",
    body: "Decide what students should be able to do, choose the evidence that would show it, then plan the activities. Three units, free, no sign-up. This is the Academy's first course; more courses will open over time.",
    link: "Start the first course",
    syllabusLink: "See the full 24-hour syllabus",
  },
  academy: {
    heading: "Academy",
    title: "A map of teacher training, not just one course",
    body: "A universal core, a cluster core shared by related subjects, and a subject specialization. English and Mandarin tracks are open first, with more subjects added as research completes. See the whole profession first, then decide which part you want to build.",
    link: "See the Academy map",
  },
  agentic: {
    heading: "Open Agentic: training that comes to you",
    body: "You do not have to come to this website first. Describe a classroom difficulty in the AI you already use, and with your consent an OEW agent is invited in to walk through a short lesson with you, adjust one activity, and hand back a summary.",
    steps: [
      { name: "1. Say what is hard", detail: "In your own AI, describe the stuck moment in your own words." },
      { name: "2. Invited only with consent", detail: "You see exactly what would be sent first. Without your consent, nothing connects and nothing is sent." },
      { name: "3. One small step together", detail: "The agent guides a micro-course, helps you choose one small step for class, and returns a summary." },
    ],
    agentsLabel: "Three agents you can try now",
    agents: [
      { name: "Growth Companion", detail: "Listens first, then brings in the right role to help." },
      { name: "Challenge Diagnoser", detail: "Turns a stuck point into possible causes you can check." },
      { name: "Learning Tutor", detail: "Teaches with examples and practice inside the course; it does not write your lesson plan." },
    ],
    control: "You stay in control: no connection before consent, teaching judgments are yours, and sharing is your choice.",
    status: "The cross-site demo caller is live at oew-demo-caller.pages.dev: a separate site that invites OEW only after you agree on the consent card.",
    link: "Try it on this site",
  },
  experiment: {
    heading: "Try this round with us",
    topic: "Where does the AI answer go wrong?",
    topicMark: "wrong",
    body: "Give students an answer written by AI. It reads smoothly and sounds credible, but hides one plausible key error. Ask them to find it and explain why it is wrong.",
    more: "Read about this round and see examples in four subjects",
    levelsLabel: "Three ways to take part",
    levels: {
      observe: { name: "Watch", action: "Read about the topic and see four examples" },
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
