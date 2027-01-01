/**
 * D-16 minimal viable competency mapping (78 -> 15).
 *
 * Source of truth for the 78 items: research/competency/COMP-001/
 * Competency-Register.csv (CD01-CD12, NEEDS REVIEW). The 15 site domains
 * (D01-D15) come from the RS-001 framework doc
 * (RS-001 v0.2.0, site compatibility layer).
 *
 * This MVP maps only the 8 competencies the backward-design course
 * actually teaches, and attaches them to its modules. The other 70 items
 * are deliberately unmapped until expert review (D-12). Mapping is a
 * classification aid only: it carries no level, score, or upgrade claim,
 * and completing a module never changes a competency judgement.
 */
import type { Localized } from "../course/types.ts";

export type SiteDomain = { code: string; name: Localized };

export const SITE_DOMAINS: readonly SiteDomain[] = [
  { code: "D01", name: { zh: "語言學", en: "Linguistic Knowledge" } },
  { code: "D02", name: { zh: "第二語言習得", en: "Second Language Acquisition" } },
  { code: "D03", name: { zh: "教育心理與學習科學", en: "Learning Sciences" } },
  { code: "D04", name: { zh: "教師語言能力", en: "Teacher Language Proficiency" } },
  { code: "D05", name: { zh: "課程設計", en: "Curriculum Design" } },
  { code: "D06", name: { zh: "教學設計", en: "Instructional Design" } },
  { code: "D07", name: { zh: "語言教學法", en: "Language Teaching Methodology" } },
  { code: "D08", name: { zh: "語言技能教學", en: "Language Skills Pedagogy" } },
  { code: "D09", name: { zh: "教材設計與資源運用", en: "Materials and Resources" } },
  { code: "D10", name: { zh: "評量與回饋", en: "Assessment and Feedback" } },
  { code: "D11", name: { zh: "課堂管理", en: "Classroom Management" } },
  { code: "D12", name: { zh: "差異化與融合教育", en: "Differentiation and Inclusion" } },
  { code: "D13", name: { zh: "跨文化與多語教育", en: "Intercultural and Multilingual Education" } },
  { code: "D14", name: { zh: "數位科技與 AI 教學", en: "Digital and AI Pedagogy" } },
  { code: "D15", name: { zh: "教師專業發展與倫理", en: "Professional Development and Ethics" } },
];

export type CompetencyMapping = {
  /** Stable id from the 78-item register. */
  competencyId: string;
  /** Register domain, e.g. "CD06 課程與教學設計". */
  registerDomain: string;
  label: Localized;
  /** Primary site domain code (D01-D15); secondary is cross-reference only. */
  siteDomain: string;
  secondarySiteDomain?: string;
  rationale: Localized;
  /** What would count as evidence, in plain words. Never auto-judged. */
  evidenceHint: Localized;
  status: "needs-review";
};

