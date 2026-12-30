Open Educator Web — Master Project Plan

Empowering every educator to become a better educator.

讓每一位教育工作者，都有機會成為更好的老師。

0. Project Metadata

項目	內容 Project Name	Open Educator Web Abbreviation	OEW Document	plan.md Version	v0.1.0 Status	Approved with amendments (2026-12-11) Project Type	Open Education × Teacher Development × Agentic Web Initial Domain	Language Teacher Education Development Model	Research-Driven、Competency-Based、Open by Design Initial Milestone	Open Agentic Web Challenge MVP Submission Deadline	2027-01-12 00:00 Asia/Taipei; Internal Completion	2027-01-09

⸻

### Approved Amendments — 2026-12-11

- RS-001 已核准：guided demo 採「文法選擇題正確、自由寫作無法正確運用」情境。
- 不做教師排名；教師須能看到能力短板與進步幅度，進步以維度證據及案例決策變化呈現，不作認證或績效判斷。
- 能力架構採 RS-001 十五領域。
- 六個 Tier 1 核心框架研究已完成；ACTFL 與 UNESCO AI 為 Tier 2 補充研究。
- 未確認授權的框架描述不得進入公開 JSON、agent instructions 或投稿材料；公開層僅放 metadata、定位資訊與研究者自行撰寫的轉述／指標。
- 合併 Demo 敘事：文法落差診斷 → 逆向設計模組 → 教學實踐任務 → 短板與進步檢視 → 外部 agent 發現並讀取結構化教育資源。

Part I. Project Foundation

1. 專案背景 Background

知識的取得逐漸開放，但教育工作者取得高品質、系統性且具備實踐支持的專業培育資源，仍可能受到經濟條件、地理位置、學歷資格、語言能力、任教場域及時間限制。

許多教師雖然累積了多年的教學經驗，卻缺乏以下支持：

* 系統性的教師專業能力發展架構。
* 可負擔且高品質的師培課程。
* 教育研究與教學實務之間的轉譯。
* 持續性的教學診斷與專業回饋。
* 同儕觀課、共同備課及專業交流機會。
* 可追蹤、可驗證的專業成長紀錄。
* 根據個人需求調整的專業發展路徑。

另一方面，生成式 AI 已能協助教師快速生成教案、教材、測驗及教學活動，但生成效率的提升不必然等同於教師專業能力的提升。

Open Educator Web 希望探索另一種可能性：將 AI 從內容生成工具轉化為教師專業成長的協作者，並透過開放網路，連結教育知識、教師、教育機構及 AI Agent。

上述問題屬於專案初始問題假設，須透過文獻研究、教師訪談及使用者研究進一步驗證。

2. 願景 Vision

建立一個開放、平等、可互通且持續演化的教師專業成長生態系統，使每一位教育工作者，不受學歷、地理位置、任教場域或經濟條件限制，皆有機會接受系統性的專業培育，並持續精進自己的教學能力。

Open Educator Web 不只是教育知識的收藏庫，也不只是 AI 教案生成平台，而是一個真正連結教育理論、教學實踐、同儕協作及專業成長的開放式網路。

在這個網路中：

* 教師可以學習具有研究依據的教育知識。
* 教師可以將知識轉化為真實的教學實踐。
* 教師可以透過學習證據理解自己的教學成效。
* 教師可以與其他教育工作者交流、合作及相互支持。
* AI Agent 可以協助教師辨識能力缺口、探索知識及反思實踐。
* 教育知識與專業資源可以在適當授權下跨平台流通。

最終目的不是讓 AI 成為更好的老師，而是讓每一位老師，都有機會成為更好的老師。

3. 使命 Mission
1. 降低教師取得專業培育資源的門檻。
2. 建立具有研究依據的教師專業能力標準。
3. 將教育理論轉化為可實踐的教學能力。
4. 建立以證據為基礎的教師專業成長機制。
5. 促進教師之間的知識共享與專業協作。
6. 建立人類與 AI Agent 可以共同參與的教育網路。
7. 支持教師自主判斷，而非依賴 AI 代替專業決策。
4. 核心價值 Core Values

4.1 Openness — 開放

優先採用開放教育資源、開放資料格式、開放技術標準及可互通的系統架構。

4.2 Equity — 平等

降低經濟、地理、語言、技術及教育背景造成的專業發展障礙。

4.3 Evidence — 證據

教育理論、能力指標及教學策略應具備可追溯的研究依據，並明確呈現證據限制。

4.4 Agency — 教師自主性

AI 應支持教師的專業判斷，而非剝奪教師的決策權。

4.5 Practice — 實踐

專業能力必須能夠轉化為真實教學行動。

4.6 Community — 社群

專業成長不只是個人學習，也是知識交流、共同研究及相互支持的過程。

4.7 Interoperability — 互通性

教育知識、資源及能力資料應具備跨系統、跨平台及跨 Agent 使用的可能性。

4.8 Continuous Improvement — 持續改善

所有課程、能力標準、產品功能及治理機制均應接受持續驗證與修訂。

5. Non-Goals

Open Educator Web 不以以下事項作為初期目標：

* 取代正式教師資格認證制度。
* 宣稱提供具有官方效力的教師證照。
* 取代大學教育學程或正式師資培育機構。
* 建立以內容生成量為核心的 AI 教案平台。
* 建立以流量、按讚及追蹤數為核心的社群網站。
* 建立大型學生學習管理系統。
* 讓 AI 自主執行高風險教育決策。
* 未經授權蒐集或公開學生個人資料。
* 在第一階段涵蓋所有學科與教育階段。

⸻

Part II. Product Architecture

6. 目標使用者 Target Users

Primary Users

* 職前語言教師。
* 在職語言教師。
* 英語教師。
* 對外華語教師。
* 線上語言教師。
* 補習班教師。
* 自由接案教師。
* 缺乏完整師培資源的教育工作者。

