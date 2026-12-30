# Master Teacher Competency Framework（教師專業能力總架構・整合版）

- 版本：v0.2-needs-review（2026-12-12，Asia/Taipei）（2026-12-12 依 agy 跨 AI 審查 `research/reviews/COMP-001-005-review-by-agy.md` 修訂，見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；狀態維持 NEEDS REVIEW、gate 未 PASS）；工單 COMP-005
- 狀態：**NEEDS REVIEW — Phase 3 gate 未 PASS**（見 Competency-QA-Report.md）。本文件整合 COMP-001～004 與 INT-007，不新增能力、不重編 ID、不升級任何前置狀態。
- 定位：形成性專業成長架構，**不等同官方教師資格／證照／法律資格，不排名、不算單一總分／總級、不作認證結論**；與任何外部框架級別無對等宣稱。

## 1. 輸入版本（sha256 前 12 碼）

| 輸入 | 指紋 |
|---|---|
| `competency/COMP-001/Teacher-Competency-Framework.md` | `6f2afa8d903d` |
| `competency/COMP-001/Competency-Register.csv` | `191f68824e72` |
| `competency/COMP-001/Competency-Crosswalk.csv` | `c5e05e4c989b` |
| `competency/COMP-002/Competency-Level-Model.md` | `925127d667e3` |
| `competency/COMP-002/Competency-Level-Descriptors.csv` | `7658ab4423e6` |
| `competency/COMP-003/Assessment-Rubrics.md` | `d9838a1a9f2e` |
| `competency/COMP-003/Competency-Evidence-Matrix.csv` | `acb30253888d` |
| `competency/COMP-003/Evidence-Privacy-Protocol.md` | `a917cd7c2377` |
| `competency/COMP-004/Competency-Diagnostic-Spec.md` | `4959514c9366` |
| `competency/COMP-004/Diagnostic-Decision-Table.csv` | `08614665346d` |
| `competency/COMP-004/Growth-Record-Schema.md` | `30f41c2f1bbb` |
| `integration/INT-007/Knowledge-Nodes.csv` | `5f44bae32859` |
| `integration/INT-007/Knowledge-Release-Manifest.md` | `9598dcffee47` |

前置狀態：COMP-001～004 與 INT-007 全數 NEEDS REVIEW；INT-007 Phase 2 gate 未 PASS，排除範圍六項全數適用（background-only 25、needs-review 181 概念、HOLD 主張 87、gap-blocking 8 題、provisional 關係、未確認英文術語）。

## 2. 架構總覽

12 能力領域（CD01–CD12）、78 項能力（OEW-C-0001–0078）：通用 51／語言專精 20／情境專屬 7；status：provisional 74／needs-review 4（OEW-C-0023 調整輸入輸出互動、OEW-C-0045 評估選擇改作教材、OEW-C-0049 界定評量構念、OEW-C-0063 差異化彈性分組——核心概念被 INT-007 排除，僅作待驗證假設，不得作正式診斷或核心主張）。每項能力錨定 2–8 個 active concept_id（共 313 引用、305 個不重複概念）與 subject_ids，逐項見 §3 與 Competency-Traceability.csv。原 21 學科 175 項＋既有 D01–D15 45 項全數經 COMP-001 Crosswalk 映射（220 列），無憑空新增項。相依關係為設計假設（COMP-001 §3），非硬性先修門檻；登錄表 dependencies 欄已結構化為 `soft:OEW-C-xxxx;non-gating`／`none;non-gating`（代表性入口 ID，非窮舉相依圖，缺陷 D-05 殘留）。

## 3. 能力清單（整合登錄）

### CD01 教育目的、公平與倫理（6 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0001 | 辨識教育目的與制度脈絡 | 通用 | provisional | OEW-K-0001;OEW-K-0003;OEW-K-0009;OEW-K-0011;OEW-K-0040 | 學校;補習班;線上;成人教育 |
| OEW-C-0002 | 明示隱含規則並設計公平參與 | 通用 | provisional | OEW-K-0019;OEW-K-0022;OEW-K-0036;OEW-K-0038 | 學校;補習班;線上;成人教育 |
| OEW-C-0003 | 運用學習者知識資金與文化資源 | 通用 | provisional | OEW-K-0016;OEW-K-0031;OEW-K-0034 | 學校;補習班;線上;成人教育 |
| OEW-C-0004 | 判讀分布、不均機制與證據強度 | 通用 | provisional | OEW-K-0015;OEW-K-0016;OEW-K-0037 | 學校;補習班;線上;成人教育 |
| OEW-C-0005 | 處理倫理兩難並辯護專業抉擇 | 通用 | provisional | OEW-K-0118;OEW-K-0140;OEW-K-0148;OEW-K-0152 | 學校;補習班;線上;成人教育 |
| OEW-C-0006 | 設計權威邊界與公平分配 | 通用 | provisional | OEW-K-0123;OEW-K-0130;OEW-K-0135;OEW-K-0136;OEW-K-0137 | 學校;補習班;線上;成人教育 |

