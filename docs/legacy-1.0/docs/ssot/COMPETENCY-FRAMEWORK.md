# COMPETENCY-FRAMEWORK — 我們要培養什麼樣的教師

## 目的

定義「好老師」與教師專業能力架構。**專業能力架構是整個系統的核心，
而非課程目錄**：課程地圖、知識圖譜、資源庫與學習路徑都圍繞能力架構組織，
診斷、短板、進步與評量都以能力為單位。

## 好老師的定義（創作者確認，2026-12-10）

> 好老師不是學歷最高、證照最多或最有魅力的人，而是能在具體情境中理解學習者，
> 設定值得追求的學習目標，設計有效的學習經驗，取得並判讀學習證據，
> 依證據調整教學，並持續反思與精進；同時維護學習者的尊嚴、公平與自主。

逆向設計只是能力架構中的一個模組，不是唯一內容。師培平台的首要任務是
訂定「什麼才是好老師」「好老師該學些什麼」，診斷與學習地圖才有依據。

## 架構分層（GOV-001.2，2026-12-12）

三套編號分屬三層，引用須寫全稱與層次：**OEW-D01–D05** 為知識
分類層（五大領域、21 學科）；**CD01–CD12**（12 領域、78 能力、
五級 L1–L5）為能力**候選權威層**，尚未取代網站層；**D01–D15**
（15 領域、45 能力、四階段）為現行網站**相容層**。CD 層取代
D 層前須先完成並審查逐項 crosswalk。四階段→五級僅為候選映射，
**不得直接換算**；舊紀錄固定引用當時版本，新等級以新證據判讀。
`teacherProgress` 以證據／狀態／目標／下一步呈現，變化用狀態
敘述不做等級減法；**無證據 ≠ 未達標**；不排名、不總分。

## 十五能力領域（RS-001，v0.2.0，網站相容層）

| 代碼 | 領域 | 代碼 | 領域 |
|---|---|---|---|
| D01 | Linguistic Knowledge 語言學 | D09 | Materials and Resources 教材設計與資源運用 |
| D02 | Second Language Acquisition 第二語言習得 | D10 | Assessment and Feedback 評量與回饋 |
| D03 | Learning Sciences 教育心理與學習科學 | D11 | Classroom Management 課堂管理 |
| D04 | Teacher Language Proficiency 教師語言能力 | D12 | Differentiation and Inclusion 差異化與融合教育 |
| D05 | Curriculum Design 課程設計 | D13 | Intercultural and Multilingual Education 跨文化與多語教育 |
| D06 | Instructional Design 教學設計 | D14 | Digital and AI Pedagogy 數位科技與 AI 教學 |
| D07 | Language Teaching Methodology 語言教學法 | D15 | Professional Development and Ethics 教師專業發展與倫理 |
| D08 | Language Skills Pedagogy 語言技能教學 | | |

- 共 45 項子能力，stable ID 如 `d01-linguistic-knowledge.grammar`，
  每項有 OEW 自行撰寫的 observable indicator。
- 發展階段：Foundation → Application → Integration → Innovation（and Leadership）。
  階段描述某項能力在特定情境的目前狀態，不是對教師整體價值的標籤。
- 能力類型須區分 Knowledge、Skill、Judgment、Disposition、Ethics、Metacognition；
  知道理論不等於能在情境運用。
- 橫向能力：Diagnostic Competence、Pedagogical Reasoning、Pedagogical
  Decision-Making、Research Literacy、Teacher Agency、Reflective Practice、
  Professional Ethics。

## 原則

1. 能力架構是學習地圖，不是排名表；不輸出單一總分或「不合格」結論。
2. 教師要能看到維度短板與進步（證據／狀態／目標／下一步，
   狀態敘述而非等級減法）；無證據不等於未達標；不轉化為排名、
   總分、認證或績效判斷。
3. 診斷輸出可推翻假設（最多三個）、支持／反對證據、缺少資訊、優先學習點；
   不使用百分比信心分數。
4. 架構採版本管理；已保存成長循環固定引用當時版本，不被靜默改寫。
5. 未確認授權的外部框架 descriptor 不得進入公開 JSON、agent instructions
   或投稿材料；公開層只放名稱、結構、高層次轉述與官方連結。

## P0 專項：證據導向教學決策

成長循環 Observe → Diagnose → Learn → Decide → Act → Evaluate；
核心原則 Teacher Agency。P0 能力 P0-C01 解讀學習表現、P0-C02 建立診斷假設、
P0-C03 運用 SLA 理論、P0-C04 評估研究證據、P0-C05 選擇介入策略、
P0-C06 設計驗證方式、P0-C07 反思修訂決策。評量以案例決策變化
（DQG／ITG）描述，不單獨證明因果或學生學習成效；AI 評分須以人工樣本校準。

## 目前狀態

- implemented：十五領域、45 能力、observable indicators、短板／進步視圖、
  P0 評量包（Case A/B、六維度 rubric、DQG/ITG）；六個 Tier 1 框架研究與
  crosswalk 54 列完成；ACTFL／UNESCO AI Tier 2 profiles 完成。
- partial：proficiency-level descriptors、evidence requirements、assessment
  rubrics 尚未逐項系統化；crosswalk 待逐列人工審查。
- planned：專家內容效度、雙重編碼、教師 pilot 校準。

## 待確認決策

- D ↔ CD crosswalk 完成與審查（取代網站相容層之前置條件）。
- 專家審查結果；D15 新名「教師專業發展與倫理」同步至資料檔
  （stable ID 不變，另立工單）。
- 第三方框架授權許可（原創架構 CC BY 4.0 原則已定案）。

## 相關文件與資料

- 資料：`../../competency-framework.json`（v0.2.0）
- 研究：RS-001 研究目錄（repo 外 `proactivity/RS-001-Teacher-Competency-Framework/`）
- 下一份：[CURRICULUM-ARCHITECTURE.md](CURRICULUM-ARCHITECTURE.md)
