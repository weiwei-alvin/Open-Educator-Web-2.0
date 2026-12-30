# Phase 4 課程架構（CURR-001–CURR-005）跨 AI 驗收審查報告（Cross-AI Review）

- **審查對象**：Muse 產出之 Phase 4 課程架構交付物 `research/curriculum/CURR-001/` 至 `CURR-005/`（共 177 檔：8 份 CSV、169 份 Markdown［含 `CURR-002/Unit-Specifications/` 157 份單元規格］）
- **對照規格**：`research/work-orders-phase234/Open-Educator-Web-Phase-2-3-4-Work-Orders/README.md` 與 `Phase-4-Curriculum-Architecture/CURR-001`–`CURR-005` 工單規格；上游 gate 抽查 `research/integration/INT-007/`、`research/competency/COMP-003/`、`research/competency/COMP-005/` 及對應修復日誌（`INT-FIX-LOG-2026-12-12.md`、`COMP-FIX-LOG-2026-12-12.md`）
- **審查者**：agy（唯讀獨立檢核，未修改任何交付物、上游成果、工單或網站檔案）
- **審查日期**：2026-12-12（台灣時間）
- **審查方法**：逐份核對 5 張工單規格與交付物＋Python 腳本全量獨立複算（UTF-8 與 `\ufffd` 檢核、8 份 CSV 欄位與空欄、21 課程／157 單元／6 blocked／6 路徑／480 評量列／577 追溯列／610 backlog／496 小時、554 active 概念外鍵與 206 排除概念隔離、74 provisional 能力覆蓋與 4 needs-review 能力隔離、課程／單元先備圖 DFS 無環與路徑閉包、30 份檔案 SHA-256 指紋核對、157 份單元規格與 480 列評量／610 列 backlog 模板化全量量化、不排名／不認證／完成≠能力與衝突實檔回查）

---

## 一、總體判定（Verdict）

- **判定：`Needs-fix`（結構整合與閘門誠實度表現穩健，完全同意 Muse 將 Phase 4 Gate 維持為 `NEEDS REVIEW`／未 PASS、不放行 Phase 5 正式內容開發交接；惟因上游 Phase 2／3 已升版至 `v0.2-needs-review` 致全鏈輸入指紋漂移，加上 Phase 5 交接口徑缺少上游硬煞車、blocked 單元規格內文與部分結業任務跨越排除邊界、模板化偏高及機讀外鍵格式缺陷，須修補下述 6 項 Major 缺陷並複驗）**
- **嚴重度統計**：**Critical 0 項 ｜ Major 6 項 ｜ Minor 7 項**

### 核心評價

本批 Phase 4 交付物在**結構閉環、ID 穩定性、閘門誠實度、教育倫理邊界與衝突揭露**上表現良好：
1. **閘門高度誠實，未浮報 PASS**：5 張工單全數誠實標註 `NEEDS REVIEW`，`CURR-005` 明判 **Phase 4 gate = `NEEDS REVIEW`（未 PASS）**，將上游 `INT-007`／`COMP-005` gate、6 個 blocked 單元、4 項 needs-review 能力、無真人驗證與模板規格列為阻斷項 `B-01`–`B-05`，並如實將真人試行／專家審查標為 `NOT TESTED`，完全符合工單「重大缺陷未修復不得宣稱完成」之要求。
2. **核心數量與拓撲驗證全數吻合**：獨立程式複算確認 177 檔必交成果 100% 齊全且 UTF-8 乾淨（`U+FFFD` 為 0）、8 份 CSV 最低必備欄位 100% 滿足；21 課程名稱與 `INT-007` 逐字一致、157 模組↔157 單元一對一無遺漏、496 小時＝29,760 分鐘逐課程加總精確吻合、554 active 概念各恰入 1 單元（外鍵無效 0）、74 項 provisional 能力 100% 覆蓋、4 項 needs-review 能力混入正式欄位為 **0**；課程建議先備（22 邊）、單元必要先備（226 邊）與單元建議先備（37 邊）**DFS 循環為 0、懸空端點為 0**；6 條學習路徑（必備 170 單元次／推薦 89 單元次）全數先備閉包且 **0 blocked 及其 11 個必要先備下游混入**。
3. **不排名／不認證／完成≠能力貫徹一致**：全套文件明確區分「課程完成」與「專業能力主張」（`CURR-004` Policy §2），拒絕閱讀時數／選擇題分數換算能力、明示無真實實作須標 `evidence_context=synthetic` 且主張限縮、AI 永不最終定級、self 不單獨定級、無 API Key 完整可用，且 `Path-Validation-Cases.csv` 18 案例全數明標 `synthetic`（含 `SYN-P16` 明確拒絕排名）。
4. **上游與既有資產衝突記錄精確且未擅改原檔**：獨立回查實檔證實 `CURR-005` §5 三項衝突紀錄精準無誤——三套分類代碼碰撞（`docs/curriculum-map.md` `D01`–`D15` vs `COMP` `CD01`–`CD12` vs `INT`/`CURR` `OEW-D01`–`D05`）、既有 15 門狀態矛盾（`docs/system-03-instructional-system.md:L126` 稱 `pending-human-approval` vs `docs/ssot/CURRICULUM-ARCHITECTURE.md:L77` 稱 `2026-12-11 核准可正式推薦` vs `micro-modules.json` 14 門與 `backward-design-module.json` `MOD-C01` 標 `approved`）、以及 `knowledge-graph.json`（`v0.2.0`、`approved`、63 節點／57 邊、`KN-` 前綴）與 `INT-007` 圖譜粒度不同，且全數採唯讀對照、未覆寫任何既有檔案。

