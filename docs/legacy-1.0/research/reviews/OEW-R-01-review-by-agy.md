# OEW-R-01（教育學基礎）跨 AI 驗收審查報告（Cross-AI Acceptance Review）

- 工單：`research/work-orders/OEW-R-01-教育學基礎.md`
- 受審成果：`research/disciplines/OEW-R-01/`（8 檔）
- 作者：Muse；審查者：agy；審查日期：2026-12-12（台灣時間）
- 審查範圍：唯讀逐行檢核 + 程式 CSV／來源 ID 掃描 + 13 筆來源網路實證查核（未修改任何學科檔案）
- **判定（Verdict）：`Needs-fix`**

---

## 一、總評

本工單整體架構紮實、教學轉化完整，且學術誠信與方法論紀律良好：20 筆來源經檢核皆為真實文獻、無捏造來源或虛構效果量，能清楚區分規範主張、觀察性相關與統合分析證據（如以 Jussim & Harber 2005 校準教師期望效應），亦嚴格遵守個資匿名、虛構案例揭露與人類專業判斷邊界。

惟依工單「全項通過才標記 Done」標準，本批交付仍存在 **1 項 Critical 缺失**與 **6 項 Major 缺失**，須定點修正後方可通過：
1. `06-evidence-register.csv` L6（`OEW-R-01-S005`）將 OECD PISA 2022 統計方向反轉（誤寫為 `disadvantaged 7x less likely basic proficiency`），與原報告及 `01` 正文自相矛盾。
2. 多筆原典書目混配二手網頁 URL（`S008`, `S011`, `S012`），`S020` 使用臺南高商轉載 QA PDF 而非教育部／國教院官方總綱，`S007`/`S013`/`S017` 未附正式 DOI 或漏副標題；`S006` 遺漏 OECD EAG 2024「3 歲以下」關鍵限定。
3. `05-practice-and-assessment.md` 評量規準遺漏 `C2` 與 `C6`，`01` Q4 僅引用單一來源且未明示不足 3 筆，且 5 份 Markdown 檔混用 76 處簡碼 `SNNN`。

---

## 二、逐項檢核

### 1. 研究問題與範圍界線
- **Q1–Q5 回答度**：Q1（`01:L21-L29`）、Q2（`01:L31-L39`）、Q3（`01:L41-L51`）、Q5（`01:L61-L69`）具理論與實證深度，並說明對教師實踐之意義與限制。惟 **Q4（正式、非正式與終身學習，`01:L53-L59`）明顯偏薄**，正文僅引用單一規範文件 `OEW-R-01-S004`（UNESCO 2015），未達工單「至少 3 個來源方可作跨研究概括（若不足，明示）」之規定（見 Major M-3）。
- **範圍界線**：倫理裁決交 `OEW-R-04`、法規治理交 `OEW-R-20` 於 `01:L6`、`02:L17,L65`、`07:L38,L47`、`08:L18-L19` 皆明確恪守；未以單一國家制度代表世界，涵蓋跨國擴散、OECD 指標、英美實證、亞洲影子教育與台灣脈絡。

### 2. 專項成果
- **`05-practice-and-assessment.md`**：§1（`L5-L17`）完整比較 5 類教育場域之資格化／社會化／主體化與誘因風險；§2（`L19-L35`）以 5 層架構剖析「小安的英文作業」教育不平等案例並提出分層教師可行動策略。**專項內容達標。**
- **`02-knowledge-map.md`**：8 模組（M1–M8）完整涵蓋 Q1–Q5 主題並呈現 M1→M8→M1 學習進程（`L3, L69-L70`）。**達標。**

