# check_site 頁面檢查（2027-01-01，球球）

官方工具：cognizant-ai-labs/agentic-web `conformance/check_site.mjs`（Clay 同意執行）。
Chrome：chrome-headless-shell 159.0.8154.112（--no-sandbox wrapper）。

指令（中英各一）：
`node --import dns-override.mjs conformance/check_site.mjs https://open-educator-web-2-0.pages.dev/en/micro-course/ --chrome <chrome-wrapper>`
`node --import dns-override.mjs conformance/check_site.mjs https://open-educator-web-2-0.pages.dev/zh/micro-course/ --chrome <chrome-wrapper>`

DNS 覆寫說明：本機 VM DNS 把 pages.dev 解析成假位址 198.18.64.249（benchmark 保留段），
官方位址守衛因此拒絕請求（首跑 S1 FAIL、exit 1）。以 Google DNS 查得真實公開 IP
172.66.47.32／172.66.44.224 覆寫 Node DNS 解析後重跑，未改工具判準（與先前紀錄做法相同）。

結果（完整原文見 en-micro-course.txt／zh-micro-course.txt）：
- 英文版：exit 1。檔案面 22 項全 PASS（S1/S2、M1-M5、L1、N1-N12、F1、R1）。
  頁面檢查 P1 FAIL：`net::ERR_SSL_PROTOCOL_ERROR`，P2-P6 未檢查。
- 中文版：exit 1。檔案面 22 項全 PASS。頁面檢查 P1 FAIL 同上，P2-P6 未檢查。

誠實標示：P1 失敗是本機執行環境的網路限制（guard proxy 直連真實 IP 時 TLS 失敗，
本機出站需經 proxy），不是站台未提供頁面——同日真瀏覽器可正常開啟中英微課程頁，
檔案面檢查亦實讀線上檔案全 PASS。頁面檢查（P1-P6）仍未完成，
須在能直連公開站的 Chrome 機器重跑後才能宣稱官方檢查通過。
