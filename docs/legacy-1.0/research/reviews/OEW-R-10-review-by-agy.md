# OEW-R-10（語言測驗與評量）跨 AI 驗收審查報告（Cross-AI Acceptance Review）

- 工單：`research/work-orders/OEW-R-10-語言測驗與評量.md`
- 受審成果：`research/disciplines/OEW-R-10/`（8 檔）
- 作者：Muse；審查者：agy；審查日期：2026-12-12（台灣時間）
- 審查範圍：唯讀逐行檢核 + 程式 CSV／來源 ID 掃描 + 14 筆來源網路實證查核（未修改任何學科檔案）
- **判定（Verdict）：`Needs-fix`**

---

## 一、總評

本工單（語言測驗與評量）學理脈絡清晰、推論紀律嚴謹且文獻真實性高：網路抽查 14 筆來源（涵蓋 2026 年最新 LLM 語言評量系統性回顧與統合分析 `S020`、2026 年 3 月修訂之 ILTA《Code of Ethics》`S011`、台灣 LTTC GEPT–CEFR 對齊官方頁 `S019`、以及 Canale & Swain 1980、CEFR Companion Volume 2020、Harding et al. 2015、Fulcher et al. 2011、Farrokhi et al. 2012、Gebril & Plakans 2014、Plakans et al. 2019 等核心文獻）之作者、題名、年份、DOI 與關鍵統計數值（如 `S020` 52 篇研究、$k=3$ 人機相關 $r=0.66$、$k=14$ 形成性回饋 $g=0.42$；`S015` 480 篇 TOEFL 整合寫作；`S013` 188 篇伊朗英語主修生作文）皆與原出處相符，未見虛構文獻或過度宣稱。範圍界線嚴守「一般評量交 `OEW-R-14`」及「不將 CEFR 級別直接等同考試分數」，並如實揭露搜尋觸及 429 速率上限與台灣本土課堂實證缺口。

惟依工單「全項通過才標記 Done」標準，本批交付存在 **1 項 Critical 錯誤與 4 項 Major 缺失**，須定點修正後方可通過：
1. **Critical（CSV 結構損毀）**：`06-evidence-register.csv` 第 16 列（`OEW-R-10-S015`）之 `title` 欄位含兩個未加雙引號的逗號，導致標準 `csv.DictReader` 解析為 **12 欄**（規格為 10 欄），該筆 8 個欄位全面錯位並溢出。
2. **Major（簡碼濫用）**：全套 7 份 Markdown 檔共有 **186 處簡碼 `SNNN`**，僅 **2 處**使用完整標準 ID `OEW-R-10-SNNN`（`02`、`03`、`04`、`05`、`07`、`08` 六份檔案完整 ID 數均為 0）。
3. **Major（教師評量規準缺失與章節誤指）**：`05-practice-and-assessment.md` 第 4 節僅提供評量「學生口說」的專項示範量尺，**完全欠缺評量教師第 2 節實踐任務與對齊 `03` 能力架構（`C1–C9`）之教師評量規準**；另 `05:L34` 將品質檢查步驟誤指為「第 5 節」（實為第 3 節）。
4. **Major（非正式／第三方 URL 與核驗狀態不一致）**：`06` 中 `S007` 使用非加密 Internet Archive 節點網址、`S016` 使用 ResearchGate 網址（未用 Wiley 官方 DOI）、`S017` 使用區域鏡像 `cn.ets.org` 並截斷作者；`S008` `verification_status` 標 `abstract_and_excerpt_verified` 卻於 `limitations` 註明透過次級副本核對（與 `S005` 之 `secondary_` 標記標準不一）。
5. **Major（子題來源不足 3 筆未明示）**：`01` 多個子題（如成就測驗 0 來源、聽力／閱讀題型 0 來源、一致性指標 0 來源、形成性／診斷性／信度／量尺／評分者效應各僅 1 來源等）未達 ≥3 來源跨研究概括門檻，卻未於 `01` 正文顯式明示。

---

## 二、逐項檢核

