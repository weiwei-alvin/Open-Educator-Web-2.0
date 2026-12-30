# CURR-005｜執行紀錄（Execution Record）

- 工單：CURR-005 課程藍圖整合與內容開發交接（Phase 4 最終）
- 狀態：**NEEDS REVIEW**（五項必交成果交付且結構驗證全 PASS；Phase 4 gate 未 PASS——前置 INT-007 Phase 2 gate 與 COMP-005 Phase 3 gate 均未 PASS、6 blocked 單元、4 項 needs-review 能力、規格模板生成未經專家審查、無真人試行，依「重大缺陷未修復不得宣稱完成」不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/curriculum/CURR-005/`
- 工單規格：`research/work-orders-phase234/Open-Educator-Web-Phase-2-3-4-Work-Orders/Phase-4-Curriculum-Architecture/CURR-005-課程藍圖整合與內容開發交接.md`（必交 5 檔，含任務預估外之 Curriculum-Traceability.csv、Content-Development-Backlog.csv，均已交付）

## 輸入版本

| 輸入 | sha256 前12碼 | 狀態 |
|---|---|---|
| CURR-001 Course-Catalog.csv／Teacher-Education-Curriculum-Blueprint.md | 8fe5ec229988／dd083cc6edcf | NEEDS REVIEW |
| CURR-002 Unit-Catalog.csv／Unit-Design-Standard.md（＋157 單元規格） | d5429d0d49f2／ba88304136c7 | NEEDS REVIEW |
| CURR-003 Learning-Path-Catalog.csv／Learning-Path-Specifications.md | a6eb6a2e4481／2dff8eb0faee | NEEDS REVIEW |
| CURR-004 Course-Assessment-Blueprint.csv／Practice-Task-Specifications.md／Completion-and-Portfolio-Policy.md | 41989711d299／6cc5cf57b391／c5651180642d | NEEDS REVIEW |
| COMP-005 Master-Teacher-Competency-Framework.md／Competency-QA-Report.md | f350b07f6f79／c68da21d1b8d | NEEDS REVIEW（Phase 3 gate 未 PASS） |
| INT-007 Knowledge-Nodes.csv／Knowledge-Edges.csv／Knowledge-Release-Manifest.md | 5f44bae32859／1183ebdf8867／9598dcffee47 | NEEDS REVIEW（Phase 2 gate 未 PASS） |
| 衝突對照：docs/curriculum-map.md、docs/ssot/COMPETENCY-FRAMEWORK.md、docs/ssot/CURRICULUM-ARCHITECTURE.md、docs/system-03-instructional-system.md、knowledge-graph.json（v0.2.0，63 節點／57 邊） | —（唯讀對照） | 見 QA §5 |

原始檔未覆寫；網站程式與資料未修改；未 push；未新增概念／能力／課程／單元，未重編既有 ID；僅新配 backlog `content_id`（OEW-CONT-0001–0610）。排除範圍全數適用。

## 完成項目

1. `Master-Curriculum-Blueprint.md`：v0.2-needs-review 整合版——總覽計數、修習原則、21 門整合表（領域／型態／單元／時數／排除能力／就緒度）、6 路徑、480 列評量體系、P0 Reference Implementation（COURSE-11 課程設計／Backward Design）端到端範例規格、排除範圍與升級條件。
2. `Curriculum-Traceability.csv`：760 列（554 active 概念＋206 排除概念［blocked 23＋非 blocked 183］，760/760 全量；assessment_ref 以 assessment_id join，排除列 none-excluded），欄位 course_id,unit_id,concept_id,competency_id,level,assessment_ref,status＋module_id,source_refs；UTF-8、多 ID 分號分隔。
3. `Content-Development-Backlog.csv`：610 項（content_id,unit_id,content_type,source_ids,priority,acceptance,status）——151 正式單元各 4 項（正文／案例答案鍵／實踐反思／無障礙替代格式）＝604，6 blocked 單元各 1 項 evidence-remediation 隔離；priority P0 32／P1 120／P2 192／P3 172／P4 88／P-blocked 6；含 learning_objective／material_requirements 欄，acceptance 逐單元錨定；status 依硬煞車分流 draft-pilot-candidate-pending-gate 32／hold-scaling-pending-gate 572／blocked-excluded-do-not-produce 6。
4. `Curriculum-QA-and-Handoff.md`：程式化檢核結果、Phase 4 gate 判定（NEEDS REVIEW，未 PASS）、阻斷 B-01～B-05 vs 非阻斷 N-01～N-07（責任方／修復）、Phase 5 製作順序與撰寫者輸入包、QA checklist、授權限制、Phase 6／Agent 僅交接邊界、三項衝突 reconcile（D01–D15 vs CD01–CD12 vs OEW-D01–D05；15 門狀態矛盾；63 節點圖譜 vs INT-007 v0.2 1,995 節點圖譜；OEW-R／DISC 錯位對照表）、需創作者裁決 6 項。
5. 程式化驗證（獨立重跑，僅讀輸入／產出檔）：21 課程、157 單元、6 blocked、6 路徑、480 評量列跨 CURR-001～004 一致；157 模組一對一、496 小時＝29,760 分鐘、554 active 概念外鍵有效且各恰一次、206 排除概念未混入、74 provisional 能力全覆蓋且 4 needs-review 混入 0、先備圖（226＋37＋22 邊）無循環無懸空、路徑 blocked 混入 0、追溯表 760 列（760/760 概念）與 backlog 610 項覆蓋 157 單元；496 小時總規劃／487.25 小時可修習拆列——全數通過。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 21 課程、正式單元、能力、評量與來源皆能雙向追蹤 | PASS（結構） | Traceability 760 列（全量概念）＋assessment_id＋source_refs；排除能力以 CURR-001 excluded 列追溯，不偽裝正式對應 |
| 無無效 ID 或必要先備循環 | PASS | 外鍵無效 0；單元／課程先備 DFS 無循環、懸空 0 |
| 每個正式單元有內容開發項目 | PASS | 151 單元各 4 項；blocked 6 單元以 evidence-remediation 隔離、明示不得製作 |
| 優先候選僅為建議、非已實測 | PASS | P0 COURSE-11＋P1（03／12／14／18）明標建議與規格走查，未執行試行、未宣稱有效 |
| 重大缺陷未修復不得宣稱完成 | PASS（以 gate 未 PASS 達成） | Phase 4 gate NEEDS REVIEW；阻斷 B-01～B-05 未清零，不標 DONE |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 指紋如上；缺陷與假設見下 |
| 前置 gate（INT-007／COMP-005／CURR-001～004） | **FAIL（gate 未 PASS，繼承）** | 全數 NEEDS REVIEW；本工單僅在排除範圍內整合交接 |
| 真人試行／專家審查／內容效度 | NOT TESTED | 未執行；不得宣稱已驗證 |

## 缺陷及責任方

- 阻斷（QA §2.1 B-01～B-05）：INT-007／COMP-005 gate、6 blocked 單元（COURSE-10／13／16／17 部分完成）、4 項 needs-review 核心能力、無真人驗證、模板規格未經專家逐項改寫——學科維護者回補、INT-001 複驗、試行／審查工單、Phase 5 撰寫時專家審查。
- 非阻斷（QA §2.2 N-01～N-07）：23 supporting 能力指派待審、206 排除概念、設計假設未校準、統計／質性編碼課程缺口、隱私法規未審、代碼碰撞與狀態矛盾、術語與逐概念先備未建。
- 衝突未裁決（QA §5）：三套分類代碼無 crosswalk、15 門 pending-human-approval vs 已核准矛盾、63 節點網站圖譜與 INT-007 圖譜無 KN↔OEW-K 映射——創作者裁決＋SSOT 修訂＋映射工單；本工單僅記錄，未覆寫任何原始檔。

## 未解假設

繼承 INT-007、COMP-005、CURR-001～004 全部未解假設。本工單新增設計假設：就緒度三級劃分（先行／先行核心缺口／部分先行）、製作波次 P0–P4 順序、每單元 4 項 backlog 切分、COURSE-11 端到端範例流程。均未經試用驗證，屬建議非實測結論。

## 交接

Phase 4 硬煞車（同步 COMP-005 v0.2）：Phase 2／3／4 gate 通過前本套件屬 draft-only，不得啟動 Phase 5 正式內容開發交接或全站量產；至多經創作者明示核准後僅限 P0 非阻斷規格試行草案。Phase 5 引用規則：帶 course_id／unit_id／concept_id／competency_id／content_id 與 v0.2-needs-review 版本；blocked 單元與排除清單逐項適用、不得宣稱涵蓋；建議先備不得硬化為門檻；未核實框架 descriptor 不入正文／公開 JSON／agent instructions；不排名、不認證、AI 不定級；不得宣稱 Phase 4 已驗收或課程已核准。升級 DONE 條件見 QA §3。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查修復，v0.2-needs-review）

依 `research/reviews/CURR-001-005-review-by-agy.md`（Needs-fix，Major 6／Minor 7）修復，詳 `research/curriculum/CURR-FIX-LOG-2026-12-12.md`。狀態維持 **NEEDS REVIEW**、Phase 4 gate 維持未 PASS；ID 未重編（新增 `assessment_id` OEW-A-0001–0480 為新配主鍵）；版本 v0.1→v0.2 僅表修訂版次。上游輸入已同步 INT／COMP v0.2-needs-review 指紋與統計。

### 自身產出指紋（sha256 前 12 碼，v0.2；本 Execution-Record 自身指紋見 CURR-FIX-LOG）

| 產出 | 指紋 |
|---|---|
| Master-Curriculum-Blueprint.md | `f3e0b7f9537f` |
| Curriculum-Traceability.csv | `7fa7fe87828b` |
| Content-Development-Backlog.csv | `20d69a9cc012`（GOV-001.1 將 P0 32 列改 `approved-for-draft-pilot` 後；fix log 表列 `d14a128e6e55` 為更名前歷史值） |
| Curriculum-QA-and-Handoff.md | `128a625ba2d0` |
