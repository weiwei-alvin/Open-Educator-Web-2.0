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
- [ ] 首頁與學院截圖（桌機＋390px 手機首屏）
- [ ] 大綱九模組截圖
- [ ] M5 校準樣本截圖
- [ ] 微課程工作表截圖
- [ ] 示範呼叫端同意卡截圖（待示範呼叫端公開部署）
- [ ] 同意前網路紀錄零請求（DevTools）
- [ ] 同意後一次邀請走完＋交回摘要
- [ ] check_site 頁面檢查（Chrome 機器重跑）結果原文
- [ ] <2 分鐘 YouTube 連結（待錄）

## 誠實標示
試行草稿、未經專家審查、pilot 進行中；未驗證成效不宣稱。
回饋後端未接線（workers/feedback 未部署），送出回 unavailable。
agent-manifest 的 llm_router／byok_router 仍為 localhost 範本值，待正式值。
