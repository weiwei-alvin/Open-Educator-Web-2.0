# OEW-R-08（英語學科教學專業）跨 AI 驗收審查報告（Cross-AI Acceptance Review）

- 工單：`research/work-orders/OEW-R-08-英語學科教學專業.md`
- 受審成果：`research/disciplines/OEW-R-08/`（8 檔）
- 作者：Muse；審查者：agy；審查日期：2026-12-12（台灣時間）
- 審查範圍：唯讀逐行檢核 + 程式 CSV／來源 ID 掃描 + 10 筆來源網路實證查核（未修改任何學科檔案）
- **判定（Verdict）：`Needs-fix`**

---

## 一、總評

本工單（英語學科教學專業）整體結構紮實、證據基礎豐富且學術誠信表現良好：20 筆來源經檢核皆為真實文獻，網路抽查 10 筆（含 2025 年最新 EFL/ESL PCK 系統性回顧 `S019`、台灣在地冠詞與主題突出遷移研究 `S012`/`S013` 及多篇語言教學統合分析）之作者、題名、年份、DOI 與關鍵統計數字皆與原文高度吻合，未發現虛構來源或方向反轉錯誤。專項成果（`05` 第一節：英語冠詞 `a / the / 零冠詞` 學習障礙、教學策略、四階段漸撤鷹架與延宕自由產出證據對照案例）設計具體且貼近華語背景學習者實務；亦如實揭露搜尋速率上限（429）、次級核驗與台灣十二年國教英語文領綱正式版缺口。

惟依工單「全項通過才標記 Done」標準，本批交付雖無 Critical 錯誤，但存在 **5 項 Major 缺失**，須定點修正後方可通過：
1. 全套 7 份 Markdown 檔大量混用 **132 處簡碼 `SNNN`**（相對於僅 54 處完整全碼 `OEW-R-08-SNNN`）。
2. `05-practice-and-assessment.md` 評量規準遺漏 `C2` 與 `C6`，與 `03:L52` 所宣稱「以 C1–C8 為驗收依據」不符。
3. `S014`（Byram 1997）與 `S020`（Shulman 1987）於 CSV 以原典書目混配第三方／個人部落格 URL；`S005` `verification_status` 標 `abstract` 卻於 `limitations` 與 `08` 註明為次級摘要核對。
4. `S012`（Barrett & Chen 2011）URL 指向非穩定之 ACL Anthology PR 預覽網址（`preview.aclanthology.org/author-page-chao-zhang2/...`）。
5. `01` 部分子題（問題六 PCK 僅 2 來源含 1 次級、問題一口說僅 1 來源、問題二文法僅 1 來源）未達 ≥3 來源跨研究概括門檻，卻未於 `01` 正文顯式明示。

---

## 二、逐項檢核

### 1. 研究問題與範圍界線
- **Q1–Q6 回答度**：六大研究問題均已於 `01-research-report.md` 逐題回答，能區分語料推估、統合分析、規範框架與次級引用，並提出教師專業判斷原則與實務限制。惟 **問題六（PCK，`01:L60`）** 僅引用 `S019`＋次級來源 `S020` 共 2 筆，**問題一口說（`01:L28`）** 僅引用 `S018` 1 筆、**問題二文法（`01:L40`）** 僅引用 `S007` 1 筆，均未依工單流程 4 於 `01` 正文顯式明示「來源不足 3 筆」（見 Major M-5）。
- **範圍界線**：`01:L14`、`02`、`08:L20-L25` 皆清楚遵守邊界——語言學形式系統交 `OEW-R-05`、SLA 機制交 `OEW-R-06`、通用教學法與回饋總論交 `OEW-R-07`、測驗信效度交 `OEW-R-10`，無越界重寫。

### 2. 專項成果
- **`05-practice-and-assessment.md` 第一節（`L5-L15`）**：選取華語背景學習者典型難點「冠詞 `a / the / 零冠詞`」，完整對照難點範例、學習障礙（`S011`, `S012`）、診斷方式（區分規則與自由產出落差，`S007`）、語篇脈絡教學策略、四階段漸撤鷹架、延宕自由產出學習證據與失敗判讀。**專項內容達標。**
- **`02-knowledge-map.md`**：8 模組（M1–M8）完整覆蓋 Q1–Q6，並明示 M1→M7 主線與 M6（診斷層）、M8（後設層）貫穿結構。**達標。**

