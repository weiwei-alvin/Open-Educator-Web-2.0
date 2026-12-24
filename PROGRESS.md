# PROGRESS.md — Open Educator Web 2.0 進度

最後更新：2026-12-24（小卡）

## 目前狀態
- Repo 建立：2026-12-24，公開，預設分支 main。1.0 repo（Open-Educator-Web）未更動，維持上線備援。
- `SPEC.md` v0.1 已推上 main（commit d8aa4c5）：Next.js＋Vercel＋Supabase、雙門首頁、21 科五大領域、原生 LMS、逆向設計三單元切片、共同實驗兩週三層、成長檔案私人預設、9 個代理人、Open Agentic Web 互通重驗、雙語中文為主、資料模型與 RLS、分期與驗收標準。
- 程式碼：尚未開始。Next.js 骨架未建，Supabase 專案未開，Vercel 未綁定。

## 已定案（2026-12-24 戴良維裁示）
- 使命：讓老師得到受教育與培訓的機會；首頁感覺「我可以一起試」；雙門並列（本輪實驗＋我的卡點）。
- 共同實驗：兩週一輪、同一主題大家一起試、三層參與（旁觀／試一次／完整）；初期編輯部出題，後期老師提案投票；第一輪「AI 的答案，錯在哪裡？」一個似是而非的關鍵錯誤。
- 成長檔案：主要給老師自己回顧，預設私人，分享逐筆同意；不排名不打分。
- 學科：二十一科五大領域定案（SPEC §4）。
- LMS：原生自建，Moodle 只作參考；第一堂課逆向設計三單元垂直切片，整條路走完；雙語同步、中文為主。
- 技術：Next.js＋Vercel＋Supabase；未登入 local-first 免註冊。
- 新 repo 名 Open-Educator-Web-2.0；賽後接管時再評估改名互換。

## 未定事項（SPEC §13）
能力架構版本（78 項五級 vs 15 領域）、網域與 1.0 下線時機、提醒管道、投票轉換判準、商業模式與成本上限、語音反思隱私、授課代理人模型來源。

## 已知環境問題
- Codex 在小卡 VM 的執行元件缺失（code-mode host 不存在），2026-12-24 派工四票因此失敗、無檔案更動；修復前實作派 agy（需自動核准旗標）或補習班電腦 Claude。
- GitHub 連接器無建 repo 權限；建 repo 走瀏覽器，推檔案走連接器正常。

## 下一步（待戴良維裁示順序）
1. 審定 SPEC.md v0.1。
2. 建 Next.js 骨架（App Router、雙語路由、雙門首頁殼）＋ Supabase 專案與 RLS 初始 schema。
3. 逆向設計三單元雙語內容（中文定稿先行）→ LMS 切片實作 → 交叉驗收。
4. Open Agentic Web 互通：公開 agent network JSON、Open Stack peer composition 重驗、官方檢查。
5. 黑客松投稿材料（英文文案、截圖、兩分鐘影片），截止 2027-01-12 00:00 台北。

## 紀錄
- 2026-12-24：repo 建立；SPEC.md v0.1 推上 main（d8aa4c5）；AGENTS.md 與本檔建立。
