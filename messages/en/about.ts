import type { Translation } from "@/lib/fallback";
import type { about as source } from "../zh/about";

export const about: Translation<typeof source> = {
  title: "About Open Educator Web",
  intro:
    "This is a professional growth and training space for every educator. We want a teacher’s first feeling here to be “I can try this too.”",
  mission: {
    heading: "Mission",
    body: "Give teachers the chance to be taught and trained themselves: to build a framework for their teaching, see what is missing, and have a path for filling the gaps step by step.",
    belief:
      "Our aim is not to make AI a better teacher. It is to give every teacher the chance to become a better one.",
  },
  method: {
    heading: "Method",
    items: [
      { term: "Shared experiments", detail: "One topic per cycle, tried out together." },
      { term: "Real courses", detail: "Lessons you can sit down with and finish." },
      { term: "A personal portfolio", detail: "A record that lets you see how far you have come." },
    ],
  },
  loop: {
    heading: "Begin here, grow here, give back here",
    steps: [
      "Learn here.",
      "Put it into practice in your own classroom.",
      "Once you are on firm ground, come back to share, propose ideas and lead experiments.",
      "Keep the next teacher company along the way.",
    ],
  },
  not: {
    heading: "What this is not",
    items: [
      "Not a course warehouse or a list of materials.",
      "Not an AI lesson-planning tool.",
      "Not a system for ranking or evaluating teachers: no overall scores, no rankings, no certification.",
    ],
  },
  agentic: {
    heading: "The Open Agentic Web idea",
    body: "OEW follows the Open Agentic Web idea: a website is not only for people to read, it also publicly describes what its agents can do, so another AI can invite them with the teacher’s consent. Training is then not locked inside one website; it goes to where the teacher is struggling.",
    items: [
      "Open: each agent’s capabilities are described publicly, so anyone can check what it does.",
      "Interoperable: a teacher’s own AI can invite an OEW agent, with no new tool and no new sign-up.",
      "Teacher in control: no connection before consent, the teacher sees what would be sent first, and nothing is sent without agreement.",
    ],
    status: "Three agents can be tried on this site now. The cross-site demo caller is live at oew-demo-caller.pages.dev and invites OEW only after consent.",
  },
  roster: {
    heading: "Eighteen AI agents",
    body: "An agent is an AI role with its own job. These are eighteen logical roles, not eighteen separate AI models. They can share one model, and fixed rules are enough for some of the work.",
    contact:
      "Only the growth companion talks with teachers directly. The others help in the background. Teaching judgments, and whether to share anything, are always the teacher’s to decide.",
    status:
      "Only the growth companion, the challenge diagnoser and the learning tutor can be tried so far. Roles marked “Planned” are not running yet, and the list describes the job intended for them.",
    tryIt: "Try it in “I’m stuck in class”",
    groups: {
      oew: {
        heading: "OEW main site",
        note: "A01 to A04 exist on the 1.0 site. The new site opens three roles first, and the rest are still planned.",
      },
      openStack: {
        heading: "Open Stack library",
        note: "Open Stack is a separate, independent site. Both roles exist there, but their connection to the new site is not complete and must be tested again.",
      },
      internal: {
        heading: "Internal operations",
        note: "These four roles only help make and check content. They take no part in conversations with teachers, and a person makes the final decision to publish.",
      },
    },
    roles: {
      A01: { name: "Growth Companion", does: "Talks with teachers, finds out what they need and brings in the right role to help." },
      A02: { name: "Challenge Diagnoser", does: "Turns a teaching problem into two or three possible causes that can be checked, and says what information is missing." },
      A03: { name: "Learning Path Designer", does: "Plans what to learn next based on the teacher’s problem, and designs small experiments to try in class." },
      A04: { name: "Reflection Partner", does: "Compares what happened before and after a classroom trial, and helps the teacher decide to keep, adjust or stop." },
      A05: { name: "Learning Tutor", does: "Helps teachers understand ideas within a course through explanations, examples, hints and short exercises. It does not write lesson plans for them." },
      A06: { name: "Progress Tracker", does: "Reads learning records, points out where things have paused or which experiment still needs a report, and suggests what to do today." },
      A07: { name: "Competency Assessor", does: "Reviews work and evidence against a rubric, gives reasons and points out what is missing. It never changes a competency level automatically." },
      A08: { name: "Instructional Design Coach", does: "Checks lessons that teachers design for students: whether goals, activities and assessment match, and whether the difficulty is right." },
      A09: { name: "Knowledge Navigator", does: "Explains how ideas connect across disciplines, what to understand first and why something is worth learning." },
      A10: { name: "Retention Coach", does: "Schedules review at suitable times, and uses varied teaching situations to practice ideas that are easy to forget or get wrong." },
      A11: { name: "Portfolio Curator", does: "Gathers courses, experiments, reflections and work into a story of growth, with no scores or rankings." },
      A12: { name: "Classroom Simulator", does: "Simulates responses from students at different levels so teachers can rehearse. Results are labeled as simulated and are not evidence of real classroom effect." },
      B01: { name: "Librarian", does: "With the teacher’s consent, looks for materials in the open library and states their source and license." },
      B02: { name: "Catalog Specialist", does: "Works inside the library, checking the catalog and its rules to help the librarian find the right materials." },
      I01: { name: "Curriculum Architect", does: "Plans disciplines, modules and courses, and what should be learned before what." },
      I02: { name: "Course Author", does: "Turns approved research into interactive courses." },
      I03: { name: "Academic Reviewer", does: "Checks theory, citations, evidence and teaching quality." },
      I04: { name: "License Auditor", does: "Checks source licenses, permitted uses and the conditions for making content public." },
    },
  },
};