Secondary Users

* 師資培育者。
* 教學研究者。
* 課程設計師。
* 教材開發者。
* 教育機構。
* 教師專業學習社群。
* 教育領域 AI Agent 開發者。

Initial Persona

第一位核心使用者為專案發起人本人。

以實際語言教學工作、專業成長需求及課堂實踐作為初期產品驗證場域。

但不得將單一使用者的需求直接視為整體教師市場的共同需求。

7. 核心專業成長循環

Learning → Practice → Feedback → Reflection → Improvement

Learning — 學習

理解教育理論、研究證據、教學方法及專業能力要求。

Practice — 實踐

將所學知識應用於真實或模擬教學情境。

Feedback — 回饋

取得來自學習者、同儕教師、自我評量及 AI 的回饋。

Reflection — 反思

分析教學決策、學生表現、實踐結果及改善空間。

Improvement — 改善

根據證據修正教學設計，並形成下一輪專業成長目標。

每個核心師培模組應盡可能支持上述完整循環。

8. Product Ecosystem

Open Educator Web 由七個相互連結的子系統構成。

08.1 Educator Academy

開放式師資培育學院。

主要功能：

* 教師專業能力框架。
* 師培課程地圖。
* 個人化學習路徑。
* 微型學習模組。
* 教育理論與研究資源。
* 教學案例。
* 實踐任務。
* 學習成果評量。

08.2 Educator Knowledge Commons

開放教育知識庫。

主要功能：

* 教育概念百科。
* 教育研究資料庫。
* 教學策略資料庫。
* 開放教育資源目錄。
* 教學案例資料庫。
* 研究證據與來源追蹤。
* 概念關聯及知識圖譜。
* 資源授權資訊。

08.3 Educator Practice Lab

教師教學實踐空間。

主要功能：

* 教學實踐任務。
* 教案設計。
* 課堂觀察紀錄。
* 教學實驗。
* 教學案例分析。
* 學習成果證據蒐集。
* 教學改善紀錄。
* 行動研究。

08.4 Educator Portfolio

教師專業成長檔案。

主要功能：

* 教師能力檔案。
* 自我評估。
* 專業成長目標。
* 教學作品集。
* 實踐成果。
* 評量與回饋紀錄。
* 能力發展歷程。
* 可攜式能力資料匯出。

08.5 Educator Community

教師專業學習社群。

主要功能：

* 主題式專業社群。
* 教學案例討論。
* 同儕教案審查。
* 共同備課。
* 同儕觀課。
* 教師導師媒合。
* 共同研究。
* 教育資源協作。

社群設計應以專業成長為核心，而非單純追求互動量。

08.6 Educator AI Mentor

教師個人 AI 專業導師。

主要功能：

* 專業能力診斷輔助。
* 個人化學習路徑建議。
* 教育理論解說。
* 蘇格拉底式提問。
* 教案設計回饋。
* 教學反思引導。
* 教育研究搜尋與整理。
* 實踐任務建議。
* 專業成長紀錄分析。

AI Mentor 不得將未經驗證的推論標記為教師正式能力認證。

08.7 Open Educator Agent Network

開放式教育代理網路。

主要功能：

* 教育資源發現。
* Agent 能力描述。
* Agent 服務發現。
* 結構化教育知識交換。
* 跨平台教育資源存取。
* 教師與教育資源媒合。
* 教師與教師媒合。
* Agent 協作與任務委派。
* 授權、身分、來源及操作紀錄管理。

實際技術規格須依據 Open Agentic Web Challenge 官方規範研究結果決定。

⸻

Part III. Research Program

9. Research Objectives

研究計畫必須先回答以下問題：

* 優秀語言教師應具備哪些專業能力？
* 教師專業能力如何發展？
* 哪些教學策略具有充分研究支持？
* 如何將教育理論轉化為實際教學能力？
* 如何有效評估教師專業成長？
* 教師目前面臨哪些未被滿足的專業發展需求？
* 哪些教育資源可以合法開放使用？
* AI 如何支持而非削弱教師自主性？
* Agentic Web 能為教師專業發展提供哪些實質價值？

10. Research Work Packages

RS-001：國際教師專業能力框架研究

優先研究：

* Cambridge English Teaching Framework
* British Council CPD Framework for Teachers
* Eaquals TD Framework
* European Profiling Grid
* EPOSTL
* ACTFL Teacher Preparation Standards
* Pearson Teacher Competency Framework
* UNESCO AI Competency Framework for Teachers
* 其他經確認具有參考價值的國家級與國際標準

研究項目：

* 發布機構與文件版本。
* 適用對象。
* 能力領域。
* 能力指標。
* 能力發展階段。
* 評量機制。
* 實踐要求。
* 研究基礎。
* 授權條款。
* 優勢與限制。

Deliverables：

* Framework-Inventory.md
* Framework-Comparison-Matrix.csv
* Framework-Gap-Analysis.md
* Framework-Licensing-Register.csv
* Framework-Research-Synthesis.md

RS-002：教育理論與研究證據

研究領域：

* Linguistics
* Second Language Acquisition
* Educational Psychology
* Learning Science
* Cognitive Science
* Curriculum Design
* Instructional Design
* Language Pedagogy
* Language Assessment
* Classroom Management
* Teacher Professional Development

研究來源優先考量：

* 系統性文獻回顧。
* 統合分析。
* 同儕審查研究。
* 國際教育組織。
* 大學與研究機構。
* 具研究依據的實務指南。
* 專業學術書籍。

每筆研究紀錄應包含研究問題、方法、發現、限制、證據品質、適用情境、實務意涵及來源。

Deliverables：

