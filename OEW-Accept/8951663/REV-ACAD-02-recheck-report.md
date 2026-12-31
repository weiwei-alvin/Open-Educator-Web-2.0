# Claude：REV-ACAD-02 複驗報告（第 2 輪）

## 一、受審對象與基本資訊

- **驗收工單編號／受審工單**：`REV-ACAD-02`／`ACAD-02`
- **審查者身分**：Claude（Claude Code，獨立審查代理；未參與實作，實作者為 agy）
- **審查日期**：2026-12-31
- **受審分支**：`feat/acad-02-universal-view-and-layout`
- **受審 Commit SHA**：`8951663481dbc5bb47821b02bca3ad31b3e0c2b1`（與遠端分支頭相符）
- **基準（Base）Commit SHA**：`main` @ `3e07fb958de172558de8864bcc914c2f45fad09d`，內容與已驗收的 ACAD-01（`3c0e1e7`）完全相同
- **前一輪**：[`0ad176d` 報告](../0ad176d/REV-ACAD-02-report.md)，PASS，留 F-01、F-02（P2）與 F-03（P3）。舊 commit 仍在歷史中，未改寫
- **是否維持受審分支唯讀**：是。本審查分支只新增或更新 `OEW-Accept/`

## 二、本輪三項重點

| 重點 | 判定 | 證據摘要 |
|---|---|---|
| F-01 極窄螢幕溢出 | **已解決** | 以前一輪同一支腳本重測：`/en/academy` 與 `?track=core` 在 320px 由 39px 降為 **0**，344px 由 15px 降為 **0**（[重測](./evidence/narrow-width-recheck.txt)、[前輪](../0ad176d/evidence/narrow-width-comparison.txt)） |
| F-02 核心視圖往返 | **已解決** | 桌機／手機尺寸 × 中／英共 4 組，由 `?track=core` 點進兩門課再點返回，都回到 `?track=core` 且「其他科目（共同核心）」為選中；合併衝突已消除 |
| 全套檢查 | **通過** | `npm test` **217/217**；`build` exit 0，88/88 頁；其餘指令 exit 0 |

**長代碼**：把三種視圖的每一列編號都換成 `HUM-01`／`STEM-01`／`HIST-01`／`MATH-01`（審查時注入，CSS 為正式建置），中英 × 9 種寬度（320、344、360、390、480、481、895、897、1440px）共 54 組：全部單行、水平溢出 0、離科名至少 25.9px、與課程卡零重疊。包含新增的 480px 斷點兩側。紀錄：[browser-recheck](./evidence/browser-recheck.txt)；截圖：[320px](./evidence/en-core-320-longcodes.png)、[344px](./evidence/en-core-344-longcodes.png)（截圖中段的頁首是固定頁首疊入長截圖，非版面缺陷）。

**軌道參數**：核心與華語視圖的 5 個課程／大綱連結都帶正確軌道；`evil`、`javascript:alert(1)`、`english` 皆回退預設學院頁。0 個 console 錯誤。

## 三、逐項驗收結果表（以新 SHA 重新判定）

| 檢查編號 | 等級 | 判定 | 證據摘要 |
|---|---|---|---|
| `AC-ACAD02-01` | P0 | **PASS** | 中英三個入口的程式與文案未變；核心與華語視圖選中狀態實測正確 |
| `AC-ACAD02-02` | P0 | **PASS** | 中英各寬度渲染皆恰為 15 科；[測試](./evidence/targeted-tests.txt)通過 |
| `AC-ACAD02-03` | P0 | **PASS** | `TRACKS` 未改，測試斷言公開軌道只有英文、華語 |
| `AC-ACAD02-04` | P0 | **PASS** | 相對前輪，學科列只多了連結的軌道參數，無新標籤 |
| `AC-ACAD02-05` | P0／P1 | **PASS** | 見上節；`reading-page.test.ts` 通過 |
| `AC-ACAD02-06` | P1 | **PASS** | 舊字串 0 筆 |
| `AC-ACAD02-07` | P0 | **PASS** | 全套指令 exit 0，lint 為相同的 5 個既有警告；`PROGRESS.md` 已更新 |

一票否決條件均未觸犯。

## 四、全域紅線快篩

| 紅線項目 | 判定 | 證據／備註 |
|---|---|---|
| 鎖定案例數據零更動 | PASS | `content/` 相對 `54b8b56` 零更動（[static-checks](./evidence/static-checks.txt)） |
| 中文全用「您」、`languages.test.ts` | PASS | 測試通過 |
| 學科單列零 badge 回歸 | PASS | 同 `AC-04` |
| 無金鑰／個資外洩 | PASS | 人工讀完新增 diff，未見 |
| 未越權操作 | 不判定 | `main` 已由 `54b8b56` 前進至 `3e07fb9`（agy 合併 ACAD-01）。派工訊息已載明此基準，但審查者未見該次合併的核准紀錄 |
| 無跳過 `draft` 公開 | PASS | 同 `AC-03` |

## 五、四層驗證狀態總結

| 驗證層級 | 狀態 | 說明 |
|---|---|---|
| 本機自動化檢查 | 通過（Linux） | WSL2 Ubuntu、Node 22、自 GitHub 重新 clone。[check-content](./evidence/check-content.txt)、[npm-test](./evidence/npm-test.txt)、[lint](./evidence/lint.txt)、[tsc](./evidence/typegen-tsc.txt)、[build-agent](./evidence/build-agent.txt)、[build](./evidence/build.txt)。互不依賴者並行執行；Windows 原生未重跑 |
| GitHub Actions CI | 待驗（UNVERIFIED） | repo 沒有 workflow；commit 綠勾來自 Vercel |
| 正式站／預覽部署 | 待驗（UNVERIFIED） | 未走查 |
| 真瀏覽器／手機／鍵盤 | 部分通過 | 本機正式建置＋無頭 Chrome。實體手機、Safari、鍵盤操作 UNVERIFIED |
| 真人專家審查／試學 | 待驗（UNVERIFIED） | 未進行 |

## 六、Findings

- **P0**：無
- **P1**：無
- **P2**：無（F-01、F-02 已關閉）
- **P3**：`[F-03]` 沿用前輪。核心視圖的「第一堂課」仍是現在完成式案例，對非語言科老師不夠貼近；非必要優化，未列入本輪修正要求

本輪未發現新問題。

## 七、最終裁決與下一步

- **P0**：0 ｜ **P1**：0 ｜ **P2**：0 ｜ **P3**：1
- **最終裁決**：**PASS**（7／7）
- **建議下一步**：交由戴良維裁示是否合併至 `main`。目前與 `main` 無合併衝突。合併後再同步並驗收 `ACAD-03`。本報告不代表核准合併或部署。
- **提交驗證**：`git ls-remote origin refs/heads/review/acad-02-acceptance`
