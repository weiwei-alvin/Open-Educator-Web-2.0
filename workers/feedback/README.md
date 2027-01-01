# OEW 回饋儲存 Worker（小卡）

接收網站 `/api/feedback` 轉來的老師回饋，存進 Cloudflare KV；匯出需 token。
只存老師填的內容與收到時間，不記錄 IP。

- `POST /`：JSON 回饋（unclear／unnatural／stay 至少一題，欄位長度上限與網站一致），回 201。
- `GET /export`：`Authorization: Bearer <EXPORT_TOKEN>`，回傳全部回饋 JSON（依收到時間排序）。

## 部署步驟（需戴良維核准後執行）

```bash
cd workers/feedback
npx wrangler kv namespace create FEEDBACK_KV   # 把產生的 id 填進 wrangler.jsonc
npx wrangler secret put EXPORT_TOKEN           # 自己設一組隨機長字串，妥善保存
npx wrangler secret put FEEDBACK_SECRET        # POST 共享密鑰（另一組隨機長字串，不進版控）
npx wrangler deploy
```

部署後把 Worker 網址設進 Vercel 環境變數 `FEEDBACK_WORKER_URL`（Preview＋Production），
並把同一組密鑰設進 Vercel `FEEDBACK_WORKER_SECRET`，網站回饋表單即可送出；未設定前網站誠實顯示暫時無法送出。

## 安全與保留政策（D-09）

- `POST /` 需標頭 `x-oew-feedback-secret` 等於 `FEEDBACK_SECRET`，否則 401；未設定回 503。匯出仍只認 Bearer `EXPORT_TOKEN`。
- 本文上限 8KB，超過回 413。
- 限流在 Worker 以 KV 計數（跨實例持續有效）：每個來源每小時 5 筆（網站只傳加鹽雜湊，Worker 看不到原始 IP）、全站每小時 200 筆。超限回 429。KV 非原子，極端並行可能略多放行。
- 保留：回饋寫入時設 180 天 TTL，到期 KV 自動刪除；需要更久請在期限內匯出並自行保存。計數鍵 2 小時內自動過期。

## 匯出回饋

```bash
curl -H "Authorization: Bearer <EXPORT_TOKEN>" https://oew-feedback.<帳號>.workers.dev/export
```

## 測試

```bash
node --test tests/feedback-worker.test.mjs
```