export const COMPETENCY_MAPPINGS: readonly CompetencyMapping[] = [
  {
    competencyId: "OEW-C-0039",
    registerDomain: "CD06 課程與教學設計",
    label: {
      zh: "以逆向設計規劃目標、證據與學習經驗",
      en: "Plan goals, evidence and learning experiences with backward design",
    },
    siteDomain: "D06",
    secondarySiteDomain: "D05",
    rationale: {
      zh: "本課主軸即逆向設計三階段，屬教學設計；課程層級的取捨另見 D05。",
      en: "The course spine is the three stages of backward design: instructional design, with curriculum-level choices cross-referenced to D05.",
    },
    evidenceHint: {
      zh: "一份自己的單元設計，目標、證據、活動三者對齊並寫得出理由。",
      en: "Your own unit design where goals, evidence and activities align, with reasons stated.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0041",
    registerDomain: "CD06 課程與教學設計",
    label: {
      zh: "分析學習任務與起點瓶頸",
      en: "Analyse learning tasks and starting-point bottlenecks",
    },
    siteDomain: "D06",
    secondarySiteDomain: "D03",
    rationale: {
      zh: "M0 診斷與 M2 成果界定都在拆任務與瓶頸，屬教學設計，學習科學為輔。",
      en: "M0 diagnosis and M2 outcome-setting both unpack tasks and bottlenecks: instructional design, supported by learning sciences.",
    },
    evidenceHint: {
      zh: "寫得出學生卡在哪一步，以及支持這個判斷的課堂證據。",
      en: "You can name where students get stuck and the classroom evidence behind that judgement.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0014",
    registerDomain: "CD02 學習者理解、動機與學習科學",
    label: {
      zh: "界定遷移主張並測量保持與遷移",
      en: "Define transfer claims and check retention and transfer",
    },
    siteDomain: "D03",
    secondarySiteDomain: "D06",
    rationale: {
      zh: "M3 理解與遷移直接處理長期遷移目標，屬學習科學。",
      en: "M3 on understanding and transfer deals directly with long-term transfer goals: learning sciences.",
    },
    evidenceHint: {
      zh: "寫得出數月後期望學生獨立做到的事，並分清它與單元測驗的差別。",
      en: "You can state what students should do independently months later, distinct from the unit test.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0049",
    registerDomain: "CD08 評量、測驗與回饋",
    label: {
      zh: "界定評量目的、構念與主張",
      en: "Define assessment purpose, construct and claims",
    },
    siteDomain: "D10",
    rationale: {
      zh: "M4 證據先問「要證明什麼」，屬評量與回饋。",
      en: "M4 on evidence starts from what must be shown: assessment and feedback.",
    },
    evidenceHint: {
      zh: "每一份證據都說得出它支持哪個主張、不支持哪個。",
      en: "For each piece of evidence you can say which claim it supports and which it does not.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0051",
    registerDomain: "CD08 評量、測驗與回饋",
    label: {
      zh: "設計評量藍圖、題項與表現任務",
      en: "Design assessment blueprints, items and performance tasks",
    },
    siteDomain: "D10",
    rationale: {
      zh: "M4 藍圖與 M5 表現任務是本課的評量設計實作。",
      en: "The M4 blueprint and M5 performance task are the course's assessment-design practice.",
    },
    evidenceHint: {
      zh: "一份藍圖逐成果安排證據形式、時點與未達標時的下一步。",
      en: "A blueprint that arranges evidence type, timing and next steps for each outcome.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0052",
    registerDomain: "CD08 評量、測驗與回饋",
    label: {
      zh: "建立並使用評分規準與量尺",
      en: "Build and use scoring rubrics and scales",
    },
    siteDomain: "D10",
    rationale: {
      zh: "M5 規準寫作與校準樣本屬評量與回饋。",
      en: "M5 rubric writing and calibration samples belong to assessment and feedback.",
    },
    evidenceHint: {
      zh: "規準各級是可觀察的表現差別，不是分數或態度詞。",
      en: "Rubric levels describe observable differences in performance, not scores or attitude words.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0042",
    registerDomain: "CD06 課程與教學設計",
    label: {
      zh: "設計示範、鷹架與漸隱",
      en: "Design modelling, scaffolding and fading",
    },
    siteDomain: "D06",
    rationale: {
      zh: "M6 學習經驗安排引導練習到獨立遷移，屬教學設計。",
      en: "M6 arranges guided practice towards independent transfer: instructional design.",
    },
    evidenceHint: {
      zh: "寫得出每項支援何時撤除，以及撤除後用什麼確認學生自己做得到。",
      en: "You can say when each support is withdrawn and how you check students can manage alone.",
    },
    status: "needs-review",
  },
  {
    competencyId: "OEW-C-0071",
    registerDomain: "CD12 專業實踐、研究、法規與福祉",
    label: {
      zh: "給出描述性回饋並完成批判反思",
      en: "Give descriptive feedback and complete critical reflection",
    },
    siteDomain: "D15",
    rationale: {
      zh: "M8 試教回報與反思修正屬教師專業發展。",
      en: "M8 classroom trial, reporting and revision belong to professional development.",
    },
    evidenceHint: {
      zh: "反思連結證據與決策：哪個結果讓您改了下一步，為什麼。",
      en: "Reflection links evidence to decisions: which result changed your next step, and why.",
    },
    status: "needs-review",
  },
];

/** Course -> competency ids, in teaching order. */
export const COURSE_COMPETENCIES: Readonly<Record<string, readonly string[]>> = {
  "backward-design": COMPETENCY_MAPPINGS.map((m) => m.competencyId),
};

/** Module (unit id) -> competency ids taught there. */
export const MODULE_COMPETENCIES: Readonly<
  Record<string, Readonly<Record<string, readonly string[]>>>
> = {
  "backward-design": {
    m0: ["OEW-C-0041"],
    m1: ["OEW-C-0039"],
    m2: ["OEW-C-0041"],
    m3: ["OEW-C-0014"],
    m4: ["OEW-C-0049", "OEW-C-0051"],
    m5: ["OEW-C-0051", "OEW-C-0052"],
    m6: ["OEW-C-0042"],
    m7: ["OEW-C-0039"],
    m8: ["OEW-C-0071"],
  },
};

const byId = new Map(COMPETENCY_MAPPINGS.map((m) => [m.competencyId, m]));
const domainByCode = new Map(SITE_DOMAINS.map((d) => [d.code, d]));

export function competencyMapping(id: string): CompetencyMapping | undefined {
  return byId.get(id);
}

export function siteDomain(code: string): SiteDomain | undefined {
  return domainByCode.get(code);
}

export function competenciesForCourse(courseId: string): CompetencyMapping[] {
  return (COURSE_COMPETENCIES[courseId] ?? [])
    .map((id) => byId.get(id))
    .filter((m): m is CompetencyMapping => m !== undefined);
}

export function competenciesForModule(
  courseId: string,
  unitId: string,
): CompetencyMapping[] {
  return (MODULE_COMPETENCIES[courseId]?.[unitId] ?? [])
    .map((id) => byId.get(id))
    .filter((m): m is CompetencyMapping => m !== undefined);
}