### 3. 8 檔規格合規表
| 檔案 | 行數 | 實測計數與關鍵檢核 | 合規狀態 |
|---|---:|---|---|
| `01-research-report.md` | 86 | 涵蓋定位、歷史、Q1–Q5、爭議、台灣與國際脈絡、可追溯結論；覆蓋全部 20 筆來源 | **部分合規**（Q4 來源不足未明示、EAG 2024 漏限定、S009 未揭露二手、混用簡碼） |
| `02-knowledge-map.md` | 70 | 8 模組（符 6–10）；每模組 5 核心概念（符 3–6）；均含先備、相依、跨學科連結、常見迷思 | **基本合規**（M4 出現未定義之語言符碼、模組來源列用簡碼） |
| `03-competency-framework.md` | 49 | 8 項能力（符 ≥6）：理解 C1–C3、應用 C4–C6、分析反思 C7–C8；每項具表現、實例、證據；全採完整 ID | **合規**（惟 `L3` 宣稱對齊 05 規準，實由 05 漏列 C2/C6） |
| `04-learning-path.md` | 67 | 8 單元（U1 初心者→U8 進階整合）；每單元齊備 6 必填欄；全採完整 ID | **基本合規**（與 02 先備關係有兩處微差） |
| `05-practice-and-assessment.md` | 67 | 專項一二、3 跨場域案例（含總計 4 虛構案例）、1 實踐任務、1 行為描述規準、5 反思題；案例 A（`L39`）完整呈現五階段循環且明示非真實成果 | **部分合規**（規準漏列 C2、C6；混用簡碼） |
| `06-evidence-register.csv` | 21 | 20 筆來源（符 12–20）、12 欄（含全部 10 必填欄＋`licensing_notes`, `evidence_strength`）；`csv.DictReader` 零錯誤解析 | **不合規**（`S005` 統計方向反轉 Critical；二手 URL 混用；非官方/缺 DOI） |
| `07-agent-knowledge.md` | 47 | 概念關聯圖 + 6 教師提問（符 ≥5），每題具 `source_id`、追問條件、行動建議、禁止自動判斷＋總則 | **基本合規**（正文皆全碼，僅 `L6` 概念關聯圖用簡碼） |
| `08-research-gaps.md` | 30 | 含檢索日期（2026-12-12）、工具、21 組搜尋式、納排、6 缺口、4 交接、4 更新主題、授權註記 | **基本合規**（僅一般網路搜尋、交接未全列工單 ID、混用簡碼） |

### 4. 來源 ID 可追溯性
程式掃描 7 份 Markdown 與 `06-evidence-register.csv`：
- 20 筆來源（`OEW-R-01-S001`–`S020`）全數被引用，**未使用 ID = 0、未知 ID = 0**。
- **格式混用**：全套共 **109 處完整 `OEW-R-01-SNNN`** 與 **76 處簡碼 `SNNN`**（`01` 21 處、`02` 26 處、`05` 10 處、`07` 12 處、`08` 7 處；僅 `03`、`04` 100% 採完整全碼）。
- **無出處概念**：`01:L43` 文化資本三形態（具身／客體化／制度化）無來源 ID；`02:L30`「語言符碼 language code」未見於 `01` 或 `06`。

