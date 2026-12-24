import type { Translation } from "@/lib/fallback";
import type { library as source } from "../zh/library";

export const library: Translation<typeof source> = {
  title: "Library",
  intro:
    "What materials can I use? Open Stack is our partner open library, with its own website and its own librarian. Later, you will be able to ask the librarian for materials from here.",
  statusNote: "The library is not connected yet. This page sends nothing.",
  consent: {
    title: "Read the consent card first, then decide whether to ask",
    intro:
      "The librarian works on another website. Before every request, you will see a consent card that spells out what this request contains.",
    sentTitle: "What would be sent",
    sentIntro: "A summary with identifying details removed, covering:",
    sent: [
      "The teaching problem you are stuck on",
      "Your teaching situation",
      "Your learners’ background",
      "Evidence summed up for the whole group",
    ],
    neverTitle: "What is never sent",
    neverIntro: "Anything that gives away who is involved, including:",
    never: [
      "Details that identify a student",
      "Details that identify a school",
      "Details that identify a class",
    ],
    rule: "It is sent only if you agree. If you don’t, nothing is sent.",
  },
  results: {
    title: "Every result comes with two things",
    items: [
      { name: "Source", body: "Where the material comes from, so you can go back to the original." },
      {
        name: "Licence",
        body: "How the material may be used, so you know before you adapt it or take it into class.",
      },
    ],
    note: "A person approves outside materials before they are recommended to you. Whether they suit your class is still your call.",
  },
};
