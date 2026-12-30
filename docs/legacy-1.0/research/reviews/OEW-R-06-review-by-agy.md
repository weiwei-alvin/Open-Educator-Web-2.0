# OEW-R-06（第二語言習得）跨 AI 驗收審查報告（Cross-AI Acceptance Review）

- 工單：`research/work-orders/OEW-R-06-第二語言習得.md`
- 受審成果：`research/disciplines/OEW-R-06/`（8 檔）
- 作者：Muse；審查者：agy；審查日期：2026-12-12（台灣時間）
- 審查範圍：唯讀逐行檢核 + 程式 CSV／來源 ID／字元掃描 + 17 筆來源網路實證查核（未修改任何學科檔案）
- **判定（Verdict）：`Needs-fix`**

---

## 一、總評

本工單（OEW-R-06 第二語言習得）在學科知識結構、教學轉化與證據誠實度方面表現穩健：六大研究問題皆有實質回答，能清楚區分「理論假說」「統合分析」「相關／觀察性證據」與「政策文件」（如明確指出 `S017`、`S018` 為相關而非因果，`S020` 為政策目標而非效果證據），且 6 篇核心統合分析與大型研究之關鍵數據與 DOI（如 Al-Hoorie 2018 的 6 組相關係數、Teimouri 等 2019 的 $r=-.36$、Hartshorne 等 2018 的 17.4 歲與 $N=669,498$、Li 2010、Lyster & Saito 2010、Norris & Ortega 2000）經網路實測皆屬實無捏造。全套 8 檔皆採乾淨的 LF 換行、明示虛構案例、不含學生個資，且 `07` 明確訂立 AI 禁止自動判斷邊界。

惟依工單「全項通過才標記 Done」嚴格驗收標準，本批成果存在 **1 項 Critical 缺失**與 **6 項 Major 缺失**，須定點修正後方可通過：
1. **紅線違反（Critical）**：`06-evidence-register.csv` 中 3 筆奠基書章（`S003`、`S004`、`S016`）之 `doi_or_url` 連向個人筆記網站 `dqnotes.com`（其中 `tesol-bite.dqnotes.com` 明確包含 **AI 生成或整理之每日短條目**），直接違反工單「不得以 AI 生成內容當來源」紅線與 `08` 自身排除條件。
2. **文獻歸因錯置與原典／二手連結混配**：`01:L28` 與 `04:L16` 將 Swain (1995) 的「輸出三功能」框架誤歸因於 `S003`（Swain 1985）；`S010`（Mackey & Goo 2007 書章）之 URL 卻指向另一篇 2018 年綜述論文（Loewen & Sato 2018）；`S002`、`S006`、`S008` 亦使用大學二手摘要頁或含追蹤參數的 Google Books 連結。
3. **規格與跨檔對齊落差**：全套 7 份 Markdown 共 **234 處全部使用簡碼 `SNNN`**（僅 `01:L4` 出現 1 處不完整全碼）；`05` 評量規準未依 `03:L58` 承諾標註 `C1–C9` 編號且未覆蓋多語能力 `C9`；`01` Q2 僅引 2 筆來源且未明示不足 3 筆；全套 20 筆來源最新為 2019 年，**近五年（2021–2026）更新為 0 筆**。

---

## 二、逐項檢核

### 1. 研究問題與範圍界線
- **Q1–Q6 回答深度**：
  - Q1（`01:L21-L34`，4 來源）、Q3（`01:L49-L62`，4 來源）、Q5（`01:L78-L91`，5 來源）、Q6（`01:L93-L105`，3 來源）回答紮實，兼顧核心概念、代表觀點、統合或大型實證、教師判斷意義與限制。
  - **Q2（中介語與遷移，`01:L36-L47`）僅引用 2 筆來源**（`S001` Selinker 1972、`S008` Jarvis & Pavlenko 2008），未達工單「綜合至少 3 個來源方可作跨研究概括（若不足，明示）」之要求，且正文未明示來源不足（見 Major M-4）。
  - Q4（習得順序與發展差異，`01:L64-L76`）形式上引用 3 筆（`S002`、`S007`、`S014`），惟皆屬理論專書／章節，其中早期詞素研究僅透過 `S002` 帶過，缺乏實證統合支持，宜明示實證統合偏薄。
