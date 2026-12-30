# OEW Phase 3 — Information Architecture

- 日期：2026-12-11（Asia/Taipei）｜狀態：設計規格，未實作（no production edits in this phase）
- 依據：`design/audits/design-audit.md`（P0–P2）、`design/baseline-report.md`（現況證據）、`product-architecture.json`（八區＋共享資料模型＋AI 支援層）
- Primary skill：Interface Design；supporting：Impeccable（Operate/Read modes）、Web Design Guidelines（a11y/表單/焦點）
- 約束（不得違反）：公開頁是教師用的產品／服務，不是藍圖展示牆——四個問題、四系統、SSOT、approval/MVP/P0 等內部語言不上公開頁；不排名教師、但呈現能力短板與進步量；診斷是可推翻假設、教師確認才生效；AI 是支援層不是核心、無 AI 也能完成核心課程；hold-scaling（先做對 Backward Design reference implementation，不量產 21 學科）；公開閱讀、不強迫註冊、資料可攜、WCAG 2.2 AA 目標。

## 1. Intent（先於版面）

- **Who**：時間碎片化的一線語言教師，多半在課與課之間、備課桌前或手機上打開；五分鐘前剛上完一堂「學生會寫但不敢說／文法選對但自由書寫用錯」的課，五分鐘後要去上課。他要的不是逛目錄，是「下一步做什麼」。
- **Must accomplish（動詞）**：把一個真實課堂證據走完一個成長循環（證據→診斷假設→確認/拒絕→路徑→課程→實踐→反思→短板/進步），並隨時能回來續走、帶走自己的紀錄。
- **Feel**：安靜的工作室／備課桌，不是 LMS 後台、不是課程商城、不是 AI 聊天產品。密度中低、閱讀優先、任務明確；專業感來自層級與克制，不來自裝飾。

### Domain exploration（Interface Design 要求，防預設）

- **Domain**：成長循環、課堂證據、診斷假設（可推翻）、能力短板（不排名）、實踐任務、反思、歷程檔案、知識節點、學科地圖。
- **Color world**（供 Phase 4 tokens，本文件只定方向）：備課紙的暖白、粉筆墨綠（現站 `#14532d/#166534` 的延續）、鉛筆灰、批改紅只作警示、螢光筆黃只作標記。拒絕 assistant 現況藍 `#2563eb`——那是外掛產品的顏色（audit P0-4）。
- **Signature**：**證據線（evidence thread）**——同一條成長循環脊柱貫穿八區：每個區域頁頂部都回答「這一步在你的循環裡是哪一環、上一步的證據是什麼、下一步去哪」。八區不是八個產品，是同一循環的八個工作面（呼應 `product-architecture.json` doctrine）。Signature 必須在 ≥5 處可見：首頁循環圖、Pathways 步驟列、課程頁「實踐任務」出口、Assessment 短板圖、Portfolio 時間軸、AI 面板脈絡標籤。
- **Defaults rejected**：
  1. 八個等權 pill 導覽（現況）→ 三組導覽 Explore／Develop／Connect & Reflect，組名說出教師意圖，區名說出工作面。
  2. AI chat 島在頁尾（現況）→ AI 是全站支援層：頁首常駐入口＋各步脈絡面板，永遠帶著「你在哪一步」的上下文；無 AI 路徑永遠可見。
  3. 同一種灰邊框卡片裝一切（現況）→ 卡片分型：入口卡／任務卡／內容卡／證據卡（見 `page-patterns.md` §3），掃讀即可分辨「去逛／要做／要讀／我的紀錄」。

## 2. IA 原則

1. **一級結構誠實**（修 P0-1）：八區是真實同級頁面，各有自己的 h1、URL、捲動長度；nav 順序＝sitemap 順序＝心智順序。範例案例是 Pathways 內的一個入口（示範資料狀態），不再是其他區的容器。
2. **單一 workspace**（修 P0-2）：範例與自己的案例是同一 workspace 的兩種資料狀態（example / mine），同一組步驟、同一個 AI 支援層、同一份 Portfolio。切換狀態不換產品。
3. **意圖分組，不按組織分組**：Explore（我想懂）／Develop（我想變好）／Connect & Reflect（我想連結與回顧）。組是導覽輔助，不是新的一級頁面——不做三個組首頁，避免多一層空殼（P0-3 教訓）。
4. **共享實體、單一真相**：知識節點、學科、能力（D01–D15）、課程、資源、證據、成長循環、歷程成果被八區引用，不複製（`product-architecture.json` sharedDataModel）。介面後果：同一實體在任何區出現，名稱、狀態、下一步動作一致；點任何實體都去它的家（課程→Library 閱讀頁、節點→Knowledge 詳情、證據→Portfolio）。
5. **誠實狀態、教師語言**：未建成的服務明示「籌備中＋現在能做什麼」，不假裝有課／有工具／有真人社群；但用教師語言，不用內部語言（不寫 pending-human-approval、partial、MVP）。狀態對照表見 §7。
6. **公開閱讀、個人資料本機**：Explore 三區與課程閱讀免註冊、免 key；個人證據只存本機，匯出／刪除在 Portfolio 一處完成；AI key session-only。
7. **定位感**（修 P0-5）：sticky 頁首＋目前區標示＋breadcrumb（區 › 學科/課程/節點）＋每區自己的長度；清單型內容搜尋／篩選優先，不全量攤開（Knowledge 63 節點、Library 清單）。

