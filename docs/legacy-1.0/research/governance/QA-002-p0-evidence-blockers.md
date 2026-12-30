# QA-002 — P0 COURSE-11 Backward Design 草案試行：證據與阻斷驗證

- 日期：2026-12-12（Asia/Taipei）；工單：QA-002
- 範圍：`approved-for-draft-pilot` 32 項（OEW-CONT-0001–0032；OEW-U-0075–0082 ×
  lesson-content／case-and-answer-key／practice-task-and-reflection／
  accessible-alternative-format 各 8）
- 裁決依據：GOV-001.1（P0 草案試行核准、gate NEEDS REVIEW、`ready-for-writing`
  不存在）、GOV-001.3（阻斷分級保留、HOLD 僅背景揭露、needs-review 排除於
  正式主張與診斷目標）
- 逐項裁決：`research/governance/QA-002-p0-pilot-verdicts.csv`（32 列）
- **本報告不升級任何 gate、來源、概念、能力或單元狀態，不推送、不部署。**
  網路查核找到的全文僅記錄為「待 INT-001 複驗（作者≠審查者）」，
  不逕自改寫 Master-Source-Register／Claim-Evidence-Audit 的 decision。

## 結論先行

**有條件 GO（24 項）／NO-GO（8 項）。** 32 項在形式上未混入 6 個 blocked
單元、4 項 needs-review 能力、8 題 gap-blocking 的直接依賴；但「概念 active」
不等於「概念有正確來源支撐」——P0 核心概念的來源追溯存在系統性錯位
（模組層共用 source_ids、定義句錯置），且 Backward Design 本尊
（Wiggins & McTighe S010）與 Tyler／Taba／Stenhouse／Bruner 原典全為 HOLD。
因此 U-0076、U-0077、U-0079、U-0082 的 lesson-content 與 case-and-answer-key
（共 8 項）在修復追溯／補權威二手來源並經複驗前 **NO-GO**（不得以
「證據支撐的教材／答案鍵」名義製作）；其餘 24 項可作 draft-only 製作，
但全部附條件，且**無一項可宣稱通過 backlog acceptance**（acceptance 含
學科專家審查＋授權查核，尚未發生）。

| 單元 | 標題 | lesson | case | practice | accessible |
|---|---|---|---|---|---|
| OEW-U-0075 | 需求分析與情境分析 | GO-C | GO-C | GO-C | GO-C |
| OEW-U-0076 | 課程目標與能力架構 | **NO-GO** | **NO-GO** | GO-C | GO-C |
| OEW-U-0077 | 課程設計模式 | **NO-GO** | **NO-GO** | GO-C | GO-C |
| OEW-U-0078 | 內容選擇與範圍 | GO-C | GO-C | GO-C | GO-C |
| OEW-U-0079 | 序列與學習進程 | **NO-GO** | **NO-GO** | GO-C | GO-C |
| OEW-U-0080 | 對齊與銜接 | GO-C | GO-C | GO-C | GO-C |
| OEW-U-0081 | 課程實施與調適 | GO-C | GO-C | GO-C | GO-C |
| OEW-U-0082 | 課程評估與迭代 | **NO-GO** | **NO-GO** | GO-C | GO-C |

GO-C = GO-CONDITIONAL：僅 draft（v0.2-needs-review 標示）、原創合成、
HOLD 來源僅背景＋二手揭露、無因果／效果宣稱、合成案例明示、
實踐任務合成／去識別預設且主張上限 L2、WCAG 2.2 AA 僅為目標非符合宣稱。
practice／accessible 之 GO-C 不代表其所依附的 lesson 內容已核准；
若 lesson 為 NO-GO，該單元 practice 只能用合成情境與暫定判準，
accessible 只能先做格式骨架，不得把未核准正文包裝成完成品。

## 1. 依賴查核（32 項）

方法：backlog → Unit-Catalog（concept／excluded／competency／prerequisite）
→ Concept-Inventory（status／source_ids／definition）→
Claim-Evidence-Audit（decision）→ Competency-Register（status／dependencies）
→ Coverage-Matrix／Knowledge-Gap-Backlog 逐項比對。

### 1.1 形式隔離：通過

- **6 blocked 單元**（U-0067、U-0090、U-0091、U-0092、U-0120、U-0124）：
  與 U-0075–0082 無重疊，非其 prerequisite；32 項混入 0。
