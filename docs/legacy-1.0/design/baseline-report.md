# OEW Redesign Phase 1 — Baseline Report（現況基準）

- 日期：2026-12-11（Asia/Taipei）
- 範圍：`~/workspace/proactivity/open-educator-web-agentified/` 本機檔案 + 線上站文字擷取（https://open-educator-web.pages.dev/ ，`browser.open` 文字版，2026-12-11 擷取）
- 方法：唯讀稽核。未修改任何 production 檔案；本報告與 `design/audits/design-audit.md` 為唯一產出。
- **截圖狀態：pending parent headless。** 本報告的視覺判斷全部來自程式碼（`index.html` 內嵌 style、`workspace.css`、`assistant.css`、JS 產生的 DOM），尚未經截圖／真機驗證；像素級結論（實際換行、溢出、對比實測）待 parent 以 headless 瀏覽器補截圖後確認。

---

## 1. 現況一句話

單頁靜態站（vanilla HTML/CSS/JS，無框架、無 build step、無 `package.json`），把「八區產品架構」壓縮成一頁長捲動頁面：資料層（JSON）遠比介面層成熟——能力架構、16 學科、知識圖譜、14 微模組、學習／教學／支援系統規格都已結構化且多數經創作者核准，但公開介面仍是原型級排版，四個區域（Library／Assessment／Portfolio／Community）甚至不是獨立區塊，而是 JS 注入在「範例案例」底下的卡片。

## 2. 目前 IA（資訊架構）

### 2.1 導覽宣稱 vs 實際 DOM 順序（不一致）

頂部 `nav.areas`（`index.html:31-41`）順序：
Academy → Knowledge → Library → Pathways → Studio → Assessment → Portfolio → Community → AI assistant（9 個 pill 連結，非 sticky、無 active 狀態）。

實際頁面由上而下（靜態 HTML + JS 注入）：

| # | 區塊 | 來源 | 備註 |
|---|---|---|---|
| 1 | Hero：H1、tagline、一句價值主張、兩個文字連結 CTA | `index.html:24-30` | 無視覺、無主次 CTA 區分 |
| 2 | Pathways：6 種學習模式卡片 | `index.html:43-62` | 卡片僅為 anchor 連結，無模式狀態 |
| 3 | Example case（範例案例）：7 步成長循環 workspace | `guided-demo.js` 注入 `#example-case-app` | 巢狀在 Pathways section 內 |
| 4 | Portfolio 卡（保存／匯出／刪除） | `workspace-integration.js:208` 注入 `#workspace-tools` | 巢狀在 Example case 內，h3 |
| 5 | Library 卡（外部資源清單 + 14 微模組全文閱讀） | `workspace-integration.js:244` | 同上 |
| 6 | Assessment 卡（貼上診斷 JSON 驗證） | `workspace-integration.js:366` | 同上 |
| 7 | Community 卡（peer 觀點 preview/consent） | `workspace-integration.js:404` | 同上 |
| 8 | Academy：4 知識領域 × 16 學科卡片 | `index.html:65-93` | 16 張卡全連到同一個 `#library`，無學科篩選 |
| 9 | Knowledge：知識圖譜搜尋／篩選／詳情 | `index.html:95-104` + `knowledge-graph-ui.js` | 初始渲染全部 48 個節點按鈕 |
| 10 | Studio：一段說明文字 | `index.html:106-109` | 無工具、無互動 |
| 11 | AI assistant：BYOK chat（720px 高）+ agents 面板 + settings | `index.html:111-122` + `runtime/` | 頁面最底部附近 |
| 12 | Why this exists（理念） | `index.html:123-129` | 短理念段，符合公開站原則 |

後果：點 nav 的 Library／Assessment／Portfolio／Community 會跳到範例案例中段的卡片（anchor 存在，但語意位置錯誤）；nav 順序與捲動順序不符，使用者無法建立空間記憶；四區沒有自己的 h2，標題階層為 h2 Pathways → h3 Example case → h3 Portfolio/Library/…。

### 2.2 資料層 IA（成熟，與介面脫節）

- 六層階層 L1 Domain → L2 Discipline（16）→ L3 Module → L4 Course → L5 Unit → L6 Knowledge Node（48 節點／42 typed edges）；D01–D15 能力領域（45 competencies）為橫向核心層（`core-disciplines.json`、`competency-framework.json`、`knowledge-graph.json`，皆 approved）。
- 課程：MOD-C01 Backward Design pilot（40 分鐘，approved）+ 14 原創微模組（25–40 分鐘，approved 2026-12-11）；`curriculum-map.json` 12 模組中僅 MOD-C01 為 pilot，其餘 11 為 planned，P0 path = MOD-F01→C01→C02→C03。
- 系統規格：System 01 Curriculum（approved）、02 Learning（doctrine-pending-creator-review）、03 Instructional（draft-pending-creator-review）、04 Learning Support（doctrine-pending-creator-review）；`product-architecture.json` status = `architecture-defined-implementation-partial`；`reference-implementation.json` = `prototype-approved`，7 道 validation gates 無一全 met，hold-scaling。
- Agent 層：4 agents（growth_companion／challenge_diagnoser／learning_path_designer／reflection_partner），site actions 含公開讀取（framework／curriculum／disciplines／graph／micro-modules／systems）與 draft/save；bridge 只分享公開讀取。Peer 站為本機 contract preview，未跨站部署驗證。

