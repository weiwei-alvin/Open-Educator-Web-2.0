import type { Translation } from "@/lib/fallback";
import type { microCourse as source } from "../zh/micro-course";

export const microCourse: Translation<typeof source> = {
  title: "I’m stuck in class",
  intro:
    "Write down something that has been hard to teach lately. Three AI agents will help you list two or three possible causes, then take you to a short lesson. You decide which cause fits.",
  loadFailed: "The chat could not load. You can still go straight to the lesson:",
  chat: {
    label: "What has been hard to teach lately?",
    placeholder: "For example: they pass the grammar quiz but never use it when they write…",
    disclosure: "Once you send it, what you write goes through this site’s Cloudflare Worker to an AI model on Ollama Cloud. This site does not log conversations. Please leave out the names of students, schools, classes or anyone else.",
    sendFirst: "Agree and send",
    send: "Send",
    empty: "Nothing written yet. One sentence is enough.",
    you: "You",
    assistant: "Growth companion (AI)",
    working: "Working on it…",
    failed: "That didn’t finish. Please send it again.",
    agents: {
      growth_companion: "The growth companion is reading your difficulty…",
      challenge_diagnoser: "The challenge diagnoser is listing possible causes…",
      learning_tutor: "The learning tutor is looking for a lesson…",
    },
    openUnit: "Open Unit 1: Why can’t they use what I taught?",
    hypothesesTitle: "Which is closest to your class?",
    modeAgent: "Put together by AI from what you wrote. These are hypotheses, not conclusions.",
    modeScripted: "Scripted mode, not AI. These are common possibilities written in advance. Nothing you wrote was analysed.",
    support: "Supports it",
    counter: "Against it",
    missing: "Still missing",
    edit: "Pick one, then edit it if you like",
    choose: "Use this one",
    chooseFirst: "Pick one first, or write your own.",
    chosen: "Chosen.",
    pickMessage: "The hypothesis I chose is: “{text}”. Please take me to Unit 1.",
    scriptedStatus: "Now in scripted mode, not AI.",
    reasons: {
      budget_month: "This month’s AI budget is used up. It resets next month.",
      budget_day: "Today’s AI budget is used up. It resets tomorrow.",
      budget_hour: "This hour’s AI budget is used up. It resets on the hour.",
      session_cost: "This conversation has reached its AI limit.",
      ip_sessions: "This network has reached today’s AI limit. It resets tomorrow.",
      model_unavailable: "The AI model is unavailable right now.",
      schema_invalid: "The AI did not return usable hypotheses, so the ones below were written in advance. They are not an AI analysis.",
    },
  },
};