* Research-Protocol.md
* Evidence-Register.csv
* Literature-Review.md
* Concept-Registry.json
* Research-Gap-Analysis.md

RS-003：開放教育資源研究

研究範圍：

* 免費公開師培課程。
* 開放教科書。
* 大學公開課程。
* 教育研究資料庫。
* 教學策略資源。
* 教師專業發展資源。

區分以下資源狀態：

* Openly Licensed
* Public Domain
* Free to Access
* Restricted
* License Unverified

Deliverables：

* OER-Catalog.csv
* OER-Evaluation-Rubric.md
* Licensing-Policy.md
* Attribution-Register.csv

RS-004：教師需求與使用者研究

研究方法：

* 半結構式訪談。
* 問卷調查。
* 教師工作流程分析。
* 教師專業成長歷程分析。
* 現有師培平台使用經驗研究。
* 專案發起人自我民族誌式紀錄。

Deliverables：

* User-Research-Protocol.md
* Interview-Guide.md
* User-Personas.md
* Jobs-to-be-Done.md
* Teacher-Pain-Point-Register.csv
* User-Research-Synthesis.md

RS-005：競品與教育生態研究

研究對象：

* 教師專業發展平台。
* 開放教育資源平台。
* 語言師培課程。
* 教師專業社群。
* AI 教學工具。
* AI 導師平台。
* 教育知識管理系統。

Deliverables：

* Competitor-Landscape.md
* Feature-Comparison-Matrix.csv
* Market-Gap-Analysis.md
* Product-Differentiation.md

RS-006：Open Agentic Web 技術研究

研究項目：

* 官方參賽規範。
* Agent discovery。
* Agent identity。
* Capability declaration。
* Structured resource discovery。
* Authentication and authorization。
* Agent communication。
* Interoperability。
* Provenance。
* Trust and safety。

Deliverables：

* Official-Specification-Review.md
* Agentic-Web-Requirements.md
* Specification-Traceability-Matrix.csv
* Technical-Feasibility-Report.md
* Competition-Compliance-Checklist.md

RS-007：AI 教師導師研究

研究項目：

* AI tutoring。
* Cognitive apprenticeship。
* Scaffolding。
* Reflective practice。
* Formative feedback。
* Human-AI collaboration。
* AI hallucination mitigation。
* Automation bias。
* 教師專業自主性。

Deliverables：

* AI-Mentor-Research.md
* AI-Mentor-Pedagogical-Principles.md
* AI-Mentor-Safety-Requirements.md
* AI-Evaluation-Protocol.md

⸻

Part IV. Teacher Competency Framework

11. Open Educator Competency Framework

第一版專注於語言教師。

以下為待研究驗證的初步能力分類，不視為已完成的正式標準。

ID	Domain LTC-01	語言學 LTC-02	第二語言習得 LTC-03	教育心理與學習科學 LTC-04	教師語言能力 LTC-05	課程設計 LTC-06	教學設計 LTC-07	語言教學法 LTC-08	語言技能教學 LTC-09	教材設計與開發 LTC-10	評量與回饋 LTC-11	課堂管理 LTC-12	差異化與融合教育 LTC-13	跨文化與多語教育 LTC-14	數位科技與 AI 教學 LTC-15	教師專業發展與倫理

12. Competency Hierarchy

每個能力領域應具有以下結構：

Domain → Subdomain → Competency → Performance Indicator → Proficiency Level → Learning Outcome → Evidence Requirement → Assessment Rubric

每個能力項目應具備唯一識別碼，並能追溯至相關研究與國際能力標準。

13. Proficiency Levels

L1 — Foundation

能理解、辨識及解釋核心概念。

L2 — Application

能在適當引導下將知識應用於教學情境。

L3 — Integration

能獨立規劃、執行、評估及改善教學。

L4 — Innovation and Leadership

能批判性評估教學方法、進行研究、發展創新實踐並支持其他教師。

能力等級須根據具體表現與證據判定，不得單純依據教學年資或修課時數。

14. Competency Assessment

評量證據可包含：

* 理論理解測驗。
* 教學案例分析。
* 教案。
* 教材。
* 模擬教學。
* 課堂觀察。
* 學習成果。
* 教師反思。
* 同儕回饋。
* 行動研究成果。

系統須區分：

* Self-Reported Competency
* AI-Assisted Assessment
* Peer-Reviewed Evidence
* Expert-Reviewed Evidence

不同證據來源不得被視為具有相同可信度。

15. Framework Deliverables

* Competency-Framework.md
* Competency-Registry.json
* Competency-Crosswalk.csv
* Proficiency-Level-Descriptors.md
* Performance-Indicators.md
* Assessment-Rubrics.md
* Self-Assessment-Questionnaire.md
* Competency-Evidence-Schema.json
* Framework-Validation-Report.md

⸻

Part V. Curriculum Development

16. Curriculum Design Methodology

師培課程採用能力導向及逆向設計原則。

設計順序：

1. 確定目標專業能力。
2. 定義可觀察的學習成果。
3. 確定能力達成的證據。
4. 設計評量標準。
5. 規劃學習活動。
6. 開發教材與資源。
7. 進行實踐驗證。
8. 根據回饋修訂。
9. Curriculum Architecture

Layer 01：Foundation

教育與語言教學的基礎知識。

Layer 02：Core Professional Competencies

語言教師的核心專業能力。

Layer 03：Applied Teaching Practice

教學設計、課堂實踐及評量。

Layer 04：Specialization

依任教語言、學習者族群及教學場域發展專業分流。

Layer 05：Advanced Professional Development

行動研究、教學創新、師培及專業領導。

18. Learning Module Standard

每個核心學習模組應包含：

