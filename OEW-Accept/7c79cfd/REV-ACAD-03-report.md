# Claude：REV-ACAD-03 獨立審查報告

## 一、受審對象與基本資訊

- **驗收工單編號／受審工單**：`REV-ACAD-03`／`ACAD-03`
- **審查者身分**：Claude（Claude Code，獨立審查代理；未參與實作，實作者為 agy）
- **審查日期**：2026-12-31
- **受審分支**：`feat/acad-03-track-worksheet-examples`
- **受審 Commit SHA**：`7c79cfd10aa903c7bd89a57d0bdba22d3b8d1ab9`（與遠端分支頭相符）
- **基準（Base）Commit SHA**：`38427e4fd0d56a9512910c2bf61f8bc4d32d7f84`（與遠端 `main` 相符；內容與已複驗的 ACAD-02 `8951663` 完全相同，且為受審 commit 的祖先）
- **是否維持受審分支唯讀**：是。本審查分支 `review/acad-03-acceptance` 只新增 `OEW-Accept/7c79cfd/`

## 二、範圍核對

[static-checks](./evidence/static-checks.txt)：恰 10 檔、+143／−20，皆屬 ACAD-03。`content/` 只有 `unit-3.json` 新增 2 行 `"track": "english"`、零刪除。`24/28`、`9/28`、`32%` 在內容與程式中的出現次數前後相同。

## 三、全域紅線快篩

| 紅線項目 | 判定 | 證據／備註 |
|---|---|---|
| 鎖定案例數據零更動 | PASS | 見第二節；`case-data.test.ts` 通過 |
| 中文全用「您」、`languages.test.ts` | PASS | [targeted-tests](./evidence/targeted-tests.txt) |
| 學科單列零「共同核心／專精」badge | PASS | 「跨科方法・英文文法範例」是課程卡說明，不是學科層級標籤 |
| 無金鑰／個資外洩 | PASS | 人工讀完整份 diff，未見 |
| 未越權操作 | PASS（限可觀測範圍） | `main` 合併 commit 載明經戴良維核准；遠端操作歷史未查 |
| 無跳過 `draft` 公開 | PASS | 註冊表未改；`history` 只存在於測試 |

## 四、逐項驗收結果表

| 檢查編號 | 等級 | 判定 | 證據摘要 |
|---|---|---|---|
| `AC-ACAD03-01` | P0 | **PASS**（附 F-01、F-02、X-01） | `pickDefaultExample` 依序為同軌、未標軌、第一筆，單元測試涵蓋三種情境及空清單、非法值。瀏覽器中三個選項（兩範例＋空白）皆可手動選取 |
| `AC-ACAD03-02` | P0 | **PASS** | 直接讀 IndexedDB：草稿與已存教案在各種 `?track=` 下重訪，教案、答案、所選範例全部不變；另起一份後，第一份仍完整 |
| `AC-ACAD03-03` | P0 | **PASS** | 僅 2 行新增；`check:content` 通過 |
| `AC-ACAD03-04` | P1 | **PASS** | 華語與核心視圖：主按鈕連到 `backward-design` 大綱；次按鈕「15 分鐘體驗（以英文文法為例）」；第 11 科課程卡「跨科方法・英文文法範例」；英文版同步。學院頁上連往該短課的連結只有這 2 個 |
| `AC-ACAD03-05` | P0 | **PASS** | 無新範例；切換各選項時「一小步」與「預測」皆為空 |
| `AC-ACAD03-06` | P0 | **PASS** | 七道指令 exit 0，`npm test` **218/218**，88/88 頁，lint 0 errors 與相同的 5 個既有警告；`PROGRESS.md` 已更新 |

**一票否決條件**：均未觸犯。

### 加驗項目

| 項目 | 結果 |
|---|---|
| `?track=` 往返與英文標示並存 | **通過**。390 與 1440px、中英、`core` 與 `mandarin`、兩門課，共 16 次點擊往返都回到原視圖，且標示同時存在 |
| 窄螢幕溢出 | **通過**。學院頁三種視圖在 320／344／390／1440px 皆為 0；中文工作表頁在 320／344px 亦為 0 |
| SSG | **通過**。課程頁與單元頁仍為 `●（SSG）`，但單元三預渲染內容變少，見 F-01 |

證據：[browser-walkthrough](./evidence/browser-walkthrough.txt)、[browser-storage](./evidence/browser-storage.txt)、[browser-record-diff](./evidence/browser-record-diff.txt)、[中文 320px](./evidence/zh-core-320.png)、[英文 320px](./evidence/en-core-320.png)。

**證據判讀**：`browser-storage` 中的 `identical=false` 是整筆紀錄比對，`browser-record-diff` 逐欄比對後確認唯一差異是 `updated_at`，且 `main` 行為相同。審查途中有一段「未存草稿時各軌預設範例」的量測因共用同一瀏覽器紀錄而無效，已自證據移除。目前兩筆範例都屬英文，所以實際頁面只能看到第三層回退；第一、二層僅由單元測試證明。