- **範圍界線**：嚴格恪守工單界線——語言結構交 `OEW-R-05`、課堂教學流程與活動細節交 `OEW-R-07`、測量品質交 `OEW-R-10`、一般認知機制交 `OEW-R-03`，於 `01:L11,L60`、`02` 各模組、`03:L20,L27`、`05:L39` 與 `08:L23-L33` 均清楚劃分。
- **台灣與國際脈絡**：`01` §5（`L117-L121`）區分台灣 EFL 情境、加拿大沉浸式、歐洲多語與美國移民 SL 情境，並以 `S020`（2018 雙語政策）說明政策目標不等於習得證據；惟缺乏台灣本土 SLA 課室實證研究（已於 `08:L16` 誠實揭露）。

### 2. 專項成果
- **`05-practice-and-assessment.md` §2（`L28-L39`）**：以對照表完整分析兩種不同虛構學習者（學習者甲：理解強、產出弱之國中生；學習者乙：規則懂、自動化弱且高焦慮之成人）的習得困難、競爭假設、3 組介入選項、條件限制、成效指標與不採用指標。**專項內容本身達標**（惟表內皆用簡碼 `SNNN` 須改全碼）。
- **`02-knowledge-map.md`（`L1-L72`）**：以 6 模組（M1–M6）對應 Q1–Q6 全數主題，具 ASCII 學習進程總覽圖（`L7-L16`）與跨模組連結清單（`L66-L72`）。**達標**（惟與 `04` 單元順序有先備對齊落差，見 Minor m-2）。

### 3. 8 檔規格合規表
| 檔案 | 行數 | 換行 | 實測計數與關鍵檢核 | 合規狀態 |
|---|---:|---|---|---|
| `01-research-report.md` | 131 | LF | 涵蓋定位、邊界、歷史、Q1–Q6、爭議表、台灣與國際脈絡、可追溯結論；覆蓋全部 20 來源 | **部分合規**（`S003` 歸因錯置、Q2 僅 2 來源未明示、69 處簡碼、2 處簡體字「不等于」） |
| `02-knowledge-map.md` | 72 | LF | 6 模組（符 6–10）；每模組皆 6 核心概念（符 3–6）；均具先備、相依、跨學科連結、常見迷思與跨模組連結 | **部分合規**（32 處全採簡碼、與 `04` 入口順序不一致） |
| `03-competency-framework.md` | 58 | LF | 9 項能力（符 ≥6）：理解 C1–C3、應用 C4–C6、分析／反思 C7–C9；每項皆具可觀察表現、實例與證據 | **部分合規**（23 處全採簡碼；`L58` 聲明 05 以編號對齊但 05 未落實） |
| `04-learning-path.md` | 64 | LF | 7 單元（U1 初心者→U7 進階整合），每單元齊備目標、前備、核心知識、活動、真實實踐、形成性檢核；涵蓋 C1–C9 | **部分合規**（20 處全採簡碼；`L16` 延續 `S003` 歸因錯置；未涵蓋 `S020`；先備與 02 略有出入） |
| `05-practice-and-assessment.md` | 72 | LF | 4 跨場域虛構案例（符 ≥3）、專項成果比較表、1 完整實踐任務、1 行為描述規準（6 面向×4 等級）、6 反思題；案例 A（`L11`）完整呈現五階段循環並明示未宣稱真實成效 | **部分合規**（規準 0 處標註 C1–C9 且漏 C9、32 處全採簡碼） |
| `06-evidence-register.csv` | 21 | LF | 20 筆來源（符 12–20）、10 必填欄完整零空白、無重複 ID、`csv.DictReader` 零錯誤解析 | **不合規**（`S003`/`S004`/`S016` 連向含 AI 條目之個人筆記站 Critical；`S010` 掛他篇論文 URL；0 筆近五年來源） |
| `07-agent-knowledge.md` | 64 | LF | 5 條概念關聯 + 6 教師提問（符 ≥5），每題具回答依據、追問條件、行動建議、禁止自動判斷＋通用決策規則與彙總禁令 | **部分合規**（46 處全採簡碼；`L54` 證據分類表漏列 `S013`） |
| `08-research-gaps.md` | 50 | LF | 含檢索日期（2026-12-11）、工具、19 組搜尋式（18 英＋1 中）、納排條件、8 缺口、7 交接（皆附明確工單編號）、3 更新主題、驗收自檢 | **部分合規**（12 處全採簡碼；實際納入 `dqnotes.com` 違反 `L9` 自身排除條件；`L20` 稱 M5 提及三構念與 02 不符） |

