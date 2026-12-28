# OEW 2.0 工單十張驗收報告（FIX-01、03、04、05、06、07、08、09、10、12）

- 驗收日期：2026-12-29（台灣時間）
- 執行角色：獨立驗收（對受驗程式碼唯讀，未修改、未合併、未部署）
- 受驗版本：`main` @ `f5fadc6`「小卡：工單與過關標準」
  - `f5fadc6` 的父 commit 是 `8ce73c5`「小卡：FIX-01/03/04/05/06」，`8ce73c5` 又在 `604e922` 之後；`f5fadc6` 相對 `8ce73c5` 只新增 `工單-20261229.md`、`fix.md` 兩份文件，程式與內容和 `8ce73c5` 相同。
  - 第二線 FIX-07/08/09/10/12 的程式變更實際在 `8ce73c5` 裡（`604e922` 是空 commit）。
- 過關標準：repo 根目錄 `工單-20261229.md` 各張「過關標準」。通用驗收（lint 0 錯誤、npm test 全過）另列。
- 環境：雲端 Linux，Node v22.24.0，`npm ci` 後執行；本機 `next dev` 用來做 HTTP 爬測與讀取伺服器輸出的 HTML。瀏覽器截圖：Playwright 的 Chromium 下載被網路擋下，**所有截圖項目標「待驗」**。

## 總表

| 工單 | 判定 | 一句話 |
|---|---|---|
| FIX-01 | **不過關** | repo 沒有 CI 設定檔，GitHub Actions 執行次數 0 |
| FIX-03 | 過關（M5 截圖待驗） | 佔位字 0、疊字 9→0、39 個欄位 72 處英文例句全部還原、測試全過 |
| FIX-04 | 過關 | 同意文案中英都改 Workers AI Llama 3.3；回應 model 欄位固定為實際模型並有測試；SPEC 同步 |
| FIX-05 | 過關 | 實際 HTTP 爬 56 頁、96 個麵包屑連結，非 200 為 0 |
| FIX-06 | 過關（課程頁截圖待驗） | 單元測試過；伺服器輸出的 HTML 已切成多個段落 |
| FIX-07 | **不過關** | 大綱主按鈕已收斂為 1 顆進 M0，但「如何教現在完成式」「微學習入口」等課名仍在；學院課程列沒改 |
| FIX-08 | **不過關** | 邊框 token 已改 #6b8575（3.90:1），但學院頁語言軌道切換鈕的外框仍是 1.77:1 |
| FIX-09 | 過關 | M6–M8 方法卡出處說明改成各自階段，M3 誤植句在 M6–M8 為 0 |
| FIX-10 | **不過關** | D3、D7 已修；D1、D2、D5、D6 未修，D4 只部分 |
| FIX-12 | **不過關** | 單元一定義是「9 位嘗試使用超過一次」，逆向設計課仍有 12 處寫成「9/28 嘗試寫作／願意嘗試」；lint 測試把漂移後的定義當標準 |

FIX-04 語言測試（任務描述要求分開標）：在 `8ce73c5`／`f5fadc6` 上**沒有失敗**。`npm-test.txt` 第 231 行 `ok 38 - each language stands alone and nothing is untranslated`、第 471 行 `ok 78 - course Chinese may carry English teaching examples, never placeholders`、第 483 行 `ok 80 - every Chinese string has an English translation`。第二線回報的那 1 項失敗，在兩線合併後已不存在。

## 通用驗收

| 指令 | 結果 | 證據 |
|---|---|---|
| `npm run lint` | exit 0；0 errors、5 warnings（同 604e922，皆為既有檔案） | `evidence/lint.txt` |
| `npm test` | exit 0；140 tests、140 pass、0 fail | `evidence/npm-test.txt` |
| `npm run check:content` | exit 0；三份內容檔 valid | `evidence/check-content.txt` |

## 逐張

### FIX-01 gitleaks CI — 不過關
- 標準：CI 含 gitleaks 步驟；測試金鑰檔 PR 報紅、正常 PR 綠燈；驗證要 CI 執行紀錄連結。
- 實際：只有 `.gitleaks.toml`（自訂金鑰檔規則）。repo 沒有 `.github/` 目錄、沒有任何 workflow；`gh api .../actions/runs` 的 `total_count` 為 0。PROGRESS.md 第 6 行自己也寫「Actions 未實跑」。
- 證據：`evidence/fix01-ci.txt`。
- 缺：`.github/workflows/` 裡的 gitleaks 工作；一個放測試金鑰檔的 PR 報紅的執行連結；一個正常 PR 綠燈的執行連結。

