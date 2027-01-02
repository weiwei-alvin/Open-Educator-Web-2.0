# OPT-05 投稿清單逐項狀態（2027-01-02 更新：示範呼叫端線上驗證後同步）

清單來源：`docs/submission/FIX-22-23-24-prep.md`（2026-12-29 投稿包準備）與派工列的七項。
核對方式：repo 檔案查證＋公開 URL 實際抓取（2027-01-01）；2027-01-02
同步示範呼叫端線上驗證結果。沒查到的不宣稱完成。
兩場投稿截止分清：**Beyond 截止 2027-01-04 06:00 台北**；
**OPT-05（Open Agentic Web）截止 2027-01-12 00:00 台北**（PROGRESS.md
記載）。本清單是 OPT-05 那場，Beyond 是另一場、截止較早。

| 項目 | 狀態 | 證據 |
|---|---|---|
| 公開 URL | 完成（主站＋示範呼叫端） | 主站 https://open-educator-web-2-0.pages.dev 已上線（PROGRESS.md 2027-01-01 部署驗證，推 main 自動部署）；英文首頁 /en/ 實際抓取正常。示範呼叫端 https://oew-demo-caller.pages.dev 已於 2027-01-01 經小艾老師核准由小卡部署上線（Pages 專案連同一 repo，見 `docs/demo-caller-deploy-prep.md`），主站中英文狀態文案已同步更新。Vercel 為備援。 |
| `.json` agent 描述 | 部分（正式值已上） | https://open-educator-web-2-0.pages.dev/agent-manifest.json 公開可達（2027-01-01 實抓），含 network `oew_micro_course`、front_man `growth_companion`、中英 description 與 sample_queries。`llm_router.base_url` 與 `byok_router` 已為正式網址（localhost 範本值已消失，OPT-01 部署預設）；`agent_mcp.available: false` 仍待。產生邏輯在 `agent/build.mjs`。 |
| runtime | 部分 | 官方 runtime 原樣放在 `agent/vendor/agentic-web/` 未改動；manifest 標 `self_contained_runtime: true`。官方 check_site 2027-01-01 實跑中英微課程頁：檔案面各 22 項全 PASS，頁面檢查 P1 因本機環境 TLS／proxy 限制 FAIL、P2–P6 未檢查（`evidence/check-site-20270101/`），未過不宣稱通過，待能直連公開站的 Chrome 機器重跑。 |
| 介面 | 完成（主站）；回饋後端未接線 | 中英雙語站上線，Backward Design 九模組與微課程入口可用。回饋 Worker 未部署、Pages env 未設 `FEEDBACK_WORKER_URL`，回饋送出誠實回 unavailable（PROGRESS.md 2027-01-01；`workers/feedback/wrangler.jsonc` 已標明未部署未接線）。登入與書庫連線未實作，頁面標「即將開放／規劃中」（README.md）。 |
| 英文材料 | 部分（文案定版草稿＋README 英文完整版完成） | 英文介面完整（`messages/en/` 與 zh 同步，/en/ 實抓正常）；英文投稿文案定版草稿已整理至 `docs/submission/submission-copy-en.md`（一言／短版／長版／評審走查／誠實狀態，球球 2027-01-01），待戴良維最後確認。README 英文完整版 `README.en.md` 已完成（球球 2027-01-01，與中文 README 互連，誠實狀態照實標示）。 |
| <2 分鐘 YouTube | 缺 | FIX-23 記載「2 分鐘內、戴良維親自講解、公開 YouTube（待錄）」；repo 內查無 YouTube 連結（2027-01-01 搜尋 youtube.com／youtu.be 無結果，legacy 除外）。 |
| 截圖 | 部分 | judge-walk 11 張英文截圖已入 repo `evidence/judge-walk/`（首頁與學院桌機＋390px、大綱九模組、M5 校準、微課程同意前、agent-manifest；來源誠實標示為本機 build 最新 main 拍攝、同日真瀏覽器核對主站一致，線上 390px 實拍未驗證）。示範呼叫端 2027-01-02 真瀏覽器線上中英各走完（同意卡→邀請→選假設→交回摘要→打開 OEW 微課程頁），同意卡與摘要頁面 PDF＋紀錄入 `evidence/judge-walk/`（`07-`／`08-demo-caller-*-online-20270102.pdf`、`demo-caller-online-verification-20270102.md`）；該次發現中文原始 JSON 外露、英文 AI 回中文兩問題，小卡已修推 main（`4aa0313`），Worker 已於 2027-01-02 核准部署（英文診斷煙霧測試回 agent 假設且無中文），修復後線上重走未驗。微課程英文模式 PR #6 已 cherry-pick 到現行 main（`361ed797`，霸丸；相關測試 8/8，完整 suite 未跑、真模型英文與部署後線上未驗）。OPT-03 UI 對齊檢查建議套用已推 main（`06ca7f0`，小卡；`npm test` 334/334 本機驗收重跑通過）。同意前零請求只有本機量測（外部請求 0），線上未驗；真手機未驗。2027-01-01 同意卡截圖存小卡工作區未入 repo。 |

## Worker 部署狀態（文件一致性）

- `workers/default-mode/`（oew-default-mode）：已部署上線。PROGRESS.md 2027-01-01 部署驗證記載 ALLOWED_ORIGINS 已加 pages.dev 新網域並實測 `/default/status` 回應；`wrangler.jsonc` 註解已由「尚未部署」修正為已部署與用途。重新部署仍需戴良維核准。
- `workers/feedback/`（oew-feedback）：未部署、未接線，KV id 為佔位符 `REPLACE_WITH_KV_NAMESPACE_ID`；`wrangler.jsonc` 已標明。本次未部署它。

## evidence/

現有 `evidence/device-check-20270101/`、`evidence/ticket-19/`、`evidence/judge-walk/`（11 張截圖＋2027-01-02 示範呼叫端線上同意卡／摘要 PDF 4 份＋驗證紀錄＋清單）與 `evidence/check-site-20270101/`（check_site 原文）。