### 1. 研究問題與範圍界線
- **Q1–Q6 回答度**：六大研究問題均於 `01-research-report.md` 逐題綜合，清楚區分理論主張（B）、實證研究（C）、規範指引（D）與系統性回顧（A），不把相關／預測證據（如 `S015`）誤讀為因果，亦明示評分與 CEFR 標準設定之限制。惟多個子題來源數低於 3 筆甚至為 0 筆（詳見 Major M-4），未依工單流程 4 於 `01` 正文對應段落明示「來源不足 3 筆，不作跨研究概括」。
- **範圍界線**：`01:L6,L42,L70-L72`、`02:L73`、`03:L40`、`04:L56-L57`、`05:L16-L17`、`07:L21-L24,L44`、`08:L22` 皆嚴守「一般評量素養交 `OEW-R-14`」與「不把架構級別直接等同特定考試分數」兩項邊界，無越界重寫相鄰學科。

### 2. 專項成果
- **`05-practice-and-assessment.md` 專項四要件（藍圖、題項樣例、口語／寫作規準、品質檢查步驟）**：
  - **語言測驗藍圖（`05:L38-L49`）**：以國中八年級「校園生活與請求」（45 分鐘、100 分）示範四技能藍圖，含主張、構念面向、TLU 情境、題型、題數／時間、配分、評分及明確取捨說明。
  - **題項樣例（`05:L51-L59`）**：提供聽、讀、說、寫四技能原創樣例與評分構念規則（如聽力不扣拼字分、閱讀容許抄錄原文、整合寫作禁整句抄錄），緊扣構念效度原則。
  - **口語規準（`05:L73-L82`）**：4 面向 × 4 級分析式口說量尺，具具體可觀察行為描述，附錨定校準、分面向回饋、口音不扣分原則與寫作改編說明。
  - **品質檢查步驟（`05:L61-L71`）**：完整列出主張對齊、內容／可及性審查、試測、題項分析、評分校準（≥20% 雙評）、公平性／DIF、反撥監測、報告與申覆、修訂日誌共 9 步驟。
  - **專項判定**：**專項主體架構齊備（有條件達標）**，但存在兩層待修問題——（1）與共通評量規格混淆：`05` 第 4 節僅有學生口說示範規準，遺漏評量教師實踐任務／`C1–C9` 的規準，且 `05:L34` 誤把品質檢查步驟指向「第 5 節」（見 Major M-2）；（2）藍圖與題項細部一致性瑕疵：藍圖缺 `C4`/`U3` 所要求的「認知層次分布」欄、45 分鐘課堂 8 分鐘完成全班口說配對×2 未說明施測物流、28 分與 16 分量尺換算未交代、聽力題型標記（資訊填空 vs 短答）與寫作面向數（3 面向 vs 4 面向）微幅不一、閱讀標準答案鍵與口說學生 B 角色卡未寫出（見 Minor m-1）。
- **`02-knowledge-map.md`**：8 模組（M1–M8）完整覆蓋 Q1–Q6，並以流程圖呈現概念學習進程與相依結構。**專項內容達標**（惟 M4、M6、M7 漏標跨學科連結且全檔使用簡碼，見 M-1、m-2）。

