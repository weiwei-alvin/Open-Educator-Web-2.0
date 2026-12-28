# 01 現況盤點（Current State）

審查者：Claude（獨立審查代理，對產品程式碼、課程內容與部署環境唯讀）
審查日期：2026-12-29（台北時間）
審查基準：`main` @ `9000da3`（程式與內容）；瀏覽器實測對象為公開部署
`https://open-educator-web-2-0-git-main-alvinthisis-8540s-projects.vercel.app`（2026-12-28 18:10–18:26 UTC 操作，頁面內容與 `4f6816e` 之後的課程 JSON 一致，例如 M3–M7 的教材包文字與殘字都已在線上）。
`9000da3`（開發期完全開放）是實測後才出現的 commit，只做程式閱讀與測試，部署站是否已含此 commit **未驗證**。

標記說明：**【事實】** 已用檔案、指令或畫面驗證；**【判斷】** 審查者的專業判斷；**【推論】** 由證據推得、未直接觀察；**【待驗】** 需要再驗證的假設。

---

## 1. 讀過的文件與來源

| 類別 | 實際讀取 |
|---|---|
| 協作規則 | `AGENTS.md`（全文） |
| 產品說明 | `README.md`（全文） |
| 規格 | `SPEC.md` 0.6.1：§1–§14、附錄 A 目錄 |
| 進度 | `PROGRESS.md`：2026-12-28～29 全部條目、目前狀態、已定案 |
| 工單 | `tickets/` 01–20 檔名與 README；重點對照 02、03、04、05、09、14、19、20 |
| 課程設計文件 | `docs/backward-design/coverage.md`、`handoff.md` |
| 課程資料 | `content/courses/backward-design.json`（957 KB，M0–M8）、`teaching-present-perfect.json`（92 KB，單元一～三）、`content/course.schema.json` |
| 程式 | `lib/course/*`（progress、modules、catalog、validate、access）、`lib/learning/engine.ts`、`components/course/*`、`app/[locale]/academy/backward-design/*`、`workers/default-mode/*`、`scripts/check-content.ts` |
| 部署 | 公開 Vercel 網址（PROGRESS 2026-12-28 條目記載） |

《逆向設計24小時課程藍圖.md》在 PROGRESS 中被引用為設計依據，**【事實】repo 的 `main` 沒有這份檔案**，本審查只能從大綱頁與 JSON 反推課程藍圖。

## 2. 產品定位（SPEC 原文摘要）

- 給所有教育工作者的專業成長與培訓空間，不是課程倉庫或 AI 備課工具；不排名、不總分、不認證。
- 學習循環：先體驗 → 學概念 → 動手設計 → 進教室試 → 回來反思，之後做無 AI 協助的獨立遷移任務（SPEC §5.1）。
- 視覺方向：「稿紙、藍黑墨水、紅筆」（SPEC §10）。
- 學科架構：五大領域 21 科，另有華語專精 12 科（SPEC §4、§4.1）。

## 3. 課程實際建置狀態

| 課程／學科 | 網址 | 狀態【事實】 |
|---|---|---|
| 第 11 科「如何教現在完成式」三單元（微學習入口） | `/zh/courses/teaching-present-perfect` | 單元一（6 步）、單元二（6 步、6 題檢核）、單元三工作表，皆開放 |
| COURSE-11-BD「逆向設計：從學習成果出發的教學設計」M0–M8 | `/zh/academy/backward-design` | 九模組全開，62 節，標示約 24 小時 |
| 其餘 20 科（英文軌）與華語專精 12 科 | `/zh/academy` | 全部「即將開放」，無內容 |
| 共同實驗第一輪「AI 的答案，錯在哪裡？」 | `/zh/studio` | 有頁面（本次未深入審查） |

M0–M8 內容規模（`evidence/test-results/content-structure-backward-design.txt`）：

| 模組 | 節數 | 標示分鐘 | 區塊數 | 主要區塊型別 |
|---|---:|---:|---:|---|
| M0 | 5 | 60 | 40 | choice 12、reflection 11、text 9 |
| M1 | 6 | 120 | 64 | choice 17、text 16、compare 11 |
| M2 | 7 | 180 | 58 | text 28、reflection 11、choice 10 |
| M3 | 7 | 180 | 86 | text 49、reflection 18、choice 10、multi 7 |
| M4 | 7 | 180 | 86 | text 49、reflection 18、choice 10、multi 7 |
| M5 | 7 | 180 | 86 | text 49、reflection 18、choice 10、multi 7 |
| M6 | 8 | 180 | 96 | text 55、reflection 20、choice 11、multi 8 |
| M7 | 7 | 120 | 86 | text 49、reflection 18、choice 10、multi 7 |
| M8 | 8 | 240 | 64 | text 31、reflection 12、choice 11、multi 8 |

**【事實】M3、M4、M5、M7 四個主題完全不同的模組，區塊型別分布一模一樣（86＝49＋18＋10＋7＋1＋1）。** 這是範本批次生成的直接證據，見 02 號報告。

