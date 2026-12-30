# Open Educator Web — Research & Integration Progress

Last updated: 2026-12-12 (GOV-001, GOV-002, QA-001, QA-002, QA-003, MAP-001/002/003, PILOT-001, PILOT-002 acceptance complete; pilot fixes await independent re-review)
Rule: update this file after each completed work order; decisions needed go to HANDOFF.md.
All Phase gates: NEEDS REVIEW (not PASS). Author ≠ reviewer for acceptance.

## Completed

### Phase 1 — 21 discipline research (B1–B6)
- 21 disciplines × 8 files in `research/disciplines/OEW-R-01/` … `OEW-R-21/`; 434 sources.
- Authors: Muse (B1, B4–B6, R-12), agy (R-07); B2/B3 originally Codex/agy, completed/verified via Muse.
- Cross-AI reviews: 29 reports in `research/reviews/`; Critical/Major fixed with fix logs.

### Phase 2 — Knowledge integration INT-001–007
- 434 claims audited (HOLD 87; QA-003 ingested R-12 S021–S023, Barbieri merged with R-03), 760 concepts, terminology, dependencies, classification, graph 2,000 nodes / 6,173 edges.
- agy review Critical 0 / Major 7 / Minor 7, all dispositioned: `research/integration/INT-FIX-LOG-2026-12-12.md`.

### Phase 3 — Competency architecture COMP-001–005
- CD01–CD12, 78 competencies, 5 levels L1–L5, evidence matrix, diagnosis spec.
- agy review Critical 0 / Major 6 / Minor 7, all dispositioned: `research/competency/COMP-FIX-LOG-2026-12-12.md`.

### Phase 4 — Curriculum architecture CURR-001–005
- 21-course blueprint, 157 units, 6 pathways, assessment blueprint, 610-item backlog.
- agy review Critical 0 / Major 6 / Minor 7, all fixed: `research/curriculum/CURR-FIX-LOG-2026-12-12.md`.

### GOV-001 — Creator decisions 2026-12-12 + SSOT fix
- Decision record: `research/governance/GOV-001-decisions-2026-12-12.md`.
- Course approval register (research/content/publication states separated): `research/governance/course-approval-register.md`.
- Backlog: 32 items → `approved-for-draft-pilot`; 572 hold-scaling; 6 blocked; no `ready-for-writing`.
- SSOT + governance docs corrected (framework layering, D15 name, IA dual view, phase namespaces).

## Completed (QA)
- QA-001 agy spot re-verification of 3 fix logs: all Verified-with-minor-discrepancies (0 Critical/Major, 6 Minor); fix-log re-verification status cleared, gates remain NEEDS REVIEW. `research/governance/QA-001-fix-log-reverification.md`
- QA-003 R-12 S021–S023 incremental ingestion INT-001–007 complete; COMP/CURR impact documented, no status upgrades. `research/governance/QA-003-r12-ingestion.md`

### MAP-001/002/003 — Framework & graph mapping (research/mapping/)
- MAP-001 crosswalk D01–D15/45 ↔ CD01–CD12/78 ↔ OEW-D01–D05/21 disciplines: 120 relation rows
  (PARTIAL 62, RELATED 42, UNCERTAIN 5, EQ 3, NARROW 3, NONE 5); site 45/45 and CD 78/78 present,
  CD directly carried 56, needs-review-only 4, RELATED/NONE-only 18. EQ only 3 — no rename migration.
- MAP-002 4-stage→5-level migration spec + 78-row per-competency evidence CSV: candidate anchors
  Foundation≈L1, Application≈L2, Integration≈L3/L4, Innovation≈L5 ceiling; NOT direct conversion;
  teacherProgress evidence/state/goal/next, no-evidence≠not-met, no ranking/total/numeric change;
  additive data migration preserving saved cycles. Spec only, no site code change.
