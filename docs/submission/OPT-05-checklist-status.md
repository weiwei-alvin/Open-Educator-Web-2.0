# OPT-05 投稿清單逐項狀態（2027-01-01 核對）

清單來源：`docs/submission/FIX-22-23-24-prep.md`（2026-12-29 投稿包準備）與派工列的七項。
核對方式：repo 檔案查證＋公開 URL 實際抓取（2027-01-01）。沒查到的不宣稱完成。
投稿截止（PROGRESS.md 記載）：2027-01-12 00:00 台北。

| 項目 | 狀態 | 證據 |
|---|---|---|
| 公開 URL | 完成（主站）；示範呼叫端未公開 | 主站 https://open-educator-web-2-0.pages.dev 已上線（PROGRESS.md 2027-01-01 部署驗證，推 main 自動部署）；英文首頁 /en/ 實際抓取正常。示範呼叫端 https://oew-demo-caller.pages.dev 依 FIX-22 仍待核准部署，英文首頁亦明寫「The cross-site demo caller is not publicly deployed yet」。Vercel 為備援。 |
| `.json` agent 描述 | 部分 | https://open-educator-web-2-0.pages.dev/agent-manifest.json 公開可達（2027-01-01 實抓），含 network `oew_micro_course`、front_man `growth_companion`、中英 description 與 sample_queries。但 `llm_router.base_url` 仍為 `http://127.0.0.1:8787/default/v1`、`byok_router` 為 localhost，正式版不得留範本值（SPEC.md）；`agent_mcp.available: false`。產生邏輯在 `agent/build.mjs`。 |
| runtime | 部分 | 官方 runtime 原樣放在 `agent/vendor/agentic-web/` 未改動；manifest 標 `self_contained_runtime: true`。官方 check_site 檔案面 22/22 PASS（2026-12-28），但頁面檢查需 Chrome 機器重跑，未過不宣稱通過（FIX-22、PROGRESS.md）。 |
| 介面 | 完成（主站）；回饋後端未接線 | 中英雙語站上線，Backward Design 九模組與微課程入口可用。回饋 Worker 未部署、Pages env 未設 `FEEDBACK_WORKER_URL`，回饋送出誠實回 unavailable（PROGRESS.md 2027-01-01；`workers/feedback/wrangler.jsonc` 已標明未部署未接線）。登入與書庫連線未實作，頁面標「即將開放／規劃中」（README.md）。 |
| 英文材料 | 部分 | 英文介面完整（`messages/en/` 與 zh 同步，/en/ 實抓正常）；FIX-23 英文投稿文案草稿已備（`docs/submission/FIX-22-23-24-prep.md`）。README 主要為中文，僅首段英文簡介；英文投稿文案仍為草稿、未定版。 |
| <2 分鐘 YouTube | 缺 | FIX-23 記載「2 分鐘內、戴良維親自講解、公開 YouTube（待錄）」；repo 內查無 YouTube 連結（2027-01-01 搜尋 youtube.com／youtu.be 無結果，legacy 除外）。 |
| 截圖 | 部分／缺投稿用整套 | FIX-23 截圖清單六張（首頁、學院雙軌、大綱九模組、M5 校準樣本、微課程工作表、示範呼叫端同意卡）未見整套存於 repo；repo 內圖片僅 `assets/brand/og/zh.png`、`en.png`。PROGRESS.md 記載過 390 首屏截圖存在 repo 外 workspace，未入版控。 |

## Worker 部署狀態（文件一致性）

- `workers/default-mode/`（oew-default-mode）：已部署上線。PROGRESS.md 2027-01-01 部署驗證記載 ALLOWED_ORIGINS 已加 pages.dev 新網域並實測 `/default/status` 回應；`wrangler.jsonc` 註解已由「尚未部署」修正為已部署與用途。重新部署仍需戴良維核准。
- `workers/feedback/`（oew-feedback）：未部署、未接線，KV id 為佔位符 `REPLACE_WITH_KV_NAMESPACE_ID`；`wrangler.jsonc` 已標明。本次未部署它。

## evidence/

現有 `evidence/device-check-20270101/` 與 `evidence/ticket-19/` 兩目錄。
`judge-walk`（評審走查）目錄說明／清單已備草稿，依派工指示推送前先回報小卡確認，本次未推。
