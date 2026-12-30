# COMP-001｜執行紀錄（Execution Record）

- 工單：COMP-001 教師專業能力總架構
- 狀態：**NEEDS REVIEW**（交付完成且結構驗證通過；前置 INT-007 Phase 2 gate 未 PASS、4 項能力核心概念被排除、未經外部審查，故不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/competency/COMP-001/`

## 輸入版本

| 輸入 | 版本／指紋（sha256 前 12 碼） |
|---|---|
| INT-007 Knowledge-Release-Manifest.md | v0.1-needs-review，`3756d524ddb9`；排除清單六項全數適用 |
| INT-007 Knowledge-Nodes.csv | `5f44bae32859`；active 概念 554、needs-review 181、background-only 25 |
| 21 門 `03-competency-framework.md` | R01 `e76bd767b5ca`、R02 `2cd7646f0eb9`、R03 `bce4c79c021a`、R04 `5e5f9e439ceb`、R05 `cfac19b0ca4e`、R06 `12814f207c61`、R07 `325e54e2e7df`、R08 `12fcfea70fe7`、R09 `b2d07ea67f5b`、R10 `29e05093b685`、R11 `d2b35f8185be`、R12 `ffe24fda3057`、R13 `770abaa2a643`、R14 `c959913b62e8`、R15 `49d3eb318516`、R16 `dac1458aa5ba`、R17 `4f482e303ea7`、R18 `c884504f70b7`、R19 `5515b19eb9ae`、R20 `79ec68346757`、R21 `2eed999ef101` |
| 既有 `competency-framework.json` | v0.2.0（D01–D15、45 項），`e08f86b64385` |

原始檔未覆寫；網站程式與資料未修改。

## 完成項目

1. `Teacher-Competency-Framework.md`：12 能力領域（CD01–CD12）、78 項能力、範圍三分（通用 51／語言專精 20／情境專屬 7）、相依關係（軟性、非門檻）、與 D01–D15 的 14 項衝突逐項裁決、證據邊界、不排名／不總分原則。
2. `Competency-Register.csv`：78 列，欄位 competency_id（OEW-C-0001–0078）、domain、scope_type、label、observable_performance、concept_ids（僅 active）、subject_ids、contexts、status（provisional 74／needs-review 4）、evidence_examples、dependencies。
3. `Competency-Crosswalk.csv`：220 列——21 學科原始能力 175 項全數映射（merge-rewrite）＋既有 D01–D15 45 項全數映射（reconcile-merge），含 original_label 與去重理由。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 21 門原始能力均已映射或標明缺口 | PASS | 程式化解析 175 項（R-02 含 C0、R-07 為 C7-1–C7-7、R-12 為 ID-C1–C6、R-20 為表格列）全數入 Crosswalk，無遺漏、無重複 original_ref；缺口（跨文化無專門學科、教師語言熟練度無基準）已於框架 §4 #4／#11 明標 |
| 每項能力有可觀察行為、概念依據與適用情境 | PASS（4 項降級） | 78 項皆有 observable_performance、contexts 與 ≥2 個 active concept_id，空欄 0；OEW-C-0023／0045／0049／0063 核心概念為 background-only，標 needs-review 僅作待驗證假設 |
| 通用及語言專精區分明確 | PASS | scope_type 三分並逐項標示；情境專屬 7 項（線上、CLIL、台灣法規等）與通用／語言專精分開 |
| 沒有聲稱等同官方教師資格 | PASS | 框架 §1 明示不等同官方資格／證照／法律資格；未做外部框架對等宣稱；不排名、不單一總分寫為硬性約束 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 輸入指紋如上；concept／subject／原能力 ID 全保留；缺陷與假設見下 |
| 前置 gate（INT-007） | **FAIL（繼承）** | Phase 2 gate 未 PASS；本架構僅在排除範圍內先行，狀態 NEEDS REVIEW，不得宣稱 Phase 2／3 已驗收 |

程式化驗證：能力 ID 唯一 78／78；Crosswalk 目標 ID 無效 0；非 active 概念混入 0；每項能力皆有原始能力來源（無憑空新增項）。

## 缺陷及責任方

- 證據層阻斷（繼承 INT-007）：gap-blocking 8 題、background-only 25、needs-review 181 概念——R-05／R-06／R-13 等維護者回補、INT-001 規則複驗；補證後 OEW-C-0023／0045／0049／0063 須重新裁決 status。
- 證據較薄領域：CD09（R-16 active 10／30）、CD11（R-15 needs-review 25／44）、CD12 觀課反思（R-18 needs-review 17／39）——各學科維護者補定義與來源核驗。
- 跨文化與多語教育無專門學科（D13 缺口）：產品裁決是否新增學科或維持跨領域能力。
- 教師目標語言熟練度無已核實基準：後續工單裁決是否設前置條件；裁決前不得自創級別對等。
- 78 項粒度對 COMP-002 層級評量的負荷未驗證；概念—來源為模組層級歸屬（繼承 INT-002）；未經教師試用、專家審查或外部框架核對。

## 未解假設

- 相依關係（框架 §3）為設計假設，未經學習者實證，不得轉成硬性先修門檻。
- 去重粒度（一項＝一組可觀察表現）為本工單操作型定義，待 COMP-002 以評量負荷與教師理解度驗證。
- contexts 為主要適用情境列舉，不主張跨情境遷移已驗證。

## 交接

COMP-002 以 OEW-C-0001–0078 為母集，先裁決 L1–L4 與三層衝突再定義層級；所有後續工單遵守：僅 active 概念作正式依據、needs-review 4 項不作核心主張、不排名、不計算單一總分、診斷呈現短板與進步幅度。升級 DONE 條件：INT-007 gate PASS、4 項 needs-review 能力補證或正式降級、外部／專家審查通過。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查）

依 agy 審查修訂：4 項 needs-review 狀態警告移入新增 `status_note` 欄（observable_performance 去污染）、OEW-C-0045／0063 鄰近概念明示、OEW-R-13 M3 缺口註記、OEW-C-0048 僅 conditional 來源揭露、INT-002 合成概念冗餘標記（5 項）、dependencies 結構化（soft:/none;non-gating）、Crosswalk 220 列 rationale 逐列具體化、OEW-C-0053 補 OEW-R-08、OEW-C-0004 補線上情境、框架文件 m-1 表格修正；自身產出指紋（sha256 前 12 碼，修訂後）：`Teacher-Competency-Framework.md` `6f2afa8d903d`、`Competency-Register.csv` `191f68824e72`、`Competency-Crosswalk.csv` `c5e05e4c989b`。

修訂明細見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；本工單產出與輸入指紋已於修訂後重算（見上文各指紋）。

自身產出指紋（sha256 前 12 碼，修訂後）：`Teacher-Competency-Framework.md` `6f2afa8d903d`、`Competency-Register.csv` `191f68824e72`、`Competency-Crosswalk.csv` `c5e05e4c989b`。
