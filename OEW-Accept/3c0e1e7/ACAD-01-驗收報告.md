# Claude：REV-ACAD-01（ACAD-01）獨立驗收報告

- 審查者：Claude（Claude Code，獨立審查代理；未參與 ACAD-01 實作，實作者為 agy）
- 審查日期：2026-12-31
- 受審分支／Commit：`fix/acad-01-course-hint-and-track-link` @ `3c0e1e7b46a954fe294662c52d989c586448452f`（遠端分支頭相符）
- 基準：`origin/main` @ `54b8b56a1b2cb6e8236f6eb3f071b42ea421a2c2`（分支僅多 1 個 commit）
- 依據：`REV-ACAD-01` 工單、[`AGENTS.md`](../../AGENTS.md)
- 唯讀聲明：未修改任何受審檔案；本分支相對受審 commit 只新增 `OEW-Accept/3c0e1e7/`。

## 結論：**PASS（6／6，附非阻斷備註）**

三項一票否決條件均未觸犯。**注意**：全套指令在 Linux 全數 exit 0；在 Windows 原生環境則有 3 道指令失敗，已用基準 commit 確認其中的測試與 `build:agent` 失敗並非本票引入（見「執行環境差異」）。

| 編號 | 等級 | 判定 | 主要證據 |
|---|---|---|---|
| AC-ACAD01-01 | P0 | **PASS**（附註） | 中英 `backward-design` 可見文字關鍵字 0 筆，提示區 0 筆 |
| AC-ACAD01-02 | P0 | **PASS** | 虛擬課判為 `general`，斷言通過 |
| AC-ACAD01-03 | P1 | **PASS** | 中英 `teaching-present-perfect` 顯示微課程提示 |
| AC-ACAD01-04 | P0 | **PASS**（附註） | 單元測試＋真 Chrome 點擊，合法／非法／預設皆符合 |
| AC-ACAD01-05 | P0 | **PASS** | 路由表 4 條課程路徑皆 `●（SSG）` |
| AC-ACAD01-06 | P0 | **PASS**（Linux） | 鍵 93／93 對齊、七道指令 exit 0、lint 警告與基準相同 |

## 一、diff 範圍 → 符合

[`scope-and-hardcode.txt`](./evidence/scope-and-hardcode.txt)：8 檔、+180／−9，皆屬 ACAD-01（實作 4 檔、中英訊息 2 檔、測試 1 檔、`PROGRESS.md`）。`content/`（含鎖定數據）、`lib/course/legacy-redirects.ts`、`lib/course/catalog.ts` 零更動。

## 二、重跑結果

Linux（WSL2 Ubuntu、Node 22.23.2、乾淨 clone＋`npm ci`）。互不依賴的檢查並行執行，`build:agent` 與 `build` 在其後依序執行；指令內容與工單相同。

| 指令 | 結果 | 證據 |
|---|---|---|
| `npm run check:content` | exit 0 | [log](./evidence/check-content.txt) |
| `npm test` | exit 0，215／215 | [log](./evidence/npm-test.txt) |
| `npm run lint` | exit 0，0 errors／5 warnings（與基準逐行相同） | [log](./evidence/lint.txt)、[基準](./evidence/windows/lint-baseline-54b8b56.txt) |
| `npx next typegen && npx tsc --noEmit` | exit 0 | [log](./evidence/typegen-tsc.txt) |
| `npm run build:agent` | exit 0 | [log](./evidence/build-agent.txt) |
| `npm run build` | exit 0 | [log](./evidence/build.txt) |

### 執行環境差異（Windows 11、Node 24.19.0）

`check:content`、`lint`、`typegen`＋`tsc` 通過；以下失敗：

- `npm test` 213／215：`legacy flagship URLs…(crawl)` 與 `every breadcrumb href…(crawl)`。前者是測試把 `lib/course\legacy-redirects.ts` 與正斜線路徑比對。兩項在基準 `54b8b56` 同樣失敗（[受審](./evidence/windows/npm-test.txt)、[基準](./evidence/windows/windows-baseline-54b8b56.txt)）。
- `npm run build:agent`：`agent/build.mjs` 的 `buildNetwork` 以 `c:` 絕對路徑做 ESM `import`，得 `ERR_UNSUPPORTED_ESM_URL_SCHEME`。基準同樣失敗，且本票未動 `agent/`（[受審](./evidence/windows/build-agent.txt)、[基準](./evidence/windows/windows-baseline-build-agent.txt)）。
- `npm run build`：因內含 `build:agent` 而失敗。基準的 `build` 未在 Windows 單獨重跑，此項由上一點推得。

## 三、逐項判定

