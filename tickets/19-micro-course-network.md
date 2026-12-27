# 19: 微課程 agent network 與瀏覽器 runtime

**Phase:** Phase 0
**Blocked by:** 02 課程 tracer（程式已完成；驗收可與本票平行）
**Status:** ready-for-agent
**依據:** SPEC.md v0.6（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

發布可攜微課程 agent network：公開 agent-manifest.json、oew_micro_course.network.json（data-only resolved JSON）、links.json，附 CORS；瀏覽器 runtime 真執行三個 agent（成長夥伴 front、卡點診斷員、教學導師）與委派。Worker 預設模式：Ollama Cloud DeepSeek V4.1 Flash :1017 關閉思考、allowlist 鎖定、每月 US$20 硬上限與子上限（SPEC §10.1）、scripted fallback 誠實標示。Site actions 分段誠實（SPEC §8.3）：不分享 get_story（故事由 OEW 頁面呈現，見票 20）、寫入只在 OEW 頁面經老師確認。Spike 證據見 SPEC 附錄 A；spike 程式碼與原始結果整理進 repo。部署與使用 Ollama key 前停下來等戴良維核准。

## Acceptance criteria

- [ ] 公開三檔可讀、CORS 正確，network 只含三個真 agent
- [ ] 免 key 預設模式真委派；換困難輸入假設 visibly 不同
- [ ] site action 在指明 origin 真呼叫；拒絕寫入就不寫
- [ ] 預算熔斷與限流測試通過；熔斷降 scripted 並明說
- [ ] 官方 check_site.mjs 在公開 HTTPS 網址 PASS，輸出附上
- [ ] 永不外流欄位經假個資測試不外流；private context allowlist 為空

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰／scripted 模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