- MAP-003 graph mapping 63 KN ↔ INT-007 concepts: 210 rows, KN 63/63, concepts touched 201/760,
  research unmatched 1,799/2,000 listed; public-layer candidate-after-review 86 rows, rest hold/research-only.
  Public layer stays 63 nodes; unverified nodes not for formal teaching/agent advice.
- All NEEDS REVIEW, awaiting cross-AI/expert review (author ≠ reviewer); no push, no deployment.

- QA-002 P0 COURSE-11 evidence/blockers verification complete: 32 pilot items = 24 GO-CONDITIONAL (draft-only) / 8 NO-GO (U-0076/0077/0079/0082 lesson+case) pending per-concept source-trace repair + core-original (UbD/Tyler/Taba/Stenhouse/Bruner) HOLD resolution; formal isolation from 6 blocked units / 4 needs-review competencies / 8 gap-blocking verified, but concept source_ids are module-shared and several definitions mismatched; OECD S014 + Kreijkes S020 full texts located, no status upgrades, gates NEEDS REVIEW. `research/governance/QA-002-p0-evidence-blockers.md` + `QA-002-p0-pilot-verdicts.csv`

### GOV-002 — License/privacy/publication review
- Private repo: CONDITIONAL GO after 3 cleanups (exclude prompts/ logs + QA raw
  local paths, replace key-parameter NCL download URL in 2 files, add research/
  rights notice) + verify private visibility/access list.
- Public repo / website / public JSON / agent / submission: NO-GO.
  CC BY 4.0 release of research: NO-GO yet (257/434 source rows license
  not-recorded; 393 unique sources; UNESCO CC BY-SA 3.0 IGO 3 rows/2 works
  cannot be absorbed into CC BY; CAST/OECD/CEFR/DigCompEdu non-CC or
  unverified; no LICENSE/NOTICE yet).
- Sensitive scan: 0 credentials, 0 TW mobile/ID, 0 address terms, no real
  student data (fictional/deidentified only); email/card hits all false
  positives (DOI/ISBN/URL path).
- Privacy protocol gaps P-1–P-8 block real evidence collection, not private push.
- `research/governance/GOV-002-license-privacy-publication.md`; nothing pushed.

### PILOT-001 — Backward Design draft course (research/pilot/, NEEDS REVIEW)
- Five-step draft-pilot course produced: (1) theory = MOD-C01 bridge + U-0075/0078/0080/0081 lessons only,
  (2) analyze teaching needs, (3) Studio UbD practice task, (4) provisional rubric review, (5) reflect/revise;
  plus 8 synthetic cases with provisional keys, accessible-format spec, source/claim register, 32-item manifest.
- QA-002 honored: 24 GO-CONDITIONAL items produced (16 full + 8 NO-GO-unit practice/accessible skeletons only);
  8 NO-GO (U-0076/0077/0079/0082 lesson+case) excluded, not written around; six needs-review concepts named
  as gaps only; HOLD sources disclosed (Wiggins & McTighe bibliographic only, DOK secondary-labelled);
  no causal/effect claims; original writing; acceptance NOT passed (expert review + license backfill pending).
- Incomplete COURSE-11 excerpt with prerequisite gaps; gates NEEDS REVIEW; no push, no deployment.
  `research/pilot/README.md`, `PILOT-001-execution-record.md`.

### PILOT-002 — Independent acceptance by agy (research/pilot/, NEEDS REVIEW)
- Verdict ACCEPT-WITH-FIXES: Critical 2 / Major 7 / Minor 6. Raw output
  `research/pilot/PILOT-002-agy-raw-output.md`; synthesis + fix log
  `research/pilot/PILOT-002-acceptance.md`. Gate explicitly NOT PASS.
- Criticals: excluded K-0377/K-0374 smuggled via scope columns + Enduring
  understanding; non-MOD-C01 UbD template fields via studio.js without HOLD
  disclosure. Majors: Biggs K-0372 (NO-GO U-0077) taught in U-0080, K-0389
  leakage, incomplete source register, five-step chain breaks, covert rubric
  scale, no worked example + accessible overclaims, manifest imprecision.