### 3. 8 檔規格合規表
| 檔案 | 行數 | 實測計數與關鍵檢核 | 合規狀態 |
|---|---:|---|---|
| `01-research-report.md` | 83 | 涵蓋定位、歷史、Q1–Q6、爭議、台灣與國際脈絡、可追溯結論；覆蓋全部 20 筆來源 | **部分合規**（多子題 <3 來源或 0 來源未於正文明示、`S008` 次級副本未揭露、混用簡碼 64 處） |
| `02-knowledge-map.md` | 74 | 8 模組（符 6–10）；每模組 4–6 核心概念（符 3–6）；具進程圖、先備、相依、常見迷思 | **部分合規**（28 處簡碼、0 完整 ID；M4／M6／M7 漏列跨學科連結） |
| `03-competency-framework.md` | 63 | 9 項能力（符 ≥6）：理解 C1–C3、應用 C4–C6、分析反思 C7–C9；每項具可觀察表現、實例與證據 | **部分合規**（25 處簡碼、0 完整 ID；與 `05` 欠缺教師端評量規準對接） |
| `04-learning-path.md` | 67 | 8 單元（U1 初心者→U8 進階）；每單元齊備 6 必填欄；完整覆蓋 M1–M8 與 C1–C9 | **部分合規**（21 處簡碼、0 完整 ID） |
| `05-practice-and-assessment.md` | 91 | 3 跨場域明示虛構案例（案例一具完整五階段循環且明示未實施）、1 實踐任務、專項藍圖／4 題項／9 步品檢／口說量尺、6 反思題 | **不合規（Major）**（缺教師實踐任務／C1–C9 評量規準、`L34` 誤指第 5 節、22 處簡碼、藍圖／題項細部瑕疵） |
| `06-evidence-register.csv` | 21 | 20 筆來源（符 12–20）、10 必填欄標頭正確、LF 換行 | **不合規（Critical）**（`L16` `S015` 書名未加引號致 `csv.DictReader` 解析為 12 欄並錯位；`S007`/`S016`/`S017` 非正式 URL；`S008` 狀態矛盾） |
| `07-agent-knowledge.md` | 48 | 概念關聯簡圖 + 6 教師提問（符 ≥5），每題具依據、追問、行動 + 6 項禁止自動判斷 | **部分合規**（20 處簡碼、0 完整 ID） |
| `08-research-gaps.md` | 35 | 含檢索日期（2026-12-12）、工具、關鍵字、納排、429 限制揭露、7 缺口、8 工單交接、4 更新主題 | **部分合規**（6 處簡碼、0 完整 ID；缺獨立著作權／授權總結段、中文關鍵字偏少） |

### 4. 來源 ID 可追溯性
程式掃描 7 份 Markdown 與 `06-evidence-register.csv`（註：`06` 掃描 ID 欄不受 `L16` 逗號錯位影響，但後 8 欄受影響）：
- 20 筆來源（`OEW-R-10-S001`–`OEW-R-10-S020`）全數被顯式引用，**未使用 ID = 0、未知 ID = 0、跨學科來源 ID = 0**。
- **格式嚴重未統一**：全套共僅 **2 處完整 `OEW-R-10-SNNN`**（皆位於 `01`：`L8` 與 `L17`），對比 **186 處簡碼 `SNNN`**，簡碼比例高達 **98.9%**，遍布所有 7 份 Markdown 檔：
  - `01-research-report.md`：完整 2 處、簡碼 64 處（含 3 處區間寫法 `OEW-R-10-S001–S020`、`S001–S003`、`S017–S019`）
  - `02-knowledge-map.md`：完整 0 處、簡碼 28 處
  - `03-competency-framework.md`：完整 0 處、簡碼 25 處
  - `04-learning-path.md`：完整 0 處、簡碼 21 處（含 2 處區間寫法 `S005–S007`、`S017–S019`）
  - `05-practice-and-assessment.md`：完整 0 處、簡碼 22 處
  - `07-agent-knowledge.md`：完整 0 處、簡碼 20 處
  - `08-research-gaps.md`：完整 0 處、簡碼 6 處（含 1 處區間寫法 `S001–S020`）