然而，獨立全量檢核與上游實檔比對仍揭露出 **6 項 Major 實質缺陷**：(1) 全鏈 16 份上游 INT／COMP 輸入檔 SHA-256 指紋因上游 `v0.2` 修復已全數漂移，且未同步 `COMP-005 v0.2` 硬煞車、`COMP-003 v0.2` `evidence_id`、`INT-007 v0.2` 新統計與 `OEW-C-0048` 限制；(2) `CURR-005` 交接口徑違反 `README.md` 與 `COMP-005 v0.2` 硬煞車，將 604 項 backlog 標為 `ready-for-writing-needs-review`；(3) `CURR-002` 6 份 blocked 單元規格正文自相矛盾（寫「最高支持 L2 主張」「每單元必備」）、`OEW-U-0067` 跨課引用未凍結、`CURR-001` `COURSE-16` 漏標排除狀態且 496 小時未拆列 blocked 525 分鐘；(4) `CURR-004` `COURSE-06`／`13`／`17` 結業任務正文混入排除能力／blocked 主題，且 `COURSE-05`／`06`／`14` 漏掛誠實 gate；(5) `CURR-002`／`004`／`005` 高度模板化（單元規格 8 個區塊 1/157 逐字重複、backlog 75.2% 驗收字串罐頭化）；(6) `Unit-Catalog.csv` `excluded_concept_ids` 206 筆內嵌括號狀態致外鍵無法直接 join，且 `Curriculum-Traceability.csv` 漏列非 blocked 單元之 183 個排除概念、缺 `assessment_id` 主鍵。

---

## 二、規格合規矩陣（CURR-001–CURR-005）

| 工單 | 必交檔案 | 最低 CSV 欄位 | ID 規則與不可重配 | 執行紀錄要素 | 自報狀態 | 獨立審查評註 |
|---|---|---|---|---|---|---|
| **CURR-001** | 4/4 齊全 | 2 份 CSV 100% 合規 | 合規（`OEW-COURSE-01`–`21` ↔ `OEW-R-01`–`21`） | 齊全（前置 gate 誠實標 `FAIL`） | `NEEDS REVIEW` | 21 門名稱與 157 模組 100% 吻合、74 能力全覆蓋、4 排除能力隔離；惟上游指紋全數漂移（M-1）、`COURSE-16` 漏標排除狀態（M-3）、`COURSE-01` 等級 `L1-L2` vs `L1` 不一致（m-1）、`tier` 7 種變體（m-2） |
| **CURR-002** | 4/4 齊全（含 157 單元 MD） | 1 份 CSV 100% 合規 | 合規（首配 `OEW-U-0001`–`0157`，不沿用學科內 U 號） | 齊全（替代體驗實作標 `NOT TESTED`） | `NEEDS REVIEW` | 157 單元一對一、226 必要先備無環、29,760 分鐘精確對應；惟 6 份 blocked 單元正文自相矛盾且 `U-0067` 跨課引用未凍結（M-3）、8 個核心區塊 1/157 模板化（M-5）、`excluded_concept_ids` 括號污染外鍵（M-6）、缺自身指紋（m-6） |
| **CURR-003** | 4/4 齊全 | 2 份 CSV 100% 合規 | 合規（新配 `OEW-PATH-01`–`06`，既有 ID 不變） | 齊全 | `NEEDS REVIEW` | 6 路徑目標互異、先備閉包無環、0 blocked 及下游混入、18 案例全標 `synthetic`、無 AI 手動流程完整；表現為五工單最紮實，唯上游指紋漂移（M-1）與「5 項跨課能力」母集口徑宜並陳（m-5） |
| **CURR-004** | 4/4 齊全 | 1 份 CSV 100% 合規 | 合規（未重配 ID；唯缺穩定 `assessment_id`） | 齊全（真人試評標 `NOT TESTED`） | `NEEDS REVIEW` | 480 列結構零誤、完成≠能力／不排名／合成限縮界線清晰；惟未對齊 `COMP-003 v0.2`（`0/480` 用 `evidence_id`、漏 `OEW-C-0048` 限制，M-1）、`COURSE-06`/`13`/`17` 結業任務越界且 3 門漏誠實 gate（M-4）、形成性／實踐 criterion 1/151 模板化（M-5） |
| **CURR-005** | 5/5 齊全 | 2 份 CSV 100% 合規 | 合規（僅新配 `OEW-CONT-0001`–`0610`） | 齊全（Phase 4 gate 誠實判未 PASS） | `NEEDS REVIEW` | 577 追溯列與 610 backlog 結構嚴密、衝突對照精確、gate 誠實度高；惟上游指紋全數漂移且續引 `INT-007 v0.1` 舊數據（M-1）、交接口徑與 604 列 `ready-for-writing` 違背 `COMP-005 v0.2` 硬煞車（M-2）、75.2% backlog 驗收罐頭化（M-5）、追溯表漏 183 非 blocked 排除概念（M-6）、缺自身產出指紋（m-6） |

---

## 三、數量、外鍵、先備圖與指紋獨立驗證摘要

