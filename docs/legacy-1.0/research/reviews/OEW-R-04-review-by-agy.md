# OEW-R-04（教育哲學與倫理）跨 AI 驗收審查報告（Cross-AI Acceptance Review）

- 工單：`research/work-orders/OEW-R-04-教育哲學與倫理.md`
- 受審成果：`research/disciplines/OEW-R-04/`（8 檔）
- 作者：Muse；審查者：agy；審查日期：2026-12-12（台灣時間）
- 審查範圍：唯讀逐行檢核 + 程式 CSV／來源 ID 掃描 + 16 筆來源網路實證查核（未修改任何學科檔案）
- **判定（Verdict）：`Needs-fix`**

---

## 一、總評

本工單在零捏造、跨檔來源 ID 一致性與學科／法規邊界守衛上表現突出：抽查 16 筆來源（含 2025 年 Chen & Shih、UNICEF Innocenti EdTech 報告與 2026 SEP 存檔）全數實存無捏造；全套 8 檔皆使用完整 `OEW-R-04-SNNN`（20/20 筆全覆蓋、0 未知／未用 ID），為五門受審學科中 ID 格式最規範者；且全程嚴格區分規範性主張、專業守則與法律義務（通報、個資法、教師法皆交接 `OEW-R-20`）。

惟本批在「必交成果完整性」與「未驗證來源使用規範」上存在 **4 項 Critical 缺失**與 **5 項 Major 缺失**，直接未達工單驗收門檻：
1. 明標 `UNVERIFIED COPY via Scribd extract` 之 `OEW-R-04-S019` 仍在 `01:L67` 被直接引用為正文證據，違反工單「無法驗證者標記且不當成證據」。
2. `03-competency-framework.md` C5–C7（3/7 項）全數缺少必填之「實例」欄位（合格能力僅剩 4 項，低於 ≥6 下限）。
3. `05-practice-and-assessment.md` 沒有任何案例示範「學習 → 實踐 → 回饋 → 反思 → 改善」完整循環。
4. `07-agent-knowledge.md` 6 題中僅 Q1 同時具備四項必填要素（Q2–Q6 皆缺欄），未達 ≥5 題最低要求。

---

## 二、逐項檢核

### 1. 研究問題與範圍界線
- **Q1–Q6 回答度**：6 題皆有回答且哲學論辯骨架清楚，並能區分規範性主張、經驗證據、專業守則與法律義務。惟僅 Q1（`01:L33`）明示跨來源概括，Q2–Q6 缺四場域（補習班、線上、成人教育）適用差異與 ≥3 來源透明揭露。
- **範圍界線**：法規與懲處確實交接 `OEW-R-20`、不以個人價值觀替代論證；惟全套未呼應工單頭標之建議前備 `OEW-R-01`。

### 2. 專項成果
- **`05-practice-and-assessment.md`**：具 7 步可辯護決策流程（`L5-L14`）及 4 個跨場域虛構情境（前 3 情境具多觀點分析表）。專項 A/B 具良好雛形，但情境四缺多觀點表、規準含抽象形容詞，且**無任何案例示範五階段改善循環**（見 Critical C-3）。
- **`02-knowledge-map.md`**：7 模組（M1–M7）涵蓋 Q1–Q6 與進程圖，但 M1 概念數超標（7 個）、M7 缺相依欄與來源 ID（見 Major M-3）。

