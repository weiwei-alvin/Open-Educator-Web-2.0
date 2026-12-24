# 02: 課程 tracer：內容格式＋單元一可上

**Phase:** Phase 0
**Blocked by:** 01 Next.js 骨架
**Status:** ready-for-agent
**依據:** SPEC.md（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

老師能完整上完單元一「為什麼教了卻不會用？」：現在完成式案例、先判斷證據、即時回饋、揭曉數據（24/28、32%、9/28，不得更動）與錯位診斷。課程內容為結構化資料並經 schema 驗證，播放器與內容分離；進度存本機，離開可續學。中英雙語、中文為主，標示 Draft pilot。

## Acceptance criteria

- [ ] 內容 schema 驗證通過，錯誤內容會被擋下並指出位置
- [ ] 單元一中英各走完一遍：判斷→回饋→揭曉→診斷，輸出隨選擇改變
- [ ] 中途離開重開，回到上次位置
- [ ] 手機無溢出、console 無 error
- [ ] 數據與 Draft pilot 標示正確

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