### 2.3 文件新舊落差（baseline 需注意）

部分規格文件已落後於實作，引用時須以資料檔為準：

- `product-architecture.json` 各區 `gapZh` 與 `docs/reference-implementation-and-architecture.md` 仍寫「14 微模組與 pilot 待核准」；實際 `micro-modules.json`／`backward-design-module.json` 已 approved（2026-12-11），README 亦已更新。
- README「Limits」仍寫「尚未部署到公開 HTTPS URL」「partner 只收到兩個公開讀取」；實際已部署 pages.dev，bridge 公開讀取已多於兩個。
- `systems-ui.js`（System 03 呈現層級篩選）未被 `index.html` 載入，頁面亦無 `[data-level-filter]` 元素——孤兒檔案，該功能等於未上線。

## 3. 八區功能狀態（implemented / partial / planned）

判定基準：以「教師在公開頁面上實際能完成什麼」為準，資料檔存在但無介面者不算 implemented。

| 區域 | 狀態 | 已實作（頁面可用） | Partial／缺口 | Planned |
|---|---|---|---|---|
| **Academy** 專業課程 | Partial | 16 學科總覽（4 領域分組）、Featured course 說明 | 學科卡無內容頁、無篩選、全部連同一 anchor；DISC-01／DISC-04 無對應模組；L3/L5 除範例分支外未逐學科建置 | 學科課程頁、專業分流路徑 |
| **Knowledge** 知識圖譜 | Partial（最接近完整） | 48 節點搜尋、學科篩選、詳情（定義＋typed relations）、預設顯示 KN-TRANSFER | 純清單＋文字詳情，無圖形化；8/48 節點無對應課程，詳情只能導向其他概念；節點與課程無深連結（不能從節點直接開課） | 圖譜視覺化、節點→課程直達 |
| **Library** 開放資源庫 | Partial | 14 微模組全文站內閱讀（essential question→反思→further reading）、Build my learning path 按鈕 | 先列 14 筆外部候選資源（純文字、pending-human-approval、不可點讀）再列微模組，兩份清單語意混淆；無搜尋／篩選／學科分組；閱讀詳情在清單下方展開，無目錄、無進度 | 文獻分級庫、授權確認、D03/D04/D06/D09/D13 覆蓋 |
| **Pathways** 學習路徑 | Partial | 6 模式入口卡、範例案例完整成長循環（證據→假設確認/拒絕→課程→實踐→反思→短板/進步）、學習路徑生成（核准模組＋受限實驗） | 模式卡只是 anchor，不記錄／不切換模式狀態；路徑生成結果只回一句 status 文字，無路徑視圖；個人化路徑未接 UI | 模式選擇與切換、路徑視圖、進度追蹤 |
| **Studio** 教學工作室 | Planned（僅文案） | 一段說明＋連回 Library/Academy | 無任何工具；實踐任務散在範例案例與微模組內文 | UbD 設計工具（Stage 1–3）、教案／教材編輯、對齊檢查 |
| **Assessment** 能力評量 | Partial | 診斷 JSON 結構驗證（核准 competency/resource、拒絕引用與數字信心）、短板／進步維度視圖（不排名） | 介面是「貼上 JSON」的開發者接縫，非教師流程；自由文字 chat 回覆未驗證（runtime 無攔截 hook）；無人工評分校準 | 精熟驗收流程、AI 評分校準、案例評量 UI（assessment/ 僅文件） |
| **Portfolio** 專業歷程 | Partial | 本機保存（確認後）、重載還原、Markdown/JSON 匯出、delete-all、敏感欄位 sanitizer | 只有成長循環一種紀錄；無歷程時間軸／版本／成果檔案；CSV、Obsidian 格式未支援；卡片埋在範例案例內，易被誤認為範例的一部分 | 課程成果／教案／證據整合、CSV、Obsidian 匯出 |
| **Community** 專業社群 | Partial（preview） | Peer 觀點：payload 預覽、逐次同意、accept/edit/ignore、本機 contract preview 標示 | 無真人社群；peer 傳輸在本機瀏覽器內模擬，payload 不離開瀏覽器；跨站 peer 未部署驗證 | 真人社群、同儕互評、共同備課、跨站 peer |
| **AI assistant**（跨區支援層） | Partial | BYOK chat、4 agents、save 確認對話框、隱私提示、載入失敗 fallback 文案 | 位於頁面底部，與成長循環 workspace 分離（兩套入口）；7 個 AI 角色由 4 agents 兼任；真實 provider 行為未驗證；chat 高 720px 固定 | 逐角色流程、Practice Partner、真實 BYOK 驗證 |

