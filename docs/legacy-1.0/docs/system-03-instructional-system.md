# System 03｜我們怎麼教？

## Instructional System — 教學設計系統

狀態：原則由創作者於 2026-12-11 定義；標準與稽核為原創草稿，待創作者審查（`draft-pending-creator-review`）。

## 1. 以身作則：平台本身就是實踐案例

這是 Open Educator Web 最需要以身作則的地方。我們不能一邊教授逆向課程設計、
主動學習、認知負荷及形成性評量，一邊只提供大量文章、影片及選擇題。
平台本身的教學設計，就是我們教育理念的實踐案例。

設計順序不可倒置：**先定義專業能力，再設計評量，最後選擇教材及學習活動。**
不是先蒐集教材，再決定老師要學什麼。

## 2. 統一課程設計標準：所有 L4 課程採用逆向課程設計

### Stage 1 — Desired Results 預期成果

核心問題：教師完成課程後，應能獨立做到什麼？

必填欄位：獨立表現（可觀察、含條件與判準）、專業能力（competency IDs，
能力架構為系統核心）、遷移目標、持久理解（命題式大概念）、核心問題、
必要知識與技能（引用 L6 知識節點 ID，不重複建置）。

### Stage 2 — Assessment Evidence 評量證據

核心問題：什麼證據能證明教師真正具備該能力？

必填欄位：表現任務、真實教學成果（一堂課、準備 ≤15 分鐘、單一變因、
去識別化彙總）、評量規準（維度化、形成性、不排名不認證）、案例分析、
獨立應用（無鷹架平行任務，預定 keep/adjust/stop）。

### Stage 3 — Learning Plan 學習計畫

核心問題：我們應如何安排學習經驗，使教師達成目標？

必填欄位：診斷入口、文獻研讀（外部連結僅作參考）、示範（專家思考過程）、
鷹架（可移除、有淡出計畫）、練習（引導→獨立）、回饋（可行動、附修訂機會）、
反思（基線與第二次證據比較）、遷移活動（含分享，朝知識貢獻者移動）。

完整 schema、品質門檻（G1–G8）與反模式見 `instructional-system.json`。

## 3. 反模式（出現即不合格）

- **content-first 內容優先**：先蒐集文章/影片再定目標，教材清單冒充課程設計。
- **quiz-only 只有選擇題**：以辨識正確率冒充獨立應用能力。
- **video-dump 影片傾倒**：輸入堆疊，無產出、回饋與修訂。
- **scaffold-forever 鷹架不撤**：無法證明獨立能力。
- **evidence-theatre 證據表演**：收集數字但不改變下一步決策。

## 4. 設計規則

**認知負荷**：一次一個新概念群、範例先於問題解決、去除裝飾與重複、
練習隨鷹架淡出漸進、微模組 20–40 分鐘且實驗準備 ≤15 分鐘。

**主動學習**：每段輸入後都有產出（解釋、設計、判斷、修訂）；案例分析要求
可推翻假設與缺少資訊；以教師自己的真實課堂為練習場域。

**形成性評量**：證據預先定義含基線與平行任務；回饋維度化、可行動、附立即
修訂；第二次證據同法比較並列干擾因素；短板與進步可見，但不排名、不認證。

## 5. 與八階段專業學習循環的對應

Diagnose（Stage 1/3 診斷入口）→ Explore（Stage 3 文獻）→ Understand
（Stage 1 持久理解/核心問題）→ Practice（Stage 3 引導練習）→ Apply
（Stage 2 表現任務）→ Assess（Stage 2 rubric）→ Reflect（證據比較、
keep/adjust/stop）→ Share（遷移與分享）。課程設計標準保證每一門課都能
完整走完循環，讓教師從知識消費者成為實踐者、再成為貢獻者。

## 6. 稽核：14 個微模組 + Backward Design pilot

方法：欄位存在性與結構檢查（2026-12-11，讀 `micro-modules.json` 與
`backward-design-module.json`），非內容品質人工審查。評級：
strong / substantial / partial。