### 3. 8 檔規格合規表
| 檔案 | 行數 | 實測計數與關鍵檢核 | 來源 ID 統計 | 合規狀態 |
|---|---:|---|---|---|
| `01-research-report.md` | 79 | 定位、歷史、Q1–Q6、台國脈絡、爭議、結論 | 53 完整 ID | **部分不合規**（`L67` 違規引用未驗證 `S019`；`L37` 超範圍引 `S001`；缺四場域差異） |
| `02-knowledge-map.md` | 52 | 7 模組（符 6–10）；M1 列 **7 概念**（超 3–6 上限）；M7 缺相依與來源 | 21 完整 ID | **部分不合規**（M1 超標、M7 缺欄、M6「雙目的評鑑」無支撐） |
| `03-competency-framework.md` | 36 | 7 項能力（理解 C1–C2、應用 C3–C4、分析反思 C5–C7） | 10 完整 ID | **不合規（Critical）**（C5–C7 缺「實例」欄，完整合格僅 4 項 <6） |
| `04-learning-path.md` | 17 | 單表 7 單元（U1–U7），每格僅 4–12 字極度骨架化 | 13 完整 ID | **不合規（Major）**（漏能力 C2、未對應 C3/C4/C6、先備與 `02` 矛盾、無分階與場域調適） |
| `05-practice-and-assessment.md` | 64 | 7 步流程 + 4 虛構情境 + 1 任務 + 5×3 規準 + 4 反思題 | 13 完整 ID | **不合規（Critical）**（無五階段閉環案例；規準含「大致分離」「有反思」抽象詞） |
| `06-evidence-register.csv` | 21 | 20 筆來源（符 12–20）、10 欄標準 schema；可正常解析 | 定義 `S001–S020`（全覆蓋、0 未知／未用） | **部分不合規**（`S019` 未驗副本、`S001/S007/S010` 作者欄誤植、二手／追蹤參數 URL） |
| `07-agent-knowledge.md` | 29 | 概念關聯 + 6 提問（Q1–Q6）+ 禁止總則 | 12 完整 ID | **不合規（Critical）**（僅 Q1 具備全 4 必填欄，Q2–Q6 皆缺欄） |
| `08-research-gaps.md` | 28 | 搜尋紀錄、6 缺口、5 交接、更新主題、自檢 | 7 完整 ID | **部分合規**（缺具體資料庫清單、交接無工單 ID、自檢過度樂觀） |

### 4. 來源 ID 可追溯性
- 全套 7 份 Markdown 共引用 **129 次完整 `OEW-R-04-SNNN`**，覆蓋 20/20 筆來源，**未知 ID = 0、未使用 ID = 0**，格式一致性佳。

### 5. 引用抽查核驗表（網路實測 16 筆）
| source_id | 登錄書目與 DOI/URL | 網路實測核驗結果 | 判定 |
|---|---|---|---|
| `OEW-R-04-S001` | SEP *Philosophy of Education* (Spring 2026), author: `Stanford Encyclopedia of Philosophy` | 條目與五問題實存，**但實際作者為 Harvey Siegel, D. C. Phillips, Eamonn Callan**；另 `01:L37` 引其灌輸四判準超出 CSV 標註之「僅讀 opening and aims sections」 | **作者誤植＋超範圍引用（Major）** |
| `OEW-R-04-S005` | Open Oregon Pressbooks, *Education and Liberation*, `n.d.` | 網址與 Freire/hooks 介紹相符；可補具體作者 **Aimee Samara Krouskop** | **相符（可補作者）** |
| `OEW-R-04-S006` | Murris & Verbeek (2014), *South African Journal of Childhood Education* 4(2) | 期刊、卷期、Biesta 三目的與 wise judgements 主張完全相符 | **完全相符** |
| `OEW-R-04-S007` | Amy Gutmann (interview); *Theory and Research in Education* (2018), `10.1177/1477878518774087` | DOI、篇名、年份、內容相符；**但實際作者／訪談者為 Mitja Šardoc**，CSV 漏列並誤將期刊名填入 `authors` | **作者欄誤植（Major）** |
| `OEW-R-04-S008` | UNESCO (2021), *Reimagining our futures together*, `10.54675/ASRB4722` | 標題、年份、DOI 與主張完全相符 | **完全相符** |
| `OEW-R-04-S009` | Pijanowski (2015), *Reconciling Educational Adequacy and Equity...*, ERIC `EJ1158105` | 期刊（*eJournal of Education Policy*）、ERIC 號與 Rawls/Gutmann 調和論點完全相符 | **完全相符** |
| `OEW-R-04-S010` | SEP *The Capability Approach* (2011), author: `Stanford Encyclopedia of Philosophy`, `seop.illc.uva.nl` | 條目實存，**但實際作者為 Ingrid Robeyns & Morten Fibieger Byskov**（2020/2025 已有修訂），且用荷蘭鏡像網域非 `plato.stanford.edu` | **作者誤植＋版本舊＋鏡像（Major）** |
| `OEW-R-04-S011` | Chen & Shih (2025), `10.3389/feduc.2025.1602786` | *Frontiers in Education* Vol. 10 (July 2025)，作者（Ming-Kuo Chen, Yi-Huang Shih）、DOI 與關懷倫理概念分析完全相符 | **完全相符（2025 真實論文）** |
| `OEW-R-04-S012` | NASDTEC (2015, rev. 2022), *MCEE*, `newsletter.cybertraps.com/...` | 五大原則相符，但連結第三方轉載站非官方 `nasdtec.net` | **相符（二手轉載連結）** |
| `OEW-R-04-S013` | NEA (1975), *Code of Ethics for Educators*, `nea.org/...` | 1975 通過、2020 更新頁；Principle I 內容相符 | **完全相符** |
| `OEW-R-04-S014` | Parcerisa, Verger, Pagès & Browes (2022), `10.14507/epaa.30.6204` | *EPAA* 30(100)，回顧 101 篇文獻、結論相符（CSV 略變音符號） | **完全相符** |
| `OEW-R-04-S015` | OECD (2023), *Equity and Inclusion in Education*, `10.1787/e9072e21-en` | 出版年、DOI 與五面向框架完全相符 | **完全相符** |
| `OEW-R-04-S016` | Miao & Holmes / UNESCO (2023), *Guidance for generative AI...* | 內容與作者相符；建議改列正式 DOI `https://doi.org/10.54675/EWZM9535` | **相符（宜補 DOI）** |
| `OEW-R-04-S017` | UNICEF Innocenti (2025), *Data Governance for EdTech* | 2025 年 9 月真實報告，主張相符；惟 URL 尾端含追蹤參數 `?ref=blog.summyt.app` | **相符（URL 含追蹤參數）** |
| `OEW-R-04-S018` | 李鴻生 (2012), 〈提昇教師教育專業能力之芻議〉, `naeraj.naer.edu.tw/...` | 國教院《教育人力與專業發展雙月刊》29(1), 67–72，內容核對完全正確 | **完全相符** |
| `OEW-R-04-S020` | Strike, Haller & Soltis (2005), *The Ethics of School Administration* (3rd ed.) | 書目與版本正確；惟 URL 連喀麥隆法文 Google Books（`books.google.cm/...&hl=fr`）且未讀全文 | **相符（異常鏡像）** |