| 檢核項目 | 報告宣稱 | 獨立程式複算結果 | 一致性 |
|---|---|---|---|
| 檔案清單與 UTF-8 編碼 | 5 工單必交全齊、UTF-8 乾淨 | 共 **177 檔**（8 CSV、169 MD 含 157 單元規格）；壞編碼 **0**、`U+FFFD` **0** | ✅ 完全一致 |
| 課程與模組對齊（`CURR-001`） | 21 課程、157 模組、496 小時、名稱不變 | **21 課程**（與 `INT-007` 名稱 21/21 逐字吻合）、**157 模組**無重複、合計 **496 小時**；惟含 6 blocked 單元 **525 分鐘（8.75 小時）**，現行可修習 **487.25 小時** | ⚠️ 數字吻合，可修習時數宜拆列（M-3） |
| 單元與 blocked 計數（`CURR-002`） | 157 單元（正式 151＋blocked 6）、29,760 分鐘 | **157 單元**（`provisional` 151、`blocked` 6：`U-0067`/`0090`/`0091`/`0092`/`0120`/`0124`）、**29,760 分鐘**（逐課程＝496h×60，0 誤差）；157 單元 MD Stage 3 分鐘加總 0 誤差；惟 6 blocked 正文仍寫「最高支持 L2 主張」 | ⚠️ 計數吻合，blocked 正文矛盾（M-3） |
| 概念外鍵與排除隔離（`CURR-002`/`005`） | 554 active 概念各恰一次；206 排除概念（97 單元）隔離 | `concept_ids` **554/554** 唯一且全為 `INT-007` `active`（無效外鍵 0、非 active 混入 0）；`excluded_concept_ids` 去括號後 **206/206** 吻合（97 單元），但**因內嵌 `(needs-review)`/`(background-only)` 致直接外鍵 join 206 筆全失敗** | ❌ 外鍵格式污染（M-6） |
| 能力覆蓋與 needs-review 隔離 | 74 provisional 全覆蓋；4 needs-review 混入 0 | 課程目錄／矩陣 core（94 列）／單元（185 引用）／路徑／評量／追溯表：**74/74 provisional 全覆蓋**，`OEW-C-0023`/`0045`/`0049`/`0063` 混入正式欄 **0 筆**（僅於 `Course-Competency-Matrix.csv` 5 列 `excluded-needs-review` 追溯） | ✅ 完全一致 |
| 先備圖無環與懸空檢查 | 課程 22 邊、單元必要 226 邊、建議 37 邊無環無懸空 | 課程先備 **22 邊**（懸空 0、DFS 循環 0）；單元必要先備 **226 邊**（與 `INT-005` 226 邊完全一致，懸空 0、循環 0）；單元建議先備 **37 邊**（懸空 0、循環 0）；必要＋建議合併 **263 邊**（循環 0） | ✅ 完全一致 |
| 學習路徑與驗證案例（`CURR-003`） | 6 路徑（必備 170／推薦 89）、0 blocked、18 合成案例 | **6 路徑**（必備 29/28/30/30/27/26＝**170**、推薦 17/16/15/8/13/20＝**89**），分鐘加總 6/6 精確吻合、`target_competencies` 與必備單元能力聯集 6/6 精確吻合、必要先備閉包與順序 0 錯、blocked 6 及下游 11 單元混入 **0**、**18 案例**全標 `synthetic` | ✅ 完全一致 |
| 評量藍圖（`CURR-004`） | 480 列（151×3＋6 blocked 走查＋21 結業） | 實測 **480 列**（151 單元各恰 3 列、6 blocked 各恰 1 列、21 門各恰 1 結業列），0 無效單元／能力；惟 `0/480` 引用 `COMP-003 v0.2` `evidence_id`、`COURSE-06`/`13`/`17` 結業正文越界、形成性／實踐 criterion 各僅 1 種唯一值 | ⚠️ 結構吻合，對齊與內容缺陷（M-1、M-4、M-5） |
| 追溯表與 Backlog（`CURR-005`） | 追溯 577 列（554＋23）；Backlog 610 項（604＋6） | 追溯 **577 列**（554 active＋23 blocked 排除概念，0 無效外鍵、74 能力全覆蓋），但**另 183 個非 blocked 單元排除概念未入表**；Backlog **610 項**（P0 32／P1 120／P2 192／P3 172／P4 88／P-blocked 6，151×4＋6×1，0 HOLD／非 active 洩漏），但 604 列標 `ready-for-writing` 違背硬煞車且 459 列 `acceptance` 為罐頭字串 | ⚠️ 結構吻合，漏列與狀態／模板缺陷（M-2、M-5、M-6） |
| CSV 必備欄位與空欄 | 8 份 CSV 必備欄位齊全、UTF-8、分號多值 | 8 份 CSV 必備欄位 **0 缺漏**；6 份 CSV **0 空欄**；`Course-Catalog.csv`（`prerequisite_ids` 3 空、`excluded_competency_ids` 16 空）與 `Unit-Catalog.csv`（可選關聯欄空值＋6 blocked 單元 `concept_ids` 空）屬可空關聯，宜明定規範 | ⚠️ 可選空值宜統一（m-4） |
| SHA-256 指紋核對 | `CURR-001`–`005` 紀錄 30 份輸入／產出指紋 | CURR 內部 11 檔＋3 份對照檔（`curriculum-map.md`、`micro-modules.json`、`backward-design-module.json`）**14/14 完全吻合**；但**全部 16 份上游 INT／COMP 輸入檔指紋 16/16 MISMATCH**（上游已升版至 `v0.2-needs-review`）；另 `CURR-002`/`005` 未附自身產出指紋 | ❌ 上游 16/16 指紋漂移（M-1、m-6） |
| 衝突紀錄實檔回查（`CURR-005` §5） | 三套代碼碰撞、15 門狀態矛盾、63 節點圖譜 | 實檔證實：`curriculum-map.md` 含 `D01`–`D15`、`COMP-001` 含 `CD01`–`CD12`、`CURR-001` 含 `OEW-D01`–`D05`；`system-03:L126` 稱 `pending-human-approval` vs `ssot/CURRICULUM-ARCHITECTURE:L77` 稱 `2026-12-11 核准` vs JSON 15/15 標 `approved`（15 個 ID 與 CURR-001 §5 100% 吻合）；`knowledge-graph.json` 確為 `v0.2.0`、`approved`、63 節點／57 邊 | ✅ 實檔核對精確（m-7 建議補 `DISC-xx` 錯位表） |

