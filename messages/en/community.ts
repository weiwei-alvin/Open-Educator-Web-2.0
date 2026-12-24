import type { Translation } from "@/lib/fallback";
import type { community as source } from "../zh/community";

export const community: Translation<typeof source> = {
  title: "Community",
  intro:
    "How do other teachers handle similar problems? Later, you will be able to read classroom experience that teachers have chosen to share: what they tried, how it went and what they would change.",
  statusNote: "Community is not open. There are no reports to read, and you can’t share one yet.",
  sharing: {
    title: "Before anything is shared",
    items: [
      {
        question: "Who decides what is shared?",
        answer:
          "You do. Reports are private by default, and each one appears here only if you agree. Agreeing to share one report does not cover any other.",
      },
      {
        question: "What will other people see?",
        answer:
          "A version with identifying details removed. Each report is checked before it is shared, so that nothing points to a student, school or class.",
      },
      {
        question: "What does a report look like?",
        answer:
          "A few set fields and a three-sentence reflection. Using the same fields makes it easier to compare results from different classes.",
      },
      {
        question: "Will teachers be compared?",
        answer:
          "No. Teachers are not scored or ranked here. An attempt that didn’t work is just as worth sharing.",
      },
    ],
  },
  topics: {
    title: "Who sets the topics for shared experiments?",
    first: {
      name: "At first, the editors",
      body: "The editors choose topics that are worth trying and can be finished in two weeks.",
    },
    later: {
      name: "Later, teachers propose and vote",
      body: "Once the community is established, teachers will suggest topics and vote on them, while the editors step back to organising and checking. When that change happens has not been decided.",
    },
  },
};
