# Open-Educator-Web-2.0
Open Educator Web 2.0 — Next.js + Vercel + Supabase. A professional growth and training space for every educator: real courses, shared experiments, and a private growth portfolio.


## 目前狀態

票 02：第一堂課「如何教現在完成式」的單元一可以上完，屬於試行草稿，未經專家審查。單元二、三、診斷、登入、書庫連線與代理人都還沒有實作，頁面上標示「即將開放」或「規劃中」。產品規格見 `SPEC.md`，進度見 `PROGRESS.md`。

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
| `npm run check:content` | 驗證課程內容格式，`npm run build` 會先執行它 |
| `npm run lint` | ESLint |
| `npm test` | 語言、缺譯 fallback、課程內容格式與進度的測試 |

目前不需要任何環境變數。`.env.example` 只列出之後接 Supabase 會用到的變數名；真實值放 `.env.local`，不要提交。

## 目錄

- `app/[locale]/`：七個區域頁面，`zh` 為預設、`en` 同步。
- `app/tokens.css`：色票、字級、間距的 CSS variables。元件只用語意 token，不直接寫色碼。
- `content/courses/`：課程內容，一門課一個 JSON 檔；格式定義在 `content/course.schema.json`。
- `content/glossary.ts`：中英術語對照的單一來源。
- `components/course/`、`lib/course/`：課程播放器、格式驗證、進度保存。
- `messages/zh`、`messages/en`：介面文字。中文是來源；英文缺字時顯示中文原文並加註，不會空白。
- `lib/`：語系、字典與字型。
- `components/`：共用元件。

## 新增或修改介面文字

1. 先改 `messages/zh/<區域>.ts`。
2. 同步改 `messages/en/<區域>.ts`。
3. 元件從 `getMessages(locale)` 取字，不在 TSX 寫死文字。
4. 中文頁只用中文、英文頁只用英文，不並列對照。中文頁只有專有名稱可用英文（`Open Educator Web`、`Open Stack`、`AI`），由 `npm test` 檢查。

## 課程

| 路徑 | 內容 |
|---|---|
| `/[locale]/courses/teaching-present-perfect` | 課程目錄（從線上學院第 11 科進入） |
| `/[locale]/courses/teaching-present-perfect/unit-1` | 單元一 |

- 修改課程只改 JSON，不用動播放器。每段文字都有 `zh` 與 `en`；缺 `en` 時，英文頁顯示中文原文並加註。
- 缺欄位、型別錯誤、重複 id 或連到不存在的選項時，`npm run build` 與 `npm test` 會失敗並指出位置，例如 `units[0].steps[1].blocks[0].options[2].feedback.zh`。
- 可顯示的區塊：`text`、`case`、`choice`、`compare`、`reflection`。`worksheet`、`rubric`、`experiment`、`transfer`、`reference`、`knowledge-node` 只定義格式，放進已開放的單元會被擋下。
- 進度存在瀏覽器的 `localStorage`，key 是 `oew:progress:v1:<課程>:<單元>`，不會送出。