1. Module ID
2. Module Title
3. Target Competency
4. Prerequisites
5. Learning Outcomes
6. Essential Questions
7. Theoretical Foundation
8. Research Evidence
9. Key Concepts
10. Teaching Cases
11. Guided Practice
12. Independent Practice
13. Authentic Teaching Task
14. Assessment Rubric
15. Reflection Questions
16. Improvement Plan
17. Further Reading
18. References
19. Licensing Information
20. Version History
21. Curriculum Quality Gates

模組發布前須確認：

* 學習目標可觀察及評量。
* 教學內容與能力指標一致。
* 研究來源真實且可追溯。
* 理論與實踐之間具有明確連結。
* 重要教學主張具備證據支持。
* 實踐任務具備可執行性。
* 評量標準與學習目標一致。
* 教材授權符合發布需求。
* AI 生成內容經過事實及教學品質審查。

20. Initial Pilot Module

建議第一個完整示範模組：

Backward Design for Language Teachers

理由：

* 與專案發起人目前的專業成長需求直接相關。
* 容易建立明確的實踐成果。
* 能與既有 Curriculum Design Academy 資產整合。
* 能完整展示學習、實踐、回饋、反思與改善循環。

此選擇屬於初步建議，須於課程地圖研究完成後確認。

21. Curriculum Deliverables

* Curriculum-Map.md
* Learning-Roadmap.md
* Prerequisite-Graph.json
* Module-Design-Standard.md
* Module-Template.md
* Curriculum-Alignment-Matrix.csv
* Assessment-Blueprint.md
* Pilot-Module/
* Curriculum-Validation-Report.md

⸻

Part VI. Knowledge and Data Architecture

22. Core Knowledge Entities

平台應建立下列核心資料實體：

* Educator
* Competency
* CompetencyDomain
* PerformanceIndicator
* LearningModule
* LearningOutcome
* LearningResource
* ResearchEvidence
* EducationalConcept
* TeachingStrategy
* TeachingCase
* PracticeTask
* AssessmentRubric
* EvidenceArtifact
* Reflection
* Feedback
* ProfessionalGoal
* Community
* Agent
* AgentCapability

23. Knowledge Relationships

資料實體應支援下列關聯：

* Competency requires Competency。
* Module develops Competency。
* Module references ResearchEvidence。
* Module contains LearningOutcome。
* PracticeTask demonstrates Competency。
* EvidenceArtifact supports Assessment。
* Feedback informs Reflection。
* Reflection generates ImprovementPlan。
* Agent discovers LearningResource。
* Educator contributes TeachingCase。

關聯應採用可驗證的資料結構，而非僅存在於自然語言描述中。

24. Data Standards

候選標準及技術：

* JSON
* JSON Schema
* JSON-LD
* Schema.org
* RDF
* SKOS
* W3C PROV
* OpenAPI

依據實際需求與官方 Agentic Web 規範選擇最小必要技術組合。

不為了展示技術複雜度而導入不必要的知識圖譜基礎設施。

25. Data Governance

* 所有公開資源具備唯一識別碼。
* 所有重要知識主張具備來源資訊。
* 所有資源具備版本與授權資訊。
* 所有資料結構具備驗證機制。
* 教師可匯出個人專業成長資料。
* 私人教學紀錄預設不公開。
* 學生資料須匿名化或去識別化。
* AI Agent 存取私人資料須取得明確授權。

⸻

Part VII. Agentic Web Architecture

26. Agent Design Principles

AI Agent 應具備：

* 明確角色。
* 明確能力範圍。
* 明確輸入與輸出契約。
* 可追溯的資料來源。
* 最小必要權限。
* 不確定性揭露。
* 人類覆核機制。
* 可撤銷授權。
* 操作紀錄。

27. Initial Agent Capabilities

Research Agent

協助教師探索教育研究、辨識研究證據及理解限制。

Curriculum Navigator

根據教師能力目標探索適合的學習模組。

AI Mentor

協助教師建立專業成長目標及進行反思。

Practice Coach

協助教師將理論轉化為實踐任務。

Assessment Assistant

依據評量規準提供形成性回饋。

Resource Discovery Agent

發現具備適當授權的教育資源。

Community Connector

在教師授權下媒合專業社群及合作對象。

上述能力不代表必須部署七個獨立 Agent。MVP 可透過單一服務提供多項明確能力。

28. Agent Interaction Scenarios

Scenario A：教育資源發現

外部 Agent 查詢逆向設計相關師培資源。

平台回傳：

* 模組識別碼。
* 學習目標。
* 對應能力。
* 先備知識。
* 研究來源。
* 授權資訊。
* 資源存取方式。

Scenario B：專業成長規劃

教師授權 AI Mentor 讀取能力檔案。

AI Mentor：

1. 辨識可能的能力缺口。
2. 查詢相關師培模組。
3. 提出學習路徑。
4. 建議實踐任務。
5. 由教師確認是否採用。

Scenario C：教學實踐回饋

教師提交去識別化的教學成果。

Agent 根據評量規準：

1. 分析成果。
2. 提供具體回饋。
3. 標記不確定性。
4. 提出反思問題。
5. 建議下一輪改善方向。

Scenario D：跨 Agent 協作

外部 Agent 發現 Open Educator Web 的教育服務。

在符合授權條件下，外部 Agent 能取得結構化教育知識或師培資源，並用於教師自己的工作流程。

29. Agentic Web Acceptance Criteria

* [ ] 網站可公開存取。
* [ ] 外部 Agent 可發現教育資源或服務。
* [ ] 外部 Agent 可理解服務能力及資料結構。
* [ ] 資源來源與授權可被辨識。
* [ ] 至少完成一項可重現的跨 Agent 使用情境。
* [ ] 私人資料與公開資料具備明確權限邊界。
* [ ] 具備錯誤處理及安全限制。
* [ ] 符合經查證的官方參賽最低規格。

⸻

Part VIII. Community Design

