# CURR-001｜執行紀錄（Execution Record）

- 工單：CURR-001 21 門教師培育課程總藍圖
- 狀態：**NEEDS REVIEW**（藍圖與對齊表交付且結構驗證全 PASS；前置 INT-007 Phase 2 gate 與 COMP-005 Phase 3 gate 均未 PASS，依「重大阻斷不得放行」不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/curriculum/CURR-001/`

## 輸入版本

INT-007 Knowledge-Nodes.csv `5f44bae32859`、Knowledge-Edges.csv `1183ebdf8867`、Knowledge-Release-Manifest.md `9598dcffee47`；COMP-005 Master-Teacher-Competency-Framework.md `646a00835d3e`；COMP-001 Competency-Register.csv `191f68824e72`；21 門 `disciplines/OEW-R-01..21/04-learning-path.md`；既有 `docs/curriculum-map.md` `49708af8362a`、`micro-modules.json` `0620dc5e9a6d`（14 微模組）、`backward-design-module.json` `d3dd0615d5b3`（MOD-C01）。前置狀態全數 NEEDS REVIEW；排除範圍（INT-007 六項＋COMP-005 四項 needs-review 能力）全數適用。原始檔未覆寫；網站未修改；未新增能力／概念、未重編 ID。

## 完成項目

1. `Teacher-Education-Curriculum-Blueprint.md`（`dd083cc6edcf`）：v0.2-needs-review——排除範圍、修習原則（共同核心 12／語言專精核心 6／選修 3，不強制全修）、五領域 21 門逐門定位／受眾／入門／建議先備／核心模組／預期能力／範圍分工、對齊摘要、既有 15 門課程與 curriculum-map 對照、設計假設與交接。
2. `Course-Catalog.csv`（`8fe5ec229988`）：21 列，含工單最低欄位及 domain_id、tier、entry_requirement、module_ids、excluded_competency_ids、hours_basis、scope_division、source_refs。暫定總規劃 496 小時、現行可修習 487.25 小時（blocked 525 分鐘拆列，設計假設）；tier 標準枚舉＋tier_note；COURSE-01 目標 L1；COURSE-16 exclusions-apply。
3. `Course-Competency-Matrix.csv`（`e758094a9e3d`）：99 列（core 94＋excluded-needs-review 5），74 項 provisional 能力全覆蓋；4 項 needs-review 能力不入 catalog competency_ids，僅以 excluded 列追溯。
4. 程式化驗證：21 門名稱與 INT-007 subject label 逐字一致、course_id↔subject_id 對應、外鍵、157 模組全歸屬無重複、建議先備圖無循環、排除能力未混入 catalog。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 21 門名稱完整不變 | PASS | 與 INT-007 subject label 逐字比對 21/21 |
| 每門有清楚目標、模組輪廓及能力對應 | PASS（結構） | 逐門受眾／入門／157 模組／能力對應齊全；內容品質未經專家審查 |
| 跨學科分工符合 Phase 2 | PASS（結構） | 模組歸屬與 domain 沿 INT-007 contains 邊；範圍分工逐門明示。證據層繼承 INT-007 排除 |
| 時間估算明標暫定 | PASS | estimated_hours＋hours_basis 明標設計假設 ±30%、非學分／認證等價 |
| 無假稱官方認證 | PASS | 明示不認證、不排名、不總分、不宣稱學分或外部級別等價；L3 不由修畢自動取得 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 指紋如上；缺陷與假設見下 |
| 前置 gate（INT-007／COMP-005） | **FAIL（gate 未 PASS，繼承）** | 兩 gate 均 NEEDS REVIEW；本工單僅在排除範圍內先行，狀態 NEEDS REVIEW |

## 缺陷及責任方

- 證據層阻斷（繼承）：INT-007 gap-blocking 8 題與核心阻斷、COMP-005 D-01～D-03——R-05／R-06／R-13 維護者回補、INT-001 複驗、真人驗證工單。
- 受排除能力／blocked 影響課程 05／06／10／13／14／16／17核心完整性未定——能力補證後須修訂本藍圖對應門。
- 三型分類、先備序列、L2 出口、時數為未實測設計假設——CURR-002／003 與試行工單校準。
- 既有 15 門狀態矛盾（system-03 稱 pending-human-approval vs SSOT／JSON 稱 approved）——產品裁決並修訂 SSOT，本工單僅記錄。
- 三套分類代碼碰撞（curriculum-map D01–D15 vs OEW-D01–D05 vs CD01–CD12）——網站／文件維護者統一引用規範。
- 模組粒度一致性、呈現深度、逐概念先備未建（繼承 INT-007）——CURR-002。

## 未解假設

繼承 INT-007 與 COMP-005 全部未解假設。本工單新增設計假設：共同核心／語言專精／選修三型劃分、建議先備序列（可診斷豁免）、課程出口 L2（COURSE-01 為 L1）、時數估算（模組數＋04-learning-path 已述時數校準，±30%）、共享能力跨門發展但證據只計一次、既有微模組定位為課程內入門單元。均未經試用驗證。

## 交接

CURR-002／003 引用規則：帶 course_id／subject_id／competency_id 與 v0.2-needs-review 版本；建議先備不得硬化為門檻；排除清單逐項適用；不得宣稱 Phase 2／3 已驗收或課程已核准。升級 DONE 條件：INT-007 與 COMP-005 gate 升級、4 項 needs-review 能力補證或廢止、分類與時數經試行校準、15 門狀態矛盾裁決。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查修復，v0.2-needs-review）

依 `research/reviews/CURR-001-005-review-by-agy.md`（Needs-fix，Major 6／Minor 7）修復，詳 `research/curriculum/CURR-FIX-LOG-2026-12-12.md`。狀態維持 **NEEDS REVIEW**、Phase 4 gate 維持未 PASS；ID 未重編（新增 `assessment_id` OEW-A-0001–0480 為新配主鍵）；版本 v0.1→v0.2 僅表修訂版次。上游輸入已同步 INT／COMP v0.2-needs-review 指紋與統計。
