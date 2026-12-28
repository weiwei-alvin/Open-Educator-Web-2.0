# OEW 預設模式 Worker

老師與評審不用貼金鑰就能用真 AI。2026-12-28 起模型來源改
Cloudflare Workers AI 免費額度（戴良維 Ollama Cloud 沒錢），不用任何模型金鑰。

- 模型：`@cf/meta/llama-3.3-70b-instruct-fp8-fast`（env.AI binding）。
  選它因為官方文件確認支援 function calling 與 JSON mode，agent 委派與
  假設 schema 都需要；Qwen2.5-Coder 中文較好但是程式專用、未列工具呼叫。
- 入口：`POST /default/v1/chat/completions`（OpenAI 相容 SSE）、
  `GET /default/status`。訪客帶 Authorization 直接拒絕，不收訪客金鑰。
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

`ALLOWED_ORIGINS` 部署時填 OEW 網站與示範呼叫端網域（逗號分隔）。
唯一 secret 是 `IP_HASH_SECRET`；不需要 Ollama 或其他模型金鑰。

## 未驗證

- 真模型中文品質、tool_calls 與 JSON schema 實際輸出（本機無 AI binding）。
- `agent/tests/worker.e2e.mjs` 待改 mock AI binding 或 `wrangler dev --remote` 重跑。