補充：學習支援 8 機制中僅 diagnostic-system 為 implemented，其餘 7 為 partial（`learning-support-system.json`）；Reference Implementation 8 項支援中僅 rubrics implemented，UbD 工具與同儕教案互評 planned。

## 4. 測試狀態

- 本次實跑：`node --test "tests/*.test.mjs"` → **112 tests，112 pass，0 fail**（2026-12-11 本機，約 3.7 秒）。23 個測試檔（含 stub/helper），涵蓋 guided demo、persistence、micro-modules 核准門檻、diagnosis validation、peer consent、knowledge graph、product architecture、systems integration 等。
- 測試性質：Node 邏輯／資料契約測試（scripted model，不呼叫 LLM provider）。**無**瀏覽器 E2E、無視覺迴歸、無 a11y 自動稽核、無真實 BYOK provider 驗證、無 3 位教師 pilot——這些在規格中均標示未執行（WCAG 2.2 AA 完整稽核未做）。
- 線上站文字擷取確認：hero、Pathways 6 卡、Academy 16 學科、Knowledge 搜尋、Studio 文案、assistant 隱私提示與「Connecting the assistant…」fallback、理念段皆在線上；JS 注入的 workspace 卡片未出現在文字擷取中（擷取限制，不代表線上缺失）。

## 5. 視覺現況（程式碼判讀，截圖待補）

### 5.1 色彩

- 無設計 token 系統。頁面主色深綠 `#14532d`／`#166534`（僅宣告為 `--ns-primary/--ns-accent` 與 workspace current step 邊框），但 assistant 區塊在 `assistant.css` 把 `--ns-primary/--ns-accent` 覆寫為藍色 `#2563eb`、背景硬編碼白色 `#ffffff`——同一頁兩套品牌色，chat 像外掛產品。
- 其餘色彩幾乎只有灰階邊框 `#8886`／`#8888` 與警示棕 `#b45309`（example-data-status／blocked-note 左邊框）。卡片無背景色、無陰影、無層級色。
- `color-scheme: light dark` 已宣告，但 body 未設背景／文字色，assistant 與 consent 卡（`#fffbeb`）硬編碼淺色——深色模式下預期出現「深底頁面＋白色 chat 島」，對比與一致性待截圖確認。

### 5.2 字體與排版

- 全站 `system-ui, sans-serif`，無品牌字體、無 CJK 字體指定（繁中落回系統預設，各平台不一致）。
- 無字級 scale：h1–h6 全為瀏覽器預設大小與 margin；唯一自訂是 `.tagline` 1.25rem 與 eyebrow .85rem uppercase。標題與內文的層級感弱，長頁面掃讀困難。
- `lang="en"` 但頁面大量繁中內容（學科名、模式名）未標 `lang="zh-Hant"`，螢幕閱讀器發音與斷行受影響；英中混排無一致規則（有的中文在前、有的英文在前）。
- 行高 1.6、欄寬 max-width 960px 置中——閱讀欄本身合理，但所有內容（卡片格、workspace、chat）共用同一欄寬，無寬窄節奏。

### 5.3 版面與密度

- 單欄長捲動：靜態 22 個 article＋guided demo 約 7 張 workspace 卡＋4 張工具卡＋Library 兩份 14 項清單＋Knowledge 48 個節點按鈕全量渲染＋720px chat。資訊密度極高且無收合、無分頁、無「目前位置」指示；nav 非 sticky，捲到中段即失去導覽。
- 卡片語言單一：`.domains article` 與 `.workspace-card` 都是 1px 灰邊框圓角盒，Academy 學科、Pathways 模式、診斷假設、工具卡外觀幾乎相同，無法從視覺區分「瀏覽入口／要操作的任務／唯讀內容」。
- 按鈕無樣式系統：workspace 按鈕僅 `font: inherit; padding`，呈現瀏覽器預設外觀；nav 是 pill 連結；hero CTA 是純文字連結；runtime chat 按鈕是藍色填滿——四種按鈕語言並存，主行動（Confirm diagnosis、Save）與次要行動無視覺主次。
- 表單：textarea/select 全寬堆疊，Assessment 三個 textarea 無可見 label（僅 aria-label＋placeholder），placeholder 含 JSON 範例，對教師不友善。
- 響應式：僅 assistant 有 760px breakpoint；卡片格用 auto-fit minmax(220px,1fr) 可縮，但 steps pills、nav pills 在窄螢幕預期多行纏繞；chat 720px 固定高在手機上佔據多屏。待截圖確認。
- 無圖像、無圖示、無 logo／favicon、無 meta description——品牌識別為零，分享預覽與書籤皆為預設。

### 5.4 無障礙（程式碼層面）

- 已有：aria-label 導覽、section aria-labelledby、KG detail aria-live、steps aria-current、status role、按鈕 type=button、外部連結 rel=noopener。
- 缺：skip link、`:focus-visible` 樣式（全站無 focus 規則，鍵盤焦點僅靠瀏覽器預設）、prefers-reduced-motion、表單可見 label、中文 lang 標記、current step 僅以邊框色＋粗體區分（色覺依賴低但對比未驗證）。