30. Community Philosophy

Educator Community 採用 Professional Learning Community（PLC）導向。

社群的價值應來自：

* 教學問題的共同解決。
* 教育知識的共同建構。
* 專業實踐的相互支持。
* 教學經驗的反思與分享。
* 具體且建設性的專業回饋。

31. Community Development Stages

Stage 1：Structured Peer Feedback

* 教案審查。
* 教學案例回饋。
* 統一評量規準。
* 反思討論。

Stage 2：Professional Learning Groups

* 主題式學習小組。
* 共同備課。
* 讀書會。
* 教學實踐挑戰。

Stage 3：Collaborative Research

* 行動研究。
* 教學案例資料庫。
* 教師共同研究。
* 開放教材協作。

Stage 4：Distributed Educator Network

* 跨平台教師連結。
* 跨 Agent 資源媒合。
* 教育機構協作。
* 分散式教育知識共享。

32. Community Governance

* Community Code of Conduct。
* 建設性回饋規範。
* 研究與教學倫理規範。
* 內容檢舉與申訴機制。
* 學生隱私保護。
* 利益衝突揭露。
* 內容來源及授權規範。
* AI 生成內容揭露原則。

⸻

Part IX. Technical Development

33. Technical Principles

* MVP First
* Modular Architecture
* API First Where Appropriate
* Open Standards
* Privacy by Design
* Accessibility by Design
* Vendor Independence Where Feasible
* Low Operational Cost
* Progressive Enhancement

34. System Layers

Presentation Layer

* 公開首頁。
* 師培課程目錄。
* 學習模組頁面。
* 教師能力框架瀏覽。
* 教師專業成長介面。
* Agent 開發者文件。

Application Layer

* 課程管理。
* 能力診斷。
* 學習進度。
* 實踐任務。
* 評量與回饋。
* 教師作品集。
* 社群協作。

Knowledge Layer

* 教育知識庫。
* 研究證據資料庫。
* 能力框架。
* 課程資源。
* 資源關聯。

Agent Layer

* Agent discovery。
* Capability registry。
* Resource access。
* Agent interaction。
* AI Mentor。
* 授權與操作紀錄。

Infrastructure Layer

* Hosting。
* Storage。
* Authentication。
* Monitoring。
* Logging。
* Backup。
* Security。

35. Technology Selection

技術選型須透過 Architecture Decision Records 管理。

MVP 優先考量：

* 靜態網站或輕量前端。
* Markdown／MDX 教育內容。
* JSON／JSON-LD 結構化資料。
* 必要的 API endpoints。
* 可公開存取的 Agent discovery 介面。
* 低成本或免費部署方案。
* 不依賴單一付費模型的 AI 架構。

正式資料庫、完整帳號系統及社群基礎設施，應根據 MVP 需求與使用者驗證結果決定。

⸻

Part X. Competition MVP

36. MVP Objective

在參賽期限前交付一個可公開存取、具備真實教育價值，且可由外部 AI Agent 發現與使用的 Open Educator Web 示範系統。

MVP 不追求完整師培體系，而是驗證核心理念與開放代理網路的可行性。

37. MVP Scope

P0 — Must Have

* 公開網站。
* 專案願景與使用方式。
* 初步語言教師能力框架。
* 師培課程地圖。
* 至少一個完整師培模組。
* 至少一個真實或模擬教學實踐任務。
* 對應的評量規準。
* 教師反思與改善流程。
* 結構化教育資源資料。
* 符合官方規範的 Agent discovery。
* 至少一個外部 Agent 使用情境。
* 來源與授權資訊。
* 公開技術文件。
* 可重現的展示流程。

P1 — Should Have

* 教師自我診斷。
* 基礎個人化學習路徑。
* AI Mentor 示範。
* 第二個學習模組。
* 可匯出的專業成長紀錄。
* 真實教師使用回饋。

P2 — Could Have

* 教師帳號。
* 同儕回饋。
* 教師作品集介面。
* 基礎社群功能。
* 多語系介面。
* 更多 Agent 協作情境。

Out of MVP Scope

* 完整十五領域師培課程。
* 大規模教師社群。
* 正式教師資格認證。
* 複雜多代理編排平台。
* 完整教育機構管理系統。
* 未經驗證的大型商業化功能。

38. MVP Demonstration Narrative

一位語言教師發現學生文法選擇題正確、自由寫作卻無法正確運用，先診斷短板，再透過逆向設計改善教學。

1. 教師以去識別化彙總證據呈現文法選擇題／自由寫作落差。
2. 系統提出可推翻的診斷假設，教師確認主要假設與優先能力。
3. 教師查看能力短板，進入逆向設計師培模組。
4. 理解教育理論及研究證據，完成教學實踐任務。
5. 依評量規準取得回饋，進行反思並修訂教學設計。
6. 以第二次證據與遷移案例檢視進步幅度（不排名）。
7. 外部 AI Agent 發現並讀取相同結構化教育資源。
8. 外部 Agent 將資源整合至教師自己的工作流程。

此展示應同時證明教育價值與 Agentic Web 價值。

⸻

Part XI. Project Roadmap

39. Phase 00 — Governance and Research Setup

目標：建立專案治理及研究基礎。

Deliverables：

* Project-Charter.md
* plan.md
* Requirements.md
* Research-Protocol.md
* Risk-Register.md
* Decision-Log.md
* Acceptance-Criteria.md
* Competition-Compliance-Checklist.md

Exit Gate：

* 專案範圍明確。
* 官方參賽規格已取得並查核。
* 研究方法與驗收標準已確立。
* MVP 與長期願景已分離。

40. Phase 01 — Research and Discovery

目標：完成能力框架、教育研究、使用者需求及 Agentic Web 規格的初步研究。

Exit Gate：

