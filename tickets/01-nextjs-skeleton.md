# 01: Next.js 骨架

**Phase:** Phase 0
**Blocked by:** None（可立即開始）
**Status:** ready-for-agent
**依據:** SPEC.md（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

雙語路由、雙門首頁、七個區域頁面殼與設計 token 就緒，下一張票可直接填課程內容。詳見 WORK-ORDER-01（本票為索引，執行依該派工單全文）。

## Acceptance criteria

- [ ] npm run build 與 lint 無錯誤
- [ ] / 導向 /zh；雙門首頁中英完整，切換停留同頁
- [ ] 七區頁面雙語無 404、無空白、無未翻譯 UI
- [ ] Academy 21 科五大領域對照 SPEC §4
- [ ] 手機 390px 無溢出、console 無 error
- [ ] 無金鑰入 repo；本機 commit 未 push

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