### 4. 來源 ID 可追溯性
程式掃描 7 份 Markdown 與 `06-evidence-register.csv`：
- **涵蓋率**：`OEW-R-06-S001` 至 `S020` 共 20 筆來源全數被引用，**未使用 ID = 0、未知 ID = 0、跨學科來源 ID = 0**。
- **嚴重格式違規（簡碼全面取代全碼）**：
  - 全套 7 份 Markdown 僅在 `01-research-report.md:L4` 出現 **1 處**完整前綴（`OEW-R-06-S001–S020`，且結尾仍簡寫為 `S020`）。
  - 其餘 **234 處引用全數使用簡碼 `SNNN`**（`01` 69 處、`02` 32 處、`03` 23 處、`04` 20 處、`05` 32 處、`07` 46 處、`08` 12 處）。若以嚴格完整 ID 比對，19 筆來源（`S002–S020`）在 Markdown 中完全無法透過全域唯一 ID 檢索，違反 `research/work-orders/README.md:L79` 規定（見 Major M-2）。

### 5. 引用抽查核驗表（網路實證核驗 17 筆）
| source_id | 登錄書目與 DOI/URL | 網路實測核驗結果 | 判定 |
|---|---|---|---|
| `OEW-R-06-S001` | Larry Selinker (1972), *Interlanguage*, `10.1515/iral.1972.10.1-4.209` | 作者、題名、年份（*IRAL* 10(1-4), 209–231）、DOI 與中介語／石化／五歷程主張完全相符 | **相符** |
| `OEW-R-06-S002` | Stephen D. Krashen (1982), *Principles and Practice in Second Language Acquisition*, `unt.univ-cotedazur.fr/...` | 書目與五大假說內容相符；惟 URL 連向法國大學二手摘要頁，未連結原書公開資源（如 Internet Archive 或作者網站） | **書目相符；二手 URL 待修** |
| `OEW-R-06-S003` | Merrill Swain (1985), *Communicative Competence: Some Roles of Comprehensible Input and Comprehensible Output...*, `tesol-bite.dqnotes.com/b/output-hypothesis` | (1) URL 指向個人筆記站 `tesol-bite.dqnotes.com`（含每日 AI 生成或整理短條目），違反工單紅線；(2) `01:L28` 與 `04:L16` 將 **Swain (1995)** 的「輸出三功能」誤歸因於 1985 年原典 | **紅線違規（Critical）＋歸因錯置（Major）** |
| `OEW-R-06-S004` | Michael H. Long (1996), *The Role of the Linguistic Environment in SLA*, `tesol-bite.dqnotes.com/b/interaction-hypothesis` | 作者、章名、年份與書目頁碼（*Handbook of SLA*, Academic Press, pp. 413–468）相符；惟 URL 指向個人筆記站 `tesol-bite.dqnotes.com`（含 AI 生成條目） | **紅線違規（Critical）** |
| `OEW-R-06-S005` | Richard W. Schmidt (1990), *The Role of Consciousness in Second Language Learning*, `10.1093/applin/11.2.129` | 作者、題名、年份（*Applied Linguistics* 11(2), 129–158）、DOI 與 Noticing 假說及爭議完全相符 | **相符** |
| `OEW-R-06-S009` | John M. Norris & Lourdes Ortega (2000), *Effectiveness of L2 Instruction...*, `10.1111/0023-8333.00136` | 作者、題名、年份（*Language Learning* 50(3), 417–528）、DOI 與核心結論相符；惟原論文係綜合 **49 篇獨特原始研究（49 unique primary studies）**，非「49 個樣本（49 samples）」 | **大致相符（術語微誤）** |
| `OEW-R-06-S010` | Alison Mackey & Jaemyung Goo (2007), *Interaction Research in SLA: A Meta-analysis and Research Synthesis*, `cambridge.org/.../78A156EE200F744F5978F99BFB073DBE` | 書目（OUP, pp. 407–452）與 28 篇互動研究結論相符；但 CSV 所附 Cambridge Core URL 實際為 **Loewen & Sato (2018)** 的 *Language Teaching* 綜述論文（DOI `10.1017/S0261444818000125`），書目與連結錯配 | **書目與 URL 錯配（Major）** |
| `OEW-R-06-S011` | Roy Lyster & Kazuya Saito (2010), *Oral Feedback in Classroom SLA: A Meta-analysis*, `10.1017/S0272263109990520` | 作者、題名、年份（*SSLA* 32(2), 265–302）、DOI、15 課室研究（$N=827$）與 prompts 效果大於 recasts 相符；惟 `06:L12` 改寫為 `prompts at least as effective as recasts`，與 `01:L99` 口徑微有出入 | **相符（跨檔口徑宜統一）** |
| `OEW-R-06-S012` | Shaofeng Li (2010), *The Effectiveness of Corrective Feedback in SLA: A Meta-analysis*, `10.1111/j.1467-9922.2010.00561.x` | 作者、題名、年份（*Language Learning* 60(2), 309–365）、DOI、33 項研究、中等整體效果、隱性長期維持較佳、實驗室＞課室、外語＞第二語言皆完全吻合 | **相符** |
| `OEW-R-06-S013` | Rod Ellis (2005), *Measuring Implicit and Explicit Knowledge of a Second Language: A Psychometric Study*, `10.1017/S0272263105050096` | 作者、題名、年份（*SSLA* 27(2), 141–172）、DOI 與五項測驗雙因素解完全相符 | **相符** |
| `OEW-R-06-S014` | Robert DeKeyser (2007), *Skill Acquisition Theory*, `psycnet.apa.org/record/2006-20180-006` | 作者、章名、年份、書名（*Theories in SLA*, Lawrence Erlbaum, pp. 97–113）與三階段模型完全相符 | **相符** |
| `OEW-R-06-S015` | Hartshorne, Tenenbaum & Pinker (2018), *A Critical Period for SLA: Evidence from 2/3 Million English Speakers*, `10.1016/j.cognition.2018.04.007` | 作者、題名、年份（*Cognition* 177, 263–277）、DOI、$N=669,498$、文法學習能力維持至 17.4 歲與 10 歲前估計及研究限制完全相符 | **相符** |
| `OEW-R-06-S016` | Zoltán Dörnyei (2009), *The L2 Motivational Self System*, `eltiverse.dqnotes.com/terms/l2-motivational-self-system` | 作者、章名、書目（Multilingual Matters, pp. 9–42）與三成分相符；但 URL 指向個人筆記站 `dqnotes.com`，未使用官方書目 DOI `10.21832/9781847691293` | **紅線違規／二手 URL（Critical）** |
| `OEW-R-06-S017` | Ali H. Al-Hoorie (2018), *The L2 Motivational Self System: A Meta-analysis*, `10.14746/ssllt.2018.8.4.2` | 作者、題名、年份（*SSLLT* 8(4), 721–754）、DOI、39 樣本／32,078 學習者與全部 6 組相關係數（預期努力 $r=.61/.38/.41$、客觀成就 $r=.20/-.05/.17$）**完全精確相符** | **相符** |
| `OEW-R-06-S018` | Teimouri, Goetze & Plonsky (2019), *Second Language Anxiety and Achievement: A Meta-analysis*, `10.1017/S0272263118000311` | 作者、題名、年份（*SSLA* 41(2), 363–387）、DOI、105 獨立樣本、19,933 學習者與平均相關 $r=-.36$ 完全相符 | **相符** |
| `OEW-R-06-S019` | Jasone Cenoz & Durk Gorter (2011), *Focus on Multilingualism: A Study of Trilingual Writing*, `10.1111/j.1540-4781.2011.01206.x` | 作者、題名、年份（*MLJ* 95(3), 356–369）、DOI、巴斯克語／西語／英語三語寫作與整體多語語言庫主張完全相符 | **相符** |
| `OEW-R-06-S020` | 教育部 (2018), *全面啟動教育體系的雙語活化、培養臺灣走向世界的雙語人才*, `depart.moe.edu.tw/ed2100/...` | 教育部 2018-12-06 官方新聞稿、五大策略與「規範性政策文件、非效果證據」之定位完全相符 | **相符** |

