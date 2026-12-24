# Open-Educator-Web-2.0
Open Educator Web 2.0 — Next.js + Vercel + Supabase. A professional growth and training space for every educator: real courses, shared experiments, and a private growth portfolio.


## 目前狀態

票 01：雙語網站骨架。課程、診斷、登入、書庫連線與代理人都還沒有實作，頁面上標示「即將開放」或「規劃中」。產品規格見 `SPEC.md`，進度見 `PROGRESS.md`。

## 啟動

需要 Node.js 22.18 以上（本機驗證版本為 24.19）。

```bash
npm install
npm run dev      # http://localhost:3000 ，會導向 /zh
```

| 指令 | 用途 |
|---|---|
| `npm run build` | 正式建置（第一次會從 Google Fonts 下載標題字型，需要網路；之後由本站提供） |
| `npm start` | 執行建置結果 |
| `npm run lint` | ESLint |
| `npm test` | 語言切換與缺譯 fallback 的單元測試 |

目前不需要任何環境變數。`.env.example` 只列出之後接 Supabase 會用到的變數名；真實值放 `.env.local`，不要提交。

## 目錄

- `app/[locale]/`：七個區域頁面，`zh` 為預設、`en` 同步。
- `app/tokens.css`：色票、字級、間距的 CSS variables。元件只用語意 token，不直接寫色碼。
- `messages/zh`、`messages/en`：介面文字。中文是來源；英文缺字時顯示中文原文並加註，不會空白。
- `lib/`：語系、字典與字型。
- `components/`：共用元件。

## 新增或修改介面文字

1. 先改 `messages/zh/<區域>.ts`。
2. 同步改 `messages/en/<區域>.ts`。
3. 元件從 `getMessages(locale)` 取字，不在 TSX 寫死文字。
4. 中文頁只用中文、英文頁只用英文，不並列對照。中文頁只有專有名稱可用英文（`Open Educator Web`、`Open Stack`、`AI`），由 `npm test` 檢查。