### 3. 8 檔規格合規表
| 檔案 | 行數 | 實測計數與關鍵檢核 | 合規狀態 |
|---|---:|---|---|
| `01-research-report.md` | 76 | 涵蓋定位、歷史、Q1–Q6、爭議、台灣與國際脈絡、可追溯結論；覆蓋全部 20 筆來源 | **部分合規**（部分子題 <3 來源未明示、`S020` 句中未揭露次級、混用簡碼 6 處、錯字「線上—對一」） |
| `02-knowledge-map.md` | 55 | 8 模組（符 6–10）；每模組 5–6 核心概念（符 3–6）；均含先備、相依、跨學科連結、常見迷思 | **部分合規**（39 處簡碼；2 處跨學科泛稱無工單編號） |
| `03-competency-framework.md` | 52 | 8 項能力（符 ≥6）：理解 C1–C3、應用 C4–C6、分析反思 C7–C8；每項具可觀察表現、實例與證據 | **部分合規**（19 處簡碼；`L52` 宣稱 05 規準涵蓋 C1–C8 與 05 不符） |
| `04-learning-path.md` | 52 | 7 單元（U1 初心者→U7 進階）；每單元齊備 6 必填欄；完整覆蓋 C1–C8 | **部分合規**（21 處簡碼） |
| `05-practice-and-assessment.md` | 45 | 專項難點對照案例、3 跨場域虛構案例（案例 A 具完整五階段循環且不宣稱真實成果）、1 實踐任務、1 份 4 級行為規準、4 反思題 | **部分合規**（規準漏列 C2、C6；12 處簡碼；錯字「線上—對一」） |
| `06-evidence-register.csv` | 21 | 20 筆來源（符 12–20）、10 必填欄齊備；`csv.DictReader` 零錯誤解析、LF 換行 | **部分合規**（`S014`/`S020` 二手 URL 混配、`S005` 狀態不一致、`S012` 用預覽網址） |
| `07-agent-knowledge.md` | 45 | 概念關聯簡圖 + 6 教師提問（符 ≥5），每題具依據、追問、行動＋總則禁止自動判斷 | **部分合規**（23 處簡碼） |
| `08-research-gaps.md` | 33 | 含檢索日期（2026-12-12）、工具、中英關鍵字、納排、429 限制揭露、7 缺口、6 交接、3 更新主題 | **部分合規**（12 處簡碼；缺明示著作權／授權註記） |

### 4. 來源 ID 可追溯性
程式掃描 7 份 Markdown 與 `06-evidence-register.csv`：
- 20 筆來源（`OEW-R-08-S001`–`S020`）全數被引用，**未使用 ID = 0、未知 ID = 0**。
- **格式嚴重混用**：全套共 **54 處完整 `OEW-R-08-SNNN`** 與 **132 處簡碼 `SNNN`**，遍布所有 7 份 Markdown 檔（`01` 6 處、`02` 39 處、`03` 19 處、`04` 21 處、`05` 12 處、`07` 23 處、`08` 12 處）。