### 5. 引用抽查核驗表（網路實測 14 筆）
| source_id | 登錄書目與 DOI/URL | 網路實測核驗結果 | 判定 |
|---|---|---|---|
| `OEW-R-10-S001` | Canale & Swain (1980), *Theoretical bases of communicative approaches...*, `10.1093/applin/I.1.1` | 作者、題名、年份（*Applied Linguistics* 1(1), pp. 1–47）與 DOI 完全相符；區分 1980 三成分與 1983 增列言談能力準確 | **相符** |
| `OEW-R-10-S003` | Council of Europe (2020), *CEFR - Companion Volume*, `https://rm.coe.int/16809ea0d4` | 官方 PDF 連結有效，2020 年版新增 Pre-A1、中介、線上互動、複語／複文化與手語量尺皆完全相符 | **相符** |
| `OEW-R-10-S007` | Tsagari (2007), *Review of washback in language testing: How has been done? What more needs doing?*, `http://ia801303.us.archive.org/.../ERIC_ED497709.pdf` | 作者（Dina Tsagari）、年份（2007）與 ERIC `ED497709` 主旨相符；**惟 URL 為非加密 Archive 節點而非正式 ERIC 連結，且 ERIC 正式索引題名為 *What Has Been Done?*** | **內容相符；URL 與題名須修正** |
| `OEW-R-10-S008` | Harding, Alderson & Brunfaut (2015), *Diagnostic assessment of reading and listening...*, `10.1177/0265532214564505` | 作者、題名、年份（*Language Testing* 32(3), pp. 317–336）與 DOI 相符；**惟 `verification_status` 未標 `secondary` 與 `limitations` 矛盾** | **書目相符；狀態標記須修正** |
| `OEW-R-10-S011` | ILTA (2026), *ILTA Code of Ethics*, `https://www.iltaonline.com/page/CodeofEthics` | 經實測確認 ILTA 確於 **2026 年 3 月 6 日**核准修訂版（原版 2000 年通過），因應高利害與 AI 評量發展，網址與主張完全相符 | **相符** |
| `OEW-R-10-S012` | Fulcher, Davidson & Kemp (2011), *Effective rating scale development for speaking tests: Performance decision trees*, `https://eric.ed.gov/?id=EJ913916` | 作者、題名、年份（*Language Testing* 28(1), pp. 5–29）、ERIC 編號與表現資料導向／PDT 主張完全相符；可並列官方 DOI `10.1177/0265532209359514` | **相符（宜補 DOI）** |
| `OEW-R-10-S013` | Farrokhi, Esfandiari & Schaefer (2012), *A many-facet Rasch measurement of differential rater severity/leniency...*, JALT PDF | 作者、題名、年份（*JALT Journal* 34(1), pp. 23–45）、188 名伊朗英語主修生作文與自評／同儕／教師 MFRM 發現完全相符 | **相符** |
| `OEW-R-10-S014` | Gebril & Plakans (2014), *Assembling validity evidence for assessing academic writing: Rater reactions to integrated tasks*, `10.1016/j.asw.2014.03.002` | 作者、題名、年份（*Assessing Writing* 21, pp. 56–73）、DOI、2 名評分者放聲思考與訪談及低／高分段差異皆完全相符 | **相符** |
| `OEW-R-10-S015` | Plakans, Gebril & Bilki (2019), *Shaping a score: Complexity, accuracy, and fluency...*, `10.1177/0265532216669537` | 作者、題名、年份（*Language Testing* 36(2), pp. 161–179）、DOI、480 篇 TOEFL 整合寫作與流暢度預測最強皆完全相符；**惟 CSV 缺引號致欄位錯位損毀** | **內容相符；CSV 結構 Critical 損毀** |
| `OEW-R-10-S016` | Jiao & Chen (2014), *Differential item and testlet functioning*, ResearchGate URL | 作者（Hong Jiao & Ying-Fang Chen）與 *The Companion to Language Assessment* 章節內容相符；**惟 URL 用第三方 ResearchGate 而非官方 Wiley DOI `10.1002/9781118411360.wbcla043`，且正式章節名末有 *Analysis*** | **內容相符；URL 須改官方 DOI** |
| `OEW-R-10-S017` | Papageorgiou et al. (2015), *The association between TOEFL iBT test scores and the CEFR levels*, `cn.ets.org/.../RM-15-06.pdf` | 實為 ETS `RM-15-06`（Papageorgiou, Tannenbaum, Bridgeman & Cho, 2015），內容相符；**惟使用區域鏡像 `cn.ets.org` 且作者截斷為 `et al.`** | **內容相符；URL 與作者須修正** |
| `OEW-R-10-S018` | Green (2014), *Linking the Welsh for Adults Examinations to the CEFR*, `cbac.co.uk/...` | 作者（Anthony Green）、年份（May 2014）、WJEC-CBAC 官方網域與 Council of Europe 連結手冊／非等值主張完全相符 | **相符** |
| `OEW-R-10-S019` | LTTC (n.d.), *GEPT-CEFR Alignment*, `https://www.gept.org.tw/Eng/alignment.html` | 官方頁面與台灣教育部 2005 採 CEFR、LTTC 試辦連結、成績單加「+」號反映說寫能力較高及對照估計警語皆完全相符 | **相符** |
| `OEW-R-10-S020` | Alghamdi & Alghizzi (2026), *Conditional validity in LLM-mediated L2 assessment...*, `10.3389/frma.2026.1908592` | 作者（Latifah Hamdan Alghamdi & Talal Musaed Alghizzi）、題名、2026 年（*Frontiers in Research Metrics and Analytics*）、DOI、52 篇研究、$k=3$（$r=0.66$）、$k=14$（$g=0.42$）與條件性效度結論皆完全相符 | **相符** |