- **4 needs-review 能力**（OEW-C-0023／0045／0049／0063）：P0 能力為
  OEW-C-0038／0039／0040／0044（皆 provisional），正式欄混入 0。
  **但有軟相依**：OEW-C-0039 `dependencies: soft:OEW-C-0049;soft:OEW-C-0051;
  non-gating`——逆向設計 Stage 2「可接受證據」在概念上鄰接 C-0049
  （評量目的／構念／主張，needs-review）。軟相依非硬門檻，惟試行教材
  不得把 C-0049 的構念／主張框架寫成正式診斷目標；Stage 2 只能教
  「先定證據再排活動」的程序與暫定判準（見阻斷 B-P1-3）。
  OEW-C-0063 軟相依 OEW-C-0044（反向），不阻斷 P0，但 U-0081／0082
  不得順勢教差異化分組（C-0063 核心概念 background-only）。
- **8 gap-blocking**（INT003-G-001–008：OEW-R-05 Q2／Q4／Q6、OEW-R-06
  Q1／Q2、OEW-R-13 Q1／Q4／Q5）：無一屬 OEW-R-11，P0 直接依賴 0。
  **間接依賴存在**：accessible-format 8 項鄰接 OEW-R-13-Q5
  （無障礙與文化適切性，gap-blocking）與 OEW-R-17 差異化；
  practice 任務的教材適配判斷鄰接 OEW-R-13-Q1。格式製作本身
  （純文字、替代文字、字幕逐字稿）是工程規格、不需該研究主張，
  故 GO-C；但不得宣稱「無障礙設計已由研究證據驗證」。
- **87 HOLD**：全域 87／434；OEW-R-11 占 9／20（S001 Tyler、S002 Taba、
  S003 Bruner、S004 Stenhouse、S006 Webb、S008 Anderson & Krathwohl、
  S010 Wiggins & McTighe、S011 Duncan & Hmelo-Silver、S016 CAST UDL）。
  這 9 筆恰是 P0 的理論骨幹，詳 §2。
- **先備鏈**：COURSE-11 建議先修 COURSE-03（學習科學，可診斷豁免）；
  單元鏈 U-0075→0076→0077→0078→0079→0080→0081→0082 內部閉合，
  無 blocked 節點。COURSE-03 本身 provisional-needs-review，
  試行不得宣稱先備已驗證。
- **評量依賴**：OEW-A-0221–0244＋結業 OEW-A-0470 皆
  provisional-needs-review；判準未經真人試評（效度／信度／判讀負荷
  NOT TESTED），case 答案鍵只能是暫定判準＋不適用條件。

### 1.2 實質隔離：未通過（核心發現）

Concept-Inventory 的 `source_ids` 是**模組層共用清單**，不是逐概念來源；
`status=active` 主要由「非 HOLD 來源筆數」決定，不保證該來源支撐該概念。
P0 的 30 個 active 概念逐一核對後，至少以下錯位：

| 概念 | 登錄 source_ids | 問題 |
|---|---|---|
| K-0368 Tyler／K-0369 Taba／K-0370 Stenhouse／K-0371 逆向設計三階段 | S007 Biggs、S012 Priestley | 兩來源皆不支撐此四概念；真正原典 S001／S002／S004／S010 全 HOLD 且未登錄於概念列 |
| K-0365 素養與核心素養 | S013 OECD、S015 教育部總綱 | definition 欄實為「利害關係人」段落（錯置）；label_en 僅 `competency`，與臺灣「核心素養」不等同 |
| K-0367 程序原則與開放性成果 | S013、S015 | 內容出自 Stenhouse S004（HOLD），登錄來源不支撐 |
| K-0358 螺旋課程／K-0380 學習進程／K-0381 先備關係 | S005 Posner & Strike（＋R-08 兩筆） | S005 支撐的是被排除的 K-0379 五類排序原則；螺旋（Bruner S003）、學習進程（Duncan S011）原典 HOLD |
| K-0383 知識深度 DOK | S007、S009、S015、S020 | DOK 出自 Webb S006（HOLD，二手標籤）；登錄來源無一為 DOK 原典 |
| K-0391 課程即假設 | S017 Hou、S019 Stufflebeam | 出自 Stenhouse S004（HOLD），登錄來源不支撐 |
| K-0392 CIPP 四類證據 | S017、S019 | definition 欄實為 Adnan & Prihananto 段落（錯置）；S019 僅摘要層核驗 |
| K-0360／0362／0363、K-0376／0378、K-0382／0384／0385、K-0386–0390、K-0393–0395 | 模組共用 | 方向大致正確但為共用清單，逐概念 locator 不存在；K-0393 修訂紀錄／K-0395 組織學習定義僅一句口號式敘述 |