### FIX-03 挖空還原＋語言測試白名單 — 過關（M5 截圖待驗）
- grep「見英文版／英文例句見／英文詞見」於 `content messages app components`：0（只剩 `lib/course/validate.ts:33` 的禁用規則與兩個測試的斷言）。
- 疊字：`604e922` 有 9 處（記憶 記憶、理解 理解、遷移 遷移、核心概念 核心概念、迷思 迷思、六要素 六要素 ×2、七要素 七要素 ×2），`f5fadc6` 為 0。
- 72 處還原：`604e922` 的 39 個含佔位字欄位（共 72 處）在 `f5fadc6` 全部有英文內容、無佔位字。
- 語言測試不再擋教學例句：`npm-test.txt` 第 471 行 ok；內容 lint 禁佔位字：`validate.ts` 新增 `placeholderErrors`。
- M5 校準樣本中文頁：資料層已還原（`units[5].steps[6].blocks[2].body.zh` 含 Sample A/B 英文對話）；模組播放器是用戶端逐步顯示，沒有瀏覽器無法截圖 → **待驗**。
- 證據：`evidence/fix03-content.txt`。

### FIX-04 同意說明對齊實作 — 過關
- 同意文案：`agent/caller/strings.js`（zh/en `consentPath`）、`messages/{zh,en}/micro-course.ts`（`disclosure` 兩處）都改為 Cloudflare Workers AI 的 Llama 3.3；grep `ollama` 於同意相關目錄為 0。
- 回應 model 欄位：`workers/default-mode/src/sse.js` 固定填 `AI_MODEL`；測試 `npm-test.txt` 第 39 行 `ok 6 - 回應 model 欄位是實際模型，不是客戶端送來的舊名`。
- SPEC：第 6 行與 §10.1 改 Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast`；兩個 hocon 的 `model_name` 也是同一模型。
- 證據：`evidence/fix04-consent.txt`。

### FIX-05 麵包屑 404 — 過關
- 單元測試：`npm-test.txt` 第 627 行 `ok 104 - every breadcrumb href on every route resolves to a real page (crawl)`（以路由樣式比對）。
- 另做實際 HTTP 爬測：zh/en 各 28 個路徑共 56 頁，擷取麵包屑內 96 個連結（12 個不同網址），全部回 200，0 個 404。`/micro-course/story` 本身回 404 是因為缺故事參數，不是麵包屑連結。
- 證據：`evidence/fix05-breadcrumb-http-crawl.txt`。

### FIX-06 段落換行 — 過關（課程頁截圖待驗）
- 單元測試：`npm-test.txt` 第 189 行 `ok 31 - text block body splits into paragraphs on blank lines`；`BlockView.tsx` 改用 `paragraphs()` 逐段輸出 `<p>`。
- 伺服器輸出 HTML：M0、M3–M7 首步共 14 個 text 區塊輸出多個 `<p>`（例如 M3「3.1｜記憶、理解與遷移的差異」切成標題、任務、時間、概念要點四段）。
- 課程頁截圖 → **待驗**。

### FIX-07 主按鈕收斂＋課名整併 — 不過關
- 通過的部分：大綱頁 `.btn-primary` 中英各恰 1 顆，連 `/{locale}/academy/backward-design/m0`（伺服器輸出 HTML 計數）；各模組按鈕與底部連結改 `.btn-secondary`；微學習連結文字改「15 分鐘體驗入口」。
- 沒通過的部分：
  - 全站課名不只「逆向設計」：`content/courses/teaching-present-perfect.json:6` 課名仍是「如何教現在完成式」，學院頁課程列和課程頁都顯示它；`messages/zh/academy.ts:6`「先上微學習入口」；`messages/zh/navigation.ts:16` 麵包屑「微學習：現在完成式」、`:73`「逆向設計的微學習入口」；`messages/zh/home.ts:10` 首頁課名「逆向設計——以現在完成式為例」。
  - 學院列 24 小時課：`app/[locale]/academy/page.tsx` 這次沒改，課程列仍列 `firstCourseId`（微學習「如何教現在完成式」），24 小時課只是一顆「看逆向設計 24 小時大綱」按鈕。
  - 大綱截圖 → 待驗。
- 證據：`evidence/fix07-names.txt`。
- 缺：課名統一為「逆向設計」（微學習統一叫 15 分鐘體驗入口）；學院課程列列出 24 小時「逆向設計」課。

### FIX-08 互動邊框對比 — 不過關
- 通過的部分：`app/tokens.css:22` `--color-line-strong: #6b8575`，對紙面 #fbfcfa 為 3.90:1、對 #eef4ef 為 3.59:1，都 ≥3.0:1。
- 沒通過的部分：學院頁語言軌道切換（`app/[locale]/academy/page.tsx:66–78` 的 nav 連結，`academy.module.css:89–95` `.track`）外框用 `--color-line`（#a9c7b3），對紙面 1.77:1，低於 3.0:1。這是可點的控制項外框，符合「任一互動外框 <3.0:1」的不通過條件。
- 附註：選擇題選項列的分隔線（`BlockView.module.css:41、44`）也是 1.77:1；選項本身有圓鈕可辨識，列為邊緣案例。另外舊值 `--ink-soft` 是 6.20:1，這次改成 3.90:1 是降低對比，仍過門檻，但請確認這是想要的方向。
- 證據：`evidence/fix08-contrast.txt`。
- 缺：`.track` 外框改用 `--color-line-strong`（或其他 ≥3.0:1 的顏色），並盤點其他互動外框。