### 5. 引用抽查核驗表（網路實測 13 筆）
| source_id | 登錄書目與 DOI/URL | 網路實測核驗結果 | 判定 |
|---|---|---|---|
| `OEW-R-01-S001` | Gert Biesta (2009), *Good education in an age of measurement...*, `10.1007/s11092-008-9064-9` | 作者、題名、年份（*EAEA* 21(1), 33–46）、DOI 與三功能主張完全相符 | **相符** |
| `OEW-R-01-S003` | UNESCO (2021), *Reimagining our futures together*, `10.54675/ASRB4722` | 機構、題名、年份、DOI、新社會契約主張與 CC BY-SA 3.0 IGO 授權完全相符 | **相符** |
| `OEW-R-01-S005` | OECD (2023), *PISA 2022 Results (Volume I)*, `oecd.org/...53f23881-en.html` | 年份、DOI (`10.1787/53f23881-en`) 與 `01` 正文數據（SES 解釋 ~15%、弱勢生未達基礎熟練機率為 7 倍、台灣 90–10 差 294 分）皆符；**但 CSV `L6` 誤寫為 `disadvantaged 7x less likely basic proficiency`（方向反轉）** | **統計方向錯誤（Critical）** |
| `OEW-R-01-S006` | OECD (2024), *Education at a Glance 2024*, `oecd.org/...de69e4ab.html` | 出版年與連結正確；但原文為低收入家庭兒童在 **3 歲以下（before the age of three）** 參與 ECEC 機率低 18 個百分點，`01:L47` 與 CSV `L7` 皆漏此關鍵限定 | **遺漏關鍵限定（Major）** |
| `OEW-R-01-S007` | Meyer, Ramirez & Soysal (1992), *World Expansion of Mass Education, 1870-1980*, `academia.edu/...` | 作者、題名、年份（*Sociology of Education* 65(2), 128–149）與發現相符；但 URL 用需登入之 `academia.edu`，應改正式 DOI `https://doi.org/10.2307/2112679` | **主張相符；URL 待修** |
| `OEW-R-01-S009` | Bert Olivier (2017), *Bourdieu, Ranciere, Inequality and Education*, `10.19108/KOERS.82.1.2315` | 期刊（*Koers* 82(1)）、作者、題名與 DOI 屬實；惟 `01:L45` 正文寫「Bourdieu 與 Passeron 的再製理論主張……[OEW-R-01-S009]」未揭露為二手評述 | **書目相符；引用揭露不足** |
| `OEW-R-01-S010` | Alice Sullivan (2001), *Cultural Capital and Educational Attainment*, `10.1177/0038038501035004006` | 作者、題名、年份（*Sociology* 35(4), 893–912）、DOI 與部分解釋主張完全相符 | **相符** |
| `OEW-R-01-S013` | Min-Hsiung Huang (2013), *After-School Tutoring and the Distribution of Student Performance*, `ea.sinica.edu.tw/...` | 作者（黃敏雄）、題名、年份（*CER* 57(4), 689–710）與跨國固定效果發現完全相符；建議改用或並列正式 DOI `https://doi.org/10.1086/671346` | **相符（宜補 DOI）** |
| `OEW-R-01-S014` | Hajar & Karakus (2024), *A Bibliometric Analysis of Shadow Education in Asia...*, `10.1016/j.ijedudev.2024.103075` | 作者（Hajar & Karakuş）、題名、年份（*IJED* 108, 103075）與 DOI 完全相符 | **相符** |
| `OEW-R-01-S017` | Steenbergen-Hu, Makel & Olszewski-Kubilius (2016), `psycnet.apa.org/...` | 第二序統合分析 13 篇、效果量 `g=0.04–0.06`／`0.19–0.30`／`0.26` 完全吻合；惟**漏副標題 `: Findings of Two Second-Order Meta-Analyses`** 且未用正式 DOI `https://doi.org/10.3102/0034654316675417` | **數據相符；書目／DOI 待補** |
| `OEW-R-01-S018` | Jussim & Harber (2005), *Teacher Expectations and Self-Fulfilling Prophecies...*, `10.1207/s15327957pspr0902_3` | 作者、題名、年份（*PSPR* 9(2), 131–155）、DOI 與四項結論完全相符 | **相符** |
| `OEW-R-01-S019` | Lin, Tzou, Lu & Hung (2020), *Taiwan: Performance in PISA*, `10.1007/978-3-030-59031-4_10` | 作者、章名、DOI 與台灣趨勢相符；惟 Springer 正式版權出版年為 **2021**（2020/11 為 First Online） | **相符（年份微誤）** |
| `OEW-R-01-S020` | 教育部 (2019), *108課綱及配套措施QA*, `tncvs.tn.edu.tw/...` | 理念與願景正確；惟 URL 指向**國立臺南高商網站轉載的宣導 QA PDF**，非教育部／國教院官方總綱正式發布頁 | **內容相符；非官方原檔** |

*（另核對 `S008`、`S011`、`S012`，確認原典書目配二手網頁 URL，見 Major M-1。）*

### 6. 證據誠實度、對齊與案例
- **證據誠實度**：`verification_status` 誠實標明摘要、公開節錄或二手摘要，未將未讀全文寫成已驗全文；無因果混淆或誇大效應。
- **案例與倫理**：4 個案例全數明示虛構、無學生個資；案例 A（`05:L39`）完整示範「學習→實踐→回饋→反思→改善」且明示未實施不宣稱真實成果；`07` 明確禁止 AI 進行背景推論、分班決策、倫理裁決與法律意見。
- **對齊落差**：`05` §5 評量規準漏列 `C2` 與 `C6`，且 `02` 與 `04` 前備依賴略有出入。

---

## 三、Findings

### Critical
- **C-1｜`06-evidence-register.csv:L6`（`OEW-R-01-S005`）統計語意方向反轉**
  - `claims_supported` 欄寫為 `disadvantaged 7x less likely basic proficiency`。OECD PISA 2022 Volume I 原文為弱勢學生「**未達**基礎熟練（Level 2 以下）的可能性為優勢生 7 倍」（`7x more likely to score below baseline maths proficiency`），兩者數學意義截然不同，且與 `01-research-report.md:L47` 正文自相矛盾。必須修正。

### Major
- **M-1｜二手來源與原典書目欄位混用且正文揭露不足**（`06-evidence-register.csv:L9,L10,L12,L13`；`01-research-report.md:L43,L45`）
  - `S008`（Coleman 1966）、`S011`（Jackson 1968）、`S012`（Freire 1970）書目欄填原典，但 `doi_or_url` 連向第三方二手新聞稿／大學教學頁／PhilArchive；反之 `S009` 在 CSV 登記為 Olivier (2017) 二手文，但在 `01:L45` 直接掛在「Bourdieu 與 Passeron 的再製理論主張」後未揭露二手身分。另 `01:L43` 文化資本三形態無來源 ID。應統一二手書目登記規範並在正文誠實標示二手評述。