*（另檢視 `S006` VanPatten 1996、`S007` Pienemann 1998、`S008` Jarvis & Pavlenko 2008，三筆專書書目正確，但 `S006`/`S008` URL 夾帶 Google 搜尋追蹤參數，見 Major M-5。）*

### 6. 證據誠實度、對齊與缺口
- **證據誠實度**：`verification_status` 全數如實標明 `abstract verified via web search (full text not read)`、`bibliographic+publisher description` 或 `bibliographic+secondary summary`，絕無將摘要冒充全文之情事。因果／相關／規範分界清楚，未將相關數據誤寫為因果，亦明確區分教師專業判斷與人類臨床轉介（學習障礙、焦慮症、石化判定、個資保護）。
- **虛構案例與倫理**：`05` 開頭醒目標註所有案例均為虛構、無真實學生個資；案例 A（`05:L11`）完整呈現「學習→實踐→回饋→反思→改善」且明示未宣稱真實成效。
- **對齊與缺口盲點**：`05` 評量規準未對齊 `03` 能力編號且漏 `C9`；`02` 與 `04` 單元入口次序相反；`08` 雖列出 8 項實質缺口與 7 項具工單編號之交接，但未檢視自身納入 `dqnotes.com` 與自身排除規則之矛盾，且 `08:L20` 對 M5 內容的描述與 `02` 實際文字不符。