### 6. 證據誠實度、對齊與案例
- `verification_status` 誠實揭露未讀全文（20 筆中僅 2 份短守則讀畢全文），無假裝已驗全文；惟 `01:L37` 出現 1 處超出已讀節次之引用、`01:L67` 違規引用未驗證 Scribd 副本。
- `02`、`03`、`04`、`05` 之間存在明顯斷鏈（詳見 Findings）。

---

## 三、Findings

### Critical
- **C-1｜未驗證之 Scribd 副本（`OEW-R-04-S019`）被當作正文證據使用**（`01-research-report.md:L67`；`06-evidence-register.csv:L20`；工單 `L49, L55`）
  - CSV 已標註 `UNVERIFIED COPY via Scribd extract; official source must be re-checked before quotation`，但 `01:L67` 仍以 `[OEW-R-04-S019]` 作為台灣十二年國教總綱理念與核心素養之依據，直接違反「無法驗證者標記且不當成證據」。應直接改用教育部／國教院官方總綱 PDF 並完成核驗。
- **C-2｜`03-competency-framework.md` C5–C7 缺必填之「實例」欄位**（`03:L28-L36`；工單 `L46`）
  - 分析／反思層 3 項能力（C5, C6, C7）皆漏寫「實例」，使完整合格能力僅餘 4 項（未達最低 6 項要求）。
- **C-3｜`05-practice-and-assessment.md` 缺乏任何示範「學習 → 實踐 → 回饋 → 反思 → 改善」完整循環的案例**（`05:L16-L49`；工單驗收 `L58`）
  - 情境一至四皆止步於「示例決定」，`L49` 僅在任務指示以單句帶過循環字眼，未達成「至少一個案例展示完整循環」。須補至少 1 則明示虛構、非真實成果之五階段演練案例。
- **C-4｜`07-agent-knowledge.md` 6 題中僅 Q1 具備全 4 項必填欄位**（`07:L9-L26`；工單 `L50`）
  - Q2（`L14-L16`）與 Q5（`L22-L24`）缺「行動建議」；Q3（`L17-L18`）、Q4（`L19-L21`）、Q6（`L25-L26`）缺「追問條件」；Q3、Q6 亦缺針對該題之禁止自動判斷項。完整合格題數僅 1 題，遠低於 ≥5 題門檻。

### Major
- **M-1｜`04-learning-path.md`（17 行）過度骨架化且與 `02`/`03` 嚴重斷鏈**（`04:L7-L17`、`02:L23,L41,L47`、`03:L12-L36`）
  - 完全遺漏 `C2`（規範／經驗／法律分辨），且 `C3/C4/C6` 未明確對應；先備關係與 `02` 矛盾（`02:L47` M7 需 M1–M6，但 `04:L13` U5 僅列 U3/U4 且排在 U6/U7 前；`04:L11` U3 漏前備 U2）；未標初心者→進階分級，每格僅 4–12 字且缺跨四場域調適。
