# 證據索引

## screenshots/

公開部署站 `https://open-educator-web-2-0-git-main-alvinthisis-8540s-projects.vercel.app`，2026-12-28 18:10–18:26 UTC，雲端瀏覽器（Chromium，時區 UTC）。

| 前綴 | 視窗 | 說明 |
|---|---|---|
| `d1440-` | 1440×900 | 桌機 |
| `l1366-` | 1366×768 | 筆電 |
| `t768-` | 768×992 | 平板（工具最高 992，代替 768×1024） |
| `m500-` | 500×844 | 手機（工具最窄 500，代替 390×844；390 px 未實測） |

`d1440-bd-syllabus-fullpage-reveal-blank.jpg` 是全頁截圖，用來證明捲動淡入使內容在全頁擷取時空白（VIS-02）。

## test-results/

| 檔案 | 內容 |
|---|---|
| `npm-test.txt` | `4f6816e` 時 `npm test`：128/128 |
| `npm-test-9000da3.txt` | `9000da3` 時 `npm test`：134/134 |
| `check-content.txt` | `npm run check:content` |
| `lint.txt` | `npx eslint`：0 錯誤 5 警告 |
| `build.txt` | 本機 `npm run build`：成功，62 頁 |
| `content-structure-*.txt` | 各模組節數、分鐘、區塊型別統計 |
| `content-garbled-placeholders.txt` | 72 處佔位字的完整位置與前文 |
| `content-repetition-and-data-definitions.txt` | 最常重複句、9/28 與 32% 的不同說法 |
| `prototype-html-structure.txt` | 原型 HTML 結構檢查 |

使用者旅程的逐步紀錄在 `../05-Learning-Experience-Audit.md` §3。實測時在 AI 欄位輸入的是審查者編寫的示範困境（關係代名詞），不含任何真實學生或學校資訊。

## prototype-render/

原型的離線渲染（WeasyPrint，不是瀏覽器）：只有 `course-overview` 成功；WeasyPrint 不支援 `lesson.html`、`practice.html` 的部分版面而無法輸出。WeasyPrint 不完整支援 `clamp()` 與 media query，圖中標題字級與手機選單和瀏覽器顯示不同。**三個原型都未經真實瀏覽器實測**（本環境無法下載瀏覽器，雲端瀏覽器無法開啟本機檔案），請在瀏覽器打開 `../prototypes/index.html` 檢視。