### CD02 學習者理解、動機與學習科學（9 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0007 | 判讀發展、個別差異與學習理論透鏡 | 通用 | provisional | OEW-K-0041;OEW-K-0043;OEW-K-0044;OEW-K-0046 | 學校;補習班;線上;成人教育 |
| OEW-C-0008 | 動機分診與自主支持 | 通用 | provisional | OEW-K-0050;OEW-K-0051;OEW-K-0060;OEW-K-0061;OEW-K-0063 | 學校;補習班;線上;成人教育 |
| OEW-C-0009 | 設計精熟經驗、校準難度並維護心理安全 | 通用 | provisional | OEW-K-0062;OEW-K-0071;OEW-K-0072;OEW-K-0073 | 學校;補習班;線上;成人教育 |
| OEW-C-0010 | 教導自我調節策略 | 通用 | provisional | OEW-K-0067;OEW-K-0069;OEW-K-0078 | 學校;補習班;線上;成人教育 |
| OEW-C-0011 | 設計負荷管理教學序列 | 通用 | provisional | OEW-K-0081;OEW-K-0084;OEW-K-0085;OEW-K-0090;OEW-K-0091 | 學校;補習班;線上;成人教育 |
| OEW-C-0012 | 安排提取、間隔與交錯練習 | 通用 | provisional | OEW-K-0092;OEW-K-0093;OEW-K-0094;OEW-K-0096;OEW-K-0116 | 學校;補習班;線上;成人教育 |
| OEW-C-0013 | 設計共同建構協作活動 | 通用 | provisional | OEW-K-0105;OEW-K-0106;OEW-K-0107 | 學校;補習班;線上;成人教育 |
| OEW-C-0014 | 界定遷移主張並測量保持與遷移 | 通用 | provisional | OEW-K-0098;OEW-K-0099;OEW-K-0111;OEW-K-0112 | 學校;補習班;線上;成人教育 |
| OEW-C-0015 | 辨識證據邊界、迷思宣稱與轉介時機 | 通用 | provisional | OEW-K-0065;OEW-K-0080;OEW-K-0108;OEW-K-0110 | 學校;補習班;線上;成人教育 |

### CD03 語言知識與語言習得（9 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0016 | 說明聲音系統與可理解性判準 | 語言專精 | provisional | OEW-K-0157;OEW-K-0158;OEW-K-0160;OEW-K-0192 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0017 | 說明構詞、句法、語意與語用分工 | 語言專精 | provisional | OEW-K-0161;OEW-K-0162;OEW-K-0169;OEW-K-0172;OEW-K-0173;OEW-K-0177 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0018 | 依目標語域排序教學優先級並查證用法 | 語言專精 | provisional | OEW-K-0175;OEW-K-0184;OEW-K-0185;OEW-K-0186;OEW-K-0188 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0019 | 設計形式—意義—使用整合練習 | 語言專精 | provisional | OEW-K-0172;OEW-K-0173;OEW-K-0182;OEW-K-0183 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0020 | 分析學習者錯誤並區分評判準 | 語言專精 | provisional | OEW-K-0190;OEW-K-0191;OEW-K-0194;OEW-K-0195;OEW-K-0197 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0021 | 以中介語與發展證據解釋學習者語言 | 語言專精 | provisional | OEW-K-0199;OEW-K-0207;OEW-K-0208;OEW-K-0217;OEW-K-0221 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0022 | 區分顯性／隱性知識與測量落差 | 語言專精 | provisional | OEW-K-0212;OEW-K-0220 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0023 | 調整輸入、輸出、互動比例並促進注意 | 語言專精 | needs-review | OEW-K-0203;OEW-K-0211;OEW-K-0215;OEW-K-0216 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0024 | 以多語整體觀規劃語言庫支持 | 語言專精 | provisional | OEW-K-0227;OEW-K-0253;OEW-K-0255 | 學校英語;補習班英語;線上英語;成人英語;雙語情境 |

