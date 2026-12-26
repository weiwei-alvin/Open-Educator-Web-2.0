# 07: Open Stack 可選展示＋同意卡

**Phase:** Phase 0（可選，不擋主線）
**Blocked by:** None（可立即開始）
**Status:** ready-for-agent
**依據:** SPEC.md v0.6（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

Open Stack 是小卡的提案、非核心願景、非比賽門檻（SPEC §8.4）。本票只做可選展示：白話同意卡（將送出什麼／不會送出什麼）後在瀏覽器載入並執行 Open Stack 圖書館員 agent 定義，結果附來源與授權；未同意不送出任何資料，送出內容去識別化。公開 network JSON 與官方檢查已移票 19，不在本票。

## Acceptance criteria

- [ ] 未同意時無跨站請求（網路紀錄可證）
- [ ] 同意後結果附來源與授權欄位
- [ ] 只改 Open Stack 規則、不動主站，結果會變
- [ ] 同意紀錄可在本機查看送出了什麼
- [ ] 展示頁明示此為可選展示，不宣稱核心功能

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰／scripted 模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