- **M-2｜`05-practice-and-assessment.md` 評量規準遺漏 C2 與 C6**（`03:L3,L12-L15,L34-L37`；`05:L45-L59`）
  - `03` 訂定 C1–C8 並聲明對齊 `05` 規準，但 `05:L53-L59` 僅覆蓋 C1、C3/C7、C4、C5、C8，遺漏 `C2`（制度脈絡）與 `C6`（知識資金）；且未釐清 §5 規準對應 §4 任務或 U8 綜合專題。
- **M-3｜Q4 僅引用單一來源且未明示不足 3 筆**（`01-research-report.md:L53-L59,L82`；工單 `L36`）
  - Q4 正文僅引用 `OEW-R-01-S004` 一筆政策文件，未達 ≥3 來源跨研究概括規則，且正文未明示來源不足。應明示來源不足並納缺口，或補入 1–2 筆成人／非正式學習核心來源。
- **M-4｜OECD *Education at a Glance 2024*（`S006`）遺漏「3 歲以下」關鍵限定**（`01:L47`；`06:L7`）
  - 正文與 CSV 均寫「低收入家庭幼兒入園率低 18 個百分點」，漏掉原文關鍵限定「**3 歲以下（before the age of three）**」，在台灣 2–5 歲幼兒園語境下易生誤讀；同句「不到五分之一」亦宜補註「OECD 平均 25–34 歲青年」。
- **M-5｜多筆來源未採標準 DOI 或使用非官方轉載連結，`S017` 漏副標題**（`06:L8,L14,L18,L21`）
  - `S020` 連向臺南高商網站轉載 QA PDF，應改教育部／國教院官方總綱；`S007` 改 DOI `10.2307/2112679`；`S017` 補副標題 `: Findings of Two Second-Order Meta-Analyses` 與 DOI `10.3102/0034654316675417`；`S013` 建議補 DOI `10.1086/671346`。
- **M-6｜5 份 Markdown 混用 76 處簡碼 `SNNN`**（`01:L79-L83,L86`、`02:L11,19,27,35,43,51,59,67`、`05:L11-L12,L14-L15,L48`、`07:L6`、`08:L7,L27,L30`）
  - 應全數統一為標準全碼 `OEW-R-01-SNNN`，確保跨學科知識庫可唯一追溯。

### Minor
- **m-1** `02:L30`（M4）列「語言符碼 language code」未見於 `01` 或 `06`；`02:L35` 來源列漏 `S015`。
- **m-2** `02` 與 `04` 前備依賴略有不一致（`02:L31` M4 前備 M1/M2 vs `04:L31` U4 僅 U1；`02:L55` M7 前備 M4/M5 vs `04:L55` U7 為 U4/U6）。
- **m-3** `06:L20`（`S019`）記 `2020`（First Online），Springer 正式版權出版年為 `2021`，宜修正或註明。
- **m-4** CSV 人名省略變音符號（`Ramírez`, `Nuhoğlu`, `Rancière`, `Karakuş`, `González`），且檔案為 CRLF 換行，宜統一 LF。
- **m-5** `08:L20-L21` 跨工單交接使用泛稱（「課程／教學／評量相關工單」等），建議補明確 `OEW-R-XX` 工單編號。
- **m-6** 檢索僅用一般網路搜尋（`08:L4`），台灣本土實證（如原住民／新住民／特教不平等）偏薄，v1.1 宜補強。

---

## 四、結論與優先修訂清單

**判定：`Needs-fix`。** 本工單為五門受審基礎學科中結構最接近完稿者，完成以下定點修正即可複驗通過：
1. 修正 `06:L6`（`S005`）統計方向反轉（C-1）與 `01:L47`/`06:L7`（`S006`）補「3 歲以下」限定（M-4）。
2. 清理 `06` 二手 URL、補齊官方 DOI／副標題，並將 `S020` 替換為教育部／國教院官方總綱連結（M-1、M-5）。
3. 於 `05` §5 評量規準補齊 `C2` 與 `C6`（M-2）；於 `01` Q4 明示來源不足 3 筆或補來源（M-3）。
4. 將 5 份 Markdown 中 76 處簡碼全面替換為 `OEW-R-01-SNNN`（M-6）。

---

## 五、修復紀錄（Fix Log，2026-12-12，Muse）

