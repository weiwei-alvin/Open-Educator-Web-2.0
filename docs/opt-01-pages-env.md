# OPT-01 Pages 環境變數清單

Cloudflare Pages 建置建議設定下列變數覆寫。未設時 agent/build.mjs
改用下列正式站公開網址當預設（不用 127.0.0.1:8787 / localhost:3000，
也不再因缺變數建置失敗——2027-01-01 霸丸查部署卡點時補上，
此前缺變數使 9c2e07b 之後的 Pages 部署全數失敗、線上停在舊版）：

- OEW_ORIGIN=https://open-educator-web-2-0.pages.dev
- DEFAULT_MODE_URL=https://oew-default-mode.alvinthisis.workers.dev
- CALLER_ORIGIN=https://oew-demo-caller.pages.dev（示範呼叫端未部署，先佔位，部署後改實際網域）

投稿網址建議：https://open-educator-web-2-0.pages.dev/en/micro-course/
官方檢查：cognizant-ai-labs/agentic-web 的 conformance/check_site.mjs，
中英文皆須 Result: PASS（含 P2–P6）。