### CD04 課堂語言與互動（4 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0025 | 下達指令、示範、解釋與改述 | 語言專精 | provisional | OEW-K-0298;OEW-K-0306;OEW-K-0309;OEW-K-0311;OEW-K-0312 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0026 | 提問、等待與追問 | 語言專精 | provisional | OEW-K-0307;OEW-K-0308;OEW-K-0310 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0027 | 選擇糾錯回饋類型、時機與語言 | 語言專精 | provisional | OEW-K-0228;OEW-K-0229;OEW-K-0230;OEW-K-0257;OEW-K-0316 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0028 | 調整語音清晰度、語域與多語使用並自我評估 | 情境專屬 | provisional | OEW-K-0294;OEW-K-0317;OEW-K-0318;OEW-K-0320;OEW-K-0323 | 實體英語課;線上英語課 |

### CD05 語言教學法與技能教學（9 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0029 | 辨析教學法假設並依場域組合迭代 | 語言專精 | provisional | OEW-K-0234;OEW-K-0259;OEW-K-0260;OEW-K-0261 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0030 | 設計真實溝通互動活動 | 語言專精 | provisional | OEW-K-0239;OEW-K-0241;OEW-K-0242 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0031 | 規劃任務型與內容整合教學流程 | 情境專屬 | provisional | OEW-K-0243;OEW-K-0245;OEW-K-0246;OEW-K-0247 | 學校英語;雙語／CLIL;補習班英語 |
| OEW-C-0032 | 在溝通脈絡嵌入形式聚焦 | 語言專精 | provisional | OEW-K-0248;OEW-K-0250;OEW-K-0251 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0033 | 運用多模態與跨語資源支持學習 | 語言專精 | provisional | OEW-K-0252;OEW-K-0254;OEW-K-0263 | 學校英語;補習班英語;線上英語;成人英語;雙語情境 |
| OEW-C-0034 | 校準程度難度並累積學科教學知識 | 語言專精 | provisional | OEW-K-0264;OEW-K-0265;OEW-K-0290;OEW-K-0292;OEW-K-0293 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0035 | 設計接收技能教學 | 語言專精 | provisional | OEW-K-0268;OEW-K-0270;OEW-K-0272;OEW-K-0288 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0036 | 設計產出技能教學 | 語言專精 | provisional | OEW-K-0273;OEW-K-0274;OEW-K-0275;OEW-K-0276 | 學校英語;補習班英語;線上英語;成人英語 |
| OEW-C-0037 | 設計整合與跨文化中介任務 | 語言專精 | provisional | OEW-K-0280;OEW-K-0281;OEW-K-0282;OEW-K-0286 | 學校英語;補習班英語;線上英語;成人英語 |

### CD06 課程與教學設計（7 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0038 | 執行需求情境分析並辨課程層級模式 | 通用 | provisional | OEW-K-0360;OEW-K-0362;OEW-K-0368;OEW-K-0370 | 學校;補習班;線上;成人教育 |
| OEW-C-0039 | 以逆向設計規劃目標、證據與學習經驗 | 通用 | provisional | OEW-K-0365;OEW-K-0371;OEW-K-0372;OEW-K-0403;OEW-K-0405;OEW-K-0410 | 學校;補習班;線上;成人教育 |
| OEW-C-0040 | 決定範圍序列並製作對齊銜接圖 | 通用 | provisional | OEW-K-0376;OEW-K-0380;OEW-K-0384;OEW-K-0385 | 學校;補習班;線上;成人教育 |
| OEW-C-0041 | 分析學習任務與起點瓶頸 | 通用 | provisional | OEW-K-0398;OEW-K-0399;OEW-K-0400;OEW-K-0402 | 學校;補習班;線上;成人教育 |
| OEW-C-0042 | 設計示範、鷹架與漸隱 | 通用 | provisional | OEW-K-0396;OEW-K-0416;OEW-K-0417;OEW-K-0418;OEW-K-0419 | 學校;補習班;線上;成人教育 |
| OEW-C-0043 | 選用教學模式並守護活動順序與認知需求 | 通用 | provisional | OEW-K-0407;OEW-K-0408;OEW-K-0409;OEW-K-0411;OEW-K-0415 | 學校;補習班;線上;成人教育 |
| OEW-C-0044 | 形成性檢核、即時調適與證據迭代 | 通用 | provisional | OEW-K-0391;OEW-K-0393;OEW-K-0423;OEW-K-0425 | 學校;補習班;線上;成人教育 |