### FIX-09 方法卡誤植 — 過關
- `8ce73c5` 修改了 M6、M7、M8 方法卡的 `sources.supports`，原本三張都誤植 M3 的「核心理解、核心問題與遷移目標的架構」，改為：M6「第三階段學習經驗與教學的規劃架構」、M7「三階段對齊審查的架構」、M8「依學習證據修正設計的架構」（中英同步）。
- grep M3 誤植句：只剩 M3 本身（2 處中文、1 處英文），M6–M8 為 0。
- 逐卡對照（名稱 → 所屬階段）：M3 寫核心理解與核心問題（第一階段）、M4 成果與證據配對（第二階段）、M5 寫規準描述（第二階段）、M6 排第三階段流程（第三階段）、M7 做對齊檢查（三階段對齊）、M8 試教與修正循環（實施與修正），無張冠李戴。
- 證據：`evidence/fix09-method-cards.txt`。

### FIX-10 文件同步 — 不過關
| 項目 | 狀態 | 證據 |
|---|---|---|
| D1 PROGRESS「未推送」回填 | 未修：PROGRESS.md 仍有 59 處「未推送」，沒有加「目前狀態」回填；連這次已在 main 的兩筆 FIX 紀錄（第 4–6 行、第 280 行）都還寫未推送 | fix10-docs.txt |
| D2 README localStorage | 未修：README 第 62–63 行仍寫 `localStorage` | 同上 |
| D3 SPEC／同意模型 | 已修 | 同上、FIX-04 |
| D4 PROGRESS 例句說法 | 部分：第 276 行舊說法仍在，但新增的 FIX-03 紀錄已說明還原 | 同上 |
| D5 大綱「設計工作坊」 | 未修：`messages/zh/syllabus.ts:9`、`messages/en/syllabus.ts:12` | 同上 |
| D6 首頁 tour 第 1 步左右兩欄 | 未修：`messages/zh/navigation.ts:60`（可能與 FIX-17 重疊，但本張標準要求 D1–D7 全修） | 同上 |
| D7 藍圖入 repo | 已修：`docs/backward-design/blueprint.md` | 同上 |
- README 已補 M0–M8 與 Workers AI 模型名。
- 缺：D1、D2、D5、D6 修正，D4 舊說法加註。

### FIX-12 案例數據定義 — 不過關
- 單元一原定義（`teaching-present-perfect.json` `units[0].steps[2].blocks[0].figures`）：24/28＝答對選擇題；32%＝自由寫作中嘗試使用的句子用對的比例；**9/28＝「28 位學生中，只有 9 位嘗試使用超過一次」**。
- `backward-design.json` 仍有 12 處漂移：例如 `units[3].steps[2].blocks[8]`「僅 9/28 嘗試寫作」、`units[4].steps[0].blocks[7]`「僅 9/28 願意嘗試」、`units[4].steps[2].blocks[8]`「9/28 才嘗試寫作」、`units[5].steps[2].blocks[8]`、`units[6].steps[2].blocks[8]`、`units[7].steps[2].blocks[7]`「僅 9/28 嘗試」、`units[8].steps[2].blocks[3]`「寫作僅 9/28 嘗試」。這正是審查 D8 指出的「用超過一次」→「有寫作」。
- lint 測試 `tests/case-data.test.ts` 的註解把 9/28 定義成「tried the form in free writing」（漂移後的說法），斷言只擋「32% 的學生」「9/28 答對」兩種寫法，所以現有漂移攔不到；也沒有「定義集中一處引用」。
- 數據本身未更動（24/28、32%、9/28 數值一致）。
- 證據：`evidence/fix12-case-data.txt`。
- 缺：12 處改回「嘗試使用超過一次」的定義（或改為引用單一定義）；lint 測試改成以單元一定義為準，攔下「嘗試寫作／願意嘗試」等寫法。