能力層同型問題：OEW-C-0039 概念含 K-0403 Mager／K-0405 雙軸／
K-0410 臺灣四原則與模式混搭，其 source_ids 亦為模組共用
（Mager 原典 OEW-R-12-S004 為 HOLD 背景）；OEW-C-0044 含
K-0423／K-0425（OEW-R-12），來源共用且含與概念無關的 S015 總綱。
U-0081 能力對應 basis 為 `supporting-design-assignment（無概念重疊，
課程設計指派，待審）`，是 8 單元中唯一非 concept-overlap 者。

**含義**：backlog acceptance「逐段回指 active 概念」即使照做，
也無法證明主張有來源支撐。試行製作前必須先修逐概念追溯
（B-P0-1），否則 PILOT-001 產物在 PILOT-002 驗收時必然被退。

### 1.3 排除概念造成的內容空洞

8 個 needs-review 概念被排除於正式目標／評量之外，但多為該單元的
承重概念：K-0359 需求落差、K-0361 情境約束（U-0075）；
K-0364 目的—目標—成果層級（U-0076）；K-0374 大概念、K-0375
聚焦—嚴謹—連貫、K-0377 不教清單（U-0078，僅剩 2 active）；
K-0379 五類排序原則（U-0079）；K-0389 實施條件（U-0081）。
依 GOV-001.3 不得以裁決升級；試行教材只能明示「此概念待審、
本單元不作正式主張」，並接受單元完整性受限——或先補定義＋複驗
（§2 顯示 K-0374／K-0375 已有 OECD 全文可作補證基礎）。
U-0077／0080／0082 無排除概念，但其 active 概念追溯問題見 §1.2。

### 1.4 覆蓋狀態（OEW-R-11 六題）

Q1 需求分析 covered-with-limits（HOLD 2/4）；**Q2 目標與能力架構
partial（HOLD 5/7）**；**Q3 設計模式與逆向設計 partial（HOLD 4/6）**；
Q4 內容／範圍／序列 covered-with-limits（HOLD 2/4）；
Q5 對齊銜接 covered-with-limits（HOLD 4/9）；
Q6 實施評估 covered-with-limits（HOLD 2/5）。
NO-GO 的四單元正對應 Q2／Q3（partial）與 Q4／Q6 中追溯最弱者。

## 2. 核心來源全文查核（2026-12-12 網路查核，誠實更新）

查核原則：只記錄實際讀到的層級；找到全文 ≠ 已複驗通過；
非官方重載 PDF 僅供查核閱讀，不連結、不轉載、不作授權依據。