### CD07 教材與資源（4 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0045 | 評估、選擇與改作教材 | 通用 | needs-review | OEW-K-0427;OEW-K-0440;OEW-K-0441 | 學校;補習班;線上;成人教育 |
| OEW-C-0046 | 設計教材難度、多媒體與練習回饋結構 | 通用 | provisional | OEW-K-0442;OEW-K-0443;OEW-K-0444;OEW-K-0447 | 學校;補習班;線上;成人教育 |
| OEW-C-0047 | 執行無障礙、文化適切與授權修訂 | 通用 | provisional | OEW-K-0448;OEW-K-0449;OEW-K-0452;OEW-K-0455 | 學校;補習班;線上;成人教育 |
| OEW-C-0048 | 以試用證據評估修訂教材並反思偏見 | 通用 | provisional | OEW-K-0451;OEW-K-0454 | 學校;補習班;線上;成人教育 |

### CD08 評量、測驗與回饋（7 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0049 | 界定評量目的、構念與主張 | 通用 | needs-review | OEW-K-0342;OEW-K-0456;OEW-K-0457;OEW-K-0464;OEW-K-0465;OEW-K-0467;OEW-K-0492;OEW-K-0493 | 學校;補習班;線上;成人教育 |
| OEW-C-0050 | 審查效度、信度、公平性與反撥 | 通用 | provisional | OEW-K-0348;OEW-K-0351;OEW-K-0489;OEW-K-0490;OEW-K-0491 | 學校;補習班;線上;成人教育 |
| OEW-C-0051 | 設計評量藍圖、題項與表現任務 | 通用 | provisional | OEW-K-0330;OEW-K-0459;OEW-K-0471;OEW-K-0476 | 學校;補習班;線上;成人教育 |
| OEW-C-0052 | 建立並使用評分規準與量尺 | 通用 | provisional | OEW-K-0350;OEW-K-0462;OEW-K-0481;OEW-K-0482;OEW-K-0483 | 學校;補習班;線上;成人教育 |
| OEW-C-0053 | 解讀溝通結果並作教學決策 | 通用 | provisional | OEW-K-0354;OEW-K-0355;OEW-K-0497;OEW-K-0498 | 學校;補習班;線上;成人教育 |
| OEW-C-0054 | 提供可行動回饋並安排修訂 | 通用 | provisional | OEW-K-0484;OEW-K-0485;OEW-K-0486;OEW-K-0488 | 學校;補習班;線上;成人教育 |
| OEW-C-0055 | 評估科技評分、評量後果與負荷並迭代系統 | 情境專屬 | provisional | OEW-K-0342;OEW-K-0344;OEW-K-0352;OEW-K-0468 | 學校;補習班;線上;成人教育 |

### CD09 課室經營與參與（5 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0056 | 教會並維持規範、程序與關鍵流程 | 通用 | provisional | OEW-K-0548;OEW-K-0549;OEW-K-0560 | 學校;補習班;線上;成人教育 |
| OEW-C-0057 | 設計關係、心理安全與公平互動 | 通用 | provisional | OEW-K-0070;OEW-K-0073;OEW-K-0547 | 學校;補習班;線上;成人教育 |
| OEW-C-0058 | 以行為功能描述事件並去升級修復 | 通用 | provisional | OEW-K-0561;OEW-K-0565;OEW-K-0567 | 學校;補習班;線上;成人教育 |
| OEW-C-0059 | 遷移經營設計並以低負擔指標評估 | 情境專屬 | provisional | OEW-K-0555;OEW-K-0572 | 學校;補習班;線上;成人教育;一對一 |
| OEW-C-0060 | 辨識經營邊界、轉介與通報時機 | 通用 | provisional | OEW-K-0560;OEW-K-0561 | 學校;補習班;線上;成人教育 |

### CD10 差異化、融合與無障礙（4 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0061 | 區分融合、UDL、差異化與合理調整 | 通用 | provisional | OEW-K-0577;OEW-K-0578;OEW-K-0583;OEW-K-0596 | 學校;補習班;線上;成人教育 |
| OEW-C-0062 | 以 UDL 設計共同目標多路徑學習 | 通用 | provisional | OEW-K-0587;OEW-K-0588;OEW-K-0589;OEW-K-0591 | 學校;補習班;線上;成人教育 |
| OEW-C-0063 | 依形成性證據實施差異化與彈性分組 | 通用 | needs-review | OEW-K-0597;OEW-K-0598;OEW-K-0599 | 學校;補習班;線上;成人教育 |
| OEW-C-0064 | 在層級支持中協作、監測、轉介並檢驗公平 | 通用 | provisional | OEW-K-0597;OEW-K-0600;OEW-K-0603;OEW-K-0605;OEW-K-0606 | 學校;補習班;線上;成人教育 |

