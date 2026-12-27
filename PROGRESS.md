# PROGRESS.md — Open Educator Web 2.0 進度

最後更新：2026-12-24（Claude，票 02）

## 目前狀態
- Repo 建立：2026-12-24，公開，預設分支 main。1.0 repo（Open-Educator-Web）未更動，維持上線備援。
- `SPEC.md` v0.1 已推上 main（commit d8aa4c5）：Next.js＋Vercel＋Supabase、雙門首頁、21 科五大領域、原生 LMS、逆向設計三單元切片、共同實驗兩週三層、成長檔案私人預設、9 個代理人、Open Agentic Web 互通重驗、雙語中文為主、資料模型與 RLS、分期與驗收標準。
- 程式碼：票 01 Next.js 骨架已在分支 `feat/nextjs-skeleton` 完成，2026-12-24 經戴良維核准推上同名遠端分支；待小卡驗收，未合併 main、未開 PR、未部署。Supabase 專案未開，Vercel 未綁定。

## 已定案（2026-12-24 戴良維裁示）
- 使命：讓老師得到受教育與培訓的機會；首頁感覺「我可以一起試」；雙門並列（本輪實驗＋我的卡點）。
- 共同實驗：兩週一輪、同一主題大家一起試、三層參與（旁觀／試一次／完整）；初期編輯部出題，後期老師提案投票；第一輪「AI 的答案，錯在哪裡？」一個似是而非的關鍵錯誤。
- 成長檔案：主要給老師自己回顧，預設私人，分享逐筆同意；不排名不打分。
- 學科：二十一科五大領域定案（SPEC §4）。
- LMS：原生自建，Moodle 只作參考；第一堂課逆向設計三單元垂直切片，整條路走完；雙語同步、中文為主。
- 技術：Next.js＋Vercel＋Supabase；未登入 local-first 免註冊。
- 新 repo 名 Open-Educator-Web-2.0；賽後接管時再評估改名互換。

- 視覺（戴良維，票 01 執行中裁示）：2.0 配色不必延續 1.0 黃綠色票，以有質感為準。Claude 採用「稿紙、藍黑墨水、紅筆」：冷白紙面、淡綠格線、藍黑文字與深色面，紅色只用於批改記號。SPEC §10「沿用 1.0 黃綠色票」尚未改寫，待戴良維或小卡更新。
- 語言（戴良維，2026-12-24 票 01 期間裁示）：兩種語言各自獨立。中文頁只用中文、英文頁只用英文，頁面上不並列對照；中文頁只保留專有名稱 Open Educator Web、Open Stack、AI。AGENTS.md「術語中英對照」與 SPEC §5.4「術語保留英文對照」、§8.2 的 planned 標示字樣尚未配合改寫，票 02 課程內容動工前需先更新。

## 未定事項（SPEC §13）
能力架構版本（78 項五級 vs 15 領域）、網域與 1.0 下線時機、提醒管道、投票轉換判準、商業模式與成本上限、語音反思隱私、授課代理人模型來源。

## 已知環境問題
- Codex 在小卡 VM 的執行元件缺失（code-mode host 不存在），2026-12-24 派工四票因此失敗、無檔案更動；修復前實作派 agy（需自動核准旗標）或補習班電腦 Claude。
- GitHub 連接器無建 repo 權限；建 repo 走瀏覽器，推檔案走連接器正常。

## 下一步（待戴良維裁示順序）
1. 審定 SPEC.md v0.1。
2. 建 Next.js 骨架（App Router、雙語路由、雙門首頁殼）＋ Supabase 專案與 RLS 初始 schema。
3. 逆向設計三單元雙語內容（中文定稿先行）→ LMS 切片實作 → 交叉驗收。
4. Open Agentic Web 互通：公開 agent network JSON、Open Stack peer composition 重驗、官方檢查。
5. 黑客松投稿材料（英文文案、截圖、兩分鐘影片），截止 2027-01-12 00:00 台北。