* 核心國際框架完成來源查核。
* 初步能力對照矩陣完成。
* 教師需求假設具備初步證據。
* Agentic Web 最低規格已轉化為技術需求。

41. Phase 02 — Competency Framework

目標：建立語言教師專業能力框架。

Exit Gate：

* 能力領域具備研究依據。
* 能力指標可觀察。
* 能力發展等級明確。
* 初步評量規準完成。
* 能力資料可機器讀取。

42. Phase 03 — Curriculum and Pilot Module

目標：完成課程地圖及第一個完整師培模組。

Exit Gate：

* 課程與能力框架一致。
* 模組具備完整學習與實踐流程。
* 評量規準可操作。
* 來源與授權完成查核。
* 專案發起人完成初步實踐。

43. Phase 04 — Website and Agentic MVP

目標：建立可公開使用的網站與 Agentic Web 介面。

Exit Gate：

* 網站部署成功。
* 外部 Agent 可發現資源。
* 結構化資料通過驗證。
* 端對端展示流程可重現。
* 具備必要安全及權限限制。

44. Phase 05 — Validation and Competition Submission

目標：完成使用者測試、品質審查及參賽交付。

Exit Gate：

* 所有 P0 驗收條件通過。
* 重大缺陷已修正。
* 官方參賽規格逐項查核。
* Demo、技術文件及參賽資料完成。
* 提交狀態已確認。

45. Phase 06 — Academy Expansion

目標：擴充語言教師完整師培課程。

主要工作：

* 完善十五個能力領域。
* 建立完整課程地圖。
* 發展核心師培模組。
* 建立不同專業分流。
* 擴充教育研究與開放資源庫。
* 建立正式課程審查制度。

46. Phase 07 — Professional Growth System

目標：建立完整教師專業成長系統。

主要工作：

* 教師能力診斷。
* 個人化學習路徑。
* 教師作品集。
* 實踐紀錄。
* AI Mentor。
* 專業成長分析。

47. Phase 08 — Educator Community

目標：建立具備專業學習價值的教師社群。

主要工作：

* 同儕回饋。
* 共同備課。
* 專業學習小組。
* 教師導師媒合。
* 共同研究。
* 開放教材協作。

48. Phase 09 — Open Educator Agent Network

目標：建立可跨平台使用的教育代理網路。

主要工作：

* Agent capability registry。
* 教育資源跨平台發現。
* 教師資料可攜性。
* 跨 Agent 協作。
* 教育機構合作。
* 開放技術規格與社群治理。

49. Phase 10 — Cross-Disciplinary Expansion

目標：從語言教師擴展至其他教育領域。

可能領域：

* 人文教育。
* 社會科教育。
* STEM 教育。
* 成人教育。
* 特殊教育。
* 職業教育。
* 教師領導與師資培育。

擴展前須驗證共通教師能力與學科專屬能力的邊界。

⸻

Part XII. Competition Execution Schedule

50. Proposed Schedule

以下為以 2027 年 1 月 11 日為提交期限的初步排程，須根據實際人力與官方規格調整。

日期	里程碑 12/09–12/11	專案治理、官方規格查核、研究規劃 12/12–12/17	國際框架研究、能力對照、需求研究 12/18–12/21	初步能力框架與課程地圖 12/22–12/26	第一個完整師培模組與實踐任務 12/27–01/02	網站、結構化資料與 Agentic Web 介面 01/03–01/06	端對端整合、實踐驗證與品質審查 01/07–01/09	Demo、文件及參賽材料 01/10	最終驗收與預先提交 01/11	緊急修正及提交緩衝

研究與技術規格探索可平行進行，但正式課程內容不得在能力目標尚未確立前大量生成。

⸻

Part XIII. Multi-Agent Project Organization

51. Agent Roles

Project Orchestrator

負責專案範圍、任務分派、依賴關係、里程碑及整體交付。

Education Research Agent

負責教育研究、文獻分析及研究證據整理。

Competency Framework Architect

負責國際能力框架比較、能力分類及指標設計。

Curriculum Architect

負責師培課程地圖、先備能力及學習路徑。

Instructional Designer

負責學習模組、實踐任務及評量設計。

Knowledge Architect

負責教育知識結構、資料模型及來源管理。

Agentic Web Architect

負責官方規格分析、互通性及代理服務設計。

Software Engineer

負責網站、API、資料驗證及部署。

UX and Accessibility Designer

負責教師學習體驗、資訊架構及無障礙設計。

Quality Assurance Agent

負責驗收、測試及需求追溯。

Independent Reviewer

負責獨立教育品質審查、技術審查及研究來源查核。

52. Human Decision Authority

專案發起人保留以下最終決策權：

* 教育理念。
* 專案願景。
* 目標使用者。
* 能力框架正式發布。
* 課程品質標準。
* 重要技術選型。
* 資料與授權政策。
* 商業模式。
* 正式發布與參賽提交。

AI Agent 不得自行將草案標記為正式批准成果。

53. Agent Execution Rules

* 每項任務具備明確輸入、輸出及驗收條件。
* 研究任務須提供可追溯來源。
* 不得虛構引用、研究結果或執行成果。
* 不得擅自擴大任務範圍。
* 重要假設須記錄。
* 跨工作包依賴須明確。
* 作者與最終審查者應盡可能分離。
* 未通過驗收的成果不得進入正式發布流程。
* 模型與 Agent 數量應依任務難度及成本調整。

⸻

Part XIV. Quality Assurance

54. QA Dimensions

Research Quality

* 來源真實性。
* 引用正確性。
* 證據品質。
* 研究限制。
* 結論與證據一致性。

Educational Quality

* 能力指標有效性。
* 課程一致性。
* 教學設計品質。
* 實踐任務有效性。
* 評量與學習目標一致性。

Content Quality