### CD11 數位教育與人工智慧（5 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0065 | 判讀數位媒體、整合框架與證據性質 | 通用 | provisional | OEW-K-0506;OEW-K-0510;OEW-K-0511 | 學校;補習班;線上;成人教育 |
| OEW-C-0066 | 理解 LLM 限制並執行輸出查核 | 通用 | provisional | OEW-K-0521;OEW-K-0522;OEW-K-0523;OEW-K-0531 | 學校;補習班;線上;成人教育 |
| OEW-C-0067 | 設計混成與線上活動 | 情境專屬 | provisional | OEW-K-0512;OEW-K-0517 | 線上;混成;成人教育 |
| OEW-C-0068 | 設計護欄式 AI 任務並評估續用停用 | 通用 | provisional | OEW-K-0527;OEW-K-0538;OEW-K-0541 | 學校;補習班;線上;成人教育 |
| OEW-C-0069 | 落實資料最低化、無障礙與誠信公平審查 | 通用 | provisional | OEW-K-0143;OEW-K-0503;OEW-K-0533;OEW-K-0536 | 學校;補習班;線上;成人教育 |

### CD12 專業實踐、研究、法規與福祉（9 項）

| competency_id | 能力 | scope | status | concept_ids | contexts |
|---|---|---|---|---|---|
| OEW-C-0070 | 設計觀課、演練與再教循環 | 通用 | provisional | OEW-K-0615;OEW-K-0617;OEW-K-0620;OEW-K-0628 | 學校;補習班;線上;成人教育 |
| OEW-C-0071 | 給出描述性回饋並完成批判反思 | 通用 | provisional | OEW-K-0611;OEW-K-0629;OEW-K-0634 | 學校;補習班;線上;成人教育 |
| OEW-C-0072 | 建構作品集條目並完成改進循環 | 通用 | provisional | OEW-K-0643;OEW-K-0644;OEW-K-0645;OEW-K-0647 | 學校;補習班;線上;成人教育 |
| OEW-C-0073 | 辨識研究問題、證據宣稱並批判閱讀 | 通用 | provisional | OEW-K-0648;OEW-K-0649;OEW-K-0652;OEW-K-0673 | 學校;補習班;線上;成人教育 |
| OEW-C-0074 | 設計小規模探究並治理資料、限定結論 | 通用 | provisional | OEW-K-0666;OEW-K-0679;OEW-K-0682;OEW-K-0683;OEW-K-0685 | 學校;補習班;線上;成人教育 |
| OEW-C-0075 | 辨別法規層級、權利原則並查驗法源 | 情境專屬 | provisional | OEW-K-0686;OEW-K-0687;OEW-K-0689;OEW-K-0690 | 學校;補習班;線上;成人教育（台灣） |
| OEW-C-0076 | 維護資料最小化、啟動適當程序並避免越權 | 情境專屬 | provisional | OEW-K-0696;OEW-K-0699;OEW-K-0707;OEW-K-0712;OEW-K-0722 | 學校;補習班;線上;成人教育（台灣） |
| OEW-C-0077 | 設計家長溝通、邊界與同儕支持 | 通用 | provisional | OEW-K-0733;OEW-K-0738;OEW-K-0740;OEW-K-0744 | 學校;補習班;線上;成人教育 |
| OEW-C-0078 | 定位認同職涯、分析負荷並規劃持續發展 | 通用 | provisional | OEW-K-0729;OEW-K-0750;OEW-K-0752;OEW-K-0756;OEW-K-0759 | 學校;補習班;線上;成人教育 |

## 4. 五級模型（COMP-002，唯一等級語意）

| 級別 | 語意 | 區分軸（支援／情境／證據／界線） |
|---|---|---|
| L1 知識理解 | 能說明、辨識、舉反例 | 給定案例；不含真實執行；完成率／分數不單獨作證 |
| L2 引導式應用 | 在範本／教練／回饋支援下產出並修訂 | 熟悉單一情境；須申報支援 |
| L3 獨立實踐 | 無例行支援完成真實實施並以學習者證據調整 | 自身真實情境；主張限該班級／該次實施 |
| L4 專業判斷與適應 | 複雜／衝突情境決策、後果監測、跨情境遷移再驗證 | 含利害關係人需求不一致 |
| L5 創新研究與引領 | 系統性探究（含負面結果）＋可採用資源與同儕試用 | 社群層級；篇數／職稱不單獨作證 |