---

## 四、問題清單（Critical / Major / Minor）

### Critical：0 項

未發現捏造課程／單元／概念／能力／來源、未發現蓄意放行 Phase 4 Gate、未發現必要先備循環或路徑 blocked 滲漏、未發現 `needs-review` 4 項能力或 HOLD 來源混入正式欄位、未發現排名／認證／「完成＝能力」違規、亦未修改任何 Phase 1–3 原始檔、工單或網站檔案。

---

### Major：6 項

#### M-1｜上游 16/16 份 INT／COMP 輸入檔 SHA-256 指紋全數漂移，且未同步上游 `v0.2-needs-review` 關鍵修訂
- **影響檔案**：
  - `research/curriculum/CURR-001/` 至 `CURR-005/` 全部 `Execution-Record.md`、`Master-Curriculum-Blueprint.md`（L5、§7）、`Curriculum-QA-and-Handoff.md`（§5.3）
  - `research/curriculum/CURR-004/Course-Assessment-Blueprint.csv`、`Completion-and-Portfolio-Policy.md`（L73）
- **實測證據**：
  1. 獨立 SHA-256 複算證實：`CURR-001`–`005` 引用之 **16 份上游 Phase 2／3 檔案指紋 16/16 均與現行磁碟實檔不符**（例：`INT-007/Knowledge-Nodes.csv` 紀錄 `06d92abb6259` vs 實檔 `ffb7a2602b51`；`INT-007/Knowledge-Edges.csv` `b23cbdf0e5e6` vs `c8a8108af55c`；`COMP-001/Competency-Register.csv` `8fb328a6f43b` vs `191f68824e72`；`COMP-003/Competency-Evidence-Matrix.csv` `aa037e4afc77` vs `acb30253888d`；`COMP-005/Master-Teacher-Competency-Framework.md` `b41a3eac0b64` vs `f350b07f6f79`）。
  2. 經查 `INT-FIX-LOG-2026-12-12.md` 與 `COMP-FIX-LOG-2026-12-12.md`，Phase 4 係基於舊版 `v0.1-needs-review` 產出，致下列實質內容過時或失準：
     - **未接入 `COMP-005 v0.2`「Phase 4 硬煞車」**（詳見 M-2）；
     - **`CURR-004` 未接軌 `COMP-003 v0.2`**：480 列評量藍圖中 **`0/480`** 引用新版穩定主鍵 `evidence_id`（`OEW-E-xxxx-Lx-n`）；`OEW-U-0041` 表現任務 criterion 仍殘留已修正之雙層引號 `「會解釋但不會用」`（新版已改 `『會解釋但不會用』`）；且 `CURR-004/Execution-Record.md`（L46）與 `Completion-and-Portfolio-Policy.md`（L73）仍稱「21 門 05 檔僅重點萃取 OEW-R-14／10」（實則 `COMP-003 v0.2` `Assessment-Rubrics.md` §9 已補萃全部 21 門 05 檔）；
     - **未繼承 `COMP-001 v0.2` 對 `OEW-C-0048` 僅 conditional 來源警示**：`CURR-004` 有 6 列（`OEW-U-0090`/`0091`/`0097` 及 `COURSE-13` 結業列）直接引用 `OEW-C-0048`，未標註其全部概念僅具 conditional 來源、不得支撐教材試用評估實證主張之限制；
     - **`CURR-005` 仍引舊版 `INT-007 v0.1` 計數**：`Master-Curriculum-Blueprint.md`（L93）與 `Curriculum-QA-and-Handoff.md`（L114）仍載 `1,996 節點／6,129 邊`、`source 393`、`provisional 關係 92 條`、`partial 22 題`，而現行 `INT-007 v0.2` 已更新為 **`1,995 節點／6,161 邊`、`source 391`、`provisional 關係 107 條`、`partial 20 題`**（且 `INT-005` 補增 4 條 `applied_in` 邊，須重核 `CURR-002` `referenced_by_course_ids`）。
- **修復建議**：以 `INT-007 v0.2` 與 `COMP-005 v0.2` 為準重跑受影響之 `CURR-001`–`005` 欄位與統計，將 `CURR-004` `evidence_ref` 升級為 `COMP-003` `evidence_id` 精確 join，補註 `OEW-C-0048` 限制，並全面刷新輸入與自身產出之 SHA-256 指紋表。

#### M-2｜`CURR-005` Phase 5 交接口徑違反 `README.md` 與 `COMP-005 v0.2` 硬煞車，將 604 項 backlog 標為 `ready-for-writing-needs-review`
- **影響檔案**：
  - `research/curriculum/CURR-005/Master-Curriculum-Blueprint.md`（L4）
  - `research/curriculum/CURR-005/Curriculum-QA-and-Handoff.md`（L4、§4）
  - `research/curriculum/CURR-005/Content-Development-Backlog.csv`（604 列 `status`）
