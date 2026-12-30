# INT-002｜執行紀錄（Execution Record）

- 工單：INT-002 跨學科知識去重
- 狀態：**NEEDS REVIEW**（映射完整可用；未達 DONE，理由見 Deduplication-Report.md 閘門判定）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-002/`

## 輸入版本

- `research/disciplines/OEW-R-01` 至 `OEW-R-21` 之 `01-research-report.md`、`02-knowledge-map.md`，共 42 檔；逐檔 sha256 前 12 碼與 INT-001 `Input-Manifest.csv` 比對，0 不符（輸入未被改動）。
- 前置工單：`research/integration/INT-001/`（NEEDS REVIEW，有條件可用）；決策過濾依其交接規則：PASS／PASS-WITH-SCOPE 可用、CONDITIONAL 限已核驗範圍、HOLD 僅作背景並揭露二手性。
- Phase 1 原始檔未覆寫、未修改。

## 完成項目

1. 抽取 21 門 `02` 核心概念清單共 831 個原始項目，保存 subject_id、模組、檔案行號 locator 與模組來源 ID（`Concept-Crosswalk.csv`，831 列，每項恰一筆主映射）。
2. 同義／近義／上下位人工比對：60 個多項目合併群（131 個原始項目）＋8 個上位合成概念（10 項，其中 6 個單項目跨科歸屬）指定主責學科與引用學科；51 項近義不同構念保留並消歧；635 項學科特有保留；8 項待查（來源缺）。合計 831 項。禁止僅以名稱或相似度自動合併，判準與逐組清單見 `Deduplication-Report.md`。
3. 配置穩定 `concept_id`（`OEW-K-0001` 至 `OEW-K-0760`，共 760 個正式概念，各有一個主責學科）；舊項目映射即 Crosswalk，後續工單沿用、不重新配號。
4. 證據過濾：Inventory `source_ids` 只列非 HOLD 來源（程式化驗證 HOLD 混入 0 筆）；HOLD 來源保留於 `evidence_note` 與 Crosswalk `evidence_decision` 供追溯。
5. 矛盾與待裁決紀錄 D-1 至 D-8、同名異構清單、譯名變體清單（`Deduplication-Report.md`）。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 每個原始概念恰有一筆主映射或明確待查 | PASS | 831／831 有唯一 concept_id；其中 8 項無來源登錄標「待查（來源缺）」，定義缺口於 rationale 明標 |
| 每個正式概念有一個主責學科 | PASS | 760／760 有 owner_subject_id；引用學科列於 citing_subject_ids |
| 近義不同構念不得誤合併 | PASS | 51 項近義保留（含一般評量 vs 語言測驗構念、效度、信度、公平、真實性）；同名異構已消歧標籤 |
| 跨學科共用意義保留引用與證據 | PASS（附條件） | 合併群保留全部原始項目、locator 與來源；但來源歸屬為模組層級、非逐概念精確對應，精度限制已揭露 |
| 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設 | PASS | 輸入指紋與 INT-001 manifest 一致；concept_id 連續配置；缺陷與未解假設見下節 |

## 缺陷及責任方

- 定義缺口：181 個概念（needs-review）在 01／02 未檢得定義句，僅有模組脈絡與 locator。責任方：各學科維護者補定義。
- 背景概念：25 個概念（background-only）模組來源全為 HOLD 或無登錄，含可理解輸入群（OEW-R-06）、語言測驗構念群（OEW-R-10）、差異化調整群（OEW-R-17）、教材需求與正確性群（OEW-R-13，含 8 項無來源登錄）。責任方：各學科維護者依 INT-001 交接升級來源核驗。
- 定義品質：多數學科特有概念定義為 01 脈絡句暫定版，非正式詞彙表定義；397 個概念缺 label_en（來源未給，未編造）。責任方：INT-003 以後或詞彙表工單人工改寫。
- 複合原始項目未拆分，單一映射可能遺失次要成分（如「中介語與過度類推」）。責任方：後續引用者回查 Crosswalk 原始項目全文。
- 僅出現在 01 內文、未列入 02 核心清單的術語未盤點。責任方：若後續工單需要，另行擴充登錄。

## 未解假設與限制

- 原始概念單位以 02 核心概念清單為準，假設其為各學科概念盤點的權威清單；01 內文獨有術語不在範圍。
- 合併判準依 01／02 文本論述，未回讀原始來源全文驗證定義等值性；邊界案例（溝通能力雙版本等）已列待裁決 D-1 至 D-8。
- 來源 ID 以模組為單位歸屬概念，同一模組概念共享來源清單，不代表每筆來源都支撐每個概念。
- HOLD 判定沿用 INT-001 決策，未重新核驗來源；來源升級後須重跑過濾並更新 status。

## 交接

後續工單引用規則：concept_id（OEW-K-0001 起）由本工單配置、持續沿用；引用 active 概念可直接使用，引用 needs-review／background-only 概念須揭露狀態且不得支撐正式核心主張；同名異構概念引用時必須帶 concept_id，不得只用中文標籤。待裁決 D-1 至 D-8 由 INT-003 與各學科維護者接手。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW）

M-4：8 個合成概念分類明示（Inventory `evidence_note`、Crosswalk `rationale`），OEW-K-0040／0079／0502／0263 之引用列 relation 改 `citing-application` 以衍生 INT-005 `applied_in` 補邊；m-1：label_en 空白 398→397、總表補 8 筆待查小計；m-5：近義表標點補齊。詳見 `research/integration/INT-FIX-LOG-2026-12-12.md`。
