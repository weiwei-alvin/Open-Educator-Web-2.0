# Claude：REV-ACAD-03 複驗報告

## 一、結論

**PASS**。F-01 已修復；F-02 指定的三條路徑（課程頁、課綱頁、下一單元）全數通過，`?track=evil` 零洩漏。
P0：0｜P1：0｜P2：1（F-03，課程頁的「接著寫教案」仍會遺失軌道）｜P3：1（F-04）。
F-03 目前沒有可見影響，但須在 `HIST-05` 掛入非英文範例前修好。本報告不代表核准合併或部署。

## 二、受審對象

- **受審分支／commit**：`feat/acad-03-track-worksheet-examples` @ `8cab470f6d9d3dfe05c4b65433a4da67f1b99932`（與遠端分支頭相符）
- **基準**：`main` @ `38427e4fd0d56a9512910c2bf61f8bc4d32d7f84`（與遠端相符，且為受審 commit 的祖先）
- **前次受審**：`7c79cfd`（[前次報告](../7c79cfd/REV-ACAD-03-report.md)）
- **審查者**：Claude（獨立審查代理，未參與實作；實作者 agy）｜**日期**：2026-12-31
- **唯讀**：是。受審分支未更動；本分支只新增 `OEW-Accept/8cab470/`

## 三、逐項結果

| 項目 | 判定 | 證據摘要 |
|---|---|---|
| F-01 預渲染 HTML | **PASS** | 中英 `unit-3.html` 各 11 個 `<textarea>`；主要區塊文字 1710／5521 字，與 `main` 逐字相同（前版為 0 個、83／255 字）。[對照](./evidence/static-html-unit3.txt) |
| F-01 桌機 CLS | **PASS** | 中文 1280px：無參數、`mandarin`、`core` 各 3 次皆為 0，慢速網路＋4 倍 CPU 降速亦為 0；前版同環境為 0.311。英文版為 0.049，與 `main` 相同，見第四節。[紀錄](./evidence/browser.txt) |
| F-01 No-JS | **PASS** | 中英、1280 與 390px 皆可見 11 個文字欄位。[截圖](./evidence/unit3-nojs-1280.png)。欄位可見但為停用狀態（`fieldset disabled={!ready}`），與 `main` 相同 |
| F-02 課程頁 → unit-3 | **PASS** | 從學院頁實際點擊，中英 × `mandarin`／`core` 全程保留 |
| F-02 下一單元 unit-1 → 2 → 3 | **PASS** | 逐步完成單元後點擊，全程保留 |
| F-02 課綱頁 → 體驗短課 → unit-3 | **PASS** | 課綱頁內容區 11 條課程連結（開始鈕、9 個模組、短課）皆帶軌道 |
| F-02 返回學院 | **PASS** | unit-3 → 課程頁 → 「回到線上學院」保留 `mandarin`／`core` |
| F-02 非法值 | **PASS** | `evil`、`history`、腳本字串、大小寫變體、重複參數，中英各 8 頁，沒有任何連結帶出 |
| 內容差異 | **PASS** | `content/` 僅 `unit-3.json` 新增 2 行 `"track": "english"`、零刪除。[差異](./evidence/static-checks.txt) |
| 鎖定數據 | **PASS** | `24/28`、`9/28`、`32%` 在各檔的出現次數前後相同 |
| `RichField.tsx` | **PASS** | 兩版 blob 皆為 `f6e1543a` |
| 草稿保護（回歸） | **PASS** | 填寫後切換 `core`／無參數／`evil`／`mandarin`，除 `updated_at` 外儲存內容不變。[紀錄](./evidence/followup.txt) |

### 全套檢查

| 指令 | 結果 |
|---|---|
| `npm run check:content` | exit 0 |
| `npm test` | exit 0，**220/220**，0 skipped |
| `npm run lint` | exit 0，0 errors、5 warnings |
| `npx next typegen && npx tsc --noEmit` | exit 0 |
| `npm run build:agent` | exit 0 |
| `npm run build` | **有條件通過**：exit 0、88/88 頁，課程、課綱、單元頁皆為 `●（SSG）` |

**建置條件**：審查環境的網路白名單不含 `fonts.googleapis.com`，原指令第一次因此 [失敗](./evidence/build-font-blocked.txt)。之後以 Next 內建的 `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` 指向 npm `@fontsource-variable` 的同名字型（[設定](./evidence/font-mock.cjs)）重跑 [通過](./evidence/build.txt)，未改任何原始碼。因此「可從 Google Fonts 下載並建置」這一步本次未驗證。各指令為分開執行，不是一條 `&&` 串接。

## 四、Findings

### P0／P1
無

### P2
- **`[F-03]` 課程頁的「接著寫教案」會遺失軌道**
  - **位置**：`components/portfolio/ResumeCard.tsx` 第 79–80 行，仍使用一般 `Link`
  - **重現**：開啟 `/zh/courses/teaching-present-perfect?track=mandarin`，完成單元一、二後回課程頁，點「接著寫教案」，網址變成 `/unit-3`，沒有 `?track=`；`core` 相同。[紀錄](./evidence/followup2.txt)
  - **影響**：這是學完前兩單元的老師最自然的入口。目前兩筆範例都是英文，畫面沒有差別；掛入歷史等範例後，會選到錯的預設範例
  - **修正建議**：改用 `TrackLink`（保留既有 `onClick`），並補一條行為測試。現有 F-02 測試只比對原始碼是否出現 `<TrackLink`，抓不到這類遺漏

### P3
- **`[F-04]` 其他導覽仍不帶軌道**
  - **位置**：麵包屑的「課程」與課程名稱、主選單「線上學院」、中英切換、工作表的練習頁連結、練習頁返回連結、`CapstoneReport` 的編輯連結（後三者由讀碼判定，未實際點擊）
  - **影響**：經這些連結會回到預設軌道；`main` 已是如此，不屬本次回歸
  - **修正建議**：與 F-03 一併處理，或另開票決定全站導覽是否要保留軌道

### 觀察（不計入裁決）
- **英文版 CLS 不是 0**：英文 `unit-3` 在 1280px 為 0.049、慢速時 0.111；390px 為 0.003／0.050。`main` 數值完全相同，所以不是本票造成。`PROGRESS.md` 記載英文 `core` 為 0，本環境未能重現；原因未證實，可能與字型來源不同有關
- **`[X-01]` 仍存在**：未編輯就自動建立紀錄，三個版本行為相同，維持另案處理

**證據判讀**：`browser.txt` 末行的 20 個 `FAIL` 不是 20 個缺陷。12 個是英文版 CLS（與 `main` 相同）；8 個是檢查腳本把麵包屑連結算進內容區，`followup.txt` 已改以實際點擊確認「回到線上學院」正確，麵包屑則列入 F-04。

## 五、驗證層級

| 層級 | 狀態 |
|---|---|
| 本機自動化檢查 | 通過（Linux、Node 22；建置附字型條件） |
| 真瀏覽器 | 部分通過：本機正式建置＋無頭 Chrome 159。實體手機、Safari、鍵盤操作待驗 |
| GitHub Actions CI | 待驗（repo 無 workflow） |
| 預覽／正式部署 | 待驗 |
| 真人專家審查／試學 | 待驗 |

## 六、下一步

由戴良維裁示是否合併 `main`。F-03 改動很小，可合併前順手修，最遲須在 `HIST-05` 之前完成；`X-01` 同樣須在此之前另票處理。
