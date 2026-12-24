# 07: 同意卡＋Open Stack 互通

**Phase:** Phase 0
**Blocked by:** 06 卡點門
**Status:** ready-for-agent
**依據:** SPEC.md（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

三卡探索卡經白話同意卡（將送出什麼／不會送出什麼兩欄）後，在瀏覽器載入並執行 Open Stack 圖書館員 agent 定義，結果附來源與授權。公開 agent network JSON 就緒，官方檢查（build_network --check／check_partner）通過。未同意不送出任何資料；送出內容去識別化。

## Acceptance criteria

- [ ] 未同意時無跨站請求（網路紀錄可證）
- [ ] 同意後結果附來源與授權欄位
- [ ] 只改 Open Stack 規則、不動主站，結果會變
- [ ] 官方 network 檢查通過，輸出附在回報
- [ ] 同意紀錄可在本機查看送出了什麼

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
