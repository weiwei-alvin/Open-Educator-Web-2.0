/** The three agents in the public network (agent/oew/oew_micro_course.hocon). The rest are planned. */
export const available: readonly string[] = ["A01", "A02", "A05"];

/** SPEC §8.2 complete roster. Names and descriptions live in each language's messages/about.ts. */
export const roster = [
  {
    key: "oew",
    roles: [
      { code: "A01", id: "growth_companion" },
      { code: "A02", id: "challenge_diagnoser" },
      { code: "A03", id: "learning_path_designer" },
      { code: "A04", id: "reflection_partner" },
      { code: "A05", id: "learning_tutor" },
      { code: "A06", id: "progress_tracker" },
      { code: "A07", id: "competency_assessor" },
      { code: "A08", id: "instructional_design_coach" },
      { code: "A09", id: "knowledge_navigator" },
      { code: "A10", id: "retention_coach" },
      { code: "A11", id: "portfolio_curator" },
      { code: "A12", id: "classroom_simulator" },
    ],
  },
  {
    key: "openStack",
    roles: [
      { code: "B01", id: "librarian" },
      { code: "B02", id: "catalog_specialist" },
    ],
  },
  {
    key: "internal",
    roles: [
      { code: "I01", id: "curriculum_architect" },
      { code: "I02", id: "course_author" },
      { code: "I03", id: "academic_reviewer" },
      { code: "I04", id: "license_auditor" },
    ],
  },
] as const;