## Findings

| 級別 | 位置 | 問題 | 重現 | 影響 | 修正建議 |
|---|---|---|---|---|---|
| P1 | `tests/case-data.test.ts`、`backward-design.json` 12 處 | FIX-12 標準未達，測試把漂移定義寫成標準 | 見 `fix12-case-data.txt` | 課程把「9 位用超過一次」誤導為「只有 9 位有寫」，案例推論錯誤，lint 也不會攔 | 改 12 處；測試以單元一 label 為唯一來源比對 |
| P1 | repo 無 `.github/workflows` | FIX-01 標準未達；PROGRESS 寫「gitleaks CI」但沒有 CI | `ls .github` | 金鑰檔可能再次入庫且無人攔 | 加 workflow 並附兩次執行連結 |
| P1 | 課名（content、academy、navigation、home） | FIX-07 課名未整併、學院列未改 | 見 `fix07-names.txt` | 評審與老師仍看到三個名字 | 依 IA-01 建議統一 |
| P2 | `academy.module.css:89–95` | 軌道切換鈕外框 1.77:1 | contrast 計算 | 低視力使用者不易辨識可點範圍 | 改用 `--color-line-strong` |
| P2 | PROGRESS／README／syllabus／navigation | FIX-10 D1、D2、D5、D6 未修；新紀錄仍寫「未推送」 | 見 `fix10-docs.txt` | 下一位代理依錯誤文件決策 | 回填狀態欄並修四處 |
| P2 | `8ce73c5` commit 訊息 | 只寫 FIX-01/03/04/05/06，實際含第二線 FIX-07/08/09/10/12；`604e922` 是空 commit | `git show --stat 604e922 8ce73c5` | 追溯困難 | 之後一張工單一個 commit，或在訊息寫齊 |
| P3 | `backward-design.json` `units[5].steps[6].blocks[2].body.zh` | 樣本 B 最後一句與下一段黏在一起：「It was stuck.先為兩段…」（英文版有空行） | grep `stuck.先為` | M5 校準樣本中文頁可讀性略差 | 補 `\n\n` |
| P3 | 全部截圖項 | 雲端無法下載瀏覽器 | — | FIX-03 M5、FIX-06 課程頁、FIX-07 大綱截圖未取得 | 使用者真機補截圖 |

## 下一步

建議先修四張不過關裡最影響評審的 FIX-12、FIX-07，再修 FIX-10、FIX-08、FIX-01，全部在新工作分支（例如 `fix-line-c`），不要直接推 main。

可複製的修正派工指令：

```
修正 OEW 2.0 驗收不過關項目（驗收報告：review/fix-10-main-f5fadc6 的 OEW-Accept/f5fadc6/FIX-十張驗收報告.md），從 main f5fadc6 開分支 fix-line-c，逐項照 工單-20261229.md 過關標準修：
1. FIX-12：backward-design.json 12 處「9/28 嘗試寫作／願意嘗試／才嘗試寫作」改回單元一定義「28 位學生中，只有 9 位嘗試使用超過一次」；tests/case-data.test.ts 改以單元一 label 為唯一來源，攔下「嘗試寫作」「願意嘗試」等寫法。
2. FIX-07：全站課名統一「逆向設計」，微學習一律稱「15 分鐘體驗入口」（teaching-present-perfect.json 課名、messages/zh|en 的 academy、navigation、home）；學院課程列列出 24 小時逆向設計課。
3. FIX-10：PROGRESS.md 每筆加「目前狀態」並回填已在 main 的紀錄；README 改 IndexedDB（Dexie）；大綱「形式」刪設計工作坊；首頁 tour 第 1 步改成符合現在版面。
4. FIX-08：學院頁 .track 外框改 --color-line-strong，盤點其他互動外框 ≥3.0:1。
5. FIX-01：新增 .github/workflows/gitleaks.yml，附測試金鑰檔 PR 報紅與正常 PR 綠燈的 Actions 連結。
6. 順手：M5 樣本 B「It was stuck.」後補空行。
跑 lint、npm test、check:content，commit、push fix-line-c，回報 commit SHA。不推 main、不合併。
```

修完後的驗收指令：

```
驗收 OEW 2.0 fix-line-c 的 FIX-01、07、08、10、12（加回歸 FIX-03、04、05、06、09），照 工單-20261229.md 過關標準，跑 lint、npm test、check:content，報告推審查分支。
```

真機待驗（請使用者）：M5 校準樣本中文頁截圖、任一含多段文字的課程頁截圖、大綱頁截圖。