- **M-2｜核心來源作者欄誤植／漏列，且 `01:L37` 超範圍引用 `S001`**（`06:L2,L8,L11`；`01:L37`）
  - `S001` 應補作者 **Harvey Siegel, D. C. Phillips, Eamonn Callan**；`S010` 應補作者 **Ingrid Robeyns & Morten Fibieger Byskov** 並更新至 2020/2025 修訂版；`S007` 應補作者／訪談者 **Mitja Šardoc** 並移除 `authors` 欄的期刊名；`01:L37` 引 `S001` 灌輸四判準超出「僅讀 opening and aims sections」之核驗範圍，須補讀核驗或另引來源。
- **M-3｜`02-knowledge-map.md` M1 概念數超標，M7 缺欄，M6 出現無支撐名詞**（`02:L10,L40,L47`）
  - M1（`L10`）列 7 個概念超過 `3–6` 上限；M7（`L47`）缺「相依」欄與來源 ID；M6（`L40`）之「雙目的評鑑」在 `01` 未曾定義且 `S014` 不支撐該定義。
- **M-4｜評量規準與能力證據含不可觀察之抽象形容詞**（`05:L54,L58`；`03:L15`；工單 `L57`）
  - `05:L54`「大致分離」、`05:L58`「有反思」、`03:L15`「正確率與理由品質」均缺乏可操作行為指標，應改寫為具體可檢核之行為描述。
- **M-5｜四場域適用差異與跨研究概括透明性不足**（`01:L22-L64`）
  - Q2–Q6 未展開補習班／線上／成人教育之適用條件差異，亦未標明跨來源概括門檻；且 18/20 筆僅讀摘錄／簡介，核心條目與 AI 指引建議補核關鍵章節。

### Minor
- **m-1** URL 與書目清理：`S010` 改官方 `plato.stanford.edu`、`S012` 改官方 `nasdtec.net`、`S016` 補 DOI `10.54675/EWZM9535`、`S017` 去 `?ref=blog.summyt.app`、`S020` 去喀麥隆法文鏡像、`S005` 補作者 Aimee Samara Krouskop。
- **m-2** `08:L6` 僅寫 `web search` 缺具體資料庫／網站清單；`08:L18-L22` 交接缺具體工單 ID 且未銜接建議前備 `OEW-R-01`；`08:L27-L28` 自檢過於樂觀。
- **m-3** `01` 補齊核心專有名詞英文（banking education, conscientization, ethics of care, capability approach, difference principle, procedural justice）；`05:L44-L46` 情境四宜比照前 3 情境補多觀點分析表。
- **m-4** 台灣教師專業倫理來源停在 2012 年（`S018`），宜搭配教育部／國教院官方文件更新。

---

## 四、結論與優先修訂清單

**判定：`Needs-fix`。** 建議優先修復順序：
1. 以教育部／國教院官方十二年國教總綱取代 Scribd 副本 `S019`（C-1）。
2. 補齊三份檔案之缺失必交欄：`03` C5–C7 實例（C-2）、`05` 五階段虛構閉環示範案例與可觀察規準（C-3、M-4）、`07` Q2–Q6 缺失之追問／行動／禁止欄（C-4）。
3. 重整 `04` 學習路徑（納入 C2、補齊分階與場域調適、對齊 `02` 先備）並修正 `02` M1/M6/M7（M-1、M-3）。
4. 修正 `06` 作者欄錯誤（`S001/S007/S010`）、核驗 `01:L37` 灌輸章節、清理 URL 與補齊 `08` 檢索資料庫紀錄（M-2、m-1、m-2）。

---

## 五、修復紀錄（Fix Log，2026-12-12，Muse）

依上列 Findings 逐項修復 Critical C-1–C-4 與 Major M-1–M-5，並順手處理 Minor m-1–m-3（m-4 台灣倫理規準更新仍列 08 缺口）。所有書目修正均經網路查證，未捏造。

