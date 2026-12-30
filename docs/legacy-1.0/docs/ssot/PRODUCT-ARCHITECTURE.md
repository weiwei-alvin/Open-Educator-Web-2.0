# PRODUCT-ARCHITECTURE — 網站功能、資料模型及開發路線

## 目的

將前七份文件的教育需求轉化為軟體產品。功能區域不是八個獨立產品，
而是共享同一套知識、能力、資源與學習證據資料模型。
先驗證教育設計，再逐步擴張技術功能：第一版不開發完整 LMS、AI 導師、
社群、評量系統及 21 門學科。

## IA 雙視圖（GOV-001.8，2026-12-12）

七大子系統（Academy、Knowledge Commons、Practice Lab、Portfolio、
Community、AI Mentor、Agent Network）是**架構視圖**，描述長期
系統分工與治理邊界；下表八大功能區是 **UI 視圖**，描述使用者
介面組織。兩者不是二選一，共享同一資料模型。對照：Knowledge
Commons 在 UI 拆為 Knowledge + Library，Practice Lab 對應 Studio，
AI Mentor 在 UI 為跨區 AI Learning Support 支援層，Pathways 與
Assessment 為 UI 獨立區域。

## 八個功能區域（UI 視圖）+ AI 支援層

| 區域 | 功能 | 現況 |
|---|---|---|
| Academy 專業課程 | 21 門核心學科與專業分流 | partial：學科大綱、14 微模組與 pilot 內容已核准（2026-12-11）並核准發布／推薦，部署未驗證；COURSE-11 草案試行核准、P1–P4 hold-scaling |
| Knowledge 知識圖譜 | 概念、理論、方法與關聯 | partial：63 節點公開呈現層與檢視已建，內容待審；研究層 1,995 節點不公開，映射已立案（GOV-001.6） |
| Library 開放資源庫 | 文獻、書籍、課程與教材 | partial：原創微模組與 catalog，文獻層未建 |
| Pathways 學習路徑 | 完整研修與個人化學習 | partial：診斷→路徑邏輯已建，模式介面未完整 |
| Studio 教學工作室 | 課程、教材、教案與評量 | partial：workspace 已建，教案編輯工具未建 |
| Assessment 能力評量 | 診斷、實作與精熟驗收 | partial：rubric 與案例評量已建，校準未完成 |
| Portfolio 專業歷程 | 個人學習與教學證據 | partial：本機保存匯出已建，策展分享未建 |
| Community 專業社群 | 協作、研究與知識共享 | planned：僅 peer 觀點，真人社群未建 |
| AI Learning Support | 橫跨所有區域的智慧學習支援層 | partial：四 agents + peer，角色未完整 |

## 共享資料模型

核心實體：Educator、Competency（網站相容層 D01–D15 為現行核心，候選權威 CD01–CD12 待 crosswalk）、Domain（OEW-D01–D05）／Discipline／
Module／Course／Unit／Knowledge Node（L1–L6）、LearningResource、
ResearchEvidence、TeachingCase、PracticeTask、AssessmentRubric、
EvidenceArtifact、Reflection、Feedback、ProfessionalGoal、Community、
Agent／AgentCapability。公開資料（架構、圖譜、課程、資源）以靜態 JSON
發布並允許 CORS；教師本機資料（循環、證據、診斷、反思、同意紀錄）
預設存瀏覽器，不進公開層。API key 不進入任何資料模型。

Agentic web 規格：公開 agent-manifest.json、network JSON、browser runtime、
site actions、bridge 公開 reads、peer 逐次同意；詳見 interoperability 文件。

## Phase 雙命名空間與開發路線圖（GOV-001.8）

引用 Phase 必須加前綴：**ENG Phase 00–10** 是 Master Project
Plan 的工程／專案排程；**EDU Phase 1–7** 是教育內容生命週期
（1 學科研究、2 知識整合、3 能力架構、4 課程架構、5 內容開發、
6 驗證與試行、7 發布與生態運作）。研究 gate 對應 EDU Phase 2–4，
維持 NEEDS REVIEW；EDU Phase 5 僅 P0 草案試行。下表原產品演進
敘事歸入 EDU 生命週期對應階段，不再是獨立編號系：

| EDU 階段 | 產品演進內容 | 門檻 |
|---|---|---|
| EDU 1–4 研究至課程架構（Foundation） | 理念憲章、21 學科、能力框架、課程設計標準、授權治理 | gate PASS（目前 NEEDS REVIEW） |
| EDU 5–6 MVLP 與驗證 | Backward Design 示範課程、完整自主學習流程、實作任務與評量、教師 pilot | 參考實作擴展門檻＋pilot 證據 |
| EDU 6–7 核心平台與實作平台 | Academy、Knowledge、Library、路徑診斷、歷程、Studio、互評 | pilot 證據與互評品質 |
| EDU 7 生態系運作 | 擴充 21 學科、專業分流、開放教材貢獻、社群與知識治理 | 治理機制運作 |

黑客松 MVP 是 ENG Phase 00–04 的子集：投稿截止 2027-01-12 00:00
（Asia/Taipei），內部完成日 2027-01-09。投稿前不擴張七大子系統
（架構視圖）／八大區域（UI 視圖）的完整實作。

## 與 Master Plan 的關係（GOV-001 已裁決）

- IA 雙軌已以雙視圖解決：七子系統＝架構視圖、八大區＝UI 視圖
  （見上），不再待裁決。
- Phase 粒度已以雙命名空間解決：ENG 00–10 管工程排程、
  EDU 1–7 管教育內容生命週期與 gate，引用須加前綴。
- 部署狀態以 Status-Matrix 與 course-approval-register 的
  發布狀態為準；核准發布不等於已部署。

## 目前狀態

- implemented：公開主站與 peer 站、agent network/runtime/site actions、
  guided demo 成長循環、知識圖譜檢視、微模組站內閱讀、本機保存匯出。
- partial：八大區域多為 partial（見上表）；真實 BYOK、教師 pilot、
  投稿材料未完成；模組與圖譜內容待人工核准。
- planned：完整 LMS、真人社群、21 學科完整課程、專業分流。

## 待確認決策

- MVLP 範圍與黑客松投稿範圍的取捨（ENG 排程內）。
- D ↔ CD crosswalk、圖譜映射完成後 UI 視圖的資料層切換。

## 相關文件與資料

- 細節：`../reference-implementation-and-architecture.md`、`../interoperability.md`、
  `../governance/Master_Project_Plan.md`、`../governance/Status-Matrix.md`
- 資料：`../../product-architecture.json`、`../../reference-implementation.json`
- 索引：[README.md](README.md)
