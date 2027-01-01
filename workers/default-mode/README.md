# OEW 預設模式 Worker

老師與評審不用貼金鑰就能用真 AI。2026-12-28 起模型來源改
Cloudflare Workers AI 免費額度（戴良維 Ollama Cloud 沒錢），不用任何模型金鑰。

- 模型：`@cf/meta/llama-3.3-70b-instruct-fp8-fast`（env.AI binding）。
  選它因為官方文件確認支援 function calling 與 JSON mode，agent 委派與
  假設 schema 都需要；Qwen2.5-Coder 中文較好但是程式專用、未列工具呼叫。
- 入口：`POST /default/v1/chat/completions`（OpenAI 相容 SSE）、
  `GET /default/status`、`GET /default/session`（領短效 token）。
  訪客帶 Authorization 直接拒絕，不收訪客金鑰。
- 短效 session token（ST-02，2027-01-01）：每次呼叫前先領 token，
  綁 session 代號與 Origin、15 分鐘到期、nonce 一次性（帳本防重放）；
  過期／偽造／重放／錯誤 Origin 一律 401。簽章 secret 用
  `SESSION_SECRET`，未設用 `IP_HASH_SECRET`。
- scripted fallback（ST-01）：預算熔斷、模型故障、格式兩次不符，
  診斷請求一律降固定規則假設並以 `X-OEW-Mode: scripted` 與
  `X-OEW-Reason` 明說原因，不回錯誤讓流程斷掉。
- 免費額度保護（寫死，環境變數只能調低）：每日 200 次請求、每小時 60 次、
  單一 session 30 次、單一 IP 每天 10 個 session。超限降固定規則模式並明說，
  台灣時間換日／整點自動恢復。每日跨過 50%、80% 各記一次警示 log。
- 同意邊界不變：同意前不呼叫本 Worker（呼叫端頁面固定問題）。
- 不記錄對話內容與 IP（IP 只存含日期的 HMAC 雜湊）。

## 部署（需戴良維核准）

```sh
cd workers/default-mode
npx wrangler secret put IP_HASH_SECRET   # 隨機長字串
npx wrangler deploy
```

`ALLOWED_ORIGINS` 已填 Vercel 正式／git-main 網域與 pages.dev 轉址網域；
示範呼叫端部署後再加它的網域（逗號分隔）。
唯一 secret 是 `IP_HASH_SECRET`；不需要 Ollama 或其他模型金鑰。

## 未驗證

- 真模型中文品質、tool_calls 與 JSON schema 實際輸出（本機無 AI binding）。
- `agent/tests/worker-mock.test.mjs` 以 mock AI binding 驗 handler 邏輯（ST-03）；
  `agent/tests/worker.e2e.mjs` 是舊 Ollama 版，待 `wrangler dev --remote` 重跑或退役。
