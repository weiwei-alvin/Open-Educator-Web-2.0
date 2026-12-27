# 10: Supabase＋登入同步

**Phase:** Phase 0／1
**Blocked by:** 05 第二步（狀態機與成長檔案）
**Status:** ready-for-agent（可延 Phase 1）
**依據:** SPEC.md（對應章節見內文）；執行前先讀 SPEC.md、AGENTS.md、PROGRESS.md。

## What to build

Supabase 專案與 schema（SPEC §11）、RLS 全表啟用預設拒絕；Email／Google 登入；本機進度、教案、回報、反思合併上雲（衝突以狀態機規則＋時間戳解，伺服器為準）；換裝置登入看見同一份成長檔案。未登入體驗不變。金鑰只走環境變數，service role 只在伺服器端。

## Acceptance criteria

- [ ] RLS 測試：他人帳號讀不到私人資料（附證據）
- [ ] 登入後本機資料完整上雲，無遺失
- [ ] 換瀏覽器登入，進度與檔案一致
- [ ] 未登入全流程仍可走完
- [ ] repo 無真實金鑰

## 通則

- 本機分支 commit、更新 PROGRESS.md；push／部署／開 PR 須戴良維逐次核准（票面另有註明者從其註明）。
- 做的人不驗自己：交票附證據，由小卡或另一 AI 逐項驗收。
- 未實作功能明示即將開放／planned，不假裝可用；無金鑰模式誠實標示。
- 回報格式：做了什麼（檔案清單）、驗證證據、未完成／與規格不符、分支名與 commit hash。