*（另全量掃描其餘 6 筆 `S002`、`S004`、`S005`、`S006`、`S009`、`S010` 之書目、DOI／ISBN／官方網址與 `verification_status`，均為正式書目紀錄且與 `limitations` 一致。）*

### 6. 證據誠實度、對齊與案例
- **證據誠實度**：整體誠信度高——`01:L8` 與 `08:L8` 明確揭露僅 `S020` 為開放取用全文核驗，其餘為摘要、官方頁面或節錄核驗；對 `S014`（僅 2 名評分者）、`S015`（相關非因果）、`S013`（單一伊朗脈絡）、`S020`（高異質性）皆加註外推限制。待改進處：`S008` 次級副本核對未反映於 `verification_status` 與 `01:L38`，且 `01` 多個來源不足 3 筆的子題未於正文顯式明示。
- **案例與倫理**：`05` 三個跨場域案例涵蓋學校、補習班、線上／成人四類場域，皆於開頭與文內明示虛構、無可識別學生個資；案例一完整展示「學習→實踐→回饋→反思→改善」並明示「虛構情境，未實施」，不宣稱真實成效；`07` 清楚區分教師專業判斷、工具建議與禁止自動判斷事項（含身心障礙調整、申覆與法律後果轉交合資格專業人員）。
- **對齊落差**：`03`（C1–C9）與 `04`（U1–U8）對齊良好，但 `05` 缺乏評量教師實踐任務與 `C1–C9` 的評量規準（將學生口說規準與教師任務評量規準混為一談），且 `05:L34` 章節編號誤植。

---

## 三、Findings

### Critical
- **C-1｜`06-evidence-register.csv` 第 16 列（`OEW-R-10-S015`）書名含未加雙引號逗號，導致 CSV 結構損毀、8 個欄位錯位**（`06:L16`）
  - 現行內容為 `OEW-R-10-S015,Shaping a score: Complexity, accuracy, and fluency in integrated writing performances,"Plakans, L.; Gebril, A.; Bilki, Z.",2019,...`，因 `title` 內含兩個未跳脫逗號，標準 `csv.DictReader` 解析出 **12 欄**（規格 10 欄），導致 `authors` 錯讀為 ` accuracy`、`year` 錯讀為 ` and fluency in integrated writing performances`、`doi_or_url` 錯讀為 `2019`、`verification_status` 錯讀為 DOI URL，且 `claims_supported` 與 `limitations` 溢出至未命名額外欄位。
  - **修訂要求**：將 `title` 以雙引號完整包覆為 `"Shaping a score: Complexity, accuracy, and fluency in integrated writing performances"`，並以 Python `csv.DictReader` 驗證全表 20 列均精確為 10 欄、零空值與零溢出。

### Major
- **M-1｜全套 7 份 Markdown 檔幾乎全面使用簡碼 `SNNN`（186 處），僅 2 處使用完整標準 ID `OEW-R-10-SNNN`**（`01`: 64、`02`: 28、`03`: 25、`04`: 21、`05`: 22、`07`: 20、`08`: 6；`02`–`05`、`07`–`08` 完整 ID 均為 0）
  - 應全數替換為標準完整 ID `OEW-R-10-SNNN`（區間寫法亦建議展開或完整標示為 `OEW-R-10-S001–OEW-R-10-S003`），確保跨學科知識庫之唯一可追溯性。