* 事實正確性。
* 術語一致性。
* 文字清晰度。
* 教學適切性。
* 授權合規性。

Technical Quality

* 功能正確性。
* 資料結構有效性。
* Agent 互通性。
* 安全性。
* 效能。
* 可維護性。

User Experience Quality

* 易用性。
* 資訊可理解性。
* 無障礙。
* 行動裝置相容性。
* 教師實際工作流程適配度。

55. Review Process

Draft → Self Review → Independent Review → Revision → Acceptance Test → Human Approval → Release

56. Red Team Review

重點挑戰：

* 專案是否只是另一個 AI 教案生成器？
* 能力框架是否缺乏有效證據？
* 師培課程是否只有知識輸入而缺乏實踐？
* Agentic Web 是否只是形式上的技術包裝？
* AI Mentor 是否造成教師過度依賴？
* 社群是否缺乏實際專業價值？
* 開放授權是否存在法律風險？
* MVP 是否過度複雜？
* 長期營運是否可持續？

57. Pre-Mortem

假設專案失敗，分析可能原因：

* 研究範圍過大。
* 課程內容品質不一致。
* 技術開發早於教育設計。
* 缺乏真實教師驗證。
* Agentic Web 規格理解錯誤。
* 專案功能過多。
* 資源授權不明。
* 經費不足。
* 專案發起人時間不足。

每項風險須具備預警指標、降低風險措施及負責人。

⸻

Part XV. Ethics, Privacy and Safety

58. Educational Ethics

* 尊重教師專業自主性。
* 不以單一教學理論作為唯一正確答案。
* 呈現研究爭議與適用限制。
* 避免不當教師能力標籤。
* 不宣稱未經認可的官方資格。
* 尊重不同教育文化與教學情境。

59. AI Ethics

* AI 生成內容應可辨識。
* 重要教育建議應具備來源。
* AI 應揭露不確定性。
* AI 不得自行作出高風險教師評價。
* 教師應能拒絕、修正或覆核 AI 建議。
* 私人資料不得在未授權情況下用於模型訓練或外部服務。

60. Privacy

* 最小化個人資料蒐集。
* 教學紀錄預設私人。
* 學生資料去識別化。
* 教師可匯出及刪除個人資料。
* 外部 Agent 存取採最小權限。
* 重要操作具備稽核紀錄。

61. Licensing

不同資產分別制定授權政策：

* Software
* Original Educational Content
* Third-Party Educational Resources
* Research Metadata
* Community Contributions
* Personal Portfolio Data

候選授權包括 MIT、Apache-2.0、CC BY 4.0、CC BY-SA 4.0。

正式選擇須經授權相容性及營運需求審查，不得假設所有免費資源均可重新發布。

⸻

Part XVI. Sustainability and Business Model

62. Sustainability Principles

核心教育知識與基礎師培資源應維持開放可取得。

營運收入不應以限制基本專業成長機會為主要手段。

63. Potential Revenue Streams

以下為待驗證的商業模式假設：

* 進階 AI Mentor 服務。
* 教育機構管理方案。
* 客製化師培課程。
* 教學專業諮詢。
* 專家評閱與導師服務。
* 教師專業工作坊。
* 教育研究合作。
* 開放教育基金及補助。
* 捐款與贊助。
* 進階專業工具。
* 企業或機構部署服務。

64. Cost Governance

MVP 階段：

* 優先使用免費或低成本基礎設施。
* 優先使用既有工具與訂閱額度。
* 不提前購買大型基礎設施。
* 不依賴高成本 AI 呼叫維持基本功能。
* 所有新增付費服務須經專案發起人批准。
* 建立成本紀錄及預算上限。

65. Business Validation

商業化前須驗證：

* 教師是否具有持續使用需求。
* 哪些功能具備實際付費意願。
* 哪些服務需要人類專家參與。
* 免費與付費功能的合理邊界。
* AI 推論成本與服務收入的關係。
* 開放教育使命與營運模式是否相容。

⸻

Part XVII. Success Metrics

66. Educational Metrics

* 教師能力指標達成率。
* 實踐任務完成率。
* 教學成果修訂品質。
* 專業成長目標達成情形。
* 學習知識轉移至教學實踐的程度。
* 教師反思品質。

67. Product Metrics

* 活躍教師數。
* 學習模組使用率。
* 學習路徑完成率。
* 實踐任務參與率。
* 教師持續使用率。
* 教師作品集建立率。

68. Community Metrics

* 有效同儕回饋數。
* 共同備課成果。
* 教學案例貢獻數。
* 專業學習小組參與率。
* 跨教師協作成果。

69. Agentic Web Metrics

* 可發現資源數。
* 結構化資料驗證通過率。
* 外部 Agent 成功存取率。
* 跨 Agent 任務完成率。
* 來源與授權資訊完整率。
* 未授權存取事件數。

70. MVP Success Criteria

MVP 成功須同時滿足：

* 至少一個完整師培模組。
* 至少一個完整專業成長循環案例。
* 至少一個可公開存取的 Agentic Web 服務。
* 至少一個可重現的外部 Agent 使用案例。
* 至少一輪真實教師實踐或使用者測試。
* 核心研究來源及授權資訊完整。
* 官方參賽最低規格通過查核。
* 不存在未處理的重大安全或隱私缺陷。

⸻

Part XVIII. Repository Architecture

71. Proposed Repository Structure