- 390 列描述（78×5）見 COMP-002 CSV；L5 對 5 項法規／轉介／邊界能力（OEW-C-0015／0060／0069／0075／0076）為 conditional-not-applicable-as-innovation，替代為合規流程改進／倡議與同儕支持，不得以創新逾越權利邊界。
- 舊四階段（Foundation／Application／Integration／Innovation）僅作對照，舊紀錄不可直接換算、引用須加 OLD- 前綴；三層（理解／應用／分析反思）為條目分類非熟練程度。
- 發展非線性、逐項剖面呈現；不以年資、學歷、課程完成率推定等級。相鄰級區分目前僅結構成立（support／evidence 欄相異），真人判讀區分度未測試。

## 5. 證據與評量（COMP-003）

780 列證據矩陣（78×5×每級 2 類證據，須可對照）：L1 知識測驗＋案例辨識／概念說明與反例；L2 模擬引導產出／回饋修訂對照；L3 真實成果＋實施紀錄／去識別學習者證據＋調整；L4 複雜情境決策＋後果監測／跨情境遷移再驗證；L5 系統性探究／可採用資源＋同儕試用（不適用 5 項用合規替代）。判讀權限：AI 永不定級（僅 L1 封閉題初判、彙整、缺口提示，須可申覆）；self 不單獨定級，L3+ 須 peer／expert 複核；不設未驗證切截分數。四狀態嚴格區分：尚無證據 ≠ 證據不足 ≠ 尚未達標 ≠ 證據支持。隱私：資料最少化、去識別彙總、小群體 n<5 保護、含可識別學生資料直接退回（協議未經法規審查）。證據時效（L1/L2 24、L3/L4 36、L5 48 個月）為設計假設，逾期只標待更新不降級。

## 6. 診斷與成長歷程（COMP-004）

輸入五角色（自評／情境題／實踐作品／同儕回饋／人工複核，AI 僅輔助）；判定狀態含顯式未知（no-evidence／insufficient／conflict-unresolved／needs-review-blocked／stale-needs-update／returned-privacy／risk-blocked／supported-L5-compliance-alt 等，定義見 COMP-004 Spec §3）；證據衝突五類處理與置信上限；診斷輸出為可推翻假設（≤3 項優先），教師逐項 confirm／modify／reject／defer，未確認前不產生建議或短板結論，拒絕不得變相生效；建議分自主選擇／必要先備／風險提醒三類；呈現短板與進步幅度（baseline／revised／transfer 三時點，不做等級減法）；核心流程無帳號／API Key／個資可完整操作。決策表 20 個合成案例（SYN-01～20）涵蓋缺證、矛盾、自評過高／過低、實踐證據、近期改善、拒絕／修改、無 API Key、needs-review 阻斷、L5 不適用、逾時效、僅 AI、判讀分歧、隱私退回、排名要求拒絕。GrowthRecord schema 六實體（GrowthRecord／Goal／CompetencyState／Hypothesis／EvidenceRef／ProgressSnapshot），無總分／名次／認證欄位。學習者進步不換算教師等級。

## 7. 使用邊界與交接 Phase 4

- 可用：74 項 provisional 能力在排除範圍內作形成性自評、學習路徑與課程規劃的暫定依據，引用須帶 competency_id／concept_id 與 v0.2-needs-review 版本。
- 禁用：4 項 needs-review 能力作正式主張；任何排名、總分、認證、官方資格或外部級別對等宣稱；以 provisional 相依關係設硬門檻。
- Phase 4（CURR）僅得在上述排除範圍內先行規劃，不得宣稱 Phase 3 已驗收；核心阻斷清單與升級條件見 QA Report §5。**Phase 4 硬煞車：在 Phase 2（INT-007）與 Phase 3（COMP-005）gate 雙雙 PASS 前，Phase 4（CURR）僅得產出非阻斷草案（draft-only），不得宣稱 `CURR-005` 通過或啟動正式內容開發交接。**
- 未完成真人驗證（明示）：無教師試用、無專家／學科審查、無判讀者一致性、無效度信度證據、隱私協議未經法規審查、78×5×2 評量負荷未驗證。