### 5. 引用抽查核驗表（網路實測 10 筆）
| source_id | 登錄書目與 DOI/URL | 網路實測核驗結果 | 判定 |
|---|---|---|---|
| `OEW-R-08-S003` | Webb, Yanagisawa & Uchihara (2020), *How effective are intentional vocabulary-learning activities?*, `10.1111/modl.12671` | 作者、題名、年份（*MLJ*）、DOI 與數據（22 篇、即時意義回憶 60.1%、延宕 39.4%）完全相符 | **相符** |
| `OEW-R-08-S004` | Jeon & Day (2016), *The effectiveness of ER on reading proficiency: A meta-analysis*, `10.64152/10125/66901` | 作者、題名、年份（*RFL* 28(2)）、DOI（含 ScholarSpace handle `10125/66901`）、49 篇／5,919 人與成人／EFL／融入課程調節發現完全相符 | **相符** |
| `OEW-R-08-S009` | Shintani & Wallace (2014), *The Effectiveness of Listening Support...*, `10.6330/ETL.2014.38.3.03` | 作者、題名、年份（*English Teaching & Learning* 38(3)）、DOI 與聽力支援統合發現完全相符 | **相符** |
| `OEW-R-08-S010` | Lim & Renandya (2020), *Efficacy of Written Corrective Feedback...*, `eric.ed.gov/?id=EJ1275821` | 作者、題名、年份（*TESL-EJ* 24(3)）、ERIC 編號、35 篇研究、WCF 中效果、直／間接不顯著與程度為最強調節皆完全相符 | **相符** |
| `OEW-R-08-S012` | Barrett & Chen (2011), *English Article Errors in Taiwanese College Students' EFL Writing*, `preview.aclanthology.org/author-page-chao-zhang2/O11-4001.pdf` | 作者（Neil Edward Barrett & Li-mei Chen）、題名、年份（*IJCLCLP* 16(3-4), `O11-4001`）與過度使用定／不定冠詞、低用零冠詞發現完全相符；**惟 URL 為臨時 PR 預覽連結** | **內容相符；URL 須改正式版** |
| `OEW-R-08-S013` | Shen & Chiu (2011), *Errors in the Written Production of Chinese Learners of English...*, `10.5296/ijl.v3i1.630` | 作者（Ming-Yueh Shen & Chi-Yen Chiu）、題名、年份（*IJL* 3(1)）、DOI、39 名台灣大學生與主題突出遷移發現完全相符 | **相符** |
| `OEW-R-08-S016` | Kim & Maeng (2016), *A Meta-Analysis on the Effects of Listening Instruction...*, `10.18095/meeso.2016.17.2.02` | 作者、題名、年份（*Modern English Education* 17(2)）、DOI、138 篇研究、`ES=.594` 與跟讀最有效皆完全相符 | **相符** |
| `OEW-R-08-S017` | Biber, Nekrasova & Horn (2011), *The Effectiveness of Feedback for L1-English and L2-Writing Development*, `eric.ed.gov/?id=EJ1111175` | 作者、題名、年份（ETS RR-11-05）、ERIC 編號 `EJ1111175` 與主張相符；可並列官方 DOI `10.1002/j.2333-8504.2011.tb02241.x` | **相符（宜補 DOI）** |
| `OEW-R-08-S018` | Skehan & Foster (2008), *Complexity, accuracy, fluency and lexis in task-based performance...*, ResearchGate PDF | 作者、題名、2008 年布魯塞爾論文集版本（後續 2012 年亦出相關綜述）與 CAF 權衡假說相符 | **相符** |
| `OEW-R-08-S019` | Jiang, Kong, Yin & Ng (2025), *A review of empirical research on pedagogical content knowledge in EFL and ESL contexts (2015-2024)*, `10.1080/2331186X.2025.2598730` | 作者、題名、年份（*Cogent Education*）、DOI、亞洲占 51.2% 與研究缺口完全相符 | **相符** |

*（另核對 `S014`、`S020` 之 URL 與 `S005` 之 `verification_status`，確認二手連結與狀態標記瑕疵，見 Major M-3。）*

### 6. 證據誠實度、對齊與案例
- **證據誠實度**：整體誠實透明，`01:L8` 明確聲明僅 `S019` 核閱全文主要章節、其餘多為摘要或次級；對韓國聽力統合（`S016`）與二階統合分析（`S015`）皆加註外推限制；明確拒絕以十二年國教領綱草案冒充正式版（`01:L56`、`08:L13`）。惟 `S005` 的 `verification_status` 標 `abstract` 與其自述「經次級摘要核對」略有矛盾。
- **案例與倫理**：3 個跨場域案例＋1 個專項對照案例皆明示虛構、無可識別學生個資；案例 A 展示完整「學習→實踐→回饋→反思→改善」且明確不宣稱真實成效；`07` 禁止自動判定學生程度、PCK 分數與學習障礙。
- **對齊落差**：`05` 評量規準漏列 `C2` 與 `C6`。

---

## 三、Findings

### Critical
（無）

### Major
- **M-1｜全套 7 份 Markdown 檔混用 132 處簡碼 `SNNN`**（`01`: 6、`02`: 39、`03`: 19、`04`: 21、`05`: 12、`07`: 23、`08`: 12）
  - 應全數統一為標準完整 ID `OEW-R-08-SNNN`，以符合跨學科知識庫唯一可追溯規範。