- Fixes applied 2026-12-12 (author Muse): scope two-column, step 3 rewritten
  to MOD-C01 fields with S010/trademark tool disclosure, step 4 rubric
  rewritten as checklist+fallacy patterns+non-applicability, baseline
  worksheet E, new worked-example.md, register 13→27 rows, manifest
  precise mapping. Fixes are substantial → independent re-review required
  before expert review/teacher pilot. Status draft-pilot NEEDS REVIEW;
  no push, no deployment.

## Queued (in order)
1. Creator decision B-P0-2 (original-text verification vs authoritative-secondary support with disclosure) + per-concept trace repair / INT-001 re-verification.
2. PUSH-PREP: GOV-002 §5 cleanups → private repo push + privacy verification (parent/creator).
3. PILOT-002 fix re-review by different AI (fixes substantial; before expert review/teacher pilot).
4. LIC-001/002 license backfill (257 rows) + LICENSE/NOTICE; PRIV-001 legal review.
5. MAP review (different AI) → creator decision on CD replacing D on site + teacherProgress implementation.

## Directive reconciliation 2026-12-12 (OEW-DEC-20261212-01)
- Authoritative files read: OEW_Decision-Directive.md v1.0, OECreator-Decisions-2026-12-12.md.
- DEC-01..07 recorded; pipeline already executed GOV-001/QA-001/QA-003/MAP-001-003/QA-002/PILOT-001/GOV-002; PILOT-002 in progress.
- Corrections vs earlier working assumptions: 32 candidates NOT blanket-approved — only QA-002 eligible 24 GO-CONDITIONAL entered draft, 8 NO-GO excluded; D15 name, Open Educator OS branding, 7-vs-8 areas, phase mapping NOT decided by DEC file (remain open, reversible work only).
- OVERRIDE: creator explicitly ordered "都推送" after directive; parent pushed research/ to public GitHub main. Recorded, not undone. This supersedes DEC-03 internal-only handling for that push; future public releases still need review per GOV-002.

- 2026-12-12 創作者確認維持公開：research/ 公開推送為覆寫裁決。

## 2026-12-13 · OEW integration/oew-p0-p2 · P0 review

Base c736f5b, Node 24.24.0, 136/138 baseline. #8 invalid URL decoding fixed in
8ea7cf6, 138/138. GitHub #1–11 and #15 retained, merged PRs #12–14 predate
current two-view router. Repository now tracks issues in Open-Educator-Web.
Three independent gpt-6-luna worktrees, lead integration and release review.
Local worktree IDs below are provenance only. Public commits are in the integration branch.

| Issue / state | Ownership and evidence | Next dependency |
| --- | --- | --- |
| #15 READY_FOR_HUMAN_REVIEW | A 9992a57, docs/core-disciplines.md, System 01, knowledge-graph.json, two backlinks, five individual reviews | Creator reviews DISC-17–21 |
| #16 IN_REVIEW | A/C + lead, design prototype and docs, reference implementation, tests/agent-current-framework-contract.test.mjs | Recheck 21/5/63 and recommendations after integration |
| #17 IN_REVIEW | B d9932d8 System 02 JSON, docs and cases | #22 manual learning |
| #18 IN_REVIEW | B f4d0101 System 03 JSON, docs and rubric | #20 templates → #21 journey |
| #19 IN_REVIEW | C d43f198 System 04 JSON, docs and privacy constraints | #22, #4 and #9 → #7 |