**共同強項**：14 個微模組皆有可觀察學習成果、essential question、
competencyIds、真實一堂課 authentic task（單一變因、準備 ≤15 分鐘、
成功證據、stop/adjust）、guided→independent 漸進練習與反思問題；
不是文章/影片/選擇題堆疊，基本符合以身作則原則。Pilot 另有維度化
rubric、基線與平行任務、研究證據限制說明，為目前最接近標準的課程。

**共同缺口**（15 門皆然）：

1. Stage 1 缺 `transferGoals` 與 `enduringUnderstandings` 明確欄位。
2. 微模組 Stage 2 只有 assessmentIndicators 清單，非維度化 rubric。
3. 課程內缺 diagnosticEntry 明示（Diagnose 目前委派給成長循環）。
4. 缺 Share 階段安排，知識貢獻者出口未設計。
5. 核心概念未引用 L6 knowledge node IDs，尚未與知識圖譜接軌。

| 課程 | Stage 1 | Stage 2 | Stage 3 | 主要缺口 |
|---|---|---|---|---|
| micro-learner-context-mixed-ability-needs-analysis | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-learner-context-cambridge-learning-and-learner | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-language-expertise-jazzing-up-grammar | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-language-expertise-phonemic-chart-activities | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-instructional-design-ucsd-course-design | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-instructional-design-cast-udl-guidelines | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-classroom-interaction-asking-questions | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-classroom-interaction-collaborative-classroom | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-assessment-evidence-cambridge-formative-assessment-kit | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-assessment-evidence-feedback-that-works | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-technology-ai-unesco-teacher-framework | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-technology-ai-digcompedu-framework | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-ethics-reflection-taking-responsibility-pd | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| micro-ethics-reflection-classroom-action-research | partial | partial | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位（Stage 1 不完整）；assessmentIndicators 為指標清單，非維度化 rubric（Stage 2 部分）；缺 diagnosticEntry（Diagnose 委派給成長循環，未在課程內明示）；缺 Share 階段安排（知識貢獻者出口未設計）；coreConcepts 未引用 L6 knowledge node IDs |
| MOD-C01 | substantial | strong | substantial | 缺 transferGoals 與 enduringUnderstandings 明確欄位；缺 diagnosticEntry 明示（prerequisiteKnowledge 部分替代）；缺 Share 階段安排；keyConcepts 未引用 L6 knowledge node IDs |

## 7. 修補優先序（建議，待創作者核准）

1. 為 15 門課補 transferGoals 與 enduringUnderstandings（Stage 1 完整化）。
2. 微模組 assessmentIndicators 升級為維度 rubric（可共用 pilot 的四維度骨架）。
3. 每門課加 diagnosticEntry 與 Share 出口，補齊八階段循環。
4. coreConcepts/keyConcepts 改引用 knowledge-graph 節點 ID。

本系統回答四個核心問題的第三問「我們怎麼教？」，並堅守 OEW 理念：
開放、平等、教師自主、證據導向、不排名；AI 是夥伴而非替代者；
核心成長支持免費或低成本。逆向設計僅作方法引用，未複製原文。

## 標準化學習單元組件（2026-12-11 補充）

所有學習單元原則上包含 16 個組件，順序與權重可依內容調整，但缺失必須明示、不得沉默略過：

Learning Outcomes、Essential Questions、Prior Knowledge Check、Conceptual Overview、Core Readings、Explicit Explanation、Worked Examples、Case Studies、Guided Practice、Independent Practice、Retrieval Practice、Performance Task、Feedback、Reflection、Transfer Task、References。

15 門課程（14 微模組 + MOD-C01）已於 2026-12-11 修復至此標準：補上 transferGoals、enduringUnderstandings、維度 rubric（形成性、不排名）、diagnosticEntry、priorKnowledgeCheck、workedExample（輕量版，待創作者擴充）、retrievalPractice、transferTask、feedbackLoop、shareExit 與 knowledgeNodeIds。Core Readings 仍為 reference-only，標示 partial。15 門課內容已於 2026-12-11 經創作者核准並核准正式發布與推薦（原 pending-human-approval 為核准前舊標籤，2026-12-12 依 GOV-001.5 修正）；研究／內容／發布三狀態見 `research/governance/course-approval-register.md`，部署狀態未驗證。`micro-modules.json` 為 canonical，batch 檔為來源快照。