| 來源 | 原 decision | QA-002 查核結果 | 對 P0 的可用範圍 |
|---|---|---|---|
| S014 OECD *Curriculum Overload* (2020) | CONDITIONAL（摘錄） | **官方全文 PDF 已定位並讀取目錄／執行摘要／關鍵訊息**：擴張、超載、big ideas、focus／rigour／coherence 三原則定義（Ch.4）皆在全文內；2023-02 修訂版。授權為 OECD Terms，非 CC | 支撐 K-0362／0363／0376，且為 K-0374／K-0375 補證基礎；待 INT-001 複驗後始可由 CONDITIONAL 升級；引用須原創摘要＋出處，不複製圖表 |
| S013 OECD Learning Compass 2030 背景文件 | CONDITIONAL | 未再取得全文逐段核對（維持原狀） | K-0366／K-0378 僅限已摘錄範圍；明示「非評量／課程框架」 |
| S015 教育部十二年國教總綱 | PASS（限已核驗範圍） | 官方頁與發文字號（臺教授國部字第1100016363B號，110-03-15 修正）維持；核心素養三大面向九大項目經查核一致；總綱 PDF 仍未逐條核驗 | 僅學校場域規範來源；不得外推補習／線上／成人場域的法規效力 |
| S010 Wiggins & McTighe *UbD* 2nd ed. | HOLD（二手／第一章節錄） | **原典全文仍未讀**。權威二手可得：同行審查書評（*CBE—Life Sciences Education* 2007, PMC 全文）與大學教學中心摘要，皆確認三階段（identify desired results／determine acceptable evidence／plan learning experiences） | 三階段程序可作「二手揭露的背景框架」；不得宣稱讀過原典、不得複製 UbD 模板／圖表／WHERETO 細節、不得宣稱效果。升級需購書／圖書館原典核驗或創作者裁決接受權威二手為支撐（見 B-P0-2） |
| S001 Tyler／S002 Taba／S004 Stenhouse／S003 Bruner | HOLD（二手書目） | 原典全文皆未讀；僅書目＋二手摘要維持 | 同上：背景＋二手揭露；模式比較表須標明二手來源 |
| S007 Biggs (1996) 建構對齊 | PASS-WITH-SCOPE（摘要） | 全文 PDF 已定位（大學站重載）並核對摘要主張：目標表現／教學活動／評量系統對齊，高等教育脈絡 | 支撐 K-0372（限摘要／已讀範圍）；外推至中小學／補習班須標脈絡差異；不連結重載 PDF |
| S009 Porter (2002) 對齊指數 | PASS-WITH-SCOPE（摘要） | 全文已定位（作者機構站）並核對：內容矩陣與對齊指數工具、效度主張限於測量工具 | 支撐 K-0384 測量概念；「對齊指數高＝教學品質高」不成立 |
| S006 Webb (1997)／DOK | HOLD | ERIC 紀錄維持；DOK 四層標籤仍僅二手 | K-0383 只能二手標籤教學，不得宣稱逐字出自專論 |
| S012 Priestley et al. (2015) 教師能動性 | PASS-WITH-SCOPE（摘要） | 作者機構典藏章節全文 PDF 已定位，摘要與生態取向主張一致（蘇格蘭／賽普勒斯研究） | 支撐 K-0373（限已讀範圍＋脈絡限定） |
| S018 Adnan & Prihananto (2022) | PASS-WITH-SCOPE（摘要） | 期刊官網摘要已複核：低忠實度、教材量／時間不匹配、培訓不足、國家考試壓力、被迫造假回報；能力因素不能完全排除 | 單一個案（印尼中學英語，2004／2006 課綱）；不得普遍化為因果定律 |
| S017 Hou & Gau (2018) 實施史觀 | PASS-WITH-SCOPE（摘要） | 未取得全文（維持摘要層） | K-0387／0388 限摘要主張；歷史分析非效應研究 |
| S019 Stufflebeam CIPP 章 | PASS-WITH-SCOPE（摘要） | 章節全文未讀（維持） | K-0392 僅概念層四類名稱與用途 |
| S020 Kreijkes & Greatorex (2024) | PASS-WITH-SCOPE（摘要） | **期刊全文已讀**（Wiley OA）：9 篇回顧全 critically low（AMSTAR 2），分科 vs 整合任一較優均無充分證據 | 支撐保守結論；不得反向宣稱整合課程有效 |
| S016 CAST UDL Guidelines 3.0 | HOLD（二手） | **CAST 官方頁已核**：3.0 於 2024-07-30 發布，目標 learner agency；© CAST，授權非 CC（圖形組織者不得複製） | accessible 格式可引用官方頁作背景；「UDL 有證據支持」為 CAST 自述，不得轉述為已驗證效果 |
| S005 Posner & Strike (1976) | PASS-WITH-SCOPE（摘要） | 維持摘要層 | 僅支撐 K-0379（needs-review 排除中），不支撐 U-0079 active 概念 |
| S011 Duncan & Hmelo-Silver (2009) | HOLD | 維持（專刊導言，非原始實證） | K-0380 學習進程無非 HOLD 原典支撐 |

全文核對率誠實邊界不變：QA-002 新增「全文已定位並讀取關鍵部分」
者為 S014、S020，及重載／典藏全文 S007、S009、S012；
其餘核心原典仍未讀。**任何升級須經 INT-001 複驗工單，
本報告不改 register。**

## 3. 因果／效果主張查核

P0 教材（含單元規格與 R-11 報告）中須管制的主張：

1. **「逆向設計提升成績／學習成效」**：無直接實證統合證據；
   R-11 08 已自承未取得。禁止宣稱；只能說是專家規劃框架，
   效果待驗證。網路上「organized approach creates higher achievement」
   類二手宣傳句不得引用為證據。
2. **「對齊提升成效」**：Porter 證據是測量工具效度，非介入效果；
   Kreijkes 全文結論為證據不足。禁止因果宣稱；可教「對齊是
   可檢視的一致性」。
