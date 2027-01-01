# judge-walk — 評審走查證據（已核准）

本目錄放評審（judge）走查的證據與清單，與 `evidence/device-check-20270101/`
（裝置檢查）及 `evidence/ticket-19/`（同意流程網路紀錄）並列。

## 走查路徑（公開 URL，免登入、免金鑰）
1. 首頁 https://open-educator-web-2-0.pages.dev/zh/（英文 /en/）
2. 線上學院與 Backward Design 大綱（M0–M8）
3. 任一模組節次互動（翻面卡、版本切換等主元件）
4. 微課程入口 /zh/micro-course：同意卡出現前零連線，同意後才連預設模式 Worker
5. agent 描述 https://open-educator-web-2-0.pages.dev/agent-manifest.json

## 證據清單（逐項附日期、裝置／瀏覽器、結果）
- [x] 首頁與學院截圖（桌機＋390px 手機首屏）— 2027-01-01，球球，英文頁
  `01-home-en-20270101-1920px.png`、`01-home-en-20270101-390px.png`、
  `02-academy-en-20270101-1920px.png`、`02-academy-en-20270101-390px.png`
- [x] 大綱九模組截圖 — 2027-01-01，球球，英文大綱頁
  `03-syllabus-en-20270101-1920px.png`、
  `03-syllabus-modules-m0-m5-en-20270101-1920px.png`、
  `03-syllabus-modules-m6-m8-en-20270101-1920px.png`
- [x] M5 校準樣本截圖 — 2027-01-01，球球，英文 5.7 節
  `04-m5-calibration-en-20270101-1920px.png`、
  `04-m5-calibration-samples-en-20270101-1920px.png`
- [x] 微課程工作表截圖 — 2027-01-01，球球，英文微課程同意前畫面
  （未按同意連線；同意卡未在此畫面出現）
  `05-micro-course-preconsent-en-20270101-1920px.png`
- [x] agent 描述截圖 — 2027-01-01，球球
  `06-agent-manifest-20270101-1920px.png`
- [ ] 示範呼叫端同意卡截圖（待示範呼叫端公開部署，尚未公開）
- [ ] 同意前網路紀錄零請求（DevTools，待蒐集）
- [ ] 同意後一次邀請走完＋交回摘要（待蒐集）
- [ ] check_site 頁面檢查（Chrome 機器重跑）結果原文 — 2027-01-01 球球實跑，
  中英微課程頁檔案面各 22 項全 PASS，頁面檢查 P1 因本機網路環境
  `net::ERR_SSL_PROTOCOL_ERROR` 未完成（P2-P6 未檢查），原文與方法見
  `evidence/check-site-20270101/`；待能直連公開站的機器重跑後勾選
- [ ] <2 分鐘 YouTube 連結（待錄）

截圖來源說明（誠實標示）：2027-01-01 以 headless Chrome 拍攝，
畫面為本機 build 最新 main（`e9aff57`）後啟動的站台，英文頁、
無瀏覽器位址列；桌機 1920px、手機 390px 視窗。同日真瀏覽器已在
Cloudflare 主站逐頁核對相同畫面（首頁、學院、大綱 M0–M8、M5 5.7、
微課程同意前、agent-manifest），內容一致；線上站台的 390px 實拍
仍未驗證。

## 誠實標示
試行草稿、未經專家審查、pilot 進行中；未驗證成效不宣稱。
回饋後端未接線（workers/feedback 未部署），送出回 unavailable。
agent-manifest 的 llm_router／byok_router 仍為 localhost 範本值，待正式值。
