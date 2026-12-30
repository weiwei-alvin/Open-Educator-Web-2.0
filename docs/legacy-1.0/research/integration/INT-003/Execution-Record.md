# INT-003｜執行紀錄（Execution Record）

- 工單：INT-003 知識完整性與缺口分析
- 狀態：**NEEDS REVIEW**（分析完整交付；8 題核心缺口與前置 NEEDS REVIEW 未修復，下一階段不得宣稱知識完整）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-003/`

## 輸入版本

| 輸入 | sha256 前12碼 | 位元組 |
|---|---|---:|
| `research/integration/INT-001/Claim-Evidence-Audit.csv` | 6b5a9ccba760 | 282056 |
| `research/integration/INT-001/Academic-QA-Report.md` | 99715cf39be6 | 15136 |
| `research/integration/INT-002/Concept-Inventory.csv` | 332ce26caab2 | 280414 |
| `research/integration/INT-002/Concept-Crosswalk.csv` | 872bb9ebab97 | 341693 |
| `research/integration/INT-002/Deduplication-Report.md` | 83c4c48a3671 | 32297 |

- 21 門原始工單 `research/work-orders/OEW-R-01` 至 `OEW-R-21`（核心研究問題 125 題）；各學科 01–08 共 168 檔（盤點沿用 INT-001 Input-Manifest，未覆寫、未修改）。
- 前置工單 INT-001、INT-002 皆 NEEDS REVIEW（有條件可用），其限制全數繼承。

## 完成項目

1. 研究問題—概念—證據—實踐覆蓋矩陣（`Coverage-Matrix.csv`，125 列）：每題 concept_ids（INT-002）、claim_ids（INT-001）、practice_ref（05 段落 locator）、coverage_status 與逐題理由。
2. 受眾（初任/在職/非傳統背景）與場域（學校/補習班/線上/成人）關鍵字掃描比對（Coverage-Report）。
3. 定義/證據/應用/限制/前備五面檢視，整合 INT-001 M-1~M-6 與 INT-002 D-1~D-8。
4. 缺口分級 backlog（`Knowledge-Gap-Backlog.csv`，105 列）：核心阻斷 13、重要缺漏 68、延伸內容 24，每列有責任工單（owner）與驗收條件（acceptance），status 全為 open。
5. 模組→題目映射：02 標註為主；R-19（M1→Q1,M2→Q2,M3/M4→Q3,M5/M6→Q4,M7→Q5,M8→Q6）、R-20（M1→Q1/Q6,M2→Q2,M3/M4→Q3,M5→Q4,M6/M7→Q5,M8→Q1/Q6）、R-21（M1–M6→Q1–Q6）為人工主題映射，已揭露。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 21 門原始問題均有覆蓋狀態 | PASS | 125/125 題有 coverage_status 與逐題理由 |
| 每個缺口有責任工單及驗收條件 | PASS | backlog 105 列全數有 owner 與 acceptance |
| 重大缺口未修復時下一階段不能宣稱完整 | PASS | 閘門判定明示 NEEDS REVIEW 與使用限制；8 題 gap-blocking 未修復 |
| 不自行增設第 22 學科 | PASS | 僅 OEW-R-01 至 OEW-R-21；成人教育缺口歸既有學科 backlog，未新設學科 |
| 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設 | PASS | 輸入指紋如上；concept_id/claim_id/source_id 沿用前置配置不重配；缺陷與假設見下 |

## 缺陷及責任方

見 `Knowledge-Gap-Backlog.csv`。摘要：8 題核心缺口回補（R-05/R-06/R-13 維護者，INT-001 複驗）；partial 20 題與 covered-with-limits 39 題逐題補強；定義待查 181 與 background-only 25 概念（各學科維護者）；受眾分化 7 門未明示；授權/撤回/台灣文獻等 INT-001 交接事項。步驟 5 回補與複驗尚未發生，backlog status 全 open，不得視為已修復。

## 未解假設與限制

- 覆蓋判準（非HOLD≥3、HOLD占比≤1/3、450字等）為本工單操作型定義，未經學術效度驗證；邊界題目（如 R-17 Q5/Q6 非HOLD僅1筆）歸 partial 而非 blocking，理由已揭露。
- 主張對應僅計 01 本題段落引用，低估跨節/跨檔證據；實踐對應以共享來源為代理，連結缺失不等於內容缺失。
- 受眾/場域與 08 缺口計數為關鍵字/編號行啟發式，非逐段人工判定。
- 概念—題目對應繼承 INT-002 模組層級精度限制；15 項整合模組原始項目未指定單一題目。
- 未重新核驗任何來源；INT-001/002 的未解假設全數繼承。

## 交接

covered 可用、covered-with-limits 揭露限制使用、partial 僅作背景、gap-blocking 禁止支撐正式核心主張。research_question_id（OEW-R-xx-Qn）與 gap_id（INT003-G-001 起）由本工單配置，後續沿用。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW）

M-1：覆蓋規則增列 background-only／全 CONDITIONAL 上限，OEW-R-13-Q2 covered→partial、OEW-R-19-Q5 covered→covered-with-limits，新增 backlog INT003-G-105。M-2：OEW-R-12 Q1–Q6 以展開全碼重算（Q1／Q5／Q6 partial→covered-with-limits，Q2／Q4 維持 covered-with-limits，Q3 維持 covered；新增來源 S021–S023 未攝入快照不計）。覆蓋分布 60/35/22/8→58/39/20/8；backlog 104→105 列。詳見 `research/integration/INT-FIX-LOG-2026-12-12.md`。