## 五、四層驗證狀態總結

| 驗證層級 | 狀態 | 說明 |
|---|---|---|
| 本機自動化檢查 | 通過（Linux） | WSL2 Ubuntu、Node 22、自 GitHub 重新 clone；互不依賴者並行。[check-content](./evidence/check-content.txt)、[npm-test](./evidence/npm-test.txt)、[lint](./evidence/lint.txt)、[tsc](./evidence/typegen-tsc.txt)、[build-agent](./evidence/build-agent.txt)、[build](./evidence/build.txt)。Windows 原生未重跑 |
| GitHub Actions CI | 待驗（UNVERIFIED） | repo 沒有 workflow；commit 綠勾來自 Vercel |
| 預覽／正式部署 | 待驗（UNVERIFIED） | 未走查 |
| 真瀏覽器／互動 | 部分通過 | 本機正式建置＋無頭 Chrome，含帶草稿切換 `?track=` 與手動切範例。實體手機、Safari、鍵盤操作 UNVERIFIED |
| 真人專家審查／試學 | 待驗（UNVERIFIED） | 未進行 |

## 六、Findings

### P0／P1（本票）
- 無

### P2
- **`[F-01]` 工作表從預渲染 HTML 消失（本票造成的回歸）**
  - **位置**：`app/[locale]/courses/[courseId]/[unitId]/page.tsx` 的 `<Suspense fallback={null}>`
  - **重現方式**：比較兩版建置的 `zh/courses/teaching-present-perfect/unit-3.html`。主要區塊文字由 1710 字降為 83 字，文字欄位由 11 個降為 0（[對照](./evidence/static-html-unit3.txt)）
  - **影響**：JavaScript 載入前或失敗時，頁面只有標題（[截圖](./evidence/unit3-nojs.png)）。1280px 寬的版面位移（CLS）由 0 升為 0.295，三次相同，超過 0.25 的「不佳」門檻；390px 仍為 0。不影響填寫與儲存
  - **修正建議**：把讀取 `useSearchParams()` 的部分移到薄包裝元件，並以不帶軌道的 `<Worksheet>` 作為 fallback
- **`[F-02]` 從介面點進工作表時不會帶到 `?track=`**
  - **位置**：`app/[locale]/courses/[courseId]/page.tsx` 與 `[unitId]/page.tsx` 的 `unitHref(...)`
  - **重現方式**：`/zh/academy?track=mandarin` → 短課 → 第一單元，連結為 `/zh/courses/teaching-present-perfect/unit-1`，沒有軌道參數
  - **影響**：依軌選例目前只有手動輸入網址才會生效。現有範例都是英文，所以今天看不出差別；`HIST-05` 掛入歷史範例前必須補上，否則歷史老師仍會看到英文範例。實作工單第三節也要求呼叫端透傳合法軌道
  - **修正建議**：課程頁與單元導覽連結比照 `BackToAcademyLink` 保留合法軌道，並補一條點擊路徑測試

### P3
- 無

### 範圍外既有缺陷（`main` 已存在，不計入本票裁決）
- **`[X-01]` 切換範例時「活動」欄不會跟著變，建議以 P1 另開票**
  - **位置**：`components/worksheet/RichField.tsx`（`main` `38427e4` 行為相同）
  - **重現方式**：以新瀏覽器開啟單元三，不輸入任何內容，等約 1 秒。系統已自動建立一筆紀錄，並把英文範例的活動寫成老師的答案；此時改選 `take、cost、spend、pay` 或「空白」，主題會變，活動仍是現在完成式的內容（[紀錄](./evidence/browser-record-diff.txt)）
  - **影響**：存下的教案可能混入另一個範例的活動；也與「沒碰過的頁面不留紀錄」的程式註解不符。此外，自動建立的紀錄會被當成草稿保護，使同一位老師之後從其他軌道進入時不再依軌選例
  - **可能原因（未證實）**：富文字編輯器初始化或 `setEditable` 觸發了 `onUpdate`
  - **修正建議**：只在使用者實際編輯時呼叫 `onChange`，並補「未編輯不建立紀錄」與「切換範例時活動同步」測試

## 七、最終裁決與下一步

- **P0**：0 ｜ **P1**：0 ｜ **P2**：2 ｜ **P3**：0（另有範圍外既有缺陷 1 項）
- **最終裁決**：**PASS**（6／6）
- **建議下一步**：交由戴良維裁示是否合併，目前與 `main` 無衝突。建議合併前先修 F-01；F-02 與 X-01 最遲須在 `HIST-05` 之前完成。本報告不代表核准合併或部署。
- **提交驗證**：`git ls-remote origin refs/heads/review/acad-03-acceptance`