- **M-2｜`05-practice-and-assessment.md` 欠缺評量教師第 2 節實踐任務與 `C1–C9` 之評量規準，且 `05:L34` 內部章節參照錯誤**（`05:L26-L36,L73-L82`；`03:L7-L63`）
  - `05` 第 4 節《口說分析式量尺》屬專項示範之「學生口說評分量尺」，而非評量教師完成第 2 節實踐任務或驗收 `03` 能力架構（`C1–C9`）的評量規準；此外第 2 節僅標注對應 `C4–C7`，未說明 `C1–C3`、`C8–C9` 如何於評量規準中驗收。應新增一份具明確行為描述的「教師實踐任務與能力驗收評量規準」（對齊 `C1–C9` 或明確對照第 2 節產出與其他能力之驗收管道），與專項示範用「學生口說分析式量尺」清楚區分。
  - 同步修正 `05:L34`「`品質檢查紀錄（第 5 節清單逐項勾選與證據）`」為「**第 3 節**清單」。
- **M-3｜`06-evidence-register.csv` 多筆來源使用非正式／第三方／區域鏡像 URL，且 `S008` 核驗狀態與限制欄矛盾**（`06:L8,L9,L17,L18`；`01:L38`）
  - `S007`（Tsagari 2007）：改用正式 ERIC 網址 `https://eric.ed.gov/?id=ED497709` 取代非加密 `http://ia801303.us.archive.org/...`，並比對修正或註明 ERIC 正式索引題名 *What Has Been Done?*。
  - `S016`（Jiao & Chen 2014）：改用官方 Wiley DOI `https://doi.org/10.1002/9781118411360.wbcla043` 取代 ResearchGate 網址，補齊章節正式名稱 *Differential Item and Testlet Functioning Analysis*，將 ResearchGate 節錄出處留記於 `limitations`。
  - `S017`（Papageorgiou et al. 2015）：改用 ETS 全球官方連結 `https://www.ets.org/research/policy-research-reports/publication-report.html?id=rm-15-06` 取代區域鏡像 `cn.ets.org`，並補齊全部作者 `Papageorgiou, S.; Tannenbaum, R. J.; Bridgeman, B.; Cho, Y.`。
  - `S008`（Harding et al. 2015）：`limitations` 明載 `Abstract/excerpts via secondary copies`，`verification_status` 應與 `S005` 標準一致改標為 `secondary_abstract_and_excerpt_verified`，並於 `01:L38` 同步揭露為次級副本核對。
- **M-4｜`01-research-report.md` 多個子題來源不足 3 筆（含 0 筆）卻未於正文顯式明示**（`01:L37-L40,L47-L49,L54-L57,L62-L65`；工單流程 4）
  - 依工單流程 4，未達 3 筆來源不得作跨研究概括且須明示。現行 `01` 正文在 Q2（成就 0 筆、形成性／診斷性各 1 筆、能力 2 筆）、Q3（聽力／閱讀 0 筆、口說／寫作 2 筆、整合任務 2 筆）、Q4（信度 1 筆、公平性／反撥各 2 筆）、Q5（量尺／評分者效應／實務對策各 1 筆、一致性指標 0 筆）皆未於正文顯式標記「來源不足 3 筆，屬框架推論或單一研究說明，不作跨研究概括」。應於 `01` 對應段落補齊顯式明示（或補充已核驗來源）。