- **實測證據**：
  1. `README.md`（L6–L10）明定「Phase 4 進入條件：Phase 3 gate PASS；若前置成果缺漏，先完成盤點或非阻斷草案；不得提前宣稱後續階段驗收」。現行上游 `COMP-005 v0.2`（`Execution-Record.md` L26、L39；`Competency-QA-Report.md` L4、L59）更已明文載入 **Phase 4 硬煞車**：「在 Phase 2（INT-007）與 Phase 3（COMP-005）gate 雙雙 PASS 前，Phase 4（CURR）僅得產出非阻斷草案（draft-only），不得宣稱 `CURR-005` 通過或啟動正式內容開發交接。」
  2. 儘管 `CURR-005` 誠實維持 Phase 4 gate = `NEEDS REVIEW（未 PASS）`，其交接表述卻仍寫「可供 Phase 5 在排除範圍內先行內容開發」（`Master-Curriculum-Blueprint.md` L4、`Curriculum-QA-and-Handoff.md` L4），且 `Content-Development-Backlog.csv` 將 604/610 列（含全部 P0–P4 課程）一律標記為 `ready-for-writing-needs-review`（就緒可撰寫），未與上游硬煞車及 hold-scaling 原則對齊，易使下游 Phase 5 工具或協作者誤判為已可全面開工撰寫。
- **修復建議**：
  1. 在 `CURR-005` `Master-Curriculum-Blueprint.md`、`Curriculum-QA-and-Handoff.md` 與 `Execution-Record.md` 明文同步上游硬煞車：「在 Phase 2（INT-007）、Phase 3（COMP-005）與 Phase 4（CURR-005）gate 通過前，Phase 4 交付物屬非阻斷草案（draft-only），不得啟動 Phase 5 正式內容開發交接或全站量產；至多經創作者明示核准後，僅限 P0（COURSE-11）進行非阻斷規格試行草案。」
  2. 將 `Content-Development-Backlog.csv` 604 列 `status` 依門檻區分為 `draft-pilot-candidate-pending-gate`（P0 32 項）與 `hold-scaling-pending-gate`（P1–P4 572 項），避免使用 `ready-for-writing-*` 造成機讀誤放行。

#### M-3｜`CURR-002` 6 份 `blocked` 單元規格檔正文內部自相矛盾、跨課程引用未凍結，且 `CURR-001` 漏標 `COURSE-16` 與未拆列 blocked 時數
- **影響檔案**：
  - `research/curriculum/CURR-002/Unit-Specifications/OEW-U-0067.md`、`0090.md`、`0091.md`、`0092.md`、`0120.md`、`0124.md`
  - `research/curriculum/CURR-002/Unit-Catalog.csv`
  - `research/curriculum/CURR-001/Course-Catalog.csv`、`CURR-005/Master-Curriculum-Blueprint.md`
- **實測證據**：
  1. **6 份 blocked 單元規格正文自相矛盾**：全數 6 檔檔頭均標 `BLOCKED：僅保留規格骨架與合成案例走查，不得製作正式教材、不得列入正式修習路徑`，但正文 Stage 1–3 仍原樣套用正式單元模板：
     - Stage 1 目標 1 出現填空字串 `正確辨識並區分「（待補證概念）」`，目標 2 仍要求完成 `（L2 應用）` 局部產出；
     - Stage 2 仍寫 `- **形成性檢核**（每單元必備）` 與 `- **證據邊界**：本單元最高支持 L2 主張`——**直接與 `CURR-004` Policy §7「blocked 單元僅得合成走查，不計完成、不支持主張」相矛盾**；
     - Stage 3 活動表仍寫 `以概念圖／對照表整理「（待補證概念）」的定義` 並配足 75–105 分鐘。
  2. **Blocked 單元跨課程引用未切斷**：`Unit-Catalog.csv` 與 `OEW-U-0067.md`（L9）仍將 blocked 單元 `OEW-U-0067` 標為 `referenced_by_course_ids = OEW-COURSE-14`（「引用本單元，不重複開發；證據只計一次」），未註明該引用因 blocked 凍結。
  3. **`CURR-001` `OEW-COURSE-16` 狀態遺漏**：`COURSE-16` 含 blocked 單元 `OEW-U-0120`（`CURR-004` 標 `blocked-partial-only`、`CURR-005` 標「部分先行」），但在 `CURR-001/Course-Catalog.csv` 仍標為 `provisional-needs-review`，未比照 `COURSE-10`/`13`/`17` 標註排除適用狀態。
  4. **496 小時未區分 blocked 規劃時數**：6 個 blocked 單元共佔 **525 分鐘（8.75 小時）**（`COURSE-10` 75 分、`COURSE-13` 270 分、`COURSE-16` 105 分、`COURSE-17` 75 分）。`Unit-Design-Standard.md` §6 明示「blocked 單元時長僅為補證後規劃值，不計入可修習時數宣稱」，但 `CURR-001`／`002`／`005` 總表僅報 496 小時，未並列「現行可修習時數 487.25 小時（29,235 分鐘）」。
- **修復建議**：將 6 份 blocked 單元規格檔之 Stage 1–3 改寫為純阻斷骨架（移除「每單元必備」「最高支持 L2 主張」與 `（待補證概念）` 字串，改對齊 `CURR-004` 僅合成走查、不支持主張）；將 `OEW-U-0067` 的 `referenced_by_course_ids` 改標凍結／移出活動引用欄；回修 `CURR-001` `COURSE-16` 狀態，並於總表並列總規劃 496 小時與現行可修習 487.25 小時。