依本報告 Critical C-1 與 Major M-1–M-6 定點修正，修正內容均經網路查核（OECD、ERIC、教育部主管法規系統、出版社／期刊 DOI 等原始或權威頁面），未憑記憶填寫。Minor 亦順修 m-1、m-2、m-3、m-5 及 m-4 之部分（見末）。

- **C-1 已修**：`06` `OEW-R-01-S005` `claims_supported` 改為「disadvantaged students 7x more likely than advantaged NOT to achieve basic mathematics proficiency (below Level 2)」，與 OECD PISA 2022 Volume I 原文及 `01` 正文一致；連結改正式 DOI `10.1787/53f23881-en`。
- **M-1 已修**：統一二手登記規範——`doi_or_url` 一律指向原典／權威紀錄，實際查閱的二手摘要改登錄於 `verification_status` 並冠 `SECONDARY-SOURCE DISCLOSURE`：`S008` 改 ERIC `ED012275`（原報告紀錄），`S011` 改圖書館書目紀錄（1968 原版；註明 Teachers College Press 1990 再版 ISBN），`S012` 改 Bloomsbury 出版社頁（50 週年版 ISBN）。`01` 正文同步揭露：Bourdieu 再製理論改述為「Olivier（2017）……二手評述指出」，Coleman、Freire、Jackson 均加註「經二手摘要核驗，原典未讀全文」；文化資本三形態補 `[OEW-R-01-S009][OEW-R-01-S010]` 並註明經二手轉述。
- **M-2 已修**：`05` §5 規準補「制度與場域脈絡 C2」「知識資金連結 C6」兩列（行為描述對齊 `03`）；§5 新增適用範圍說明（§4 任務以 C2、C3/C7、C4、C6 為主，U8 全面向 C1–C8）；§4 步驟新增步驟 (0) 場域分類（C2）與經驗盤點（C6），交付物同步增列，確保 C2/C6 有可評證據。
- **M-3 已修**：`01` Q4 補入既有登記來源 `OEW-R-01-S003`（UNESCO 2021 貫穿一生的受教權）與 `OEW-R-01-S020`（108 課綱「終身學習」願景），達 3 筆；並明示「來源充分性明示：僅 3 筆規範／政策來源，缺成人／非正式學習成效實證，僅作定義與規範概括」，缺口登錄 `08` 未解問題第 7 項，結論列同步註記。
- **M-4 已修**：`01` 與 `06` `S006` 補「3 歲以前（before the age of three）參與 ECEC 低 18 個百分點」。同句「不到五分之一」經 OECD 原文查核為 **25–64 歲成人僅 19%**（父母未完成 upper secondary 者取得高等教育學歷，OECD 平均），與本報告 M-4 建議註記的「25–34 歲」不同，故依原文寫 25–64 歲、19%，特此註明。連結改 DOI `10.1787/c00cad36-en`。
- **M-5 已修**：`S020` 改教育部主管法規系統官方總綱頁（`edu.law.moe.gov.tw/LawContent.aspx?id=GL002057`），題名改「十二年國民基本教育課程綱要總綱」、年份改 2021（修正版；註明 2014 原發布、2019 學年度起實施）；`S007` 改 DOI `10.2307/2112679`；`S017` 補副標題「: Findings of Two Second-Order Meta-Analyses」並改 DOI `10.3102/0034654316675417`；`S013` 改 DOI `10.1086/671346`（作者 PDF 查閱事實保留於驗證狀態）。
- **M-6 已修**：5 份 Markdown 共 76 處簡碼 `SNNN` 全數轉為 `OEW-R-01-SNNN`（01:21、02:26、05:10、07:12、08:7，與本報告計數吻合）。
- **順修 Minor**：m-1 `02` M4「語言符碼」改「『受教育語言』educated language」、來源列補 `OEW-R-01-S015`；m-2 `02`/`04` 先備對齊（M4/U4 為 M1+M2/U1+U2；M7/U7 為 M4+M5+M6/U4+U5+U6）；m-3 `S019` 年份改 2021（註明 2020 線上先行，`01` 正文同步）；m-5 `08` 交接補 `OEW-R-11/12/14`（依工單清單），成人教育註明無專屬工單；m-4 CSV 改 LF 換行，補 `Rancière`、`Karakuş`、`González` 變音符號（`Ramirez`、`Nuhoglu` 經查原刊即無變音符號，維持原樣）。
- **驗證**：程式掃描 7 份 Markdown 簡碼 = 0、未知 ID = 0、未用 ID = 0；`06` 以 `csv.DictReader` 解析 20 筆 × 12 欄無誤、LF 換行；`05` 規準 C1–C8 全覆蓋。待 agy 複驗。
