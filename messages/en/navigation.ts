import type { Translation } from "@/lib/fallback";
import type { navigation as source } from "../zh/navigation";

export const navigation: Translation<typeof source> = {
  breadcrumbLabel: "Where you are",
  currentHere: "Current page",
  crumbs: {
    home: "Home",
    pathway: "My learning",
    academy: "Academy",
    studio: "Studio",
    portfolio: "Portfolio",
    library: "Library",
    community: "Peers",
    about: "About",
    help: "Help",
    "micro-course": "Micro-course",
    courses: "Courses",
    course: "Course",
    unit: "Course unit",
    practice: "Classroom practice",
    round: "This round",
    report: "Report",
    story: "Story",
    syllabus: "Syllabus",
    feedback: "Feedback",
  },
  welcome: {
    title: "Where would you like to start growing today?",
    body: "You do not need to understand the whole site first. Pick one thing you want to do now; you can close this guide any time.",
    tasks: {
      stuck: { name: "Solve a teaching problem", body: "Name a moment that got stuck, and find likely causes and a next step together." },
      learn: { name: "Build professional skill", body: "See the training map and the course open now, starting with backward design." },
      resume: { name: "Continue an unfinished task", body: "Return to where you left off and carry on." },
    },
    dismiss: "Close guide",
    localNote: "Guide state stays in this browser and never changes your learning records.",
  },
  intro: {
    title: "Meet OEW",
    stepOf: "Step {n} of {m}",
    steps: [
      { title: "Start from your teaching problem", body: "Name the stuck moment first. You do not need the answer, or a professional diagnosis, before you begin." },
      { title: "Find a method that fits", body: "Look at learning paths, courses and resources, and take only what you can use now." },
      { title: "Take it back to class", body: "Design one small, checkable classroom experiment and try it once." },
      { title: "Review and grow", body: "Use what students actually did to decide whether to keep, adjust or stop, then take the next step." },
    ],
    previous: "Back",
    next: "Next",
    finish: "Start my first task",
    skip: "Skip introduction",
  },
  tour: {
    label: "Site tour",
    stepOf: "Step {n} of {m}",
    previous: "Back",
    next: "Next",
    skip: "Skip tour",
    finish: "Done",
    steps: [
      { title: "Two doors, pick one", body: "Two doors: this round's shared experiment, or name a stuck classroom moment. Not sure where to start? Start with what is stuck." },
      { title: "First course: backward design", body: "Through the present perfect example, in 15 to 45 minutes, ending with one small step for your own lesson." },
      { title: "The Academy is a training map", body: "A universal core, a cluster core, and subject specialization—English and Mandarin tracks are open first, with other subjects added as research completes. See the whole map, then choose what to build." },
      { title: "Help lives here", body: "Forgot how something works, or want this tour again? Come back through Help in the menu." },
      { title: "My learning picks up where you left off", body: "Courses you started and experiments awaiting a report live here, ready when you return." },
    ],
  },
  hints: {
    microCourse: {
      purpose: "This page helps you name a stuck moment, find likely causes, then take a short lesson.",
      next: "Next: pick the cause closest to your situation, or rewrite it. The note above the box says where your words go: Send sends them to AI, or use the fixed options to keep them on this device.",
    },
    course: {
      purpose: "This course is organized into the open units below. You can read and practice in order; your answers and progress save automatically in your browser.",
      next: "Next: start with the first open unit, then return to the Academy to explore other disciplines and courses.",
    },
    courseFull: {
      purpose: "This is a complete modular course. You can read the syllabus for an overview or start straight from the first open unit; your progress saves automatically in your browser.",
      next: "Next: select the start button above to work through the modules in order; each module builds toward your classroom design.",
    },
    courseMicro: {
      purpose: "This is a short micro-learning entry: work through a focused classroom example, then apply the method to your own topic. Full course syllabuses live in the Academy.",
      next: "Next: after a unit, use the worksheet on your own topic and choose one small step for your classroom.",
    },
    consent: {
      purpose: "The consent card shows exactly what would be sent.",
      next: "You can confirm, decline, or go back and edit. Nothing is sent without your confirmation.",
    },
  },
  help: {
    title: "Guide and help",
    intro: "Not sure where to start, or want to see the guide again? Start here.",
    replay: "Replay the first-time guide",
    replayNote: "Replaying only resets the guide. Your learning records stay untouched.",
    sections: [
      { title: "Meet OEW", body: "A training and shared-experiment space for teachers: learn a method, try it in class, experiment with peers.", link: "Read about OEW" },
      { title: "First visit", body: "Pick one thing from the home page: solve a teaching problem, or look at the course first.", link: "Start from home" },
      { title: "Solve a teaching problem", body: "Name the stuck moment, clarify likely causes, confirm the consent card, then enter the micro-course.", link: "Go to the micro-course" },
      { title: "Learn and train", body: "The Academy is a training map: a universal core, a cluster core, and subject specialization. English and Mandarin tracks are open first, with other subjects added as research completes.", link: "See the Academy" },
      { title: "Classroom practice", body: "Turn a method into one small step, report evidence and reflection, then keep, adjust or stop.", link: "See my learning" },
      { title: "AI and your data", body: "The whole flow works without AI. When AI is used, the page first says whether your message will be sent to the AI. Learning records stay in your browser by default.", link: "See your portfolio" },
    ],
  },
};