## 3. 導覽模型

```
┌────────────────────────────────────────────────────────────────────┐
│ [OEW 字標]  Explore ▾   Develop ▾   Connect & Reflect ▾   [AI 支援] [EN|繁中] │
│              Academy     Pathways    Community                     │
│              Knowledge   Studio      Portfolio                     │
│              Library     Assessment                                │
└────────────────────────────────────────────────────────────────────┘
```

| 組 | 意圖（教師心裡的話） | 區 | 一句話職責 |
|---|---|---|---|
| **Explore** 探索 | 「我想先懂這個領域」 | Academy 專業課程 | 21 學科地圖：這門學科在教什麼、有哪些課可上 |
| | | Knowledge 知識圖譜 | 概念、理論、方法與彼此的關聯；概念→課程直達 |
| | | Library 開放資源庫 | 可讀的課程（微模組）與每課末尾的延伸閱讀 |
| **Develop** 發展 | 「我想把課上得更好」 | Pathways 學習路徑 | 成長循環 workspace：證據→診斷→路徑→實踐→反思 |
| | | Studio 教學工作室 | 現在就能做的實踐任務；UbD 設計工具籌備中 |
| | | Assessment 能力評量 | 我的短板在哪、進步了多少（不排名、無總分） |
| **Connect & Reflect** 連結與反思 | 「我想聽別人怎麼看、回顧自己」 | Community 專業社群 | 目前：另一觀點（agent）preview；真人社群籌備中 |
| | | Portfolio 專業歷程 | 我的紀錄：保存、匯出、刪除都在這裡 |
| **AI 學習支援**（支援層，非第九區） | 「這一步我需要幫忙」 | — | 頁首常駐入口＋各步脈絡面板；七角色見 `patterns/ai-learning-support.md` |

決策說明：

- **Portfolio 歸 Connect & Reflect 而非 Develop**：它的任務是回顧與帶走，不是進行中的發展工作；且與 Community 同組可自然呈現「我的紀錄 ↔ 別人的觀點」的對照。風險：教師可能預期在 Develop 找自己的進度——由 Pathways workspace 內的「已保存到 Portfolio」就近連結與 Assessment 的歷程連結補位，不靠導覽猜測。
- **Assessment 歸 Develop**：短板／進步是發展決策的輸入（下一步學什麼），不是結案報告。
- **AI 不進導覽組**：進組即暗示它是目的地；支援層必須在任何一步都可達、且帶脈絡。頁首按鈕＋脈絡面板＋（桌機）右側 drawer，見 ai-learning-support pattern。
- 桌機：三組為下拉選單（hover＋鍵盤可達，選單內每區一句話職責）；目前區在組標籤與選單項同時標示。行動：漢堡選單內三組分段直列，AI 支援與語言切換在選單外常駐。詳見 `page-patterns.md` §2。
- 語言：English primary＋繁中 toggle（既定決策）；區名雙語呈現規則「English 主名＋繁中副名」全站一致（修 P1-5），`lang` 屬性正確標記切換後的內容語言。

## 4. 內容模型（實體 → 家 → 出現處）

| 實體 | 家（canonical 頁） | 也出現在 | 點擊行為 |
|---|---|---|---|
| 學科 Discipline（21） | Academy 學科頁 | Knowledge 篩選、Library 分組、Pathways 路徑 | → 學科頁（課程＋概念節點＋籌備狀態） |
| 知識節點 Node（63） | Knowledge 節點詳情 | Academy 學科頁、課程內文、Library | → 節點詳情（定義、關係、直達課程） |
| 課程 Course／微模組（14＋pilot） | Library 閱讀頁 | Academy、Pathways 路徑步驟、Knowledge 詳情 | → 閱讀頁（目錄、時間、實踐任務出口） |
| 能力 Competency（D01–D15） | Assessment 維度視圖 | Pathways 診斷、Portfolio、課程標籤 | → Assessment 對應維度（短板／進步） |
| 證據 Evidence | Portfolio 紀錄 | Pathways 步驟、Assessment、Community（同意後） | → Portfolio 該筆紀錄 |
| 成長循環 Growth cycle | Pathways workspace | 首頁（續走入口）、Portfolio、Assessment | → workspace 目前步驟 |
| 實踐任務 Authentic task | Studio 任務頁 | 課程末尾、Pathways 實踐步 | → Studio 任務（做完回寫證據） |
| 外部資源 Resource | 課程末尾 further reading | Library（僅已核准者） | → 原始來源（標來源與授權） |

