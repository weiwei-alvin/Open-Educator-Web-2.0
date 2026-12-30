# Open Educator Web — 頂層規格文件（Single Source of Truth）

狀態：架構草案，2026-12-11 建立；2026-12-12 依 GOV-001 裁決修訂（`../../research/governance/GOV-001-decisions-2026-12-12.md`）。本目錄八份文件是 OEW 的單一可信來源：
前六份定義教育系統，第七份保障開放理念，第八份才將教育需求轉化為軟體產品。
細節文件（System 01–04、治理文件、JSON 資料）與本目錄衝突時，以本目錄為準，
並應回頭修訂細節文件；Master Project Plan 保留為總治理與排程文件。

## 閱讀順序

| 順序 | 文件 | 定義內容 | 角色 |
|---|---|---|---|
| 1 | [PHILOSOPHY.md](PHILOSOPHY.md) | 核心理念與不可妥協的原則 | 教育系統 |
| 2 | [COMPETENCY-FRAMEWORK.md](COMPETENCY-FRAMEWORK.md) | 我們要培養什麼樣的教師 | 教育系統 |
| 3 | [CURRICULUM-ARCHITECTURE.md](CURRICULUM-ARCHITECTURE.md) | 21 門核心學科與知識架構 | 教育系統 |
| 4 | [LEARNING-FRAMEWORK.md](LEARNING-FRAMEWORK.md) | 教師如何進行自主專業學習 | 教育系統 |
| 5 | [INSTRUCTIONAL-FRAMEWORK.md](INSTRUCTIONAL-FRAMEWORK.md) | 我們如何設計及教授課程 | 教育系統 |
| 6 | [LEARNING-SUPPORT-FRAMEWORK.md](LEARNING-SUPPORT-FRAMEWORK.md) | 平台如何支援教師學習 | 教育系統 |
| 7 | [OPEN-KNOWLEDGE-POLICY.md](OPEN-KNOWLEDGE-POLICY.md) | 開放授權、資料可攜、來源及知識治理 | 開放保障 |
| 8 | [PRODUCT-ARCHITECTURE.md](PRODUCT-ARCHITECTURE.md) | 網站功能、資料模型及開發路線 | 產品轉化 |

## 四個問題、四大系統

全部內容回答四個問題，並堅守 OEW 理念：

1. 老師們該學什麼？→ System 01 Curriculum System（文件 2、3）
2. 老師們怎麼學？→ System 02 Learning System（文件 4）
3. 我們怎麼教？→ System 03 Instructional System（文件 5）
4. 我們怎麼幫助老師學？→ System 04 Learning Support System（文件 6）

## 誠實狀態原則

每份文件都區分 implemented／partial／planned，並列出待確認決策。
本架構是開發草案。GOV-001（2026-12-12）已定案：Mission 與
Open Educator OS 生態系定位、授權原則（程式碼 MIT、原創資料
CC BY 4.0）、開放核心營運、IA 雙視圖（七子系統＝架構視圖、
八大區＝UI 視圖）、Phase 雙命名空間（ENG 00–10 工程排程／
EDU 1–7 教育內容生命週期，引用須加前綴）、能力架構三層
（OEW-D01–D05 分類／CD01–CD12 候選權威／D01–D15 網站相容層）。
定案的是原則與分工，不是已實作功能；研究 gate 維持
NEEDS REVIEW，不得把規劃中事項宣稱為已完成。課程核准以
`../../research/governance/course-approval-register.md` 為準，
研究／內容／發布三狀態分開記錄。

## 細節文件與資料

- 治理：`../governance/Master_Project_Plan.md`、`../governance/Decision-Log.md`、`../governance/Status-Matrix.md`
- 系統細節：`../system-01-curriculum-system.md` 至 `../system-04-learning-support-system.md`
- 學科大綱：`../core-disciplines.md`；參考實作與產品架構：`../reference-implementation-and-architecture.md`
- 互通規格：`../interoperability.md`
- 機器可讀資料（repo 根目錄）：`competency-framework.json`、`core-disciplines.json`、
  `knowledge-graph.json`、`learning-system.json`、`instructional-system.json`、
  `learning-support-system.json`、`reference-implementation.json`、`product-architecture.json`、
  `micro-modules.json`、`resources.json`、`curriculum-map.json`