- **M-2｜`05-practice-and-assessment.md` 評量規準遺漏 `C2` 與 `C6`**（`03:L12-L15,L34-L37,L52`；`05:L31-L39`）
  - `03:L52` 明定 `05 評量規準以 C1–C8 為驗收依據`，但 `05` 第四節僅涵蓋 `C1`、`C3`、`C4/C5`、`C7`、`C8`，遺漏 `C2`（語言成分教學知識）與 `C6`（整合與跨文化任務設計）。應補齊對應向度，或明確區分「單次難點任務規準」與「C1–C8 全能力檢核規準」。
- **M-3｜二手原典書目混配第三方／部落格 URL，且 `S005` 核驗狀態自相矛盾**（`06:L6,L15,L21`；`01:L60`；`08:L17`）
  - `S014`（Byram 1997）與 `S020`（Shulman 1987）於 `doi_or_url` 填入第三方期刊／個人筆記部落格連結（`thaitesoljournal`、`tesol-bite.dqnotes.com`），應改為原典書目紀錄／正式 DOI（如 Shulman 1987 DOI `https://doi.org/10.17763/haer.57.1.j463w79r56455411`），並將實際查閱之二手頁記於 `verification_status`／`limitations`；`01:L60` 正文引用 `S020` 時亦宜同步揭露僅次級核對。
  - `S005`（Nakanishi 2015）之 `verification_status` 標為 `abstract`，惟同列 `limitations` 寫 `Abstract-level via secondary summaries` 且 `08:L17` 註明 `S005 經次級摘要核對`，應改標為 `secondary` 以維持一致。
- **M-4｜`S012` 使用非穩定之預覽網址**（`06:L13`）
  - `https://preview.aclanthology.org/author-page-chao-zhang2/O11-4001.pdf` 為 ACL Anthology 開發分支預覽網址，可能隨時失效，應改為正式永久連結 `https://aclanthology.org/O11-4001.pdf`；另 `S017` 建議並列官方 DOI `https://doi.org/10.1002/j.2333-8504.2011.tb02241.x`。
- **M-5｜`01` 部分子題來源不足 3 筆未於正文顯式明示**（`01:L28,L40,L60`；工單流程 4）
  - 問題六 PCK（僅 `S019`＋次級 `S020` 共 2 筆）、問題一口說（僅 `S018` 1 筆）、問題二文法（僅 `S007` 1 筆）均不足 3 筆來源，應依工單流程 4 於 `01` 對應段落顯式明示「來源不足 3 筆，不作跨研究概括」或補齊核驗來源。

### Minor
- **m-1** 錯字：`01:L16` 與 `05:L22` 將「線上一對一」誤寫為「線上—對一」（破折號誤用）。
- **m-2** `02:L36`（「社會文化相關工單」）與 `02:L54`（「教師專業發展相關工單」）未寫明確 `OEW-R-XX` 工單編號（如 `OEW-R-21`）。
- **m-3** 缺乏顯式著作權／授權註記（`06` 無 `licensing_notes` 欄、`08` 未單列授權說明）；雖無侵權轉載情事，建議補註以完整對齊驗收第 7 項。
- **m-4** `01:L38` 提及 `S003`「形式回憶 25.1%」，惟 `06:L4` `claims_supported` 未收錄此數值，宜同步補記。
- **m-5** 台灣十二年國教英語文領綱正式版文本與鷹架原典仍屬重要實務缺口（已如實列於 `08`，v1.1 優先補強）。

---

## 四、結論與優先修訂清單

**判定：`Needs-fix`。** 本工單實證品質與教學轉化成熟，完成以下 5 項定點修訂即可複驗通過：
1. 將 7 份 Markdown 共 132 處簡碼 `SNNN` 全面替換為 `OEW-R-08-SNNN`（M-1）。
2. 於 `05` 第四節評量規準補齊 `C2` 與 `C6`（M-2）。
3. 修正 `06` 之 `S014`/`S020` URL 為原典書目／官方 DOI、`S005` 狀態改 `secondary`、`S012` 改正式 ACL Anthology 連結，並於 `01:L60` 補註 `S020` 次級揭露（M-3、M-4）。
4. 於 `01` 問題六、問題一口說與問題二文法段落明示來源不足 3 筆（M-5）。
5. 順修「線上一對一」錯字、跨工單編號與授權註記（m-1–m-4）。
