# 11: 部署＋E2E 驗收

**Phase:** Phase 0
**Blocked by:** 04、05 第一步、06、08、19、20
**Status:** ready-for-agent（部署須戴良維核准）
**依據:** SPEC.md v0.6（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

綁定 Vercel，Preview 部署公開暫時網址；E2E 自動化走 SPEC §14.1 demo 驗收與 §14.2 首版路徑（雙門、微課程、單元一、工作表、預測本機接續、中英切換、同意）；手機版面檢查。Production 發布不在本票，須另行核准。

## Acceptance criteria

- [ ] Preview 網址公開 HTTPS 可開，雙語正常
- [ ] E2E 全綠，報告附上；本機／CI／部署結果分開陳述
- [ ] 手機 390px 主要頁面無溢出，console 無 error
- [ ] 官方 check_site 在公開網址 PASS，輸出附上

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰／scripted 模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
