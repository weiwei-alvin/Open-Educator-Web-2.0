import type { Progress } from "./progress.ts";

/**
 * The ten capstone pieces, gathered automatically from what the teacher
 * already wrote in M0-M8. Nothing is re-typed, nothing is scored here:
 * a piece is "missing" until its source field has text, then "draft".
 * Formal review, peer review and certification are separate and absent.
 */
export type CapstonePiece = {
  id: string;
  /** Module ids the piece comes from. */
  from: string[];
  /** Reflection block ids, in order, whose text forms the piece. */
  fields: { unit: string; block: string }[];
};

export const capstonePieces: CapstonePiece[] = [
  { id: "original-analysis", from: ["m0", "m1"], fields: [
    { unit: "m0", block: "m0-original-plan" },
    { unit: "m1", block: "m1-report-part-b" },
    { unit: "m1", block: "m1-report-part-d" },
  ] },
  { id: "desired-results", from: ["m2"], fields: [
    { unit: "m2", block: "m2-task-2-7" },
    { unit: "m2", block: "m2-output" },
  ] },
  { id: "transfer-goal", from: ["m3"], fields: [{ unit: "m3", block: "m3-task-3-6" }] },
  { id: "understandings-questions", from: ["m3"], fields: [
    { unit: "m3", block: "m3-task-3-4" },
    { unit: "m3", block: "m3-task-3-5" },
    { unit: "m3", block: "m3-output" },
  ] },
  { id: "performance-task", from: ["m5"], fields: [
    { unit: "m5", block: "m5-task-5-3" },
    { unit: "m5", block: "m5-output" },
  ] },
  { id: "rubric", from: ["m5"], fields: [
    { unit: "m5", block: "m5-task-5-6" },
    { unit: "m5", block: "m5-task-5-7" },
  ] },
  { id: "formative", from: ["m4", "m6"], fields: [
    { unit: "m4", block: "m4-task-4-7" },
    { unit: "m6", block: "m6-task-6-6" },
  ] },
  { id: "learning-flow", from: ["m6"], fields: [
    { unit: "m6", block: "m6-task-6-8" },
    { unit: "m6", block: "m6-output" },
  ] },
  { id: "alignment-revision", from: ["m7"], fields: [
    { unit: "m7", block: "m7-task-7-7" },
    { unit: "m7", block: "m7-output" },
  ] },
  { id: "trial-revision", from: ["m8"], fields: [
    { unit: "m8", block: "m8-task-8-6" },
    { unit: "m8", block: "m8-output" },
    // FIX-30: the 45-minute unprompted transfer task is written by the
    // teacher alone (no AI step in this path) and kept in the portfolio.
    { unit: "m8", block: "m8-transfer-task" },
  ] },
];

export type PieceState = { id: string; from: string[]; status: "missing" | "draft"; text: string };

export function buildCapstone(progressByUnit: Record<string, Progress | undefined>): PieceState[] {
  return capstonePieces.map((piece) => {
    const parts = piece.fields
      .map(({ unit, block }) => progressByUnit[unit]?.reflections[block]?.trim() ?? "")
      .filter(Boolean);
    return {
      id: piece.id,
      from: piece.from,
      status: parts.length ? "draft" : "missing",
      text: parts.join("\n\n"),
    };
  });
}

/** Six self-assessment dimensions; weights are the capstone weights, not a course grade. */
export const capstoneRubric = [
  { id: "outcomes", weight: 20 },
  { id: "understanding-transfer", weight: 15 },
  { id: "assessment", weight: 20 },
  { id: "alignment", weight: 20 },
  { id: "feasibility", weight: 15 },
  { id: "reflection-revision", weight: 10 },
] as const;

/** A readable Markdown export. Missing pieces are named, never filled in. */
export function capstoneMarkdown(pieces: PieceState[], titles: Record<string, string>, missingLabel: string): string {
  return pieces
    .map((piece) => `## ${titles[piece.id] ?? piece.id}\n\n${piece.text || missingLabel}`)
    .join("\n\n");
}

export type Backup = { kind: "oew-backward-design-backup"; version: 1; contentVersion?: string; units: Record<string, Progress> };

export function makeBackup(units: Record<string, Progress>, contentVersion?: string): Backup {
  return { kind: "oew-backward-design-backup", version: 1, ...(contentVersion ? { contentVersion } : {}), units };
}

/** Validates a backup file before anything is restored; returns null when it is not one. */
export function parseBackup(raw: string): Backup | null {
  try {
    const data = JSON.parse(raw) as Partial<Backup>;
    if (data.kind !== "oew-backward-design-backup" || data.version !== 1) return null;
    if (!data.units || typeof data.units !== "object") return null;
    for (const progress of Object.values(data.units)) {
      if (!progress || typeof progress !== "object") return null;
      if (typeof progress.step !== "number" || typeof progress.finished !== "boolean") return null;
      if (!progress.choices || typeof progress.choices !== "object") return null;
      if (!progress.reflections || typeof progress.reflections !== "object") return null;
    }
    return data as Backup;
  } catch {
    return null;
  }
}

/** Units where restoring would overwrite existing writing; the teacher decides, never silently. */
export function backupConflicts(
  current: Record<string, Progress | undefined>,
  backup: Backup,
): string[] {
  return Object.keys(backup.units).filter((unit) => {
    const existing = current[unit];
    return existing && Object.values(existing.reflections).some((text) => text.trim());
  });
}

/**
 * The M0 original-plan snapshot: once taken it is never overwritten by later
 * editing, so M8 can compare against the real starting point.
 */
export function freezeSnapshot(existing: string | null, plan: string): string {
  return existing?.trim() ? existing : plan;
}
