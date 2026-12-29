// FIX-33 mass-production gate check. Reads an evidence summary JSON:
// {
//   "teachers": 0, "mandarinTeachers": 0, "completedPath": 0,
//   "maxSectionTimeErrorPercent": null, "noAiAlignedPercent": null,
//   "expertSignedModules": 0,
//   "ci": { "lint": false, "migration": false, "e2e390": false, "safari": false },
//   "reviewScore": null
// }
// Exit 0 only when every condition passes; otherwise lists each 未過 item
// and exits 1. With no argument it checks the current state (all unmet).
import { readFileSync } from "node:fs";

export type GateEvidence = {
  teachers?: number;
  mandarinTeachers?: number;
  completedPath?: number;
  maxSectionTimeErrorPercent?: number | null;
  noAiAlignedPercent?: number | null;
  expertSignedModules?: number;
  ci?: { lint?: boolean; migration?: boolean; e2e390?: boolean; safari?: boolean };
  reviewScore?: number | null;
};

export function evaluateGate(evidence: GateEvidence): string[] {
  const failed: string[] = [];
  const teachers = evidence.teachers ?? 0;
  if (teachers < 6 || teachers > 9) failed.push(`試學教師 ${teachers} 人，未達 6–9 人`);
  if ((evidence.mandarinTeachers ?? 0) < 2) failed.push(`華語教師 ${evidence.mandarinTeachers ?? 0} 位，未達 ≥2 位`);
  if ((evidence.completedPath ?? 0) < teachers || teachers === 0) {
    failed.push(`走完指定路徑 ${evidence.completedPath ?? 0}／${teachers} 人，未全數完成`);
  }
  const timeError = evidence.maxSectionTimeErrorPercent;
  if (timeError == null || timeError > 20) {
    failed.push(`單節時間誤差 ${timeError == null ? "未量測" : `${timeError}%`}，未達 ±20% 內`);
  }
  const aligned = evidence.noAiAlignedPercent;
  if (aligned == null || aligned < 80) {
    failed.push(`無 AI 改寫對齊 ${aligned == null ? "未判定" : `${aligned}%`}，未達 ≥80%`);
  }
  if ((evidence.expertSignedModules ?? 0) < 2) {
    failed.push(`專家簽核模組 ${evidence.expertSignedModules ?? 0} 個，未達 2 個`);
  }
  const ci = evidence.ci ?? {};
  for (const [key, label] of [["lint", "lint"], ["migration", "遷移"], ["e2e390", "E2E 390px"], ["safari", "Safari"]] as const) {
    if (!ci[key]) failed.push(`CI ${label} 未綠燈（或未驗證）`);
  }
  const score = evidence.reviewScore;
  if (score == null || score < 75) {
    failed.push(`複評 ${score == null ? "未複評" : `${score} 分`}，未達 ≥75 分`);
  }
  return failed;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const path = process.argv[2];
  const evidence: GateEvidence = path ? JSON.parse(readFileSync(path, "utf8")) : {};
  const failed = evaluateGate(evidence);
  if (failed.length === 0) {
    console.log("量產閘門：通過（五條件全過）");
  } else {
    console.log("量產閘門：未過，不得量產第二門課");
    for (const item of failed) console.log(`- 未過：${item}`);
    process.exit(1);
  }
}
