# Open-Educator-Web-2.0

繁體中文 | [English](README.en.md)
Open Educator Web 2.0 — Next.js + Cloudflare Pages（Vercel 備援）+ Supabase. A professional growth and training space for every educator: real courses, shared experiments, and a private growth portfolio.


## 目前狀態

第一堂課「逆向設計」24 小時九模組（M0–M8）與 15 分鐘體驗入口「逆向設計——以現在完成式為例」都可以上，屬於試行草稿，未經專家審查。預設模式經 Cloudflare Workers AI 免費額度（Llama 3.3 70B），同意後才連線。教案、一小步、預測、課堂回報與反思存在瀏覽器裡的成長檔案。登入與書庫連線還沒有實作，頁面上標示「即將開放」或「規劃中」。產品規格見 `SPEC.md`，進度見 `PROGRESS.md`。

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
| `/[locale]/courses/teaching-present-perfect/unit-2` | 單元二：逆向設計三階段，六題檢核與教學導師的提示 |
| `/[locale]/courses/teaching-present-perfect/unit-3` | 單元三工作表 |
| `/[locale]/pathway` | 我的學習：續學、今天可以做的事、待回報、課程狀態、五種進度 |
| `/[locale]/portfolio` | 成長檔案（只讀這個瀏覽器的紀錄） |

- 修改課程只改 JSON，不用動播放器。每段文字都有 `zh` 與 `en`；缺 `en` 時，英文頁顯示中文原文並加註。
- 缺欄位、型別錯誤、重複 id 或連到不存在的選項時，`npm run build` 與 `npm test` 會失敗並指出位置，例如 `units[0].steps[1].blocks[0].options[2].feedback.zh`。
- 可顯示的區塊：`text`、`case`、`choice`、`compare`、`reflection`、`method-card`。`worksheet` 由工作表頁顯示，必須是單元裡唯一的區塊，欄位代號要和 `lib/portfolio/record.ts` 一致。`rubric`、`experiment`、`transfer`、`reference`、`knowledge-node` 只定義格式，放進已開放的單元會被擋下。
- `choice` 區塊加上 `answer` 就是檢核題，同時要有 `concept`、`hint`、`explanation`，至少四個選項。答錯先出現該選項的 `feedback`，第二次答錯再加上 `hint`，之後才能選擇看解析；規則在 `lib/course/progress.ts`，不經過模型。提示不能寫出答案，由 `npm test` 檢查。
- 概念進度由 `conceptMarks()` 計算：自己答對才算，看了解析不算。瀏覽器測試是 `npm run test:unit2`。
- 進度與作品存在瀏覽器的 IndexedDB（Dexie，`lib/browser-store.ts`），不會送出；舊 `localStorage` 資料只作遷移來源，遷移後以 IndexedDB 為準。
- 工作表的檢查是 `lib/portfolio/checks.ts` 的固定規則，只看用字，不是 AI。
- 瀏覽器測試：先 `npm run build`，再到 `agent/tests` 執行 `npm ci` 與 `npm run test:worksheet`。

## 微課程（門二）

- 首頁「我的課堂卡住了」直接在首頁跑公開 agent network（送出即同意，輸入框上方明示送出內容去向）→ 選定假設後存紀錄 → `/[locale]/micro-course` → 單元一 → 工作表 → 三卡摘要。
- 固定選項的題目、假設與草稿都在 `content/option-tree.ts`，規則在 `lib/micro-course/tree.ts`；不經過模型。
- 瀏覽器測試：`cd agent/tests && npm ci && npm run test:door`（需要 Chrome；AI 部分用假模型）。
- 帶進教室、課堂回報與三句話反思在 `/[locale]/courses/<課程>/practice`，狀態規則在 `lib/portfolio/practice.ts`：狀態由已存的紀錄算出來，不另外儲存，缺前一步就不能往下走。瀏覽器測試是 `npm run test:practice`。

## 示範呼叫端與交回

- 流程：示範呼叫端（`agent/caller/`）先用固定問題問清證據（頁面自己問，不是 AI，不連網）→ 同意卡列出照固定格式排出的全文 → 老師同意後才第一次聯絡 OEW 與 Worker，邀請一次 → 老師選定假設 → 確認視窗列出全文 → 打開 `/[locale]/micro-course?from=demo-caller` → 老師在 OEW 頁面決定要不要保存 → 單元一、工作表、預測 → 摘要交回呼叫端，或複製文字。
- 兩頁用 `postMessage` 交接，只收指定網域、指定視窗的訊息。格式與檢查在 `agent/shared/handoff.js`。內容不進網址。
- 網站建置時也要設 `CALLER_ORIGIN`，要和示範呼叫端的網址一致。
- 故事放在 `content/stories.json`，格式在 `content/story.schema.json`。這個 repo 是公開的，沒核准的文字不能放進來；缺同意或核准紀錄時建置會失敗。中英文分開核准，沒有核准的語言會跳過故事。
- 單元一的方法卡（`method-card`）至少要有一筆出處，沒有就擋下建置。
- 同意邊界（票 19）：同意前瀏覽器只向示範頁自己的網域要檔案，回答固定問題時不發出任何請求；`npm run test:consent` 記下每一個請求，存成 `agent/tests/results/consent-network.json`。沒有瀏覽器的機器可以先 `npm run build`，再到 `agent/tests` 執行 `PREBUILT=1 node consent.node.mjs allow`（或 `decline`）：用假 DOM 跑同一份頁面程式，記下頁面發出的每一個 fetch 與模組載入；不是 Chrome。
- 瀏覽器測試：`npm run test:handback`、`npm run test:story`（在 `agent/tests`）。

## Call OEW（OPT-04）

其他網站或 AI 可以呼叫 OEW 的公開能力。現況只宣稱「已宣告＋自測」：能力在
`agent-manifest.json` 的 `actions.agentTools` 宣告，經 bridge（`./bridge/action-bridge.html`）
以 read action 執行，不寫入資料；尚未宣稱跨站真呼叫已驗證。

- `check_alignment`：輸入 `{ goal, evidence_task, lang }`（可加 `activities`、`attempt`、`accuracy`、`parallel_task`、`scaffold`），回傳提醒清單（每項含 `id`、欄位、觸發文字與訊息），不打分數。規則與工作表 `checkSheet` 同源，只看文字線索、可能誤判。
- 其餘已宣告能力見 `docs/opt-07-agent-capabilities.md`。
- 同意／拒絕／逾時：呼叫方先顯示完整送出內容，老師同意才邀請一次；拒絕＝不發出任何對外請求（0 外呼）；逾時或模型不可用時明說並降級固定規則，不假裝 AI 回覆。示範呼叫端（`agent/caller/`）即此路徑的實作，同意前零請求有測試記錄。

## 我的學習

- 頁面在 `/[locale]/pathway`，規則全部在 `lib/learning/engine.ts`：純函式，讀瀏覽器裡的紀錄現算，不另外儲存，也不經過模型。
- 單元開放與否只看課程 JSON 的 `status`。有 `answer` 的選擇題才算檢核題。
- 選單上的數字是已經可以寫的回報件數，交出後就消失。
- 瀏覽器測試：`cd agent/tests && npm ci && npm run test:learning`。