## 紀錄
- 2026-12-24：repo 建立；SPEC.md v0.1 推上 main（d8aa4c5）；AGENTS.md 與本檔建立。
- 2026-12-24（Claude）：票 01 Next.js 骨架，分支 `feat/nextjs-skeleton`。
  - 做了什麼：`/zh`、`/en` 雙語路由，根路徑導向 `/zh`，切換語言停留同頁；雙門首頁；七區頁面殼；21 科五大領域；18 個代理人名冊（全部標 planned）；i18n 字典與缺譯 fallback；CSS variables 色票；`.env.example`；README 啟動說明。
  - 驗證層級：只到本機（Windows、Node 24.19、Chrome）。`npm run build`、`npm run lint`、`npm test` 通過；正式建置版逐頁自動檢查通過（14 頁、1280／390／320px）。未做：CI、部署、實機手機、Safari／Firefox、真人試用、獨立驗收。
  - 未完成：診斷、課程、登入、書庫連線與代理人皆未實作，頁面已標示。
  - 待裁示：
    1. 派工單 WORK-ORDER-01 不在 repo，本次依使用者訊息內的規格執行。
    2. SPEC §3 的 Pathway 與 Assessment 不在票 01 的七區內，未建頁。
    3. SPEC §8.1 與 §8.2 的舊編號 5、6 重複，名冊採 A／B／I 編號。
    4. SPEC §8.2 規定只有成長夥伴直接面對老師，但教學導師「住在課程裡實際教學」，兩者關係需釐清（影響票 03）。
    5. SPEC §3 把成長檔案標為需登入，§2、§14-4 則承諾未登入可用本機資料。頁面未提登入。
  - 下一步：小卡驗收票 01；通過後由戴良維決定合併，再開始票 02。
- 2026-12-24（Claude）：票 01 小卡驗收為有條件通過，修正兩項，同一分支。
  - Academy 第 11 科「課程設計」底下標示第一堂課「如何教現在完成式」（Teaching the Present Perfect with Backward Design）即將開放；頁首改為「第一堂課準備中，其餘學科陸續開放」，中英同步。
  - `package.json` 加上 `engines.node` `>=22.18`，與 README 一致（`package-lock.json` 同步）。
  - 驗證（本機）：`npm run lint`、`npm test`（2 項）、`npm run build` 通過；`/zh/academy`、`/en/academy` 皆看得到第一堂課標示；全站自動檢查 358 項通過。
  - 下一步：小卡複驗；戴良維核准後才合併 main。
- 2026-12-24（Claude）：依裁示分開兩種語言，同一分支。
  - 中文頁移除學科、領域、第一堂課的英文對照，以及代理人英文代號；「規劃中（planned）」改為「規劃中」。英文頁內容不變。
  - 新增 `tests/languages.test.ts`：中文字典混入英文、英文字典混入中文、英文缺譯，任一項都會讓 `npm test` 失敗。
  - 驗證（本機）：`npm run lint`、`npm test`（5 項）、`npm run build` 通過；全站自動檢查 360 項通過；14 頁逐頁掃描，除語言切換連結外沒有另一種語言。