**AC-01 PASS。** 預渲染 HTML 去除標籤與 script 後，中英頁關鍵字（現在完成式／present perfect／十五到四十五／15 to 45／15–45）皆 0 筆，`<aside>` 提示 0 筆；Chrome 首次到訪的可見文字亦 0 筆。附註：對原始 HTML 直接 grep 每頁仍有 3 筆，全在 script 內的序列化資料（`tour` 導覽文案 2 筆、`courseLabels` 他課名稱 1 筆），不是本頁顯示的提示，因此不判退；若把工單「grep 為 0 筆」解讀為原始檔 0 筆，則未達成。證據：[`html-and-messages.txt`](./evidence/html-and-messages.txt)。

**AC-02 PASS。** `tests/course-routes.test.ts` 新增的虛擬課 `generic-short-course`（無 `syllabus`）得到 `general`，中英通用文案不含關鍵字。這是函數層驗證，虛擬課沒有實際渲染頁面。

**AC-03 PASS。** 中文「這是短課微學習入口…」、英文 "This is a short micro-learning entry…" 均出現在預渲染提示區。新文案不再寫明時長與「三個單元」。

**AC-04 PASS。** 桌機 1280×800 與手機視窗 390×844、中英共 4 組，從 `academy?track=mandarin` 點進兩門課的落地頁再點「回到線上學院」，皆回到 `?track=mandarin`。`evil`、`javascript:alert(1)`、`//evil.com`、`"><script>`、空值、重複參數（首值非法）與預設 `english` 全部回退 `/${locale}/academy`。白名單在 `normalizeAcademyTrack`（`lib/course/routes.ts`），輸出再經 `encodeURIComponent`。證據：[`browser-walkthrough.txt`](./evidence/browser-walkthrough.txt)。

**AC-05 PASS。** `/zh|en/courses/{teaching-present-perfect,backward-design}` 皆為 `●（SSG）`；`useSearchParams()` 只在 `BackToAcademyLink`，並由 `<Suspense>` 包覆，fallback 為預設連結。舊網址轉址測試在 Linux 通過，並實測 `/zh/academy/backward-design` 與其 `/m0` 轉到正確頁面。`/[locale]/academy` 為 `ƒ`，因該頁本來就讀 `searchParams`。

**AC-06 PASS。** `navigation` 中英鍵各 93、差集為空；中文無「你」；全套指令見第二節。

## 四、一票否決條件

| 條件 | 結果 |
|---|---|
| 單課硬編碼 | **未觸犯**。`courseHintKind` 依 `syllabus` 與單元是否含 worksheet 判定；受審實作檔無任何課程 id 字面值。全域唯一的 `"backward-design"` 是既有常數 `FLAGSHIP_COURSE_ID` |
| 未過濾非法 `?track=` | **未觸犯** |
| 破壞 SSG／build | **未觸犯** |

## 五、非阻斷備註（建議另開票）

1. **P2｜`core` 被放行，但學院頁沒有這個檢視。** `?track=core` 會保留在返回連結，學院頁卻顯示預設的英文教學。無安全風險；建議實作 `core` 檢視前先移出白名單。
2. **P2｜軌道只在「回到線上學院」連結保留。** 課程大綱連結帶了 `?track=mandarin`，但大綱頁沒有返回連結，也不使用該參數；麵包屑與頁首的學院連結同樣回到預設軌道，落地頁往大綱或單元的連結也不帶參數。
3. **P2｜Windows 無法建置**（上述既有問題）。
4. **P3｜`BackToAcademyLink` 與 `<Suspense>` 沒有自動化測試**，目前靠本次瀏覽器走查佐證。
5. **P3｜`tour` 文案仍以現在完成式介紹第一堂課**，實作者已提議在 `ACAD-02` 處理。

## 六、四層驗證邊界

| 層級 | 狀態 |
|---|---|
| 本機自動化檢查 | **已驗證**（Linux 全過；Windows 有上述既有失敗） |
| GitHub Actions CI | **UNVERIFIED**：repo 沒有任何 workflow；commit 上的綠勾來自 Vercel，不是測試 |
| 預覽／正式部署 | **UNVERIFIED**：Vercel 回報此 commit 部署成功，但未實際走查該網址；正式站未驗 |
| 真瀏覽器 | **已驗證**：本機 production build＋無頭 Chrome，無 console 錯誤、落地頁無水平溢出（[截圖](./evidence/mobile-zh-landing.png)）。390×844 為模擬視窗，**實體手機 UNVERIFIED** |

## 七、其他說明

- 工單指定的 `REVIEW-REPORT-TEMPLATE.md` 不在 repo，審查者也沒有找到，本報告沿用既有 `OEW-Accept/` 報告格式。
- 證據檔中的本機路徑已替換為 `<clone-root>`，其餘輸出未改。
- 本報告不代表核准合併或部署。