## 4. 系統與資料流（程式碼實況）

- 課程內容：JSON＋JSON Schema，`npm run check:content` 在 build 前驗證格式。【事實】
- 兩套課程系統並存【事實】：
  - `lib/course/catalog.ts` 只登錄 `teaching-present-perfect`；「我的學習」「成長檔案」「課堂實踐」都只讀這份目錄。
  - `lib/course/modules.ts` 另外載入 `backward-design.json`，由 `/academy/backward-design/[moduleId]` 專用路由播放。M0–M8 的進度與作品**不會出現在我的學習與成長檔案**（瀏覽器實測：在 M5 作答後，`/zh/pathway` 只列現在完成式課程）。
- 進度保存：瀏覽器 IndexedDB（Dexie，`lib/browser-store.ts` 由 localStorage 遷移），key `oew:progress:v1:<課程>:<單元>`，以步驟索引（`step`、`reached`）記位置，沒有內容版本號。【事實】
- AI：站內微課程經 Cloudflare Worker，實作呼叫 Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast`（`workers/default-mode/src/policy.js:18`）；SPEC §10.1 與同意說明仍寫 Ollama Cloud DeepSeek。【事實】
- 開發期完全開放：`lib/course/access.ts` 預設 `openAccess = true`，未作答也能下一步、完成單元、開下一模組。【事實】

## 5. 驗證到哪一層

| 層級 | 結果 | 證據 |
|---|---|---|
| 單元測試 | `npm test` 134/134 通過（`9000da3`）；`4f6816e` 時 128/128 | `evidence/test-results/npm-test-9000da3.txt`、`npm-test.txt` |
| 內容格式 | `npm run check:content` 三檔皆 valid | `check-content.txt` |
| Lint | 0 錯誤、5 警告 | `lint.txt` |
| 正式建置 | 本機 `npm run build` 成功，62 頁靜態產生 | `build.txt` |
| 瀏覽器實測 | 公開部署站，四種尺寸，30 張截圖 | `evidence/screenshots/` |
| E2E 測試 | **未執行**：雲端環境無法下載 Chromium（Playwright 下載主機被封） | — |
| 真人試用 | **無**；本報告的使用者旅程是模擬，不是使用者研究 | — |
| 內容專家審查 | **無**（課程自己標示「試行草稿，未經專家審查」） | — |

## 6. 文件、程式與網站不一致之處（分別記錄）

| # | 文件說 | 程式或網站實際 | 證據 |
|---|---|---|---|
| D1 | PROGRESS 12/28～12/29 多筆寫「未推送、未部署，等戴良維核准」 | 這些改動都已在 `main`，而且大多已在公開站上 | `git log`、線上 M3–M7 教材包文字 |
| D2 | README：進度存在 `localStorage` | 已改用 IndexedDB（Dexie），localStorage 只作遷移來源 | `lib/browser-store.ts` |
| D3 | SPEC §10.1、同意說明：經 Worker 送 Ollama Cloud | Worker 改用 Workers AI Llama 3.3，回應的 model 欄位照客戶端送來的名稱回 | `workers/default-mode/src/policy.js`、`messages/zh/micro-course.ts:139` |
| D4 | PROGRESS：「中文頁英文例句改中文說明（語言測試規則）」 | 實際是把英文換成「（英文例句見英文版）」字樣，共 72 處 | `content-garbled-placeholders.txt` |
| D5 | 大綱頁「形式：非同步線上學習＋設計工作坊＋教學實踐」 | 網站上沒有任何工作坊 | `d1440-bd-syllabus-top.jpg` |
| D6 | 首頁導覽 tour 第 1 步：「左邊是這一輪共同實驗，右邊寫下您卡住的課堂時刻」 | 首頁現在是 4～5 張入口卡，左右兩欄版面已不存在 | `d1440-home-tour-step1.png` |
| D7 | PROGRESS 引用《逆向設計24小時課程藍圖.md》 | 檔案不在 repo | `git ls-files` |
| D8 | 單元一：「28 位學生中，只有 9 位嘗試使用超過一次」 | M4、M5、M6、M8 改寫成「僅 9/28 嘗試寫作」 | `content-repetition-and-data-definitions.txt` |
| D9 | AGENTS.md：「推送須逐次核准」 | 使用者 12/29 全域守則已撤銷此條；本審查依新守則推送審查分支 | 使用者守則 |

## 7. 審查限制

- 手機尺寸：雲端瀏覽器最窄只能設 500 px，390 × 844 **以 500 × 844 代替**；平板最高 992 px，768 × 1024 **以 768 × 992 代替**。390 px 的版面行為標為 N/A。
- Safari、Firefox、真機觸控：未測。
- 「AI 暫時無法使用」「未設定 API Key」兩種情境：線上無法人為讓 Worker 失效，以程式閱讀（scripted 模式按鈕、`refuse()` 訊息）代替，未在瀏覽器實測。
- 標竿研究只用公開頁面文字，未取得標竿產品的截圖（受工具限制），以來源網址追溯。
