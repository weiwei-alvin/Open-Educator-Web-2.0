# Claude：REV-ACAD-02 獨立審查報告

> **後續**：本輪的 F-01、F-02 已於 `8951663` 修正並複驗通過，見 [第 2 輪複驗報告](../8951663/REV-ACAD-02-recheck-report.md)。以下保留 `0ad176d` 當時的判定。

## 一、受審對象與基本資訊

- **驗收工單編號**：`REV-ACAD-02`
- **受審工單編號**：`ACAD-02`
- **審查者身分**：Claude（Claude Code，獨立審查代理；未參與實作，實作者為 agy）
- **審查日期**：2026-12-31
- **受審分支**：`feat/acad-02-universal-view-and-layout`
- **受審 Commit SHA**：`0ad176d289a01783c5fec2eb426403aaae1611cb`
- **基準（Base）Commit SHA**：`54b8b56a1b2cb6e8236f6eb3f071b42ea421a2c2`
- **是否維持受審分支唯讀**：是。本審查分支只新增 `OEW-Accept/0ad176d/`
- **審查分支**：`review/acad-02-acceptance`（本報告的 commit SHA 無法寫入自身，見該分支頭）

## 二、全域紅線快篩

| 紅線項目 | 判定 | 證據／備註 |
|---|---|---|
| 鎖定案例數據（`24/28`、`9/28`、`32%`）零更動 | PASS | `content/`、`lib/course/` 零更動（[static-checks](./evidence/static-checks.txt)） |
| 中文全用「您」、中英頁獨立、`languages.test.ts` 通過 | PASS | [targeted-tests](./evidence/targeted-tests.txt) |
| 學科單列零「共同核心／專精」badge 回歸 | PASS | 單列標籤只有「即將開放」與「試行草稿，未經專家審查」 |
| 無 API Key／token／真實個資外洩 | PASS | 人工讀完整份 diff，未見 |
| 未越權 force push／直推 `main`／部署／刪分支 | PASS（限可觀測範圍） | `main` 仍為 `54b8b56`，受審分支只多 1 個 commit。Vercel 對此 commit 有部署成功狀態；遠端操作歷史未查 |
| 無自創 `OEW-C-0079+` 或跳過 `draft` 直接公開 | PASS | 公開軌道仍只有 `english`、`mandarin` |

## 三、逐項驗收結果表

| 檢查編號 | 等級 | 判定 | 實測指令／檢查位置 | 證據摘要 |
|---|---|---|---|---|
| `AC-ACAD02-01` | P0 | **PASS** | Chrome 走查、`app/[locale]/academy/page.tsx` | 中英各三個入口：英文教學、華語教學、其他科目（共同核心）；點擊第三項到 `?track=core` 且為目前選中 |
| `AC-ACAD02-02` | P0 | **PASS** | `tests/academy-track.test.ts`＋頁面實際代碼 | 渲染結果恰為 `01–04`、`11–21` 共 15 科，無 `06`；`backward-design` 列於 `11` |
| `AC-ACAD02-03` | P0 | **PASS** | `lib/academy/registry.ts` diff＋測試斷言 | `TRACKS` 未改；`core` 是獨立視圖，不在 `TRACKS` |
| `AC-ACAD02-04` | P0 | **PASS** | diff＋頁面掃描 | 帶層級標籤的學科列為 0 |
| `AC-ACAD02-05` | P0／P1 | **PASS**（附 F-01） | CSS diff、`tests/reading-page.test.ts`、截圖 | 欄寬 5rem（80px）；四個長代碼最寬 62.1px、皆單行，離科名至少 25.9px；`1440×900` 與 `390×844` 無水平溢出 |
| `AC-ACAD02-06` | P1 | **PASS** | `git grep`（與工單 `rg` 同一模式） | 0 筆；放寬模式搜尋整個介面亦 0 筆 |
| `AC-ACAD02-07` | P0 | **PASS** | 全套指令 | 全部 exit 0，`npm test` 215/215，lint 0 errors／5 個既有警告；`PROGRESS.md` 已更新 |

**長代碼測法**：目前沒有公開頁面會顯示 `HUM-01` 等代碼，因此在正式建置的頁面上，把既有學科列的編號文字換成長代碼後量測。CSS 與版面是真的，代碼文字是審查時注入的。截圖：[桌機](./evidence/desktop-zh-longcodes.png)、[手機](./evidence/mobile-zh-longcodes.png)。

**一票否決條件**：領域 Ⅱ 顯示說明文字而非空白、`06` 未混入、無 badge 回歸、無假公開科目，**均未觸犯**。

