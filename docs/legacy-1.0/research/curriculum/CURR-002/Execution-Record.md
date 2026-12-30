# CURR-002｜執行紀錄（Execution Record）

- 工單：CURR-002 課程模組與單元規格
- 狀態：**NEEDS REVIEW**（157 單元規格交付且結構驗證全 PASS；前置 CURR-001／INT-005／INT-006 與上游 INT-007、COMP-005 gate 均未 PASS，6 單元 blocked，依「重大阻斷不得放行」不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/curriculum/CURR-002/`

## 輸入版本

| 輸入 | sha256 前12碼 | 狀態 |
|---|---|---|
| CURR-001 Course-Catalog.csv（21 課程／157 模組） | 8fe5ec229988 | NEEDS REVIEW |
| CURR-001 Course-Competency-Matrix.csv（99 列） | e758094a9e3d | NEEDS REVIEW |
| INT-006 Education-Taxonomy.csv（760 概念／157 模組） | 853fd5e9b6ca | NEEDS REVIEW |
| INT-005 Knowledge-Relations.csv（405 列，applied_in 65） | ca08fd93d9b1 | NEEDS REVIEW |
| INT-005 Knowledge-Sequence.csv（760 列） | f15564fc51ce | NEEDS REVIEW |
| COMP-001 Competency-Register.csv（78 能力） | 191f68824e72 | provisional 74／needs-review 4 |
| COMP-002 Competency-Level-Descriptors.csv | 7658ab4423e6 | NEEDS REVIEW |
| COMP-003 Competency-Evidence-Matrix.csv | acb30253888d | NEEDS REVIEW |

另讀 21 門 `disciplines/OEW-R-01..21/04-learning-path.md`（活動設計參考；學科內 U 編號不沿用）。排除範圍全數適用：181 needs-review＋25 background-only 概念不入正式目標／評量；4 項 needs-review 能力不入單元。原始檔未覆寫；網站未修改；未新增概念／能力；unit_id 為本工單依規約首次配號（OEW-U-0001–0157）。

## 完成項目

1. `Unit-Catalog.csv`：157 列，一模組一單元，含工單最低欄位（unit_id,module_id,course_id,title,prerequisite_unit_ids,concept_ids,competency_ids,target_level,estimated_minutes,status）及 subject_id、domain_id、recommended_prerequisite_unit_ids、excluded_concept_ids、competency_mapping_basis、referenced_by_course_ids、spec_path、source_refs。UTF-8、多 ID 分號分隔。
2. `Unit-Specifications/OEW-U-0001.md`–`OEW-U-0157.md`：每單元一份，Backward Design 三階段——Stage 1 可觀察目標（L1 辨識／目標等級應用／邊界誤解）回指 active concept_id 與 competency_id 及可觀察表現；Stage 2 形成性檢核（兩案例＋理由，沿 COMP-003）與實踐任務及證據邊界；Stage 3 活動序列與分鐘配比、場域調適；另含低頻寬／非同步／無 AI／WCAG 2.2 AA 製作需求與追溯。僅規格，無教材正文。
3. `Unit-Design-Standard.md`：粒度與 ID 規約、Backward Design 強制順序、目標與等級、先備規則、共用引用、時長、替代體驗、狀態 gate、版本追溯。
4. 關鍵設計裁決（記錄於 Standard）：一模組一單元；active 概念（554）入正式目標，206 排除概念（97 單元）逐列隔離；6 模組概念全數非 active → 單元 blocked-needs-review 僅保留骨架；能力對應 concept-overlap 134 單元、supporting-design-assignment 23 單元（無概念重疊，設計指派待審，逐列標 basis）；必要先備 226 邊由 INT-005 轉換、建議先備 37 邊不作門檻；活動跨課程引用 75 單元（applied_in＋能力 subject_ids；U-0067 引用凍結，U-0013 補 COURSE-21、U-0049 補 COURSE-17 依 INT-005 v0.2 applied_in）；時長由 CURR-001 總規劃 496 小時加權分配、逐課程加總一致；現行可修習 487.25 小時（blocked 525 分鐘拆列）。
5. 程式化驗證（獨立重跑）：157 單元↔157 模組一對一、unit_id 唯一連續、554 active 概念全數且僅一次入單元、206 排除概念未混入 concept_ids、4 項 needs-review 能力未混入、必要先備圖 DFS 無循環且 226 邊與 INT-005 一致、逐課程分鐘加總＝CURR-001 時數（合計 29,760 分鐘）、157 規格檔齊全且含 Stage 1–3／形成性檢核／實踐任務／四項替代體驗關鍵節——全數通過。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 所有正式模組有課程單元或合理剔除 | PASS（結構） | 157/157 模組各一單元；6 單元因概念全數非 active 標 blocked 並明示剔除理由，未假裝可製作 |
| 單元目標可評量且有知識、能力依據 | PASS（結構，附條件） | 三目標含行為／條件／判準，回指 concept_id 與 competency_id；23 單元能力對應為設計指派待審，已逐列揭露，不宣稱已證明 |
| 每課程至少有形成性檢核及實踐機會 | PASS（結構） | 每單元（故每課程）皆有兩案例形成性檢核＋實踐任務；blocked 單元僅合成走查，課程正式實踐須待補證 |
| 必要先備可執行 | PASS（結構） | 226 邊全轉 unit_id、無循環、端點有效；可診斷豁免；逐概念先備未建（繼承限制） |
| 替代體驗明確 | PASS（規格層） | 每單元明列低頻寬／非同步／無 AI／WCAG 2.2 AA 製作需求；實際教材是否符合屬正文製作工單驗收，本工單 NOT TESTED |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 指紋如上；source_refs 逐列；缺陷與假設見下 |
| 前置 gate（CURR-001／INT-007／COMP-005） | **FAIL（gate 未 PASS，繼承）** | 均 NEEDS REVIEW；本工單僅在排除範圍內先行，狀態 NEEDS REVIEW |

## 缺陷及責任方

- 證據層阻斷（繼承）：181 needs-review＋25 background-only 概念、INT-003 核心缺口、COMP-005 D-01～D-03——各學科維護者回補、INT-001 複驗、真人驗證工單。6 blocked 單元（U-0067 語言能力與構念、U-0090 需求與適配判斷、U-0091 教材評估與分析、U-0092 內容正確性查核、U-0120 以證據反思與調整、U-0124 差異化教學：依證據持續調整）受影響課程 10／13／16／17 核心完整性未定。
- 23 單元能力對應無概念重疊（supporting-design-assignment）：COMP 維護者審定或補登錄概念連結後升版。
- 04-learning-path 學科內單元與 OEW-U 未逐項映射：正文製作工單引用活動設計時補映射並記錄。
- 模組粒度一致性、逐概念先備、呈現深度 L1–L4 未建（繼承 INT-005／006）：專家審查與 CURR-003 處理。
- P0／P1（38 單元）規格已逐單元錨定概念並參照 04-learning-path 與 COMP-003 v0.2 §9 05 專項；P2–P4 仍為模板草案待專家改寫。未經學科專家逐單元審查、未經教師試用：內容品質 NOT TESTED，不得宣稱已驗證有效。

## 未解假設

繼承 CURR-001／INT-005／INT-006／COMP 全部未解假設。本工單新增設計假設：一模組一單元粒度、時長加權分配（±30%）、活動四階段配比（25/30/30/15）、低頻寬單元包 ≤2 MB、非同步互評 72 小時窗、跨課程引用適合性、23 項支持能力指派。均未經試用驗證。

## 交接

CURR-003／正文製作引用規則：帶 unit_id／module_id／course_id 與 v0.2-needs-review 版本；blocked 單元不得排入正式路徑；建議先備不得硬化為門檻；排除概念與 4 項能力不得支撐正式主張；證據只計一次；不得宣稱 Phase 2／3 已驗收或課程已核准。升級 DONE 條件：INT-007 與 COMP-005 gate 升級、6 blocked 單元補證或正式剔除裁決、23 項能力指派審定、時長與活動經試行校準。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查修復，v0.2-needs-review）

依 `research/reviews/CURR-001-005-review-by-agy.md`（Needs-fix，Major 6／Minor 7）修復，詳 `research/curriculum/CURR-FIX-LOG-2026-12-12.md`。狀態維持 **NEEDS REVIEW**、Phase 4 gate 維持未 PASS；ID 未重編（新增 `assessment_id` OEW-A-0001–0480 為新配主鍵）；版本 v0.1→v0.2 僅表修訂版次。上游輸入已同步 INT／COMP v0.2-needs-review 指紋與統計。

### 自身產出指紋（sha256 前 12 碼，v0.2；本 Execution-Record 自身指紋見 CURR-FIX-LOG）

| 產出 | 指紋 |
|---|---|
| Unit-Catalog.csv | `d5429d0d49f2` |
| Unit-Design-Standard.md | `ba88304136c7` |
| Unit-Specifications/ 157 檔（逐檔指紋串接彙總） | `9adcbe76de81` |
