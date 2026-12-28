# 預設模式 spike（測試用，不是票 19 的實作）

2026-12-26 由 Claude 執行，給票 19 參考。結論與數字見 [`REPORT.md`](REPORT.md)。

未部署。網站內容全部是假資料。

| 位置 | 內容 |
|---|---|
| `worker/` | 預設模式 Worker：`policy.js` 上限與價格、`ledger.js` 帳本、`index.js` 請求處理 |
| `sites/` | 假的 OEW（兩個 agent）與示範呼叫端 |
| `tests/` | 帳本單元測試、Worker 測試、真 Chrome 跨網域測試、參考 runtime 行為測試（`runtime.e2e.mjs`）。上游都是假模型 |
| `bench/` | 兩個模型的實測與補測（`diagnose.mjs`），需要 Ollama key |
| `tools/check-site.mjs` | 對本機測試站跑官方 `check_site.mjs`，模型經 Worker 連到真的 Ollama Cloud |
| `results-2026-12-26/` | 實測數字、盲評題與對照表、官方檢查的完整輸出 |

```shell
git clone https://github.com/cognizant-ai-labs/agentic-web ../agentic-web   # 測試時的版本：2775370
npm ci
npm test && npm run test:worker && npm run test:browser
BENCH_FAKE=1 npm run bench                 # 先用假模型確認腳本能跑
node tests/runtime.e2e.mjs                 # 參考 runtime 的行為
OLLAMA_API_KEY=… npm run bench             # 真的模型，花費上限約 US$0.9（2026-12-26 實際約 US$0.03）
OLLAMA_API_KEY=… node bench/diagnose.mjs   # 補測與對帳
OLLAMA_API_KEY=… node tools/check-site.mjs deepseek-v4.1-flash:1017
```

需要 Node 22.18 以上與 Chrome（路徑不同時設 `CHROME`）。金鑰只從環境變數讀，不要寫進檔案。
`npm run bench` 執行期間，同一個 Ollama 帳號不要做別的事，否則 `/api/usage` 的帳單對照會混在一起。
在 Claude 雲端環境用 Network secret 時：`OLLAMA_API_KEY` 填占位字，並設 `NODE_USE_ENV_PROXY=1`、`NO_PROXY=127.0.0.1,localhost`。

實測當時 Worker 的 allowlist 有兩個模型，上限是每 session 30 次、每 IP 每天 3 個 session。裁定後改為只留 `deepseek-v4.1-flash:1017`、每 session US$0.05、每 IP 每天 10 個 session，所以現在 `npm run bench` 的完整流程只跑 DeepSeek。gpt-oss 仍可直接呼叫比較。