#### M-4｜`CURR-004` 結業實踐任務跨越排除邊界（`COURSE-06`／`13`／`17`），且 3 門核心缺口課程漏掛誠實 gate
- **影響檔案**：
  - `research/curriculum/CURR-004/Practice-Task-Specifications.md`（L51–71、L140–161、L186–196）
  - `research/curriculum/CURR-004/Course-Assessment-Blueprint.csv`（`course-level` 列）
- **實測證據**：
  1. **`OEW-COURSE-06`（第二語言習得）直接納入被排除之核心構念**：`OEW-C-0023`（調整輸入、輸出、互動比例並促進注意）屬 `needs-review` 排除能力，且 `OEW-R-06` Q1/Q2（可理解輸入群）屬 `gap-blocking`；但 `Practice-Task-Specifications.md`（L65）與 `Course-Assessment-Blueprint.csv` 結業實踐任務卻明訂：「**以輸入、互動、輸出與個別差異證據**，診斷一位（或合成）學習者的習得瓶頸並設計兩週介入」，實質要求以被排除主題為任務前提，且整節無任何 `⚠ 誠實 gate` 警示。
  2. **`OEW-COURSE-13` 與 `OEW-COURSE-17` 結業任務正文違反 Policy §1.3**：`Completion-and-Portfolio-Policy.md` §1.3 規定 blocked 課程「結業任務範圍限非 blocked 單元」；但 `COURSE-13` 結業任務（L144）仍要求評估「**需求適配、內容正確性**、版權與無障礙」（前兩項即 blocked 單元 `OEW-U-0090`/`0091`/`0092` 與排除能力 `OEW-C-0045`），`COURSE-17` 結業任務（L190）仍要求含「**持續證據調整**」（即 blocked 單元 `OEW-U-0124` 與排除能力 `OEW-C-0063`），僅在句尾附註「blocked 單元補證前僅合成走查」，正文與政策 §1.3 互相拉扯。
  3. **3 門 `exclusions-apply` 課程漏掛誠實 gate**：`Practice-Task-Specifications.md` 僅在 4 門含 blocked 單元之課程（10／13／16／17）標註 `⚠ 誠實 gate`；同樣於 `CURR-001` 與 `Course-Assessment-Blueprint.csv` 標為 `provisional-needs-review-exclusions-apply` 的 `COURSE-05`（gap-blocking Q2/Q4/Q6）、`COURSE-06`（排除 `OEW-C-0023`＋gap-blocking Q1/Q2）與 `COURSE-14`（排除 `OEW-C-0049`）在實踐規格中全無排除提示。
- **修復建議**：改寫 `COURSE-06`、`13`、`17` 結業任務正文，使其僅涵蓋非 blocked 單元與 `provisional` 能力（`COURSE-06` 聚焦中介語、顯性／隱性知識、多語語言庫與糾錯回饋；`COURSE-13` 聚焦文字／多媒體設計、無障礙、文化適切與 OER 授權；`COURSE-17` 聚焦融合邊界、UDL 事前設計、合理調整與公平評量）；並為 `COURSE-05`／`06`／`14` 補齊 `⚠ 誠實 gate`。

#### M-5｜高度模板化量化實測：`CURR-002` 單元規格、`CURR-004` 評量藍圖與 `CURR-005` Backlog 大面積逐字重複
- **影響檔案**：
  - `research/curriculum/CURR-002/Unit-Specifications/OEW-U-0001.md`–`0157.md`
  - `research/curriculum/CURR-004/Course-Assessment-Blueprint.csv`、`Practice-Task-Specifications.md`
  - `research/curriculum/CURR-005/Content-Development-Backlog.csv`
- **實測證據**（Python 全量量化）：
  1. **`CURR-002` 157 份單元規格**：目標 1 抽換概念清單後骨架唯一值 **1/157**；目標 3（邊界與誤解）、Stage 2 形成性檢核、Stage 2 實踐任務、Stage 3 活動 1／3／4 文字、場域調適段落、替代體驗與無障礙整節，共 **8 個核心區塊全數為 1/157 逐字完全相同**，尚未實質吸收各門 `04-learning-path.md` 的學科專屬活動設計。
  2. **`CURR-004` 480 列評量藍圖**：151 列形成性檢核之 `criterion`、`claim_scope`、`remediation_ref` 唯一值皆為 **1/151**；151 列實踐＋反思之三欄唯一值亦皆為 **1/151**；151 列表現任務之 `criterion` 僅 **91 種唯一值**（60 列跨單元完全重複，係直接複製同一能力之 `COMP-003` criterion 而未錨定單元標的）；`Practice-Task-Specifications.md` 21 門之評量規準／未達標補強／證據重用三欄亦幾乎 21/21 逐字複製（唯結業任務、證據組合、反思題、低資源替代已具學科差異化）。
  3. **`CURR-005` 610 項 Backlog**：除 `lesson-content`（151/151 唯一）外，其餘 4 類共 **459/610 列（75.2%）** 的 `acceptance` 欄為各類 **1 種完全相同罐頭字串**（`case-and-answer-key` 1/151、`practice-task-and-reflection` 1/151、`accessible-alternative-format` 1/151、`evidence-remediation` 1/6），未能落實逐單元具體素材需求與驗收基準。
