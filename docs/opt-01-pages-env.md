# OPT-01 Pages 環境變數清單

Cloudflare Pages 建置必須設定（缺任一，agent/build.mjs 建置失敗，
不再用 127.0.0.1:8787 / localhost:3000 預設）：

- OEW_ORIGIN=https://open-educator-web-2-0.pages.dev
- DEFAULT_MODE_URL=https://oew-default-mode.alvinthisis.workers.dev
- CALLER_ORIGIN=https://oew-demo-caller.pages.dev（示範呼叫端未部署，先佔位，部署後改實際網域）

投稿網址建議：https://open-educator-web-2-0.pages.dev/en/micro-course/
官方檢查：cognizant-ai-labs/agentic-web 的 conformance/check_site.mjs，
中英文皆須 Result: PASS（含 P2–P6）。
