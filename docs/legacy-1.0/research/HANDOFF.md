# Open Educator Web — Handoff / Decisions Needed

Last updated: 2026-12-12

## Push decision (pending creator)
- Current GitHub repo `weiwei-alvin/Open-Agentic-Web` is PUBLIC; research/ is NOT approved for public release.
- Creator decision: research to PRIVATE repo after agy fix-log re-verification + sensitive-data check; no public push, no website deployment of research.
- Parent agent handles actual GitHub push. PROGRESS.md/HANDOFF.md prepared locally; flag: do not push research publicly.

## GOV-002 result 2026-12-12 (license/privacy/publication, NEEDS REVIEW)
- Private repo CONDITIONAL GO; public/website/JSON/agent/submission NO-GO;
  CC BY 4.0 release of research NO-GO yet. Report:
  `research/governance/GOV-002-license-privacy-publication.md`.
- Pre-push cleanups (GOV-002 §5): exclude `research/prompts/` logs/txt;
  exclude or de-path `governance/QA-001-agy-raw-output.md` (78 local paths);
  replace key-parameter NCL PDF URL in R-12 evidence register + Master
  register; add research/ rights notice; verify private visibility/access.
- Scan: 0 credentials/TW mobile/ID/address, no real student data.
  License: 257/434 rows not-recorded (393 unique sources), UNESCO
  CC BY-SA 3.0 IGO 3 rows/2 works, CAST/OECD non-CC, CEFR/DigCompEdu/
  UNESCO-AI unverified in register (SSOT/register mismatch on UNESCO AI).
- Privacy gaps P-1–P-8 block real evidence collection, not private push.
  Nothing pushed by GOV-002.

## Decided 2026-12-12 (see research/governance/GOV-001-decisions-2026-12-12.md)
- P0 COURSE-11 Backward Design draft pilot approved; P1–P4 hold-scaling; gates NEEDS REVIEW.
- Frameworks layered: OEW-D01–D05 taxonomy / CD01–CD12·78 candidate authority / D01–D15·45 site compatibility.
- Blocked items graded by dependency, records kept. 434 sources accepted ≠ approved.
- Mission retained; Open Educator OS ecosystem; MIT / CC BY 4.0 principles; open-core; D15=教師專業發展與倫理.

## Mapping results 2026-12-12 (MAP-001/002/003, research/mapping/, NEEDS REVIEW)
- Layered frameworks confirmed in mapping: OEW-D01–D05 taxonomy, CD01–CD12/78 candidate authority,
  D01–D15/45 site compatibility retained; crosswalk before any replacement.
- MAP-001: 120 rows; CD directly carried 56/78, needs-review-only 4 (OEW-C-0023/0045/0049/0063),
  RELATED/NONE-only 18 (incl. ethics, law, parent communication, receptive skills);
  site residual gaps: D04 target-language proficiency, D11 pacing, D06 lesson structure.
- MAP-002: candidate anchors Foundation≈L1, Application≈L2, Integration≈L3/L4, Innovation≈L5 ceiling,
  NOT direct conversion of teacher ratings; teacherProgress evidence/state/goal/next spec ready,
  implementation not started.
- MAP-003: 63 KN ↔ 201/760 concepts (210 rows); 1,799/2,000 research nodes unmatched by design;
  86 rows candidate-after-review, public layer stays 63; unverified nodes excluded from formal teaching/agent advice.

## QA-002 result 2026-12-12 (P0 evidence/blockers, NEEDS REVIEW)
- 32 approved-for-draft-pilot items: 24 GO-CONDITIONAL (draft-only, conditions in report), 8 NO-GO = U-0076/U-0077/U-0079/U-0082 lesson-content + case-and-answer-key.
- Formal isolation verified: 0 direct dependency on 6 blocked units, 4 needs-review competencies (OEW-C-0023/0045/0049/0063; note soft dependency C-0039→C-0049 non-gating), 8 gap-blocking (indirect only via R-13-Q5 accessibility). 87 HOLD incl. R-11 9/20 core originals (Tyler/Taba/Bruner/Stenhouse/UbD/Webb/UDL).
- Core finding: concept source_ids are module-shared, several definitions mismatched (e.g. K-0368–0371 cite Biggs/Priestley, K-0365/K-0392 definitions misplaced) — active ≠ sourced. OECD S014 + Kreijkes S020 full texts located; no status upgrades pending INT-001 re-review.
- Blockers graded B-P0 (trace repair; originals HOLD) / B-P1 (expert+license review, causal claims, privacy, rubric trial) / B-P2 / B-P3 in `research/governance/QA-002-p0-evidence-blockers.md`; per-item verdicts `QA-002-p0-pilot-verdicts.csv`. No push, gates NEEDS REVIEW.

