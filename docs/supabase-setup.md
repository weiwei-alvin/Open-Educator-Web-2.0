# D-19 Supabase 同步：建專案步驟（戴良維操作，約 10 分鐘）

程式已完成（分支 `d19-supabase-sync`）。在你完成下面步驟前，網站維持
本機模式，帳號頁誠實顯示「同步尚未開放」，不影響任何現有功能。
全程免費層、不綁卡。

## 1. 建專案

1. 到 https://supabase.com 用 GitHub 或 Email 註冊、登入。
2. New project：名稱 `open-educator-web`，Region 選 Singapore
   （離台灣近），Database password 自己設一組存好（程式用不到，
   但之後進後台會需要）。
3. Plan 選 Free。等專案建好（約 1–2 分鐘）。

## 2. 建資料表與權限

1. 左側 SQL Editor → New query。
2. 把 repo 裡 `supabase/schema.sql` 全文貼上 → Run。
3. 成功後 Table Editor 會看到 `sync_records`，RLS 已啟用：
   每位老師只讀寫自己的紀錄，未登入者什麼都讀不到。

## 3. 開登入方式

1. Authentication → Providers：Email 保持開啟
   （magic link 登入連結，不用設密碼）。
2. Google（可選）：開啟 Google provider 需要 Google Cloud 的
   OAuth Client ID/Secret，Supabase 該頁有逐步說明。不開也行，
   Email 連結就能用；頁面上的 Google 按鈕在未開時會失敗，
   要嘛開、要嘛之後把按鈕拿掉，二選一。
3. Authentication → URL Configuration：
   - Site URL：`https://open-educator-web-2-0.pages.dev`（2027-01-01 搬 Cloudflare）
   - Redirect URLs 加：
     `https://open-educator-web-2-0.pages.dev/zh/account`
     `https://open-educator-web-2-0.pages.dev/en/account`
     （Vercel 備援站也要登入的話，再加 vercel.app 的同兩行）
     （本機測試再加 `http://localhost:3000/zh/account`）

## 4. 把金鑰給網站

1. Project Settings → API：複製 Project URL 與 `anon` public key。
   （`service_role` key 不要給任何人、不要放進網站。）
2. Cloudflare Pages 專案 `open-educator-web-2-0` → Settings →
   Environment variables，加（Production）：
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon key
   （這兩個是 build 時寫進網頁的，加完要重新部署才生效。）
3. 重新部署（或等下一次推送自動部署）後，帳號頁就會開放登入。

## 5. 驗證（做完告訴小卡，一起驗）

- [ ] 用自己的 Email 登入，收到連結、點開回到帳號頁，自動同步一次。
- [ ] 換瀏覽器（或無痕視窗）登入同一帳號，進度與成長檔案一致。
- [ ] 未登入全流程仍可走完。
- [ ] Supabase Table Editor 看得到自己的 `sync_records` 列。

## 免費層注意

- 免費專案閒置約一週會自動暫停，登入 Supabase 後台按 Restore
  即可恢復，資料不遺失。正式推廣前再評估要不要升級；
  零成本裁示下先不付費。
- 同步範圍：本機全部學習紀錄（進度、成長檔案、反思等）。
  登入 session 與同步時間戳不離開裝置，也不進備份檔。
- 衝突規則：同一筆兩邊都改過，較新的贏；一樣新以雲端為準。
  刪除不同步（避免誤刪），要重來用備份還原。
