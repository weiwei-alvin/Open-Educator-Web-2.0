# FIX-22／23／24 投稿包準備（2026-12-29）

狀態：準備完成，部署、錄影、邀請均待戴良維核准後執行。誠實標示：試行草稿、未經專家審查、pilot 進行中；不宣稱未驗證成效、社群、跨站寫入。

## FIX-22 示範呼叫端部署準備
- 來源 `agent/caller/`，wrangler 名 `oew-demo-caller`，預定網址 https://oew-demo-caller.pages.dev（Vercel 環境變數 CALLER_ORIGIN 已預填）。
- 部署指令（核准後）：`npm run build:agent` 後以 wrangler 部署 `dist/demo-caller` 至 Cloudflare Pages。
- 驗證清單：公開可達 200；同意前網路紀錄零請求（DevTools 截圖）；同意後一次邀請走完；交回摘要 schema。
- check_site：檔案面 22/22 PASS（2026-12-28）；頁面檢查需 Chrome 機器重跑，結果如實記錄於此，未過不宣稱通過。

## FIX-23 投稿文案（英文草稿）
Open Educator Web is a training and co-experiment space for teachers: learn a teaching method, try it in your classroom, and try it together with peers. The first course is Backward Design, taught through a present-perfect case. Its micro-course agent can be invited into a teacher's own AI — only after explicit consent — bringing training to where the teacher is struggling. Draft pilot: content is a trial draft, not yet expert-reviewed; pilot in progress.
- 截圖清單：首頁、學院雙軌、大綱九模組、M5 校準樣本、微課程工作表、示範呼叫端同意卡。
- 影片：2 分鐘內、戴良維親自講解、公開 YouTube（待錄）。
- network 證明：agent-manifest.json 公開網址＋示範呼叫端互通紀錄（部署後補）。

## FIX-24 pilot 邀請準備（不寄出）
- 本人走查紀錄模板：日期／裝置／走完路徑／卡住處／分鐘。
- LinkedIn 邀請訊息定版在 workspace（華語案例審過後邀華語老師）；2–3 位老師、15 分鐘、回饋三題。
- 回饋每日整理表：日期／來源／停下來想的地方／奇怪的句子／想留下來的地方／處置。