## PILOT-001 result 2026-12-12 (draft course, NEEDS REVIEW)
- `research/pilot/` five-step Backward Design draft-pilot course complete: theory (MOD-C01 + U-0075/0078/0080/0081
  only) → needs analysis → Studio UbD practice → provisional rubric review → reflect/revise; 8 synthetic cases
  with provisional keys, accessible spec, source/claim register, 32-item manifest, execution record.
- 24 GO-CONDITIONAL items produced (NO-GO units' practice/accessible as skeletons only); 8 NO-GO lesson/case
  excluded without workarounds; HOLD disclosed, no causal claims, Wiggins & McTighe bibliographic only.
- Acceptance NOT passed: expert review, license backfill (LIC-001/002), teacher pilot, WCAG test all pending.
  Next: PILOT-002 by different AI. No push, no deployment, gates NEEDS REVIEW.

## PILOT-002 result 2026-12-12 (agy acceptance, NEEDS REVIEW)
- ACCEPT-WITH-FIXES (Critical 2 / Major 7 / Minor 6); gate NOT PASS.
  Raw: `research/pilot/PILOT-002-agy-raw-output.md`; synthesis/fix log:
  `research/pilot/PILOT-002-acceptance.md`.
- Critical/Major fixes applied (scope two-column removing K-0377 leakage;
  step 3 MOD-C01 fields only, Studio template fields disclosed as S010 HOLD
  tool labels and no longer required; Biggs/K-0372 removed from U-0080;
  K-0389 boundaries; baseline worksheet; rubric de-scaled with
  non-applicability conditions; worked example added; register/manifest
  repaired). Substantial fixes → independent re-review required before
  expert review or teacher pilot. Website Studio fields themselves still
  carry template terminology (site work, not done here).
- Residual: B-P0-1/B-P0-2, expert review, LIC-001/002, privacy legal
  review, rubric trial, teacher pilot, WCAG test. No push/deployment.

## Still needing creator decision (after mapping/pilot evidence)
0. QA-002 B-P0-2: verify UbD/Tyler/Taba/Stenhouse/Bruner originals, or accept authoritative-secondary support with per-place disclosure (no template reproduction); approve per-concept trace-repair work order before PILOT-001 NO-GO items.
1. Crosswalk results: when CD01–CD12 replaces D01–D15 on site; teacherProgress implementation;
   fate of site-only D04 target-language proficiency / D11 pacing; whether CD01 ethics backfills site layer.
2. 6 blocked units / 4 needs-review competencies / 87 HOLD / 8 gap-blocking: supplement, remove, or downgrade (graded plan in GOV-001).
3. Private research repo creation + push timing (QA-001 + GOV-002 done;
   execute GOV-002 §5 cleanups, then push private + verify visibility).
4. Expert review and teacher pilot recruitment (no AI substitute).
5. Phase gate PASS criteria reassessment after PILOT-002 fix re-review.

## Directive reconciliation 2026-12-12
- DEC-01..07 resolved per OEW-DEC-20261212-01.
- Creator override "都推送": research/ pushed to public GitHub main by parent; recorded, not undone.
- Open (not decided by DEC file): D15 name, Open Educator OS branding, 7 subsystems vs 8 areas final, ENG/EDU phase mapping, paid pricing, real-teacher pilot, hold-scaling release.
- B-P0-2 decision needed: obtain UbD etc. originals for verification OR accept authoritative secondary support with per-item disclosure; approve per-concept traceability repair to unlock 8 NO-GO items.

## 2026-12-12 創作者裁決：維持公開

創作者確認「都推送」為覆寫 DEC-03「研究暫留內部」之裁決，research/ 維持公開於 GitHub main。

## 2026-12-13 · PR #24 · 待創作者與部署者處理

本次僅送審，沒有變更 main 或公開部署。以下項目相互獨立。

1. #15 逐門審閱 docs/core-disciplines.md 的 DISC-17–21 表格，記錄接受、退修或保留待審及相應版本。DISC-18 的效度與 DISC-19 的 AI 稽核已補引用。核准架構不自動核准大綱、課程或推薦。
2. #18 #20 審查規準、21 個 L3 提案與 docs/templates 的示例。核定內容時另記來源、授權、範圍、版本與發布狀態。#23 維持暫停量產。其餘八個 NO-GO 產物仍須依 B-P0-2 處理原典與逐概念溯源。
3. #21 #10 在解決 GOV-002 隱私要求與取得同意後，至少三位語言教師各自完成獨立設計、回饋修訂及陌生情境遷移。保存去識別化的作品差異、反例與觀察限制。勿上傳原始作品到公開 repo。流程走通、勾選及時數都不代表習得。
4. #4 授權有預算上限的相容服務商測試。將臨時金鑰由受控環境注入 OEW_BYOK_KEY，指定可信 HTTPS 的 OEW_BYOK_ROUTER，開啟 OEW_BYOK_SMOKE=1 後執行 node tests/byok-smoke.mjs。只留成功或失敗摘要。另在正式瀏覽器測 CORS、拒絕假設及失敗保留草稿。勿把金鑰貼入 Issue 或交接文件。
5. #9 裁決是否保留現行九個公開唯讀動作，或縮限至原工單的能力架構與示例。#7 先核准獨立 peer/ 部署，再核准主站。確認發布白名單排除研究、測試和內部紀錄。依 docs/interoperability.md 驗證真正兩站的逐次同意、取消、故障、一次傳送和回覆；保存部署 ID。發布前沿用 ddbb57a 工具鏈，若升級請整組遷移兩個 runtime 與 agent tools。
6. 合併需另行核准。最近的「維持公開」裁決僅處理 research/ 在 GitHub 的可見性，不代表研究可用於教材或發布到網站。

## 2026-12-13 · 獨立補正後尚需裁決

依 [驗收矩陣](../docs/audits/acceptance-matrix.csv) 處理。不得將舊站 HTTPS 成功當成本分支已發布。

1. #9 現有主站公開九項，工單只允許框架及示例。選擇保留九項並更新核准依據，或縮至兩項並同步調整橋接、契約、測試和部署。外部可直接讀取的靜態檔另以發布清單限制。
2. #25 已固定 ddbb57a 並限制六個角色。取得主辦方版本與升級核准前不切換。#4 需核定供應商及預算上限，金鑰不得放入 GitHub。新版不讀取舊版持久化設定，舊站使用者應在備份需要的資料後清除舊設定。
3. #7 #9 另核准雙站部署，記錄部署 ID 再驗真實回覆。#10 #21 先處理 GOV-002 與試行同意，按 QA-005 分三軌蒐證。
4. #15 #18 #20 五學科、教學規準與提案模板仍待人審。#23 維持 hold-scaling，MAP-004 不自動改標籤。合併及課程發布另行核准。

## 2026-12-15 合規處置（創作者核准）

- PR #24 合併至 main（merge commit 8eb7e40）；合併前實測 Node 測試 180/180、官方 pinned spec ddbb57a build_network --check 主站與 peer 皆 PASS。
- 移除公開 repo 原始日誌：research/prompts/（agy-12.txt/.log、codex-b2.txt/.log）、research/governance/QA-001-agy-raw-output.md、research/pilot/PILOT-002-agy-raw-output.md（含本機路徑）。Git 歷史未清理。
- key= 核對：兩份 CSV 為國家圖書館 PDF 下載連結參數、Knowledge-Nodes 為 module_key 欄位、GOV-002 為報告提及；無真實 API 金鑰。下載連結 key 已去敏為 REDACTED。
- 未完成：257 筆未授權來源精選化（範圍大，待逐批處理）；官方 c664b0f 遷移未核准（主站 28、peer 7 項錯誤）。

## 2026-12-15 授權補齊完成

- 257 筆授權查證已套入 Master-Source-Register（查明 245、未確認 12 視同保留權利）。未確認 12 筆僅書目引用＋連結，不得轉載原文或圖表。
- 後續公開釋出前仍須逐檔分離原創與第三方衍生內容；CC BY-SA 素材不得以 CC BY 重新授權。
