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
npx wrangler deploy
```

部署後把 Worker 網址設進 Vercel 環境變數 `FEEDBACK_WORKER_URL`（Preview＋Production），
網站回饋表單即可送出；未設定前網站誠實顯示暫時無法送出。

## 匯出回饋

```bash
curl -H "Authorization: Bearer <EXPORT_TOKEN>" https://oew-feedback.<帳號>.workers.dev/export
```

## 測試

```bash
node --test tests/feedback-worker.test.mjs
```