---

## 三、Findings

### Critical
- **C-1｜3 筆奠基原典（`S003`、`S004`、`S016`）連向含 AI 生成條目之個人筆記站 `dqnotes.com`，違反工單紅線與自身排除條件**
  - 位置：`06-evidence-register.csv:L4,L5,L17`；對照工單 `L37`、`08-research-gaps.md:L9`
  - 說明：`S003`（Swain 1985）與 `S004`（Long 1996）連向 `tesol-bite.dqnotes.com`，`S016`（Dörnyei 2009）連向 `eltiverse.dqnotes.com`。經查 `dqnotes.com` 為個人數位筆記網站，其中 `tesol-bite.dqnotes.com` 明確係由個人建置之每日 **AI 生成或整理短條目（daily AI-generated or curated "bites"）** 知識圖。即使 CSV 誠實標註為 secondary summary，仍直接違反工單「不得以 AI 生成內容當來源」之硬性規範，亦與 `08:L9` 自訂之排除規則（「排除：無出處的教學部落格主張、AI 生成內容」）自相矛盾。
  - 修訂要求：移除所有 `dqnotes.com` 連結，改採正式出版社頁面、DOI（如 Dörnyei 2009 專書 DOI `https://doi.org/10.21832/9781847691293`）、學術資料庫書目紀錄（如 Academic Press / Elsevier、APA PsycInfo、WorldCat／Google Books 乾淨頁）或同行審查學術原典／綜述文章。

### Major
- **M-1｜Swain (1985) 與 Swain (1995) 文獻歸因錯置**
  - 位置：`01-research-report.md:L28`、`04-learning-path.md:L16`、`06-evidence-register.csv:L4`
  - 說明：`01:L28` 稱「Swain 主張輸出具有注意落差（noticing the gap）、假說檢驗（hypothesis testing）與後設語言反思（metalinguistic reflection）三功能……（S003）」，`04:L16` 亦將「被迫輸出三功能」繫於 `S003`。實查 `S003` 登記為 **Swain (1985)**，該章係從加拿大法語沉浸式觀察提出可理解輸出假說；系統化的「輸出三功能」實為 **Swain (1995)** *"Three functions of output in second language learning"*（in Cook & Seidlhofer, Eds., Oxford University Press）所提出，且 `06:L4` 的 `claims_supported` 並未記載三功能。
  - 修訂要求：補入 Swain (1995) 作為獨立來源（或明確區分 1985 提出輸出假說、1995 發展三功能，並以對應可核驗書目支持）。
- **M-2｜7 份 Markdown 幾乎全面使用簡碼 `SNNN`（234 處），違反統一來源 ID 命名規格**
  - 位置：`01-research-report.md`（69 處，僅 `L4` 有 1 處不完整全碼）、`02-knowledge-map.md`（32 處）、`03-competency-framework.md`（23 處）、`04-learning-path.md`（20 處）、`05-practice-and-assessment.md`（32 處）、`07-agent-knowledge.md`（46 處）、`08-research-gaps.md`（12 處）
  - 說明：`research/work-orders/README.md:L79` 規定統一採完整來源 ID（`OEW-R-06-S001`–`OEW-R-06-S020`），以利跨 21 門學科知識庫之全域檢索與可追溯性。全套 7 檔近 100% 使用簡碼 `SNNN`，與 `06-evidence-register.csv` 主鍵不符。
  - 修訂要求：將 7 份 Markdown 全部 234 處簡碼（含範圍寫法如 `S001–S008`）統一改為標準全碼 `OEW-R-06-SNNN`。