### Minor
- **m-1｜專項成果藍圖與題項樣例細部對齊待補強**（`05:L42-L59,L82`；`03:L28`；`04:L27`）
  - `05:L42` 藍圖表建議補「認知層次」欄以對齊 `C4`（`03:L28`）與 `U3`（`04:L27`）；「題數／時間」欄之 `10 分` 等建議改寫為 `10 分鐘` 避免與「配分」混淆；補註八年級 45 分鐘班級實施「口說配對×2（8 分鐘）」之施測方式（如同步分組錄音）以及口說 28 分與第 4 節 16 分量尺之換算方式。
  - `05:L53` 聽力樣例統一標記題型（資訊填空或短答）；`05:L55` 閱讀短答補附範例標準答案鍵；`05:L57` 口說樣例補附學生 B 角色卡範例；`05:L59` 寫作樣例之 3 評分面向與 `05:L82` 之 4 寫作量尺面向對齊一致。
- **m-2｜`02-knowledge-map.md` 部分模組未列跨學科連結**（`02:L39-L44,L54-L66`）
  - `M4`、`M6`、`M7` 漏列跨學科連結，建議對齊 `08:L22-L28` 補標（如 `M4` 連 `OEW-R-13`、`M6` 連 `OEW-R-19`／`OEW-R-20`、`M7` 連 `OEW-R-19`）。
- **m-3｜`01:L17` 引用 `OEW-R-10-S001` 未於正文同步標示核驗層級**（`01:L17`；`06:L2`）
  - 建議比照 `01:L18` 補註「書目與次級核驗」，維持行文揭露一致。
- **m-4｜`06` 部分書目可並列更正式持久識別碼**（`06:L3,L13`）
  - `S012`（Fulcher et al. 2011）建議並列期刊 DOI `https://doi.org/10.1177/0265532209359514`；`S002` 可選擇性補 OUP 官方書目連結。
- **m-5｜`08-research-gaps.md` 欠缺獨立著作權／授權原則段，且中文檢索關鍵字偏少**（`08:L6,L14`）
  - 雖無侵權轉載且 `05:L3`、`06` 多數列有註記，建議於 `08` 增設簡短授權原則說明，並為 `06` 漏註之 `S010`、`S011`、`S013`、`S017`、`S018`、`S019` 補齊授權提示；v1.1 建議增補台灣本土實證之中文檢索關鍵字（如全民英檢、TOCFL、台灣英語測驗反撥與評分者一致性）。
- **m-6｜`01` 正文未系統彙整四場域（學校／補習班／線上／成人）適用條件對照**（`01`；工單「任務角色與定位」）
  - 雖 `05` 案例已涵蓋四類場域，建議於 `01` 實務限制或結論增列簡短四場域適用條件對照表。

---

## 四、結論與優先修訂清單

**判定：`Needs-fix`。** 本工單在學理嚴謹度、文獻真實性、範圍紀律與專項示範構想上均具高水準，完成以下 5 項優先修訂即可進入複驗：
1. **【Critical】修正 `06-evidence-register.csv` 第 16 列（`OEW-R-10-S015`）書名引號**，並以 `csv.DictReader` 驗證全表 20 列皆精確 10 欄零溢出（C-1）。
2. **將 7 份 Markdown 共 186 處簡碼 `SNNN` 全面統一為 `OEW-R-10-SNNN`**（M-1）。
3. **於 `05-practice-and-assessment.md` 補建教師實踐任務／`C1–C9` 驗收評量規準**（與專項示範之「學生口說分析式量尺」區分），並修正 `05:L34` 誤指之「第 5 節」為「第 3 節」（M-2）。
4. **修正 `06` 之 `S007`、`S016`、`S017` URL／作者／書名，並將 `S008` 狀態改標 `secondary_abstract_and_excerpt_verified` 及同步於 `01:L38` 揭露**（M-3）。
5. **於 `01` 來源不足 3 筆（含 0 筆）之子題段落顯式明示不作跨研究概括**（M-4），並順修藍圖／題項細部一致性、`02` 跨學科連結、`01:L17` 揭露與 `08` 授權說明（m-1–m-6）。

---

## 修復紀錄（Fix Log，2026-12-12，Muse）

依本審查 Critical（C-1）與 Major（M-1–M-4）逐項修復；Minor（m-1–m-6）不在本輪範圍，未修，保留待後續處理。修正書目／URL 皆採審查報告網路實測給定之正式連結，未新增來源、未捏造核驗。

