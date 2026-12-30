# CURR-003｜執行紀錄（Execution Record）

- 工單：CURR-003 跨學科與個人化學習路徑
- 狀態：**NEEDS REVIEW**（六路徑交付且結構驗證全 PASS；前置 CURR-001／CURR-002／COMP-004 與上游 INT-007、COMP-005 gate 均未 PASS，依「重大阻斷不得放行」不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/curriculum/CURR-003/`

## 輸入版本

| 輸入 | sha256 前12碼 | 狀態 |
|---|---|---|
| CURR-001 Course-Catalog.csv（21 課程） | 8fe5ec229988 | NEEDS REVIEW |
| CURR-001 Course-Competency-Matrix.csv | e758094a9e3d | NEEDS REVIEW |
| CURR-001 Teacher-Education-Curriculum-Blueprint.md | dd083cc6edcf | NEEDS REVIEW |
| CURR-002 Unit-Catalog.csv（157 單元，6 blocked） | d5429d0d49f2 | NEEDS REVIEW |
| CURR-002 Unit-Design-Standard.md | ba88304136c7 | NEEDS REVIEW |
| COMP-004 Competency-Diagnostic-Spec.md | 4959514c9366 | NEEDS REVIEW |
| COMP-004 Growth-Record-Schema.md | 30f41c2f1bbb | NEEDS REVIEW |
| COMP-004 Diagnostic-Decision-Table.csv | 08614665346d | NEEDS REVIEW |

原始檔未覆寫；網站未修改；未新增概念／能力、未重編既有 ID。path_id `OEW-PATH-01`–`06` 為本工單新配（工單未規定格式），記錄供後續沿用。

## 完成項目

1. `Learning-Path-Catalog.csv`（`a6eb6a2e4481`）：6 條路徑——初任教師（29 必備／約 93.8 小時）、英語教師（28／95.2）、課程設計者（30／93.5）、教育研究者（30／93.5）、數位教育工作者（27／80.2）、資深教師（26／83.8）；含工單最低欄位及主／替代學習模式、入口、退出選項、必備／推薦分鐘、status、source_refs。時數沿 CURR-002 估算 ±30%，非學分／認證等價。
2. `Learning-Path-Specifications.md`（`2dff8eb0faee`）：六種學習模式（structured／competency-based／just-in-time／project-based／self-directed inquiry／collaborative，教師自選、可中途換）、11 條 True／False 全域分支（證據豁免跳過、缺先備補強、衝突、blocked 暫停、needs-review 阻斷、教師拒絕假設、無 AI、退出／重入、證據逾時效）、blocked 替代路線表、逐路徑階段順序／入口／完成證據／退出／時間換算、無 AI 手動流程、相同能力不同途徑、GrowthRecord 對接。
3. `Path-Validation-Cases.csv`（`62e37007ae70`）：18 個明示合成案例，涵蓋六路徑入口、證據跳過、自評過高、即時需求、blocked 暫停（語言測驗／教材評估）、補強分支、證據衝突、無 API Key、年資非代理、拒絕假設、退出重入、相同能力不同途徑、needs-review 阻斷、排名拒絕、協作個人證據、時間受限。
4. 關鍵誠實 gate：6 blocked 單元（OEW-U-0067／0090／0091／0092／0120／0124）及其必要先備下游（OEW-COURSE-10 整門、OEW-U-0093／0095／0097、OEW-U-0126）全數排除於必備與推薦清單，改替代路線並明示不等值、不得宣稱涵蓋；needs-review 4 項能力不入 target_competencies。
5. 程式化驗證（產出後以獨立腳本僅讀寫出之 CSV 重跑）：6 路徑目標互異、必備清單必要先備閉包且順序可執行、必備＋推薦閉包、無 blocked、無懸空 unit_id、必備／推薦無重疊、分鐘加總與目錄一致、目標能力無 needs-review 4 項、18 案例全標 synthetic——全數 PASS。相同能力跨課程計數口徑並陳：6 路徑必備單元母集 5 項（OEW-C-0027／0039／0044／0057／0069）、全站矩陣 94 core 列母集 19 項、Unit-Catalog 母集 14 項、6 路徑目標能力母集跨 ≥2 路徑 25 項。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 至少六條路徑均有不同目標、可執行順序與完成證據 | PASS（結構） | 六受眾目標互異、階段順序經先備拓撲驗證、完成證據逐路徑作品集定義；內容品質未經專家／教師試用 |
| 無必要先備循環及懸空單元 | PASS | 必備與必備＋推薦均先備閉包、順序在前、unit_id 全存在；繼承 CURR-002 先備圖無循環 |
| 相同能力可有不同學習途徑 | PASS（結構） | 路徑必備單元母集 5 項能力跨 ≥2 課程（其他母集口徑見完成項目 5）；案例 SYN-P14 走查 OEW-C-0044 雙途徑；證據只計一次 |
| 無 API Key 仍可選擇、自評與追蹤 | PASS（規格） | 規格 §5 手動流程＋分支 B9；未在真實系統實施驗證 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 指紋如上；缺陷與假設見下 |
| 前置 gate（CURR-001／002、COMP-004、INT-007、COMP-005） | **FAIL（gate 未 PASS，繼承）** | 均 NEEDS REVIEW；本工單僅在排除範圍內先行，狀態 NEEDS REVIEW |

## 缺陷及責任方

- 證據層阻斷（繼承）：6 blocked 單元使語言測驗專門、教材評估、差異化持續調整三塊內容無法入正式路徑——各學科維護者回補、INT-001 複驗；補證後以延伸分支加入並升版。
- 課程缺口：專門統計、質性編碼實作無對應單元（研究者路徑明示另尋外部資源）——CURR 後續工單裁決是否新增模組（須經 INT 登錄，不得本工單自創）。
- 23 單元能力對應為設計指派待審（繼承 CURR-002），受影響路徑 target_competencies 隨之 provisional——COMP 維護者審定。
- 路徑劃分、階段切分、模式對應、週時數換算為設計假設，未經教師試用（選擇理解度、負荷、跳過規則誤用）——試行工單。
- 逐概念先備未建（繼承 INT-005）：補強分支僅至單元粒度。

## 未解假設

繼承 CURR-001／002、COMP-004 全部未解假設。本工單新增：六路徑必備／推薦劃分（約 80–95 小時必備量是否可接受）、主模式對應僅為預設建議、每週 1／3 小時換算、證據豁免不被誤用為「免學」宣稱、替代路線被理解為不等值。均未實測。

## 交接

後續工單（CURR-004／005、正文製作、實作）引用規則：帶 path_id／unit_id／competency_id 與 v0.2-needs-review 版本；blocked 與其下游不得排入正式路徑或宣稱涵蓋；建議先備不得硬化為門檻；跳過必須有證據引用；不排名、不認證、AI 不定級不決定路徑；不得宣稱 Phase 4 已驗收。升級 DONE 條件：INT-007 與 COMP-005 gate 升級、6 blocked 單元補證或正式剔除裁決、路徑經教師試用校準（負荷、模式選擇、跳過規則）。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查修復，v0.2-needs-review）

依 `research/reviews/CURR-001-005-review-by-agy.md`（Needs-fix，Major 6／Minor 7）修復，詳 `research/curriculum/CURR-FIX-LOG-2026-12-12.md`。狀態維持 **NEEDS REVIEW**、Phase 4 gate 維持未 PASS；ID 未重編（新增 `assessment_id` OEW-A-0001–0480 為新配主鍵）；版本 v0.1→v0.2 僅表修訂版次。上游輸入已同步 INT／COMP v0.2-needs-review 指紋與統計。