- **M-3｜`05-practice-and-assessment.md` 評量規準未依 `03` 聲明對齊 `C1–C9` 能力編號，且遺漏多語能力 `C9`**
  - 位置：`03-competency-framework.md:L58`；`05-practice-and-assessment.md:L41-L63`
  - 說明：`03:L58` 明載「學習路徑（04）與評量規準（05）以本框架編號對齊」，但 `05` 全文 **0 處出現 `C1–C9`**。§4 評量規準 6 個面向均未標註對應之 `C1–C9` 編號，且 `C9`（以多語整體觀規劃支持）在 §3 實踐任務與 §4 評量規準中皆未設對應指標，導致 `03↔05` 評量對齊斷鏈。
  - 修訂要求：於 `05` §3 任務與 §4 評量規準每一面向明確標註對應的 `C1–C9` 編號，並補入 `C9`（及確認 `C1–C9` 全覆蓋，或於 §4 清楚對應至任務／單元證據）。
- **M-4｜Q2 僅引用 2 筆來源且未明示不足 3 筆，違反跨研究概括規定**
  - 位置：`01-research-report.md:L36-L47`；對照工單 `L37`
  - 說明：工單明定「綜合至少 3 個來源方可作跨研究概括（若不足，明示）」。Q2（中介語與遷移）正文僅引用 `S001` 與 `S008` 兩筆來源即作教師判斷與跨語言遷移概括，正文未明示來源不足 3 筆，亦未於 `08` 列為 Q2 來源缺口。
  - 修訂要求：為 Q2 補入至少 1 筆可驗證之同行審查實證或統合分析來源（例如跨語言遷移或錯誤分析／中介語實證研究），或在正文與 `08` 明確標示來源不足 3 筆並限縮概括範圍。
- **M-5｜`S010` 以他篇 2018 綜述論文 URL 掛名 2007 原典書目，且 `S002`/`S006`/`S008` 連結不規範**
  - 位置：`06-evidence-register.csv:L3,L7,L9,L11`
  - 說明：`S010` 書目登記 Mackey & Goo (2007) OUP 書章，但 `doi_or_url` 卻指向 **Loewen & Sato (2018)** 的 *Language Teaching* 綜述論文（`10.1017/S0261444818000125`），造成原典書目與他篇文獻 URL 混配；`S002`（Krashen 1982）連向法國大學課程二手摘要頁而非原書公開檔或出版社頁面；`S006`、`S008` Google Books URL 夾帶臨時搜尋追蹤參數（`?sa=X&ved=...`）。
  - 修訂要求：`S010` 改連 OUP 原書書目頁／ISBN（或直接將 Loewen & Sato 2018 獨立登記為來源並誠實標註二手引述 Mackey & Goo 2007）；`S002` 改連原書公開典藏頁（如 Internet Archive）；清除 `S006`、`S008` 追蹤參數並優先採出版社正規書目頁。
- **M-6｜全套 20 筆來源最新為 2019 年，近五年（2021–2026）研究更新完全掛零**
  - 位置：`06-evidence-register.csv:L2-L21`；`08-research-gaps.md:L15`；對照工單 `L35`
  - 說明：工單 `L35` 明確要求「兼顧奠基研究及近五年更新」。目前 20 筆來源分布於 1972–2019 年，2020–2026 年為 **0 筆**（甚至台灣雙語政策亦停留在 2018 年新聞稿）。雖已於 `08:L15` 自承未系統檢索 2021 年後文獻，但全門學科零近五年來源明顯未達「兼顧近五年更新」之基本要求。
  - 修訂要求：在維持 12–20 筆上限或適度汰換調整下，補入至少 2–3 筆 2021–2026 年間具 DOI 之 SLA 同行審查統合分析／系統回顧（如近年糾錯回饋、互動、多語或台灣雙語教學實證／政策更新），並整合至 `01` 正文。