Open-Educator-Web/ ├── README.md ├── AGENTS.md ├── CLAUDE.md ├── GEMINI.md ├── CONTRIBUTING.md ├── CODE_OF_CONDUCT.md ├── SECURITY.md ├── LICENSE │ ├── 00_Governance/ │   ├── Project-Charter.md │   ├── plan.md │   ├── Roadmap.md │   ├── Requirements.md │   ├── Acceptance-Criteria.md │   ├── Decision-Log.md │   ├── Risk-Register.md │   ├── Progress.md │   ├── Agent-Roles.md │   └── tickets/ │ ├── 01_Research/ │   ├── 00_Protocol/ │   ├── 01_Competency-Frameworks/ │   ├── 02_Education-Research/ │   ├── 03_Open-Education-Resources/ │   ├── 04_User-Research/ │   ├── 05_Competitive-Research/ │   ├── 06_Agentic-Web/ │   └── 07_AI-Mentor/ │ ├── 02_Competency-Framework/ │   ├── domains/ │   ├── indicators/ │   ├── rubrics/ │   ├── assessments/ │   ├── schemas/ │   └── validation/ │ ├── 03_Curriculum/ │   ├── curriculum-map/ │   ├── learning-paths/ │   ├── foundations/ │   ├── core/ │   ├── specializations/ │   └── advanced/ │ ├── 04_Learning-Modules/ │   ├── templates/ │   ├── drafts/ │   ├── review/ │   └── published/ │ ├── 05_Knowledge-Commons/ │   ├── concepts/ │   ├── evidence/ │   ├── strategies/ │   ├── cases/ │   └── resources/ │ ├── 06_Practice-Lab/ │   ├── tasks/ │   ├── rubrics/ │   ├── cases/ │   └── pilot/ │ ├── 07_Professional-Portfolio/ │   ├── schemas/ │   ├── templates/ │   └── specifications/ │ ├── 08_Community/ │   ├── governance/ │   ├── peer-review/ │   └── specifications/ │ ├── 09_AI-Mentor/ │   ├── pedagogy/ │   ├── prompts/ │   ├── evaluation/ │   └── safety/ │ ├── 10_Agentic-Web/ │   ├── specifications/ │   ├── discovery/ │   ├── capabilities/ │   ├── schemas/ │   ├── examples/ │   └── interoperability-tests/ │ ├── 11_Engineering/ │   ├── architecture/ │   ├── adr/ │   ├── api/ │   └── deployment/ │ ├── 12_Quality-Assurance/ │   ├── research-review/ │   ├── curriculum-review/ │   ├── technical-review/ │   ├── red-team/ │   ├── pre-mortem/ │   └── acceptance-tests/ │ ├── 13_Pilot-Teaching/ │   ├── protocols/ │   ├── observations/ │   ├── feedback/ │   └── reports/ │ ├── 14_Competition/ │   ├── official-specifications/ │   ├── compliance/ │   ├── demo/ │   ├── pitch/ │   └── submission/ │ ├── 15_Sustainability/ │   ├── business-model/ │   ├── cost-management/ │   └── partnerships/ │ ├── apps/ ├── packages/ ├── content/ ├── schemas/ ├── tests/ ├── tools/ ├── skills/ ├── templates/ ├── assets/ ├── output/ └── archive/

此為目標專案結構。初始化時僅建立當前工作所需的資料夾與檔案，不建立大量無實際用途的空目錄。

⸻

Part XIX. Initial Backlog

72. P0 Initial Tickets

ID	Task	Dependency GOV-001	建立 Project Charter	None GOV-002	確認 Master Project Plan	GOV-001 GOV-003	建立專案驗收標準	GOV-002 GOV-004	建立研究方法與引用規範	GOV-002 RS-001	國際語言教師能力框架研究	GOV-004 RS-002	教育研究證據初步盤點	GOV-004 RS-003	開放教育資源與授權研究	GOV-004 RS-004	教師需求研究	GOV-004 RS-005	競品與市場缺口研究	GOV-004 RS-006	官方 Agentic Web 規格查核	GOV-002 CF-001	建立跨框架能力對照矩陣	RS-001 CF-002	建立初步能力分類	CF-001 CF-003	建立能力指標與發展等級	CF-002 CF-004	建立能力評量規準	CF-003 CF-005	建立能力資料 Schema	CF-003 CUR-001	建立師培課程地圖	CF-003 CUR-002	建立模組設計標準	CUR-001 CUR-003	完成第一個示範模組	CUR-002 CUR-004	完成實踐任務與評量	CUR-003 KG-001	建立教育資源資料模型	CF-005 AW-001	建立 Agentic Web 技術需求	RS-006 AW-002	實作資源與服務發現	AW-001, KG-001 ENG-001	建立公開網站	GOV-003 ENG-002	整合課程及能力資料	CUR-003, KG-001 ENG-003	整合 Agentic Web 介面	AW-002 PILOT-001	完成教師實踐驗證	CUR-004 QA-001	教育內容品質審查	CUR-004 QA-002	技術與互通性測試	ENG-003 QA-003	端對端驗收	QA-001, QA-002 COMP-001	製作展示與參賽材料	QA-003 COMP-002	完成官方規格驗收	COMP-001 COMP-003	提交參賽作品	COMP-002

73. Immediate Next Actions

* [ ] 確認本 Master Project Plan。
* [ ] 建立 Project Charter。
* [ ] 建立專案治理與研究規範。
* [ ] 查核 Open Agentic Web Challenge 官方規格。
* [ ] 啟動國際語言教師專業能力框架研究。
* [ ] 盤點既有 Curriculum Design Academy 資產。
* [ ] 建立第一版研究資料庫。
* [ ] 確認 MVP 範圍及驗收條件。
* [ ] 分派第一批研究工單。

74. Project North Star

Open Educator Web 的每一項研究、課程、功能及技術決策，都應回到以下問題：

Does this help an educator become a better educator?

這是否真正幫助一位教育工作者成為更好的老師？

如果某項功能只能增加內容產量、技術複雜度或表面上的使用數據，卻無法支持教師的專業理解、教學實踐、反思或成長，則不應成為專案的優先事項。

⸻

End of Master Project Plan