Lead reran node --test tests/*.test.mjs after B, A and C (140, 141, 144 passes).
No package build or lint script. Historical design audits retained as dated evidence.
#20 also depends on #16. #23 planning only pending #20/#21 and scaling decision.
No pilot, deployment, content approval or change of framework IDs inferred.

## 2026-12-13 · P0–P2 整合驗收與交接

[Draft PR #24](https://github.com/weiwei-alvin/Open-Educator-Web/pull/24) · `integration/oew-p0-p2` → `main` · 基準 c736f5b。以下短碼均可在 GitHub 查核。發佈時以整合批次建立遠端提交，逐批比對本機與 GitHub Git tree SHA。未合併、未部署、未關單。

### 執行摘要與分工

產品可供封閉流程測試。自主探究已能從自訂問題走到可攜紀錄，課程內容成效、真實模型及新接收頁仍需實證。三個獨立 gpt-6-luna 工作目錄各自提交。主控會話未提供可自證的模型版本。

- A · agent-a/curriculum-knowledge — 修復引用、檢視五門學科與 MOD-C01、建立 L3 索引及覆蓋矩陣。整合時要求縮減重複資料，另加入 pilot 標籤及缺口檢查。
- B · agent-b/learning-instruction — System 02/03、模板、閱讀器與來源條款。主控核對四項規準，修補未核准課程的深連結。
- C · agent-c/platform-engineering — System 04、Agent 契約、九種公開讀取、BYOK 模擬與可選實測。主控要求增加完整 SSE 路徑與拒絕儲存、跨站的負面測試。
- 主控 — 工單查核與建立、路由、無 AI 編輯與匯出、同意介面、跨站接收頁、瀏覽器及部署查核。所有批次由主控重跑整合驗收。GitHub 追蹤位置由舊 Open-Agentic-Web 修正為現行 Open-Educator-Web。

### 工單狀態與證據

下列每項皆在 PR #24。狀態反映送審版本，不將等待核准或外部證據的工作視為完成。

| 優先級 | Issue / 負責 | 狀態 | GitHub commit | 主要檔案、驗收與下一步 |
|---|---|---|---|---|
| P0-01 | #15 A | READY_FOR_HUMAN_REVIEW | b0d7492 | docs/core-disciplines.md、knowledge-graph.json，五門審查、兩處修補。待逐門核准 |
| P0-02 | #16 A/C | IN_REVIEW | b0d7492、edaf540 | 21/5/63 契約、設計原型、資料引用與拒絕待審連結。留存歷史稽核原文 |
| P0-03 | #17 B | IN_REVIEW | b0d7492 | learning-system.json、System 02 文件與四情境。待規格審查 |
| P0-04 | #18 B | READY_FOR_HUMAN_REVIEW | b0d7492 | instructional-system.json、System 03 規準。待教學審查 |
| P0-05 | #19 C/B | IN_REVIEW | b0d7492 | learning-support-system.json、System 04 資料流與權限。對照 #4 #7 實測 |
| P1-01 | #20 A/B | READY_FOR_HUMAN_REVIEW | 7f92d39、edaf540 | curriculum-module-index.json、docs/templates、兩份 schema。21 筆提案皆不可推薦 |
| P1-02 | #21 B/A/C | BLOCKED | 7f92d39、edaf540 | course-reader.js、ux-regressions，起點、理論、案例、引導、獨立、規準、修訂、遷移、反思可見。#10 待真人實作 |
| P1-03 | #22 主控/B/C | IN_REVIEW | a06372d | inquiry.js、dashboard.js、checks/inquiry.py。鍵盤、取消、續填、兩次證據、匯出與刪除通過 |
| P1-04 | #4 C | BLOCKED | 82af5cb | tests/byok-smoke.mjs 與合成 SSE、錯誤回退。未用真實金鑰 |
| P1-05 | #9 C/主控 | BLOCKED | 82af5cb、b9ca423 | checks/public-origins.py、public-bridge-scope 測試。既有公開站通過讀取，待新版本、模型和範圍確認 |
| P2-01 | #23 A/B | BLOCKED | fa709b5 | curriculum-coverage-matrix.json、docs/curriculum-coverage-batches.md。9 批建議順序，暫停量產 |
| P2-02 | #7、#9 主控/C | BLOCKED | b9ca423 | site.js、peer-transport.js、peer/viewpoint.html、workspace-integration.js。公開發現通過，新接收頁與真實模型待驗 |

### 教育、架構與理念

1. 學什麼。System 01 以 5 領域、21 學科、21 個 L3 提案、15 門核准課與 63 個公開節點回答。D01–D15／45 為相容層，分類層與 78 項研究候選保留。945 組映射可查，僅 24 項有課程直接標籤，21 項待查，不能據此推斷學習成效。
2. 怎麼學。System 02 提供問題或系統研修入口、先備替代證據、自選及切換。自主探究可不填金鑰使用，支持平等與教師自主。
3. 怎麼教。System 03 由成果回推證據與活動。MOD-C01 使用原有文本，區分受引導與獨立遷移，保留授權說明。教學規準回饋不換算教師總分、標籤或排名。
4. 怎麼支援。System 04 保留教師對假設、反思及分享的最終決定。AI 只提供可拒絕的協助。逐次同意、最小摘要與匿名彙整保護尊嚴及公平。識別資料偵測無法辨認所有自由文字，仍需教師核閱。

維持靜態 HTML、原生 ES modules、現有 runtime 與 JSON。課程範例用 Draft 2020-12 schema，可公開查核。獨立本機儲存及 JSON 匯出支持開放與資料自主；資料未加密。研究、內容與發布分開記錄，跨批測試與人工審查支持持續修訂。無教育內容被升格核准。

### 驗證紀錄

Node 24.24.0、Chromium 158、Python Playwright、jsonschema。從專案根目錄執行。S 指向官方 cognizant-ai-labs/agentic-web 的 ddbb57a 版本 skills/agentify-website/scripts。CHROMIUM 可指定已安裝的 Chromium 執行檔。

```sh
node --test tests/*.test.mjs
git diff --check main
git ls-files '*.js' '*.mjs' | xargs -P4 -n1 node --check
python3 checks/schemas.py
node scripts/validate-curriculum-module-index.mjs
node scripts/build-curriculum-coverage-matrix.mjs
git diff --exit-code -- curriculum-coverage-matrix.json
node "$S/build_network.mjs" open_educator_web.hocon --manifest agent-manifest.json --check
(cd peer && node "$S/build_network.mjs" open_educator_peer.hocon --manifest agent-manifest.json --check)
python3 checks/inquiry.py
python3 checks/peer-fixture.py
python3 checks/public-origins.py
node "$S/check_partner.mjs" https://open-educator-web.pages.dev/open_educator_web --origin https://open-educator-peer.pages.dev
node "$S/check_partner.mjs" https://open-educator-peer.pages.dev/open_educator_peer --origin https://open-educator-web.pages.dev
```

- 163/163 Node 測試通過，零略過。兩份 schema、21 筆 L3 引用、矩陣重建、語法與差異檢查通過。沒有獨立 lint 或打包腳本。未宣稱完整 WCAG 符合性。
- 相容版本兩站生成檔檢查通過，主代理展開指令 4,553 字元。新版 c664b0f 會拒絕舊版共用 website tools 宣告；未混裝新版 runtime。正式升級需同步變更兩站工具及測試。
- 390 與 1280 像素瀏覽器均完成空白自主探究。雙來源 fixture 驗證取消不送、明示同意一次、內容相符、無重送、忽略及離線降級。合成模型驗證委派、結構化診斷、草稿與失敗保護。
- 既有獨立 HTTPS 主站與 peer 都回應 200，瀏覽器跨站讀取雙方 manifest、network、公開資料與橋接成功。官方雙向 check_partner 本機及公開站均通過，兩站 bridge 的 .html 會重新導向無副檔名網址。曾遇單次連線逾時，重跑成功。尚未將分支內容公開部署。
- 人工裁決及下一步見 HANDOFF.md 的 2026-12-13 條目。
- 加驗公開搜尋動作 search_public_catalog，從主站跨來源取得 MOD-C01 的來源與授權狀態，並確認待審資源保留 unverified 與禁止推薦的說明。這是資料契約查核，未測試真實模型如何採用搜尋結果。

## 2026-12-13 · PR #24 補正複驗

以 [5461b8c](https://github.com/weiwei-alvin/Open-Educator-Web/commit/5461b8c6ade82396400a68d587f82aca577e11d2) 為受測版本。[獨立驗收報告](../docs/audits/independent-acceptance.md) · [逐工單矩陣](../docs/audits/acceptance-matrix.csv) · [實測輸出](../docs/audits/acceptance-results.txt)。本節為本輪狀態，先前段落保留作歷史。

- PASS：#16 #17 #19 #22。僅限各單契約或流程。
- PENDING_HUMAN_APPROVAL：#15 #18 #20。
- FAIL：#9 現行九項公開讀取超過工單兩項。橋接隔離測試本身 PASS。
- BLOCKED：#4 #7 #21 #23 #25。固定版建置與最小權限 PASS，候選版 FAIL，主辦方版本 NOT_VERIFIED。
- 修復範圍包含角色權限、兩站 BYOK 分頁儲存、MOD-C01 起點／修訂／遷移顯示、21/5 契約與完整同意文字。重跑 180/180，兩站現行公開讀取 12/12。原核准、hold-scaling 與部署維持不變。
- 2026-12-14 · feat/homepage-60s-learning-map: Implemented 60-second homepage learning map (`learning-map.js`, Hero + Origin A/B explainer, 5-link English nav, Trust & Interop Inspector), standalone `packages/oaw-privacy-guard/`, `README.md` sync, and `NOTICE`; 190/190 Node tests passing.

## 2026-12-15 合規處置（創作者核准）

- PR #24 合併至 main（merge commit 8eb7e40）；合併前實測 Node 測試 180/180、官方 pinned spec ddbb57a build_network --check 主站與 peer 皆 PASS。
- 移除公開 repo 原始日誌：research/prompts/（agy-12.txt/.log、codex-b2.txt/.log）、research/governance/QA-001-agy-raw-output.md、research/pilot/PILOT-002-agy-raw-output.md（含本機路徑）。Git 歷史未清理。
- key= 核對無真實 API 金鑰，下載連結 key 已去敏。未完成：257 筆授權欄位缺漏的來源精選化、c664b0f 遷移。
- 首頁改版 feat/homepage-60s-learning-map（5c444ef）18 檔推送 main 部署。

## 2026-12-15 授權欄位初查（NEEDS REVIEW）

- 257 筆缺漏涉及 239 個來源 ID。欄位空白不代表侵權。三批初篩及補查後，內部候選表有 29 筆附權利聲明或使用條款線索（含限制及版本待核），228 筆仍為 unknown。
- 本次僅更新進度，未回寫公開主表或分科表，未調整既有公開範圍。257 筆均維持 HOLD；待逐版查證、獨立複核及公開版精選。所有 Phase gate 不變。

## 2026-12-15 LIC-001 第二輪補查（NEEDS REVIEW）

- 228 列（214 個來源 ID）分三組 79／76／73。子代理回報有缺口，統籌另查登錄連結與書目。內部候選表新增 12 列條款，累計 41／257 列有權利聲明或線索，216 列仍 unknown。非全文核驗，未通過獨立複審。
- 全批 HOLD。後續取得原版權利頁或排除於公開版，分開檢查全文、圖表及不同版本。未更動公開主表、網站或 Phase gate。

## 2026-12-15 授權查證補齊（257 筆）

- 257 筆授權缺漏全數查證並套入 Master-Source-Register：查明 245 筆（出版社保留權利 204、CC 36、政府/國際組織條款 5），仍未確認 12 筆視同保留權利、僅書目引用＋連結。每筆授權欄位附查證日期與依據連結。
- 修正登錄錯誤：OEW-R-05-S029 DOI 更正為 10.52547/LRR.13.6.15；OEW-R-06-S014 出版者更正為 Erlbaum/Routledge；OEW-R-05-S011 作者 Kachru 已正確。
- CEFR 相關來源為 Council of Europe 保留權利、非 CC，公開層不得整表轉載 descriptor。
