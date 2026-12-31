# Claude：REV-ACAD-03 第二次複驗報告（F-03）

## 一、結論

**PASS**。F-03 已修復，無新增問題。P0：0｜P1：0｜P2：0｜P3：1（F-04，沿用前次，`main` 既有）。
本報告不代表核准合併或部署。

## 二、受審對象

- **受審分支／commit**：`feat/acad-03-track-worksheet-examples` @ `444510d7011148e0fc2c58f82594802d5f97c36b`（與遠端分支頭相符）
- **前版**：`8cab470f6d9d3dfe05c4b65433a4da67f1b99932`（為受審 commit 的直接前一版；[前次報告](../8cab470/REV-ACAD-03-recheck-report.md)）
- **基準**：`main` @ `38427e4fd0d56a9512910c2bf61f8bc4d32d7f84`（與遠端相符）
- **審查者**：Claude（獨立審查代理，未參與實作；實作者 agy）｜**日期**：2026-12-31
- **唯讀**：是。受審分支未更動；本分支只新增 `OEW-Accept/444510d/`

## 三、逐項結果

| 項目 | 判定 | 證據摘要 |
|---|---|---|
| 差異範圍 | **PASS** | `8cab470..444510d` 恰 3 檔：`ResumeCard.tsx`（+3／−3）、新增 `tests/resume-card-track.test.ts`、更新 `PROGRESS.md`。[紀錄](./evidence/static-checks.txt) |
| `content/courses/` | **PASS** | 本次未動；全分支對 `main` 仍只有 2 行 `"track": "english"`、零刪除 |
| `RichField.tsx` | **PASS** | 與 `main` 同一 blob `f6e1543a` |
| F-03 保留軌道 | **PASS** | 完成單元一、二後回課程頁實點卡片，`mandarin`／`core` 皆帶到 `unit-3`；中英 × 1280／390px 全過 |
| F-03 非法值 | **PASS** | `evil` 進入後，課程頁無任何連結帶出，點擊後為 `/unit-3`；`english` 與無參數亦不帶出 |
| 草稿 `onClick` | **PASS** | `current=null` 時點卡片，`current` 還原為該草稿、`unit-3` 顯示原內容、紀錄數不變；滑鼠與 Enter 鍵 × `mandarin`／`core`／`evil` 共 6 次全過 |
| 兩份草稿 | **PASS** | `current` 指向較舊那份時，點擊後仍開較舊那份 |
| 卡片其他位置 | **PASS** | 首頁與成長檔案頁的卡片連結正常，無錯誤 |
| F-01 抽查 | **PASS** | 預渲染中英各 11 個 `<textarea>`；1280px CLS 中文 0、英文 0.0489（與前次及 `main` 的數值相同） |

瀏覽器檢查共 33 項，0 失敗，頁面與主控台 0 錯誤。[紀錄](./evidence/browser-f03.txt)

**對照組**：同一腳本跑 `8cab470`，`mandarin`／`core` 點擊後都遺失參數，確認腳本抓得到原缺陷。草稿部分的負對照：`current=null` 時不經卡片直接開 `unit-3`，看不到草稿，還會多出一筆紀錄，確認還原確實來自 `onClick`。

**佈置方式**：`current=null` 與第二份草稿是直接改 IndexedDB 做出來的，不是由介面操作產生；草稿內容本身由介面輸入。

### 新測試是否有效

[變異測試](./evidence/mutation.txt)在審查用工作區進行，未提交：

- `ResumeCard.tsx` 還原為前版 → 2 項皆失敗
- 只移除 `onClick` → 草稿測試失敗

### 全套檢查

依指定指令以 `&&` 一次串接執行，**exit 0**（[完整輸出](./evidence/full-chain.txt)）：

- `npm test`：**222/222**，0 fail、0 skipped
- `npm run lint`：0 errors、5 warnings
- `npm run build`：88/88 頁，課程、課綱、單元頁維持 `●（SSG）`

**建置條件**：審查環境連不到 `fonts.googleapis.com`，建置時以 `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` 改用 npm 上的同名字型（[設定](./evidence/font-mock.cjs)），未改原始碼。「從 Google Fonts 下載字型」未驗證。

## 四、Findings

- **P0／P1／P2**：無
- **P3 `[F-04]`（沿用，非本次範圍）**：麵包屑、主選單、中英切換、練習頁等連結仍不帶軌道，`main` 已是如此。建議另開票決定
- **範圍外 `[X-01]`（沿用）**：未編輯就自動建立紀錄。本次未動 `RichField.tsx`，仍須在 `HIST-05` 之前另票處理

## 五、驗證層級

| 層級 | 狀態 |
|---|---|
| 本機自動化檢查 | 通過（Linux、Node 22；建置附字型條件） |
| 真瀏覽器 | 部分通過：本機正式建置＋無頭 Chrome 159。實體手機、Safari 待驗；鍵盤只驗了卡片的 Enter |
| GitHub Actions CI | 待驗（repo 無 workflow） |
| 預覽／正式部署 | 待驗 |
| 真人專家審查／試學 | 待驗 |

## 六、下一步

`ACAD-03` 的 F-01、F-02、F-03 均已結案，無阻斷問題，交由戴良維裁示是否合併 `main`。合併後建議優先處理 `X-01`。
