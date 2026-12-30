# Backward Design 參考實作、產品資訊架構與開放性規格

狀態：架構已定案、實作部分完成（2026-12-11）。資料檔：
`reference-implementation.json`、`product-architecture.json`。

## 一、Backward Design 作為 Reference Implementation

Backward Design 課程（MOD-C01，核心學科 DISC-09 課程設計）不只是一門課，
而是用來驗證整套平台教育架構是否可行的原型。

**最終專業能力**：能夠獨立運用逆向課程設計，完成一套具備學習目標、
評量證據及學習計畫一致性的課程，並說明設計決策。

### 學習旅程（七階段）

| 階段 | 教師行為 | 證據 | 現況 |
|---|---|---|---|
| 1 起點診斷 | 分析既有教案及課程設計觀念 | 既有教案對齊自我分析 | partial：診斷欄位已建，無教案分析工具 |
| 2 建立理論基礎 | 核心文獻、知識地圖、概念解說 | 解釋 Transfer Goals／Essential Questions／Understanding | partial：理論與圖譜已建，文獻授權待查 |
| 3 案例分析 | 比較活動導向與逆向課程設計 | 案例比較分析 | partial：單一案例，缺對照案例庫 |
| 4 分階段實作 | 完成 UbD Stage 1、2、3 | 三階段產出草稿 | partial：文字任務已建，UbD 設計工具未建 |
| 5 整合設計 | 完成完整單元，檢查建構性對齊 | 完整單元 + 對齊檢查表 | partial：authentic task 與 rubric 已建 |
| 6 獨立遷移任務 | 陌生主題、無 AI 代作完成設計 | 完整設計 + 決策說明 + AI 使用揭露 | partial：任務已定義，驗收流程未建 |
| 7 教學實踐與反思 | 蒐集學生證據、修正、保存成果 | 去識別化證據、修訂紀錄、反思 | partial：反思與匯出雛形已建 |

### 學習支援（八項）

核心文獻庫、AI 個人導師、UbD 設計工具、案例與示範庫、評量規準、
同儕教案互評、專業歷程檔案、可匯出學習筆記。
目前僅評量規準為 implemented；UbD 設計工具與同儕教案互評為 planned；
其餘 partial。詳見 `reference-implementation.json` supports。

### 擴展門檻（Validation Gates）

只有當這門課的知識架構、學習流程、教學設計及支援工具都能有效運作，
才將相同架構擴展到其他課程。如此可以避免在教育設計尚未成熟之前，
就大量製作 21 門學科的教材。

七道門檻 G-REF-1～7（知識架構、學習流程、教學設計標準、支援工具、
教師驗證、開放性、創作者核准）目前無一全數 met，
決策為 **hold-scaling**：不量產其餘 15 學科教材，
先核准 pilot、建 UbD 工具最小版、完成 3 位教師 pilot。

## 二、產品資訊架構（八區 + AI 支援層）

八個功能區域並非八個獨立產品，而是共享同一套知識、能力、資源與
學習證據資料模型。Competency Framework 是系統核心。

| 區域 | 範圍 | 現況 |
|---|---|---|
| Academy 專業課程 | 21 門核心學科與專業分流 | partial：學科/課程資料已建，網站僅單頁區塊，模組待核准 |
| Knowledge 知識圖譜 | 概念、理論、方法與關聯 | partial：48 節點/42 邊可搜尋，內容待審查 |
| Library 開放資源庫 | 文獻、書籍、課程與教材 | partial：14 候選資源 reference-only，授權多未確認 |
| Pathways 學習路徑 | 完整研修與個人化學習 | partial：六模式與路徑 hook 已建，UI 未接 |
| Studio 教學工作室 | 課程、教材、教案與評量 | partial：workspace 雛形，UbD 工具未建 |
| Assessment 能力評量 | 診斷、實作與精熟驗收 | partial：案例/rubric/DQG/ITG 已建，人工校準未做 |
| Portfolio 專業歷程 | 個人學習與教學證據 | partial：本機保存與 MD/JSON 匯出，CSV 未支援 |
| Community 專業社群 | 協作、研究與知識共享 | partial：peer agent 觀點，真人社群未建 |

**AI Learning Support** 橫跨所有功能區域，是支援層而非核心產品：
AI Researcher、AI Tutor、AI Learning Coach、AI Teaching Coach、
AI Practice Partner、AI Assessor、AI Knowledge Assistant 七個角色，
目前由 4 個 agents 兼任（partial），Practice Partner 為 planned。

AI 可以提供解說、練習及回饋，但不能因為它給出高分，
就認定教師已具備專業能力。重要的實務能力仍需要真實教學證據、
同儕或具專業資格者的觀察與評估。目標是：隨著教師專業能力提升，
他們對 AI 的依賴可以逐步降低。

## 三、開放性落實在技術架構

如果 Open Educator Web 的理念是開放，開放性不能只出現在首頁宣言。

| 面向 | 規範 | 狀態 |
|---|---|---|
| 知識取得 | 核心知識與課程公開閱讀 | met |
| 帳號機制 | 不強迫註冊才能閱讀 | met |
| 教材授權 | 自製教材標示授權及版本 | partial（CC BY 4.0 待核准） |
| 資源來源 | 外部資源保留來源與授權 | partial（多數授權 unverified） |
| 資料可攜性 | Markdown、JSON、CSV 匯出 | partial（CSV 未支援） |
| 知識管理 | 支援 Obsidian 等工具 | planned |
| AI 選擇 | 不依賴單一 AI 供應商 | partial（BYOK 可換，未逐家驗證） |
| 無 AI 學習 | 不用 AI 也能完成核心課程 | partial（完整旅程未走查） |
| 隱私 | 個人資料預設不公開 | met |
| 無障礙 | WCAG 2.2 AA | partial（完整稽核未做） |
| 知識治理 | 勘誤、查核、版本、貢獻 | partial（公開流程未建） |
| 永續營運 | 區分開放核心與成本服務 | partial（界線未定案） |

尤其重要的是，教師離開 Open Educator Web 之後，仍應能保有自己的
學習筆記、教案、教材與專業歷程。平台應該因為持續提供價值而留住
使用者，而不是因為使用者無法帶走資料。

## 四、缺口摘要（誠實狀態）

- pilot 與 14 微模組待創作者核准，核准前不正式推薦、不擴展。
- UbD 設計工具、同儕教案互評、真人社群、Obsidian 匯出為 planned。
- 教師 pilot、真實 BYOK 驗證、WCAG 完整稽核未執行。
- 目前網站為單頁區塊，八區 IA 為目標架構，導覽整合另行派工。