- **平允說明**：作者已於各 `Execution-Record.md` 與 `CURR-005` B-05 誠實揭露「規格模板生成、未經專家審查、內容品質 NOT TESTED」，因此不構成隱匿欺瞞（非 Critical）；但此程度之模板重複仍使規格距離「可直接交給內容撰寫者逐單元驗收」存在實質落差。
- **修復建議**：比照 `COMP-FIX-LOG` 策略並更進一步，至少對 P0（`COURSE-11` 8 單元）與工單指定 P1（`COURSE-03`/`12`/`14`/`18` 30 單元）進行單元級客製化——對接各學科 `04-learning-path.md` 活動與 `COMP-003 v0.2` §9 之 `05-practice-and-assessment.md` 專項型態、為 `CURR-004` 60 列重複表現任務 criterion 錨定單元概念標的、為 `CURR-005` backlog 補具體素材與驗收條件；P2–P4 明示為模板草案待專家改寫。

#### M-6｜機讀外鍵格式與雙向追溯完整性缺口：`excluded_concept_ids` 括號污染外鍵、`Curriculum-Traceability.csv` 漏列 183 個排除概念且缺 `assessment_id` 主鍵
- **影響檔案**：
  - `research/curriculum/CURR-002/Unit-Catalog.csv`（`excluded_concept_ids`）
  - `research/curriculum/CURR-004/Course-Assessment-Blueprint.csv`
  - `research/curriculum/CURR-005/Curriculum-Traceability.csv`
- **實測證據**：
  1. `CURR-002/Unit-Catalog.csv` 的 `excluded_concept_ids` 欄 206/206 筆全數寫成 `OEW-K-0005(needs-review)` 或 `OEW-K-0325(background-only)`，在 ID 欄內混入狀態後綴，導致以分號切分直接對 `INT-007/Knowledge-Nodes.csv` 檢驗外鍵時 **206 筆全數失敗**（僅剝除括號後才還原為合法且 206/206 吻合之 `OEW-K-xxxx`），違反共通規則對多 ID 欄位機讀純淨度之要求。
  2. `CURR-005/Curriculum-Traceability.csv`（577 列）僅追蹤 554 個 active 概念與 6 個 blocked 單元的 23 個排除概念，散布於其餘 91 個非 blocked 單元的 **183 個排除概念（206 − 23 = 183）全數未出現於追溯表**，使該表無法作為 760 概念全量雙向追溯真值表。
  3. `CURR-004/Course-Assessment-Blueprint.csv` 缺少穩定唯一主鍵 `assessment_id`，致 `Curriculum-Traceability.csv` 僅能以人工拼接字串（如 `CURR-004:OEW-U-0001:形成性檢核`）作為 `assessment_ref`，無法進行嚴格關聯式 join。
- **修復建議**：
  1. `CURR-002/Unit-Catalog.csv` 的 `excluded_concept_ids` 改存純分號分隔 `OEW-K-xxxx`（狀態由 `INT-007` join 取得或另立 `excluded_concept_statuses` 欄）。
  2. `CURR-004/Course-Assessment-Blueprint.csv` 新增穩定主鍵 `assessment_id`（如 `OEW-A-0001`–`0480`），同步更新 `CURR-005/Curriculum-Traceability.csv` 的 `assessment_ref`。
  3. 評估於 `Curriculum-Traceability.csv` 補列全數 183 個非 blocked 單元排除概念（標 `excluded-needs-review`／`excluded-background-only`），達成 760/760 概念全量雙向追溯。

---

### Minor：7 項

1. **m-1｜`OEW-COURSE-01` 目標等級跨檔案不一致（`L1-L2` vs `L1`）**
   - `CURR-001/Teacher-Education-Curriculum-Blueprint.md`（L18）明定「COURSE-01 為 L1 入門」，`Course-Competency-Matrix.csv`（5/5 core 列）、`CURR-002/Unit-Catalog.csv`（8/8 單元）與 `CURR-004` 24 筆單元評量列皆為 `L1`；但 `Course-Catalog.csv`、`Teacher-Education-Curriculum-Blueprint.md`（L29）、`Practice-Task-Specifications.md`（L7、L12）與 `Course-Assessment-Blueprint.csv` 結業列卻皆寫 `L1-L2`。建議統一改為 `L1`（或明示何者須達 L2）。
2. **m-2｜`CURR-001/Course-Catalog.csv` `tier` 欄出現 7 種變體，不易機讀對應「三型分類（12／6／3）」**
   - 實測 `tier` 欄含 `共同核心`（10）、`共同核心（進階選修延伸）`（1）、`共同核心・實踐型`（1）、`語言專精核心`（6）、`選修・基礎素養`（1）、`選修・進階`（1）、`選修`（1）。雖 `CURR-005` QA §5.4 已主動註記，仍建議拆為標準枚舉欄 `tier`（`common-core`／`language-specialization`／`elective`）＋`tier_note`。
3. **m-3｜`CURR-005` 工單指定四門優先候選（03／12／14／18）未附端到端範例，且 Backlog 缺顯式目標／素材需求欄**
   - `CURR-005` 工單步驟 3 指定以 `COURSE-03`／`12`／`14`／`18` 作優先候選並「列端到端範例規格」；現行藍圖 §6 僅以 `COURSE-11`（對接既有 `MOD-C01` pilot）作 P0 端到端範例、將四門置於 P1。雖架構理由合理，仍建議補附至少一門 P1 指定候選之端到端範例摘要，並於 `Content-Development-Backlog.csv` 增列或明拆工單步驟 4 提及之學習目標與素材需求欄位。