核心視圖截圖：[桌機中文](./evidence/desktop-zh-core.png)、[手機中文](./evidence/mobile-zh-core.png)、[桌機英文](./evidence/desktop-en-core.png)、[手機英文](./evidence/mobile-en-core.png)。走查紀錄：[browser-walkthrough](./evidence/browser-walkthrough.txt)。

## 四、四層驗證狀態總結

| 驗證層級 | 狀態 | 說明與證據 |
|---|---|---|
| 本機自動化檢查 | 通過（Linux） | WSL2 Ubuntu、Node 22、乾淨 clone。[check-content](./evidence/check-content.txt)、[npm-test](./evidence/npm-test.txt)、[lint](./evidence/lint.txt)、[tsc](./evidence/typegen-tsc.txt)、[build-agent](./evidence/build-agent.txt)、[build](./evidence/build.txt)。互不依賴者並行執行。Windows 原生未重跑：`main` 在 Windows 已知有 2 項測試與 `build:agent` 失敗，見 REV-ACAD-01 報告 |
| GitHub Actions CI | 待驗（UNVERIFIED） | repo 沒有 workflow；commit 上的綠勾來自 Vercel，不是測試 |
| 正式站／預覽部署 | 待驗（UNVERIFIED） | Vercel 回報部署成功，但未走查該網址 |
| 真瀏覽器／手機 `390×844`／鍵盤操作 | 部分通過 | 本機正式建置＋無頭 Chrome 通過，0 個 console 錯誤；手機為模擬視窗。實體手機、Safari、鍵盤操作 UNVERIFIED |
| 真人專家審查／真人教師試學 | 待驗（UNVERIFIED） | 未進行 |

## 五、Findings

### P0（阻擋通過）
- 無

### P1（定版／公開前必改）
- 無

### P2（一般品質改善）
- **`[F-01]` 極窄螢幕的英文學院頁出現水平溢出（本票造成的回歸）**
  - **位置**：`app/[locale]/academy/academy.module.css` 的 `.heading, .row`
  - **重現方式**：以 320px 或 344px 寬開啟 `/en/academy`（含預設視圖），整頁分別溢出 39px、15px。同一頁把欄寬還原為 `2.25rem` 後，溢出為 0（[對照紀錄](./evidence/narrow-width-comparison.txt)）。360px 以上正常；中文頁在 320px 亦正常。
  - **影響**：小螢幕或大幅放大時需左右捲動。不在工單指定的 `390×844` 範圍，故不判 `AC-05` 失敗。
  - **修正建議**：讓課程卡內的狀態標籤可以換行，或在約 360px 以下縮小欄寬，但仍須容納約 62px 的 `MATH-01`。
- **`[F-02]` 與 `ACAD-01` 分支合併會衝突**
  - **位置**：`app/[locale]/academy/page.tsx`、`PROGRESS.md`
  - **重現方式**：`git merge-tree --write-tree --name-only 3c0e1e7 0ad176d`，exit 1
  - **影響**：兩張票無法直接先後合併。`ACAD-01` 使用 `activeTrack.id`，但本票在核心視圖把 `activeTrack` 設為 `undefined`；只解文字衝突而沒處理這點，會型別錯誤，或讓核心視圖的課程連結遺失 `?track=core`。
  - **修正建議**：合併時改用 `trackQuery = normalizeAcademyTrack(isCoreView ? UNIVERSAL_VIEW_ID : activeTrack.id, publicTracks)`，並重跑全套檢查，確認「核心視圖 → 課程 → 返回」仍在核心視圖。

### P3（非必要優化）
- **`[F-03]`** 核心視圖標示的「第一堂課」仍是「以現在完成式為例」的英文文法案例，對歷史、數學等老師不夠貼近。課程本身標為跨科，並無違規；可考慮在此視圖優先呈現 `backward-design`。

## 六、最終裁決與下一步

- **P0 未解數**：0 ｜ **P1 未解數**：0 ｜ **P2 未解數**：2 ｜ **P3 未解數**：1
- **最終裁決**：**PASS**（7／7）
- **建議下一步**：交由戴良維裁示合併順序。建議先合併 `ACAD-01`，再由實作代理把本分支同步到新的 `main`、解決 F-02，並以新 SHA 複驗；F-01 可一併修正。之後接 `ACAD-03`。本報告不代表核准合併或部署。

## 七、GitHub 審查分支提交驗證

- **Review Branch**：`review/acad-02-acceptance`
- **Commit SHA／URL／遠端驗證**：commit 後才產生，於回報訊息提供；可用 `git ls-remote origin refs/heads/review/acad-02-acceptance` 查核。