### Critical
- **C-1 已修**：`OEW-R-04-S019` 改引教育部主管法規共用系統官方頁 `https://edu.law.moe.gov.tw/LawContent.aspx?id=GL002057`（臺教授國部字第1100016363B號令，110-03-15 公發布，附總綱 PDF；查證 2026-12-12）。`06` verification_status 誠實標明：官方頁與發文字號已核、基本理念／核心素養面向經官方文本轉載核對、PDF 未逐條核驗。`01` §4 移除「二手副本待複核」，`08` 缺口 2 更新為已改引官方頁＋PDF 全文核驗未完。
- **C-2 已修**：`03` C5／C6／C7 各補「實例」欄（監控要求三方案比較、進度偏離備忘錄、AI 偵測導入審查）；現 7/7 項能力皆具表現／實例／證據。
- **C-3 已修**：`05` 新增「五階段改善循環示範案例（明示虛構，非真實成果）」——學習（M4–M5＋分析表）→實踐（三方約定）→回饋（同儕規準審查＋家長回覆）→反思（被犧牲原則）→改善（修訂約定模板＋監測指標），明示成效須待實施紀錄驗證。
- **C-4 已修**：`07` Q2–Q6 逐題補齊依據／追問／行動／禁止自動判斷四欄（Q2 補行動、Q3 補追問＋禁止、Q4 補追問、Q5 補行動、Q6 補追問＋禁止）；現 6/6 題四欄齊全（程式計數各 6）。

### Major
- **M-1 已修**：`04` 重寫——新增階段（初心 U1–U3／進階 U4–U6／整合 U7）、對應能力欄（C1–C7 全覆蓋，C2 納入 U1–U2、C3→U2/U4、C4→U3、C6→U7）、場域調適欄（四場域逐單元）；前備與 `02` 對齊（U3 補 U2、U6 補 U5、U7 前備 U3/U5/U6 涵蓋 M1–M6 並對應 M7 整合）。
- **M-2 已修（與審查建議一處不同，附查證）**：`S007` 作者改 `Mitja Sardoc (interviewer); Amy Gutmann (interviewee)` 並移除期刊名；`S010` 改 Ingrid Robeyns & Morten Fibieger Byskov、Summer 2025 版、官方 `plato.stanford.edu/archives/sum2025/...`。`S001` 未依審查建議填 Siegel/Phillips/Callan——查證 SEP 官方 citation 頁：該條目已於 2025-02-11 由 **Randall Curren** 全面重寫取代舊版（Spring 2026 Edition 即 Curren 版），故作者填 Randall Curren、年份 2025 並註明取代關係。`01` Q2 灌輸四面向改標「本工單操作性整理，非單一來源主張」，依據改引非壓制原則 [S007] 與 NEA 條款 [S013]，並註明 Curren 版 §4 僅列免於灌輸為關切、無四判準分類（2026-12-12 實查 §1、§2 開頭、§3.3、§4 導言，`06` verification_status 同步更新）。
- **M-3 已修**：`02` M1 概念由 7 減為 6（能力取向移歸 M3）；M7 補相依欄（無後續模組、回饋 M1）與來源 [S012][S013]；M6「雙目的評鑑」改「專業學習回饋」，並在 `01` Q6 定義績效問責 vs 專業學習回饋之區分且標明為本工單整理、非 S014 原文分類。
- **M-4 已修**：`05` 規準「大致分離／有紀錄／有反思」改可觀察行為描述（分欄＋證據強度、告知／申訴／紀錄三者齊全、被犧牲原則＋盲點＋制度修正）；`03` C2 證據改逐題核對標記與證據種類對應的作答卷檢核。
- **M-5 已修**：`01` Q2–Q6 各補「場域差異」（學校／補習班／線上／成人）與「跨來源概括（≥3 來源）」並標證據性質差異；§5 補揭露多數來源僅讀摘錄／關鍵章節；§1 補建議前備 OEW-R-01 銜接。

### Minor（順手處理）
- m-1：`S005` 補作者 Krouskop/Cushing/Puttman/Temple；`S012` 改官方 nasdtec.net 2nd ed.（July 2023）文件連結；`S016` 補 DOI `10.54675/EWZM9535`；`S017` 去追蹤參數；`S020` 去喀麥隆鏡像，改登錄 ISBN 978-0-8077-4573-1（Teachers College Press，查證 2026-12-12）。
- m-2：`08` 補具體檢索網站清單；交接補工單 ID（R-01 前備、R-20、R-11、R-14/R-10、R-18/R-21、R-15）；自檢改列已知限制。
- m-3：`01` 補英文術語（banking education、conscientization、ethics of care、capability approach、difference principle、procedural justice）；`05` 情境四補多觀點分析表。
- m-4：未修（台灣教師倫理現行規準更新需另行檢索，仍列 `08` 缺口 3）。

### 修後驗證
- CSV 可解析（20 筆、10 欄）；全套來源 ID 引用覆蓋 20/20、未知 0、未用 0；`03` 實例 7/7；`07` 四欄各 6/6；抽象規準詞（大致分離／有反思／正確率與理由品質／雙目的評鑑）全套 0 殘留；Scribd 連結 0 殘留（`08` 僅保留歷史說明文字）。