- 2026-12-24（Claude）：票 02 課程 tracer，分支 `feat/course-tracer-unit1`（從 main 32cbabf 開出）。
  - 做了什麼：課程內容格式（JSON 內容、JSON Schema、跨區塊檢查）；第一堂課單元一中英雙語五步（看班級、判斷、翻開寫作、錯位診斷、反思）；課程目錄頁與單元播放器；Academy 第 11 科可進入課程；進度存 `localStorage`，可續學、可重新開始；術語表 `content/glossary.ts`。新增開發依賴 `ajv`（執行 JSON Schema 驗證，不進瀏覽器）。
  - 標示：試行草稿，未經專家審查（Draft pilot）；案例標為示範用彙總資料；回饋標明事先寫好、不是 AI 產生。
  - 驗證層級：只到本機（Windows、Node 24.19、Chrome）。`npm run lint`、`npm test`（17 項）、`npm run build` 通過；壞內容使 build 失敗並指出位置；單元一中英各在 1280／390／320px 走完一遍；全站自動檢查通過。未做：CI、部署、實機手機、Safari／Firefox、真人試用、專家審查、獨立驗收。
  - 待裁示：
    1. 票面寫「僅 9/28 嘗試」；1.0 原稿（MOD-C01）的定義是「嘗試使用超過一次」，32% 是「嘗試的結構中用對的比例」。數字未動，頁面採原稿定義，SPEC §5.4 建議補上。
    2. 票面「術語中英對照」與「中英頁各自獨立」不能同時照做。頁面不並列，對照放在術語表並由測試檢查；中文頁標示用「試行草稿」而非 Draft pilot。
    3. SPEC §5.5 的審查狀態沒有 Draft pilot，schema 多加了 `draft-pilot`。
    4. 中文頁保留兩句英文例句，因為那是老師要教的語言；例句由 Claude 撰寫，待審查。
  - 未完成：單元二、三（票 03、04）、狀態機與成長檔案（票 05）。
  - 下一步：小卡驗收票 02。
- 2026-12-26（Claude）：票 19 微課程 agent network，本機分支 `feat/micro-course-network`，建立在 `feat/course-tracer-unit1`（票 02）之上，因為流程要打開單元一。未推送、未部署。
  - 做了什麼：三個 agent（成長夥伴、卡點診斷員、教學導師）的 network、manifest 與 CORS；`/zh/micro-course`、`/en/micro-course`；預設模式 Worker（`workers/default-mode/`）；示範呼叫端（`agent/caller/`）。官方 runtime 原樣放在 `agent/vendor/agentic-web/`，沒有改動。
  - 假設的格式檢查放在 Worker：失敗重試一次，再失敗改用固定規則模式，並在畫面上明說。
  - 創辦人故事選「OEW 頁面顯示」，不分享 `get_story`；故事頁面屬於票 20，這裡沒有做。
  - `/invite/agent-manifest.json` 給其他網站的 AI 邀請用，和根目錄那份用同一份 network，但不列 actions。原因：manifest 只要列了 actions，呼叫端就會載入 bridge；bridge 壞掉時整個邀請會卡住。
  - 同意卡顯示完整送出內容，一段對話只邀請一次。示範呼叫端自己的 AI 也用 OEW 的 Worker，所以邀請之前的對話就會經過 Worker，頁面上有寫。
  - 驗證層級：只到本機、假模型、Chrome。`npm run build`、`npm run lint`（0 錯誤、2 警告）、`npm test` 31 項、Worker 23 項、流程 22 項通過；官方 `check_site.mjs`（2775370）以 `--local-site` 執行結果 PASS。未做：真的模型跑這份三 agent network、公開 HTTPS、公開網址的官方檢查、部署後的紀錄檢查、Safari／Firefox、實機手機、獨立驗收。
