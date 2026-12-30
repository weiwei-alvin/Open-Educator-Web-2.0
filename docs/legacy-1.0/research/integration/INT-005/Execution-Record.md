# INT-005｜執行紀錄（Execution Record）

- 工單：INT-005 知識依賴及關聯分析
- 狀態：**NEEDS REVIEW**（依賴圖完整交付且必要先備無循環；未達 DONE，理由見閘門判定）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-005/`

## 輸入版本

| 輸入 | sha256 前12碼 | 位元組 |
|---|---|---:|
| `research/integration/INT-002/Concept-Inventory.csv` | 332ce26caab2 | 280414 |
| `research/integration/INT-002/Concept-Crosswalk.csv` | 872bb9ebab97 | 341693 |
| `research/integration/INT-003/Coverage-Matrix.csv` | 7dd638033ec5 | 80157 |
| `research/integration/INT-003/Knowledge-Gap-Backlog.csv` | 1cd46f00cefa | 46784 |

- 21 門 `02-knowledge-map.md`、`04-learning-path.md`（先備／前備萃取與佐證）；INT-002 `Deduplication-Report.md` D-1～D-8。
- 前置工單 INT-002、INT-003 皆 NEEDS REVIEW（有條件可用），其限制全數繼承。Phase 1 原始檔未覆寫、未修改。

## 完成項目

1. 模組盤點：157 個模組（定位鍵 `OEW-R-xx-Mn`；正式 module_id 待 INT-006 配置，本工單未自行配號）。
2. `Knowledge-Relations.csv` 405 列：必要先備 226（模組→模組）、建議先備 73（模組→模組 45、學科→模組 28）、應用 65（概念→模組）、相關 24、上位涵蓋 14（broader_than，provisional）、爭議 2、對照 1；每列附 rationale（含原文摘錄）、source_ids（已扣除 HOLD）、status、locator、節點類型。七類關係方向定義見 `Dependency-Analysis.md` §1。
3. 降級裁決：跨學科整門引用、任一／經驗／初步／並行等限定詞、R-12 表述強度衝突（13 條）全數降為建議先備（provisional）；17 條迭代回饋／共修改列相關，消除全部潛在循環。
4. `Knowledge-Sequence.csv` 760 列：全部正式概念有 sequence_group（學科內拓撲層級）、required_predecessors／recommended_predecessors（模組鍵）、module_key 與 locator；8 個上位合成概念之 owner 與模組定位已對齊 INT-002／INT-006 暫定模組並標記（agy 複驗 M-4）。
5. 程式化驗證：必要先備圖 DFS 無循環、405 列端點無效 0、760 概念全數定位、跨學科建議圖無循環。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 必要先備圖無循環、無無效端點 | PASS | DFS 驗證 226 條邊無環；回饋敘述 17 條改列相關，無未解循環；端點全數有效 |
| 所有關係方向有定義 | PASS | 七類 relation_type 方向與門檻語意見 Dependency-Analysis §1 |
| 所有正式概念可定位 | PASS（附條件） | 760／760 有模組定位與層級；其中 8 個以引用模組定位、層級暫定，待 INT-006 裁決 |
| 相關關係不得被錯當必要門檻 | PASS | 相關／應用／對照／爭議／建議先備皆明定不可作硬性門檻；概念全對全展開已避免 |
| 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設 | PASS | 輸入指紋如上；concept_id／source_id 沿用前置配置；缺陷與假設見下 |

## 閘門判定（為何不是 DONE）

分析本身完整，但：(1) 前置 INT-002／INT-003 為 NEEDS REVIEW，181 個 needs-review 與 25 個 background-only 概念、INT-003 核心阻斷缺口 13 列未修復；(2) 必要先備僅達模組粒度，逐概念先備未建；(3) 正式 module_id 未配置（INT-006），下游引用定位鍵須經映射；(4) R-12 先備強度衝突未裁決。故標 NEEDS REVIEW，不得宣稱知識依賴已驗證完整。

## 缺陷及責任方

- R-12「建議先備」與「先備」表述衝突（13 條降級）：R-12 維護者裁決後重跑本工單分類。
- 8 個上位合成概念暫定模組歸屬：對應學科維護者確認（INT-006 暫定裁決，owner 已回修）。
- R-14 02 跨學科連結學科編號誤標：R-14 維護者更正（本工單未採用該欄）。
- 逐概念必要先備缺失：CURR-002 單元設計時以學習目標粒度補建。
- 入口技能型先備（IPA、基本詞類、學習目標撰寫等 7 項）無節點：CURR-003 入口診斷涵蓋。
- 背景／待查概念與 INT-003 缺口：各學科維護者依既有 backlog 回補。

## 未解假設與限制

- 必要先備為 02 之課程設計斷言，未經學習者實證；active 僅表示表述明確，不表示成效已驗證。
- 04 前備因單元—模組非一一對應僅作定性佐證，未逐邊核對；02 與 04 之細部不一致（如 R-06 M5）已於降級裁決揭露已知者，未知者可能存在。
- source_ids 為模組層級歸屬（繼承 INT-002），不代表逐關係證據。
- 同模組概念順序、概念間必要先備假設為未定，非假設為無關。

## 交接

後續工單引用規則：必要先備僅 226 條模組邊可作門檻；建議先備／相關／應用／對照／爭議不得作硬性門檻；模組定位鍵 `OEW-R-xx-Mn` 須經 INT-006 映射至正式 module_id；provisional 關係引用須揭露。INT-006 接手 module_id 配置與 8 概念主分類，CURR-003 接手跨學科橋接模組指定與入口診斷。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW）

M-4：8 列 `owner_subject_id` 回修並對齊 INT-006 暫定模組（sequence_group／先備隨模組重算）；補 `applied_in` 4 條（OEW-K-0040／0079／0502／0263，61→65）、`broader_than` 14 條、`related_to` 1 條，關係 386→405 列。m-4：14 個模組標題回填（R-07／R-12）、R-02 前導冒號清除。m-6：applied_in 狀態敘述更正。詳見 `research/integration/INT-FIX-LOG-2026-12-12.md`。