4. **m-4｜`Course-Catalog.csv` 與 `Unit-Catalog.csv` 可空欄位規範未顯式定義**
   - 6 份 CSV 為 0 空欄，惟 `Course-Catalog.csv`（`prerequisite_ids` 3 空、`excluded_competency_ids` 16 空）與 `Unit-Catalog.csv`（`prerequisite_unit_ids` 38 空、`recommended_prerequisite_unit_ids` 144 空、`referenced_by_course_ids` 81 空、`excluded_concept_ids` 60 空、`concept_ids` 6 空［即 6 blocked］）以空字串表無值。建議於設計標準文件明定空值規約（空字串 vs `none`），維持全套件一致。
5. **m-5｜「相同能力不同途徑」跨課程計數口徑（5 項 vs 19 項／14 項）易生誤解**
   - `CURR-003/Execution-Record.md`（L29）與 `CURR-005/Master-Curriculum-Blueprint.md`（§2 L28）稱「相同能力經 ≥2 課程發展者 5 項」。獨立複算確認：僅在「6 條路徑必備單元」內確為 **5 項**（`OEW-C-0027`/`0039`/`0044`/`0057`/`0069`）；但在全站 `Course-Competency-Matrix.csv`（94 core 列）跨 ≥2 課程之共享能力實為 **19 項**、在 `Unit-Catalog.csv` 為 **14 項**、在 6 路徑跨 ≥2 路徑之目標能力為 **25 項**。建議敘述時一併註明母集。
6. **m-6｜`CURR-002` 與 `CURR-005` `Execution-Record.md` 未載明自身產出檔案之 SHA-256 指紋**
   - `CURR-001`、`003`、`004` 皆列自身主要產出指紋，唯 `CURR-002` 與 `CURR-005` 省略自身產出指紋（本審查實測 `CURR-005` 5 檔指紋：`Master-Curriculum-Blueprint.md` `d9141e936ea7`、`Curriculum-Traceability.csv` `ef8fbbeba0f5`、`Content-Development-Backlog.csv` `4d7680113170`、`Curriculum-QA-and-Handoff.md` `ca05f9b1b42a`、`Execution-Record.md` `30e532d40c3d`）。建議修補後統一補齊以利下游核驗。
7. **m-7｜`CURR-005` QA §5.1 未附 `OEW-R-09`–`19` 與網站 `DISC-xx` 具體編號錯位對照**
   - QA §5.1（L104）僅一句帶過 `OEW-R-01–21／DISC-xx`，未列出具體錯位清單（例如實檔 `docs/ssot/CURRICULUM-ARCHITECTURE.md:L27` 載明 `OEW-R-15` 數位教育與人工智慧對應 `DISC-19`）或明確指向 `INT-006/Taxonomy-Spec.md` 對應對照表，建議補充以降低 Phase 5／6 工程對接出錯風險。

---

## 五、建議修補順序（交接給 Muse／課程架構維護者）

1. **第一優先（上游同步與閘門防線，建議最先處理）**：
   - 修正 **M-1** 與 **M-2**：對齊 `INT-007 v0.2` 與 `COMP-005 v0.2`（含 `COMP-003 v0.2` `evidence_id`、`OEW-C-0048` 限制、新圖譜統計）；於 `CURR-005` 全面載入與 `COMP-005 v0.2` 一致的「Phase 4 draft-only／不啟動正式內容開發交接」硬煞車，並調整 `Content-Development-Backlog.csv` 604 列 `status`。
2. **第二優先（排除邊界與機讀資料純淨度修正）**：
   - 修正 **M-3** 與 **M-4**：清理 6 份 blocked 單元規格檔正文矛盾與 `OEW-U-0067` 跨課引用、回修 `CURR-001` `COURSE-16` 狀態並拆列 487.25 可修習時數；改寫 `CURR-004` `COURSE-06`／`13`／`17` 結業實踐任務並為 `COURSE-05`／`06`／`14` 補掛誠實 gate。
   - 修正 **M-6**：移除 `Unit-Catalog.csv` `excluded_concept_ids` 括號污染、為 `CURR-004` 補穩定 `assessment_id`、評估於 `Curriculum-Traceability.csv` 補全 183 個非 blocked 排除概念。
3. **第三優先（去模板化與文件細修）**：
   - 修正 **M-5**：針對 P0（`COURSE-11`）與 P1（`COURSE-03`/`12`/`14`/`18`）單元規格、評量 criterion 與 backlog 進行單元級客製化，對接 `04-learning-path.md` 與 `COMP-003 v0.2` §9。
   - 同步清理 **m-1 至 m-7**，並於全鏈重算輸入與產出 SHA-256 指紋後再請 agy 定點複驗。

---

## 六、審查結論確認

本審查確認 **Phase 4 Gate 維持 `NEEDS REVIEW`（未 PASS）為完全正確且誠實之判定**。Muse 在 21 門課程藍圖、157 單元一對一對齊、226 條必要先備無環轉換、6 條無 blocked 滲漏之跨學科路徑、完成≠能力／不排名／不認證倫理邊界，以及三項既有系統衝突盤點上，展現了嚴謹的架構整合工程能力。只要優先完成上游 `v0.2` 基準同步與硬煞車對齊（M-1、M-2）、修補 blocked／排除邊界正文矛盾（M-3、M-4）、清理機讀外鍵與追溯缺口（M-6）並針對 P0／P1 進行去模板化補強（M-5），本課程架構套件即可作為高品質的 Phase 4 `v0.2-needs-review` 非阻斷草案基準，安全支撐創作者裁決與後續 P0 試行準備。