- 2026-12-27（Claude）：票 04 工作表與票 05 第一步，本機分支 `feat/worksheet-portfolio`，建立在 `feat/micro-course-network`（票 19）之上，因為主線要從微課程頁接到單元一與工作表。未推送、未部署。
  - 票 04：單元三開放，11 個欄位，現在完成式與 take／cost 兩份範例；教案自動存在瀏覽器，可下載 Markdown、列印；10 條檢查規則（成果看不見、證據只看選答案、任務附提示、缺嘗試率或數字、活動停在填空、沒拿掉提示、缺平行任務等）。
  - 一小步、預測、對照三格不預填，範例只放在旁邊。缺成果、證據任務、活動、一小步或預測任一格，不能標記完成。
  - 票 05 第一步：成長檔案頁列出困難、假設、一小步、預測與單元一進度；回來時接續提問；匯出 Markdown 與 JSON；可逐筆刪除。課堂回報與反思屬於第二步，頁面標示即將開放。
  - 紀錄格式與票 06 共用，key 是 `oew:portfolio:v1`。
  - 驗證層級：只到本機、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 49 項、`npm run build`、工作表瀏覽器測試 17 項、票 19 流程測試 22 項通過。未做：CI、部署、Safari／Firefox、實機手機、紙本列印、真人試用、獨立驗收。
  - 與規格不同或待裁示：
    1. SPEC §5.4 寫「教學導師在此陪改」。目前的檢查是固定規則，頁面明說不是 AI，沒有接模型。
    2. 兩份範例與檢查文字由 Claude 撰寫，待戴良維審中文。
    3. SPEC §7.1 提到匯出檔可再匯入，票 05 第一步沒有列，尚未做，頁面有說明。
    4. 票 19 的教學導師指示仍寫「目前只有一堂課能上」，合併時要決定是否提到單元三。
  - 下一步：小卡驗收票 04 與票 05 第一步；戴良維決定是否推送。
- 2026-12-27（Claude）：票 06 站內微課程入口，本機分支 `feat/bottleneck-door`，建立在 `feat/worksheet-portfolio`（票 04、05 第一步）之上，因為後段直接接它的工作表與紀錄。未推送、未部署。
  - 做了什麼：首頁門二把老師寫的文字帶到 `/[locale]/micro-course`（只放在記憶體，不進網址、不儲存、不送出）；老師可選 AI 對話或固定選項；確認假設後列出單元一、工作表、一小步與預測的進度；都做完後顯示學習、探索、實踐三卡摘要。
  - 固定選項（`content/option-tree.ts`）：四種情況，每種三個假設，依後兩題的答案改變順序、支持與反證，並各有工作表草稿。頁面標明不是 AI、不分析老師寫的文字。選「都不是」時明說還沒有適合的原因。
  - AI 額度用完、模型故障、格式錯誤或對話載入失敗時，OEW 頁面改用這套固定選項，老師寫過的話會帶過去。示範呼叫端仍用票 19 的通用版本。
  - 驗證層級：只到本機、假模型、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 58 項、`npm run build`、門二流程 14 項、工作表 17 項、票 19 流程 22 項通過；官方 `check_site.mjs`（2775370）以 `--local-site` 執行結果 PASS。未做：真的模型、CI、部署、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 與規格不同或待裁示：
    1. 十二個假設與工作表草稿由 Claude 撰寫，沒有附研究出處，待戴良維審查；頁面標示試行草稿、未經專家審查。
    2. SPEC §5.6 第 4 步的真人故事屬於票 20，這裡沒有做；第 6 步的方法卡與出處仍待票 02 補。
    3. AI 對話選定的假設只預填「還缺的證據」，其他欄位留空，不由程式代寫。
  - 下一步：小卡驗收票 06；戴良維審固定選項的中文，並決定是否推送。
- 2026-12-27（Claude）：票 06 文案修改，依戴良維逐句指定，分支 `feat/bottleneck-door`，中英文同步。流程與邏輯沒有改。
  - 改了八處：微課程頁開場；單元一適用說明（相近用法、學生不開口、AI 對話的摘要）；假設 `check-mismatch`、`first-language`、`not-revisited`、`learned-apart`、`afraid`；`learned-apart` 的工作表成果草稿。
  - 驗證層級：只到本機、假模型、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 58 項、`npm run build`、門二流程 14 項通過。沒有測試斷言舊文案，所以斷言沒有改。
  - 推送：戴良維 2026-12-27 核准推送 `feat/bottleneck-door`，票 04、05 第一步的 commit 包含在內。未開 PR、未合併、未部署。
  - 下一步：小卡驗收票 04、05 第一步與票 06。