3. **「課程擴張導致超載／刪減改善學習」**：OECD 為跨國政策分析
   與設計原則（focus／rigour／coherence 並用），非隨機對照效果；
   「時間固定、加內容即減深度」是條件式取捨敘述，須保留條件。
4. **「低忠實度主因是情境因素／設計定位教師為執行者必然導致
   形式主義與造假」**：Adnan 為單一個案教師觀點研究；
   K-0390 定義句「必然出現形式主義」為過強因果，試行教材須改
   為「可能／在此個案中」並保留能力因素不能排除。
5. **「學習進程／螺旋課程有效」**：原典 HOLD＋專刊導言，
   無效果主張資格；僅作組織方式介紹（且目前 NO-GO）。
6. **「UDL／無障礙格式提升學習」**：CAST 自述＋R-13-Q5
   gap-blocking；只能宣稱「提供替代格式以降低存取障礙」之
   設計意圖，WCAG 符合須實測。
7. **能力主張**：完成單元／通過案例檢核 ≠ L2 能力認證；
   無切截分數、無排名、無總分（既有規格已守，試行須續守）。

## 4. 法律／隱私／授權查核

1. **著作權**：Tyler／Taba／Stenhouse／Bruner／UbD／Anderson &
   Krathwohl 皆受著作權保護；試行教材須原創撰寫＋連結書目，
   不複製模板、圖表、量表、WHERETO 清單細節。OECD 文件受
   OECD Terms 管轄（非 CC BY）；CAST UDL © CAST（非 CC）；
   兩者圖形組織者／圖表不得複製進 CC BY 4.0 教材。
   OEW 原創內容 CC BY 4.0 原則（GOV-001.8）只涵蓋原創部分，
   逐項授權登錄仍為 acceptance 前置（GOV-002 未做）。
2. **課綱效力**：教育部總綱為學校場域規範；補習班／線上／成人
   場域引用時須明示「參照」而非「依法應」；版本須定期重查
   （現行 110 年修正版，查核日 2026-12-12）。
3. **個資／隱私**：COMP-003 Evidence-Privacy-Protocol 為
   NEEDS REVIEW 設計規格，未經法規審查、不構成法律意見。
   臺灣個資法下「去識別化」須達無從直接或間接識別特定個人
   （法務部函釋：組合資訊可回推者仍屬個人資料）；
   協議中 `n<5 只報整體` 是設計假設、**不是法定安全港**。
   practice 任務因此以合成案例為預設；真實產出僅收去識別版本、
   不收學生可識別資料、不輸入 AI 服務、同意／撤回／刪除流程
   NOT TESTED 前不得蒐集真實教師證據作正式判讀。
   未成年學習者資料不進入試行（維持協議 §4）。
4. **無障礙宣稱**：WCAG 2.2 為 W3C Recommendation
   （2023-10-05）；「目標 AA」與「符合 AA」不同，後者須逐項
   成功準則檢核後始得宣稱。低頻寬 ≤2MB、72 小時互評窗等
   為設計假設，須標明未校準。

## 5. 分級阻斷清單

分級定義（與試行優先級 P0 同名但不同義）：**P0**＝阻斷該試行項
以「證據支撐草案」製作；**P1**＝阻斷 acceptance／正式主張／發布；
**P2**＝品質與完整性；**P3**＝潤飾與一致性。處置依 GOV-001.3：
保留紀錄、不以裁決升級，升級需新證據＋審查。

### P0（製作前必須解，否則該項 NO-GO）

- **B-P0-1 逐概念來源追溯錯位**（§1.2 表）：K-0368–0371、K-0365、
  K-0367、K-0380、K-0383、K-0391、K-0392 等登錄來源不支撐概念、
  定義錯置。解法：逐概念重登 source_ids＋locator＋定義句，
  經 INT-001／INT-002 複驗；影響 U-0076／0077／0079／0082
  lesson＋case 共 8 項。
- **B-P0-2 核心原典 HOLD**：S010 UbD 與 S001／S002／S003／S004
  未讀原典。解法二選一並記錄裁決：(a) 取得原典（購書／圖書館）
  逐章核驗後複驗升級；或 (b) 創作者明示接受權威二手
  （同行審查書評／大學教學中心）為「二手支撐」並在教材逐處揭露，
  且不複製原典模板。此裁決未做前，U-0077 lesson／case 維持 NO-GO。

### P1（阻斷 acceptance／正式主張／發布，不阻斷 draft）