### Minor
- **m-1｜`S011` 跨檔表述強度微差與 `S009` 樣本數術語微誤**（`01:L58,L99`；`06:L10,L12`）：Lyster & Saito (2010) 實為 prompts 效果大於 recasts（`01:L99` 正確），但 `06:L12` 寫為較弱之 `prompts at least as effective as recasts`，宜統一；Norris & Ortega (2000) 係綜合 **49 篇獨特原始研究（49 unique primary studies）**，非「49 個樣本（49 samples）」。
- **m-2｜`02` 與 `04` 單元入口順序、先備依賴及 `S020` 涵蓋略有落差**（`02:L16,L21,L29,L53`；`04:L5-L20,L47,L61-L64`）：`02` 建議順序為 `M1 → M2`（M2 先備 M1），`04` 卻排成 `U1（中介語）→ U2（輸入輸出互動）` 且未說明差異理由；`02:L16` 指出 M5 證據判讀須先備 M3 測量意識，但 `04:L47` U6 前備僅列 U2（漏 U3）；`03:L54`（C9）納入 `S020`，但 `04` 全 7 單元未涵蓋 `S020`。
- **m-3｜`07-agent-knowledge.md:L54` 通用決策規則證據分類清單遺漏 `S013`**（`07:L54`）：清單列齊其餘 19 筆來源，獨漏 `S013`（Ellis 2005 心理計量測量研究），應補列。
- **m-4｜`08-research-gaps.md:L20` 跨檔事實描述與 `02` 不符**（`08:L20`；`02:L50-L56`）：`08:L20` 稱「工作記憶、語言性向（aptitude）、學習策略僅在 M5 提及」，但 `02` M5 並未出現該三構念（「工作記憶」僅見於 M1 跨學科欄位 `02:L22`）。
- **m-5｜`01-research-report.md` 存在 2 處簡體字且未完全兌現四場域「逐題標示」承諾**（`01:L12,L74,L114`）：`01:L74`、`L114` 誤植簡體「不等于」，應改為「不等於」；`01:L12` 宣稱四類場域適用強度將逐題標示，建議於 Q1–Q6 補上精簡的場域適用備註或調整 `L12` 表述。
- **m-6｜檢索策略偏向已知文獻定向查證且缺台灣本土 SLA 實證**（`08:L7-L8,L16`）：18 組英文搜尋式幾乎皆為特定作者＋年份查證，中文僅 1 組政策檢索；v1.1 宜補主題式系統檢索（含台灣課室 EFL／雙語實證研究）以強化實證廣度。

---

## 四、結論與優先修訂清單

**判定：`Needs-fix`。** 本工單在學科深度、證據分級紀律、實證數據精確度與專項成果設計上基礎良好，但因誤用含 AI 生成條目之個人筆記站 URL、文獻歸因錯置、全套簡碼未轉全碼、評量規準未對齊能力編號及缺少近五年更新，目前未達全項通過標準。建議依以下優先順序修訂後複驗：

1. **清除違規與錯配連結（C-1、M-5）**：移除 `06` 中 3 筆 `dqnotes.com` 連結（`S003`、`S004`、`S016`）與 `S010` 錯配之 2018 綜述 URL，全數替換為正式出版社書目頁／DOI（如 `10.21832/9781847691293`）或合法典藏連結，並清理 `S006`/`S008` 追蹤參數。
2. **修正 Swain (1985) vs (1995) 歸因錯置並補強 Q2 與近五年更新（M-1、M-4、M-6）**：釐清 Swain 1985／1995 歸屬；為 Q2 補齊第 3 筆來源（或明示來源不足）；補入至少 2–3 筆 2021–2026 年具 DOI 之 SLA 同行審查統合／回顧或台灣近年雙語政策／實證文獻。
3. **補齊 `05` 評量規準與 `03` 能力框架對齊（M-3）**：於 `05` §3–§4 逐項標註 `C1–C9` 對應並補入 `C9` 多語整體觀評量面向。
4. **全套來源 ID 統一為標準全碼（M-2）**：將 7 份 Markdown 共 234 處簡碼 `SNNN` 全面替換為 `OEW-R-06-SNNN`。
5. **清理細節與跨檔一致性（m-1 至 m-5）**：統一 `S011` 跨檔表述與 `S009`「49 篇研究」、對齊 `02↔04` 先備與 `S020` 涵蓋、於 `07:L54` 補列 `S013`、修正 `08:L20` 誤述與 `01` 兩處簡體「不等于」。
