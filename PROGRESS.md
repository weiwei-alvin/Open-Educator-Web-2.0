# PROGRESS.md — Open Educator Web 2.0 進度

最後更新：2026-12-27（Claude，SPEC 0.6.1 補正）

## 目前狀態（2026-12-26）
- SPEC v0.6 已由戴良維審定，取代 v0.5：微課程 agent 可被其他人的 AI 經同意邀請合作、培訓走到老師卡住處、網站是回來受培訓的家；Open Stack 更正為小卡提案、降可選展示（peer 非比賽門檻）；站內門二與外部邀請統一流程、三卡降摘要；公開 network 只發布成長夥伴、卡點診斷員、教學導師三個 agent；模型 DeepSeek V4.1 Flash :1017 經 Cloudflare Worker 預設模式，每月 US$20 硬上限。
- 預設模式 spike（Claude，2026-12-26）五項完成：跨網域載入／委派／site action、Worker 限流熔斷、模型比較（DeepSeek 多層欄位 30/30）、參考 runtime 行為、官方 check_site 本機 PASS。證據與未驗證清單見 SPEC 附錄 A；公開 HTTPS 重跑前不得宣稱官方檢查通過。
- 票務依 v0.6 調整：新增票 19（微課程 network 與 runtime）、票 20（示範呼叫端與交回）；票 07 拆為 Open Stack 可選展示；票 05 拆兩步（第二步不等票 03，2026-12-27 裁示）；票 06 改站內微課程入口；票 11 前置移除 07。關鍵路徑：02→19；02→04→05 第一步→08；到齊後→20→11→12。
- 票 01 已合併 main（PR #1，642205b）。票 02 分支 feat/course-tracer-unit1 完成（f930087），待小卡獨立驗收，未合併、未部署。Vercel 未綁定、Supabase 未建立（2026-12-25 查證）。
- 下一步：小卡獨立驗收票 02；票 19 正式開工（部署與使用 Ollama key 前須戴良維核准）。

---
## 歷史紀錄（2026-12-24）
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
- 2026-12-26（Claude）：預設模式 spike，分支 `spike/default-mode`，2026-12-26 經戴良維核准 push 並開草稿 PR；未合併、未部署。
  - 做了什麼：`spikes/default-mode/` 收錄 Worker、兩個測試網站、測試、模型實測的原始結果與 `REPORT.md`，給票 19 參考，不是票 19 的實作。
  - 依戴良維裁示：模型鎖 `deepseek-v4.1-flash:1017`；每 session US$0.05；每 IP 每天 10 個 session。創辦人故事由 OEW 頁面呈現，不用跨站 `get_story`。
  - 驗證層級：只到本機。帳本 10、Worker 18、瀏覽器 9、runtime 19 項通過（假模型）；真模型實測與官方 `check_site.mjs` PASS 是在改上限之前跑的。
  - 未完成：schema 檢查與重試、三個 agent、公開 HTTPS、獨立驗收，都屬票 19。
- 2026-12-27（Claude）：SPEC 0.6.1 補正，分支 `docs/spec-0.6-rulings`（從 main 8c6216c 開出），草稿 PR，只改文件。
  - 做了什麼：票 05 第二步不等單元二（戴良維裁示）；故事改由 OEW 頁面呈現、不分享 `get_story`；示範呼叫端的同意卡須顯示全文；AGENTS.md 兩句同意原則；票 09、13 改稱程式規則；票 09、10、14 前置寫明是 05 第二步。
  - 驗證層級：只核對文件之間的前置與用語，沒有執行測試。
  - 下一步：戴良維審閱，決定是否合併。