- **B-P1-1 專家審查與授權查核未做**：32 項 acceptance 全含此二項；
  draft 完成 ≠ acceptance 通過。GOV-002（授權／隱私／發布審查）未啟動。
- **B-P1-2 因果／效果證據缺席**（§3）：逆向設計、對齊、學習進程、
  UDL 皆無效果宣稱資格；教材若寫入效果句即退件。
- **B-P1-3 C-0049 軟相依**：Stage 2 證據設計鄰接 needs-review 能力；
  不得作正式診斷目標或構念主張。
- **B-P1-4 隱私協議未經法規審查、撤回 NOT TESTED**：真實證據蒐集
  與正式判讀阻斷；試行僅合成／去識別。
- **B-P1-5 評量判準未試評**：OEW-A-0221–0244／0470 效度、信度、
  判讀負荷 NOT TESTED；答案鍵僅暫定判準。
- **B-P1-6 排除概念空洞**（§1.3）：8 個 needs-review 概念使
  U-0075／0076／0078／0079／0081 完整性受限；補定義＋複驗前
  不得作正式目標。K-0374／K-0375 已有 OECD 全文補證基礎，
  建議優先複驗。

### P2（品質）

- **B-P2-1** U-0081 能力對應為設計指派（無概念重疊），待審；
  C-0039／C-0044 跨學科概念（K-0403／0405／0410／0423／0425）
  來源共用，須逐概念清理。
- **B-P2-2** 臺灣本土實證薄弱（補習／線上／成人場域無本地研究）；
  場域調適案例只能標設計假設。
- **B-P2-3** 時長（135–270 分鐘／單元、課程 26 小時）為 ±30%
  設計假設，未經試用校準。
- **B-P2-4** 術語英文名缺漏（K-0363／0368／0369／0370／0390／0395
  等 zh-only）與 label_en 誤導（K-0365 `competency`）；
  不得自創，逐批確認。
- **B-P2-5** accessible 間接依賴 R-13-Q5 gap-blocking 與
  R-17 差異化（C-0063 needs-review）；格式可做、效果不可宣稱。

### P3（潤飾）

- **B-P3-1** 單元規格模板骨架重複（專家逐項改寫未做）；
  PILOT-001 撰寫時須去模板化，避免 8 單元同構。
- **B-P3-2** K-0393／K-0395 定義口號化、K-0360 label_en 僅
  `stakeholders` 未涵「衝突的成功定義」；定義補寫時一併修。

## 6. 建議下一步（依序）

1. 創作者裁決 B-P0-2（原典核驗 vs 權威二手支撐＋揭露）。
2. 追溯修復工單：逐概念 source_ids／locator／定義（P0 的 30 active
   ＋8 excluded），INT-001 複驗 S014／S020／S007／S009／S012
   全文查核結果與 K-0374／K-0375 補證；作者≠審查者。
3. 上述完成後 PILOT-001 先做 GO-C 的 24 項中之 lesson
   （U-0075／0078／0080／0081），NO-GO 8 項待解鎖後再排；
   或創作者明示接受「二手揭露版草案」先行並記錄。
4. PILOT-002 由不同 AI 驗收；GOV-002 授權／隱私／發布審查
   在任何正式發布／推薦前完成。
5. Gate 維持 NEEDS REVIEW；不推送、不部署 research。

## 查核來源（網路，2026-12-12）

- OECD (2020) *Curriculum Overload: A Way Forward* 官方全文 PDF
  與 full-report 頁（doi:10.1787/3081ceca-en）。
- CAST UDL Guidelines 官方頁（udlguidelines.cast.org，3.0 於
  2024-07-30 發布）。
- Adnan & Prihananto (2022) 期刊官網摘要（doi:10.17509/ijal.v12i1.46434）。
- Kreijkes & Greatorex (2024) *Review of Education* 全文
  （doi:10.1002/rev3.3465）。
- UbD 同行審查書評 *CBE—Life Sciences Education* 2007（PMC 全文）；
  University of Florida IFAS UbD 摘要頁。
- Biggs (1996) 全文 PDF（大學站重載，僅查核）；Porter (2002)
  全文（作者機構站）；Priestley et al. (2015) 章節典藏 PDF
  （University of Stirling dspace）。
- 教育部主管法規共用系統總綱頁（GL002057）與核心素養
  三大面向九大項目查核；法務部個資去識別化函釋
  （法律字第10303513040號）；WCAG 2.2 W3C Recommendation
  （2023-10-05）。