## 四層知識呈現（2026-12-11 補充）

- **L1 Quick Understanding 快速理解**：核心概念、精簡說明、知識卡。只能定向，不能取代完整學習。
- **L2 Conceptual Learning 概念學習**：完整理論、關係、案例、比較。課程預設入口。
- **L3 Professional Application 專業應用**：工具、練習、設計決策、評量；證據來自真實教學。
- **L4 Academic Inquiry 學術探究**：原始文獻、證據、爭議、限制。是探究延伸，永遠不是入門門檻。

知識圖譜每個 L6 節點與每門課程都帶 presentationLevels 欄位；網站提供層級篩選。L4 逐節點文獻尚未策展，明示為 extension。

## 可驗收課程契約：MOD-C01 Backward Design

MOD-C01 作為逆向設計的參考案例，驗收要能逐項追溯「能力 → 獨立表現 → 證據 → 活動 → 回饋修訂 → 遷移」，不得只以欄位存在判定對齊。

| 對齊鏈 | MOD-C01 可觀察要求 | 驗收問題 |
|---|---|---|
| 能力／獨立表現 | 教師能為下一週的一個文法目標設計可用自由寫作檢驗的課程，並說明選擇 | 目標是否描述獨立產出、條件與判準，而非只說「理解文法」？ |
| 證據 | 先定義嘗試率、正確使用率、修訂品質；安排基線、課後及陌生平行任務 | 證據能否支持獨立使用主張？選擇題是否只作輔助？ |
| 示範與練習 | 分類辨識／運用證據 → 改寫成果 → 有引導句框的句子組合 → 獨立自由寫作 | 每一步都要求教師產出；引導是否逐步減少？ |
| 回饋與修訂 | 針對一項可觀察錯誤提供下一步建議，立即修訂，再做平行任務 | 回饋後是否有實際修訂機會？修訂證據是否對應原指標？ |
| 真實實踐與遷移 | 一堂課、準備不超過 15 分鐘、只改一項主要變因；在新主題／班級做無鷹架任務 | 能否由去識別化彙總比較同法證據？教師是否自行決定保留、調整或停止？ |

MOD-C01 的先備診斷應確認教師能辨識「目標、證據、活動」三者，並能將文法學習目標寫成可觀察表現；缺口以短示範或概念卡補足，不強制修完整先修課。示範需展示如何從目標推導證據，再選活動。句框／句型提示須預先寫明淡出時點及無鷹架平行任務；若獨立產出無法完成，回到診斷調整鷹架，而非把有支援的表現當作獨立能力。

rubric 以「成果清晰度、證據對齊、活動設計、反思品質」分維度回饋，每維度描述可見作品特徵並提供一項可執行修訂；不加總排名、不認證。教師用回饋修訂設計，再於新文法點完成無鷹架遷移任務。若證據不足、學生樣本過少或課堂情況不同，記錄為限制並由教師決定下一步，不宣稱因果。課程對外狀態仍以 course-approval-register 為準；本段是設計驗收契約，不代表額外核准或已完成教師試行。

## L4–L6 可機器檢查範本與要求覆核

課程設計範本使用 JSON Schema Draft 2020-12：L4 課程包含一個以上 L5 單元及 L6 知識節點；各層以穩定 ID 互相連結。必填資料涵蓋成果、診斷入口、先備條件、概念、文獻與使用／授權狀態、活動、引導及獨立練習、證據、形成性 rubric、陌生情境遷移、無障礙支持與替代方式、授權及人類審查狀態。範本、完整示例與驗證說明見 [`docs/templates/README.md`](templates/README.md)。

`backward-design-module.json` 是已核准課程，維持原樣。本範例只驗證範本契約，不能推定課程已符合 schema、有效學習、無障礙合規、具授權或教師實證；schema 通過也不改變人類核准狀態。MOD-C01 學習介面依既有內容呈現診斷先備、理論、案例、引導練習、獨立練習、維度 rubric、修訂、陌生情境遷移與反思；來源／狀態照原始資料顯示，不補造缺漏或宣稱結果已驗證。
