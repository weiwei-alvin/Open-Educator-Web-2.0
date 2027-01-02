import type { Translation } from "@/lib/fallback";
import type { worksheet as source } from "../zh/worksheet";

export const worksheet: Translation<typeof source> = {
  editor: { bold: "Bold", list: "List" },
  privacy:
    "No sign-in needed. What you write is saved automatically in this browser on this device and is never sent. Anyone else using this browser can see it too, so please leave out the names of students, classes and schools.",
  cannotSave:
    "This browser doesn’t let the site save data. You can keep writing, but download your plan before you leave or it will be lost.",
  difficulty: { label: "Where you are stuck", hint: "One or two sentences in your own words. You can leave this blank." },
  hypothesis: {
    title: "The hypothesis you chose",
    agent: "Drafted by AI from what you wrote. It is a hypothesis, not a conclusion.",
    scripted: "A common possibility written in advance, not an AI analysis.",
    edited: "A hypothesis you rewrote.",
  },
  start: {
    title: "Where to start",
    hint: "The example fills the boxes below, and you can edit it directly. If you switch examples, what you wrote stays.",
    note: "The examples were written for illustration and have not been tried in a real classroom.",
    fromDifficulty: "A draft based on your difficulty",
    example: "Example: {name}",
    blank: "Blank",
  },
  groups: {
    goal: "First, the result you want",
    evidence: "Then, the evidence",
    activities: "Last, the activities",
    next: "Your next lesson",
  },
  nextIntro: "These three are yours to write, so they are not filled in for you.",
  fromExample: "Example text",
  fromDifficulty: "Draft text",
  suggestion: "For example: {text}",
  check: {
    title: "Check whether it lines up",
    button: "Check goal, evidence and activities",
    note: "These are fixed rules that only look at the words you used. This is not AI and it can be wrong. A suggested wording is only filled in if you press apply, and you can edit it afterwards.",
    clear: "Nothing seems out of line. That doesn’t prove the plan will work. What happens in class will tell you.",
    found: "Places worth another look: {n}",
    missingRequired: "These boxes are still empty, and the plan cannot be finished without them: {fields}",
    items: {
      "topic-changed":
        "You changed the topic, but this box still has the example’s text. Rewrite it for your topic, or the plan will be about two different things.",
      "vague-outcome":
        "You can’t see students “understand” or “know” something. Try saying what they will write, say, derive, argue or make.",
      "evidence-recognition":
        "The goal asks students to produce something, but the evidence only shows whether they can pick an answer. Picking the right one doesn’t mean they can use it.",
      "evidence-prompted":
        "This task seems to come with prompts. If students get it right while looking at prompts, you can’t tell what they can do alone.",
      "measure-incomplete":
        "Look at the attempt rate and the accuracy rate together. Accuracy alone misses the students who never tried.",
      "measure-no-number":
        "There is no number here, so it will be hard to tell later whether you got there. Write the share or number of students you hope to see.",
      "activities-recognition":
        "The goal asks students to produce something, but the activities stop at choosing or filling in. Add one where students write, speak, derive or argue for themselves.",
      "scaffold-missing":
        "You haven’t said when the prompts go away. If they are always there, you can’t tell what students can do alone.",
      "parallel-missing":
        "There is no second, similar task yet. One look might only show that students could do that one task.",
      "parallel-same":
        "This is the same as your evidence task. A different topic shows whether students remember more than that one task.",
    },
    reason: {
      "topic-changed":
        "Why this appeared: you changed the topic to “{words}”, but “{field}” still has the example’s text.",
      "vague-outcome":
        "Why this appeared: “{field}” says “{words}”, with no verb for what students will write, say, derive, argue or make.",
      "evidence-recognition":
        "Why this appeared: the goal says “{context}”, but the evidence only has “{words}” and no verb for students producing something themselves.",
      "evidence-prompted": "Why this appeared: “{field}” mentions “{words}”.",
      "measure-incomplete": "Why this appeared: “{field}” is still empty.",
      "measure-no-number":
        "Why this appeared: “{field}” says “{words}”, with no number or share in it.",
      "activities-recognition":
        "Why this appeared: the goal says “{context}”, but the activities only have “{words}” and no verb for students producing something themselves.",
      "scaffold-missing":
        "Why this appeared: the activities are written, but “{field}” is still empty.",
      "parallel-missing": "Why this appeared: “{field}” is still empty.",
      "parallel-same":
        "Why this appeared: “{field}” has the same text as your evidence task: “{words}”.",
    },
    dismiss: "This reminder doesn’t apply",
    dismissed:
      "You have marked {n} reminder(s) as not applicable on this device, so the same trigger words will not show them again. The marks stay on this device, are never sent, and travel with your backup so these fixed rules can be calibrated later.",
    restore: "Show all reminders again",
    go: "Go to “{field}”",
    suggestion: "One way to write it: {text}",
    apply: "Apply to “{field}”",
    applied: "Applied to “{field}”. You can edit it.",
  },
  finish: {
    title: "Finish the plan",
    body: "This saves the plan, your small step and your prediction to your portfolio. The portfolio stays in this browser and is never sent.",
    button: "Finish and save to portfolio",
    again: "Update portfolio",
    missing: "Not finished yet. Please fill in: {fields}",
    saved: "Saved to your portfolio",
    savedAt: "Finished: {date}",
    changed: "You have made changes since saving. Press the button again to update your portfolio.",
    unchanged: "This matches what is in your portfolio.",
    locked: "You have finished your lesson report, so this plan and prediction are fixed. That keeps the comparison honest. To change something, write another plan.",
  },
  afterwards: {
    title: "What next",
    practice: "Choose a day to try it, then come back and report",
    portfolio: "See your portfolio",
    experiment: "Look at the shared experiment, “Where does the AI answer go wrong?”",
    another: "Write another plan",
    anotherNote: "This one stays in your portfolio.",
  },
  file: {
    title: "Take this plan with you",
    text: "Download as Markdown",
    print: "Print",
  },
  labels: {
    portfolioTitle: "My portfolio",
    planTitle: "My lesson plan",
    draft: "Draft, not finished",
    saved: "Finished:",
    started: "Started:",
    difficulty: "Where I am stuck",
    evidence: "What I saw students do",
    hypothesis: "The hypothesis I chose",
    hypothesisNote: {
      agent: "Drafted by AI, chosen by me",
      scripted: "A common possibility written in advance, chosen by me, not an AI analysis",
      edited: "Rewritten by me",
    },
    support: "Supports it",
    counter: "Would speak against it",
    missing: "Still missing",
    fromExample: "example or draft text, not mine",
    blank: "(not written yet)",
    progress: "Course progress",
    exportedAt: "Exported:",
    colon: ": ",
  },
  resume: {
    title: "Pick up where you left off",
    unit: "You haven’t finished “{unit}”. Would you like to carry on?",
    unitDifficulty: "Last time you said you were stuck here:",
    sheet: "Your lesson plan isn’t finished yet.",
    sheetNext: "“{field}” is still empty. What would you write?",
    sheetNew: "You finished “{unit}”. Would you like to apply the method to your own lesson?",
    sheetReady: "Everything needed is filled in. Look it over, then save it to your portfolio.",
    compare: "Have you tried this small step? Did your class do what you predicted?",
    step: "The small step you planned",
    prediction: "Your prediction",
    when: "How you planned to compare",
    schedule: "Your plan is finished. When will you try it in class?",
    wait: "You plan to try it on {date}. Come back after the lesson and see how it compares with your prediction.",
    reflect: "Your lesson report is finished. Would you like to write your thoughts in three sentences?",
    again: "Last time you wanted to change this: “{change}”. Would you like to try again from there?",
    links: {
      unit: "Continue the unit",
      sheet: "Continue the plan",
      schedule: "Choose a day",
      wait: "See what to note down",
      compare: "Write the lesson report",
      reflect: "Write three sentences",
      again: "See what’s next",
    },
  },
};
