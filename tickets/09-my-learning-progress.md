# 09: My Learning＋進度建議

**Phase:** Phase 0
**Blocked by:** 05 狀態機、08 共同實驗
**Status:** ready-for-agent
**依據:** SPEC.md（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

My Learning 頁：一鍵續學上次位置、進行中課程與狀態、待回報實驗、今日建議任務。進度管理員 progress_tracker 以 Progress Engine 計算＋規則建議呈現（完成度、停滯、待回報），代理人不推測數字；站內提醒待回報。五種進度（學習／掌握／實作／實踐／能力）分開顯示，能力維度在對照表完成前顯示「待建置」。

## Acceptance criteria

- [ ] 續學回到正確單元與狀態
- [ ] 待回報項目與提醒正確出現、回報後消失
- [ ] 五種進度數字與實際紀錄一致（抽查三項）
- [ ] 無總分、無排名字眼

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