### Critical
- **C-1 已修**：`06-evidence-register.csv` `OEW-R-10-S015` 題名以雙引號完整包覆（`"Shaping a score: Complexity, accuracy, and fluency in integrated writing performances"`）。Python `csv.DictReader` 驗證：20 列均精確 10 欄、零空值、零溢出，`authors`／`year`／`doi_or_url`／`verification_status` 欄位歸位正確。

### Major
- **M-1 已修**：7 份 Markdown 共 186 處簡碼 `SNNN` 全數展開為完整 `OEW-R-10-SNNN`，區間寫法展開為 `OEW-R-10-S001–OEW-R-10-S020` 形式（`01`、`04`、`08` 共 6 處區間）。程式掃描：`01`–`05`、`07`、`08` 完整 ID 分別為 87／28／25／21／47／20／6 處（含本輪新增明示與教師規準之引用），簡碼殘留 0、未知 ID 0、20 筆來源全數被引用。
- **M-2 已修**：`05-practice-and-assessment.md` 新增第 5 節「教師實踐任務與能力驗收評量規準」，對齊 `03` C1–C9 逐項列驗收證據、達標行為描述與發展中／未達標落差示例，並明示與第 4 節學生口說示範量尺不可混用（第 4 節標題亦改標「專項示範規準（學生用）」）；第 2 節任務改明驗收管道（核心產出 C4–C7、主張陳述目的分類與推論鏈 C1–C3、新增產出 8 AI 使用邊界說明 C8、修訂日誌與下一步計畫 C9），反思順延為第 6 節；`05:L34`「第 5 節清單」誤指修正為「第 3 節清單」。判定規則（逐項判定、未達標補件重評、評量者校準、申覆）標明為建議門檻、在地調整須事前公布。
- **M-3 已修**：`06` `OEW-R-10-S007` 改正式 ERIC 連結 `https://eric.ed.gov/?id=ED497709`、題名修正為 *What has been done?*，`limitations` 留記節錄經 Internet Archive 副本核對；`OEW-R-10-S016` 改 Wiley 官方 DOI `https://doi.org/10.1002/9781118411360.wbcla043`、章節名補齊 *Differential item and testlet functioning analysis*，ResearchGate 節錄出處留記於 `limitations`；`OEW-R-10-S017` 改 ETS 全球官方連結（`ets.org` RM-15-06 紀錄頁）、作者補齊 Papageorgiou, S.; Tannenbaum, R. J.; Bridgeman, B.; Cho, Y.，區域鏡像節錄出處留記於 `limitations`；`OEW-R-10-S008` `verification_status` 改標 `secondary_abstract_and_excerpt_verified`，`01` Q2 表格與正文兩處同步揭露為「次級副本摘要／節錄核驗，未核對原刊全文」。
- **M-4 已修**：`01-research-report.md` Q2–Q5 各新增「來源數明示」段，逐子題列專屬來源筆數並明示「來源不足 3 筆，不作跨研究概括」——Q2（形成性 1、診斷性 1、成就 0、能力 2）、Q3（真實性 1、聽力／閱讀 0、口說／寫作 2、整合任務 2）、Q4（效度 2、信度 1、公平性 2、反撥 2、倫理 2）、Q5（量尺 1、評分者效應 1、一致性指標 0、實務對策 1）；報告開頭來源聲明同步註明此標示方式，0 筆子題（成就測驗、聽力／閱讀題型、一致性指標）明示屬框架推論／概念說明。

### 驗證
程式掃描：CSV 20 列 × 10 欄零空值零溢出；7 份 Markdown 簡碼殘留 0、未知 ID 0、未引用來源 0；`05` 章節 1–6 連續、C1–C9 全數出現、「第 5 節清單」誤指 0 處；`01`「不作跨研究概括」明示 5 處（開頭聲明＋Q2–Q5）。`06` 已無 `ia801303`／`cn.ets.org` 連結與 `et al.` 作者截斷（ResearchGate／區域鏡像僅保留於 `limitations` 作為節錄出處紀錄）。待 agy 複審確認是否通過；Minor m-1–m-6 未修。