規則：**任何清單項都必須帶脈絡跳轉**（修 P0-3/P1-3）——Academy 學科卡進「該學科篩選後的課程＋節點」，不是全部連到同一個 `#library`；Knowledge 節點詳情給可點課程連結，不是「去下面找」。

## 5. 頁面層級與深度

- 深度上限 3：首頁 → 區頁 → 詳情頁（學科／節點／課程／任務／紀錄）。不做第 4 層；課程內文用頁內目錄錨點，不拆子頁。
- 每區一張區首頁（landing）回答三件事：這區幫我做什麼、我現在的狀態（有無進行中循環／紀錄）、第一個動作。無狀態時給範例或瀏覽入口，不給空殼。
- URL 契約見 `sitemap.md`；實作形式（多頁靜態 vs 單頁路由）是 Phase 4 決策，但 URL 語意與標題階層先定，遷移對照表在 sitemap §4。

## 6. 跨區接縫（IA 的真正考題）

八區的價值在接縫，不在各區本身。每條接縫必須是可點的下一步，不是文案指路（修 P0-2 的「start with the assistant below」）：

| 接縫 | 從 → 到 | 攜帶的脈絡 |
|---|---|---|
| 診斷→路徑 | Pathways 確認假設 → 路徑生成 | 已確認的能力維度、證據摘要 |
| 路徑→課程 | Pathways 路徑步驟 → Library 閱讀頁 | 步驟位置、完成後返回點 |
| 課程→實踐 | Library 課程末尾 → Studio 任務 | 課程、對應能力、範例/自己的案例狀態 |
| 實踐→證據 | Studio 任務完成 → Portfolio＋Pathways 反思步 | 任務成果自動成為新證據草稿（教師確認才保存） |
| 節點→課程 | Knowledge 詳情 → Library 閱讀頁 | 節點、學科 |
| 學科→課程/節點 | Academy 學科頁 → Library 篩選清單／Knowledge 篩選 | 學科篩選狀態 |
| 評量→路徑 | Assessment 短板 → Pathways 新循環／調整路徑 | 短板維度（教師選擇才啟動，不自動） |
| 紀錄→觀點 | Portfolio/Pathways → Community 另一觀點 | 逐次同意、payload 預覽（既有 consent 流程） |
| 任何步→AI | 任一步 → AI 脈絡面板 | 目前步驟、已確認證據、角色（Tutor/Coach/…） |
| 範例→自己 | Pathways 範例狀態 → 自己的案例狀態 | 同一 workspace、清空範例資料、保留步驟位置教學 |

## 7. 誠實狀態對照（內部狀態 → 公開頁呈現）

依據 baseline §3（教師實際能完成什麼）與 2026-12-11 核准更新（14 微模組＋Backward Design pilot 已 approved；`product-architecture.json` gap 欄已落後，以 baseline 為準）。

| 區 | 內部狀態 | 公開頁呈現（教師語言） | 現在能做 |
|---|---|---|---|
| Academy | partial | 學科頁明示每學科「有課／籌備中」 | 瀏覽 21 學科、進有課學科的課程與概念 |
| Knowledge | partial（最接近完整） | 不需狀態標籤；無課節點給相關概念 | 搜尋/篩選 63 節點、直達課程 |
| Library | partial | 只呈現可讀課程；外部資源僅已核准者作延伸閱讀 | 讀 14 微模組＋pilot、接實踐任務 |
| Pathways | partial | 範例案例完整可走；自己的案例可走、路徑為建議 | 完整成長循環（範例＋自己） |
| Studio | planned（僅文案） | 明示「設計工具籌備中」，首屏給現在能做的實踐任務 | 彙整的實踐任務（微模組任務＋範例實驗） |
| Assessment | partial | 「初步評估，不認定專業能力」；貼 JSON 降為進階 | 看短板／進步維度視圖 |
| Portfolio | partial | 明示紀錄只存本機、可匯出/刪除 | 保存/還原/匯出 MD·JSON/刪除 |
| Community | partial（preview） | 明示「另一觀點（AI agent），不是真人社群；真人社群籌備中」 | 同意後取得另一觀點、accept/edit/ignore |
| AI 支援 | partial | 明示 BYOK、key 只存本次瀏覽、無 AI 也能走完 | 4 agents 支援循環各步 |

## 8. 本文件不決定（交 Phase 4／parent）

- 視覺 tokens、字體、品牌標誌（P0-4/P1-7）——本文件只給 color world 方向。
- 實作形式：多頁靜態 vs 單頁路由、lazy-load（P2-7）；URL 契約先行（sitemap）。
- 語言 toggle 的內容覆蓋範圍（全站雙語 vs 主介面雙語＋課程原文）——IA 只要求規則一致、`lang` 正確。
- 圖譜視覺化（P2-2）、短板圖表形式（P2-3）——pattern 內給資訊規格，不給圖表選型定案。
