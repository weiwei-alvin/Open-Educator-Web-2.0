# MAP-002｜四階段 → 五級遷移規格（候選映射、證據要求、teacherProgress、資料遷移）

- 日期：2026-12-12（Asia/Taipei）；狀態：**NEEDS REVIEW**（規格未實作、未經教師試用）
- 機讀檔：`MAP-002-per-competency-migration.csv`（78 列，逐能力）
- 輸入：網站四階段（`competency-framework.json` v0.2.0：Foundation/Application/Integration/
  Innovation，舊碼 L1–L4）、COMP-002 五級模型與 390 列描述、COMP-003 證據矩陣（780 列，
  每能力每級 2 類證據）、COMP-004 診斷規格與狀態機、MAP-001 crosswalk、
  現行 `teacherProgress`（`guided-demo.js`、`demo-growth-cycle.json`、`persistence.js`、`dashboard.js`）
- 裁決依據（GOV-001.2）：候選映射、**不得直接換算教師評級**、證據/狀態/目標/下一步呈現、
  無證據≠未達標、不排名不總分。本工單只寫規格，不改網站程式。

## 1. 候選映射（anchor，不是換算表）

| 舊階段（網站相容層） | 候選錨點 | 判讀條件（證據決定，不是階段決定） |
|---|---|---|
| Foundation 基礎「理解、辨識、解釋」 | ≈ L1 知識理解 | 另須指出知識邊界/誤解；完成率與選擇題分數不得單獨認定 |
| Application 應用「熟悉情境適切運用」 | ≈ L2 引導式應用 | 舊定義未區分支援條件：有範本/回饋把關＝L2；獨立執行並以學習者證據調整才可能 L3，須新證據 |
| Integration 整合「複雜情境自主整合調整」 | ≈ L3 獨立實踐／L4 專業判斷 | 穩定真實情境獨立整合＝L3；衝突/異質/受限情境權衡辯護+監測+遷移再驗證＝L4 |
| Innovation 創新「批判檢驗、改進、發展實踐」 | ≈ L5 創新研究與引領（上限錨點） | 僅個人批判改進＝L4；系統探究（含負面結果）+可被同儕採用資源+同儕試用修訂才＝L5 |

與 COMP-002 §2.1 的關係：COMP-002 將 Application 拆 L2+L3、Innovation 拆 L4+L5；
本規格的錨點取其「預設落點」（Application 預設 L2、Innovation 上限 L5），
拆分判準完整保留為證據門檻。兩者不矛盾，但實作與文案必須同時呈現錨點與門檻，
不得只顯示「Application = L2」式等號。
代碼衝突：舊碼 L1–L4 與新 L1–L5 同名不同義；舊紀錄一律寫 `OLD-L1`…`OLD-L4`
或階段英文名，新文件 L1–L5 一律指五級。

**禁止事項**：以公式/加減/一一對應把舊階段或舊數字（baselineLevel 等）轉成五級；
以年資、學歷、證照、完成率、職稱、單一測驗分數推定等級；把學習者進步換算為教師等級。

## 2. 逐能力證據要求

`MAP-002-per-competency-migration.csv` 78 列，每列含：CD 能力與狀態、MAP-001 網站對應、
候選錨點、五級證據摘要、COMP-003 證據矩陣 ID（`OEW-E-xxxx-Ln-1/2`，每級 2 類、須可互照）、
特殊旗標。能力專屬判準以 COMP-001 `observable_performance` + COMP-002 逐列描述為準，
本規格不複製 390 列描述以免雙源漂移；實作時以 ID 引用。
共同證據門檻（COMP-002/003）：

- L1：≥2 案例（正/反/邊界）辨識+理由，或概念說明+自建反例；僅支持理解主張。
- L2：引導下產出+回饋修訂對照；申報範本/他人/AI 協助範圍；支援下成功不推定獨立。
- L3：真實產出+實施紀錄+去識別學習者證據+調整紀錄四者互照；僅就該情境成立。
- L4：決策紀錄（選項/取捨/預測）+複雜情境監測+遷移再驗證，含不如預期處理。
- L5：探究紀錄+分享資源+同儕試用回饋修訂；發表/職稱/追蹤數不得單獨認定。
- 自評永遠是最弱證據，單獨不得定級；AI 僅輔助初判/彙整，永不最終定級；證據不得含可識別學生資料。

特殊旗標：needs-review 4 項（OEW-C-0023/0045/0049/0063）狀態僅 `needs-review-blocked`，
不作正式診斷目標；L5 合規替代 5 項（OEW-C-0015/0060/0069/0075/0076）目標代碼
`L5-compliance-alt`、達標 `supported-L5-compliance-alt`，不得出現一般 `supported-L5`，
更不得以「創新」逾越法規/轉介/權利/資料邊界（逾界主張＝`risk-blocked`）。

## 3. teacherProgress 呈現規格（證據／狀態／目標／下一步）

現況（待遷移，非本工單修改）：`dimensions[]` 以 baseline/revised/transferLevel（示範值 0–2，
非四階段碼）與 revised/transferChange 數字呈現，`dashboard.js` 另做等級減法算 change，
`persistence.js` 匯出亦輸出 change。與 GOV-001.2 衝突之處：數字變化量、短板與無證據未分離。

新規格每維度（逐 CD 能力或教師確認的維度）呈現四欄，缺一不可：

1. **證據 evidence**：目前證據引用（類型、情境、時間、協助申報、判讀來源），可追溯至證據 ID。
2. **狀態 state**：COMP-004 狀態機一值（`no-evidence`/`insufficient`/`not-yet`/`supported-Lx`/
   `conflict-unresolved`/`hypothesis-proposed`/`needs-review-blocked`/`returned-privacy`/
   `stale-needs-update`/`supported-L5-compliance-alt`/`risk-blocked`），附情境與時間限定。
3. **目標 goal**：教師自選能力+等級+情境（可為維持現況）；系統不得預設人人 L5。
4. **下一步 next**：待補證據清單或學習焦點，分類標示 elective／prerequisite（證據條件）／risk（邊界提醒）。

呈現規則：

- **無證據≠未達標**：`no-evidence`/`insufficient` 顯示「尚無/不足證據＋缺口」，不顯示 0 分、
  最低級、紅色警示，不列入短板；短板僅指有證據顯示、且教師確認願意處理的落差。
- **不排名、不總分**：不輸出名次、百分位、平均級別、總分、認證/績效語言；剖面逐項呈現。
- **變化以狀態敘述**：baseline→revised→transfer 三時點寫「由何種證據狀態到何種證據狀態
  （情境/時間限定），新增證據為＿＿」；不做等級減法、不輸出 `+1`、不算成長率；
  平行任務未校準時明示「未校準，不宣稱因果效果」。
- 假設先行：診斷輸出為可推翻假設，教師 confirm/modify/reject/defer 後才產生建議與短板呈現；
  reject 不得以提醒/預設路徑變相生效。
- 示範資料（guided demo）維持 illustrative 標示；遷移後示範維度改用四欄敘述，
  不得把示範數字換算成五級示範等級。

建議資料形狀（實作工單參考，非本工單落地）：

```json
{ "teacherProgress": { "specVersion": "map-002-v1", "notice": "…非排名/認證/績效…",
  "dimensions": [{ "competencyId": "OEW-C-0054", "evidenceRefs": ["…"],
    "state": "insufficient", "stateContext": "線上成人一對一，2026-12",
    "goal": {"level": "L3", "context": "…", "confirmedByTeacher": true},
    "next": [{"kind": "prerequisite", "text": "補實施紀錄與學習者證據"}],
    "history": [{"at": "…", "state": "no-evidence", "frameworkVersion": "0.2.0"}] }],
  "nextLearningFocus": "…" } }
```

## 4. 資料遷移規則（保存既有成長循環）

現行儲存：localStorage `oew-growth-cycles`（envelope `schemaVersion: "1.0.0"`、`cycles[]`）、
legacy key `oew-growth-cycle`；每 cycle 含 `id`、`frameworkVersion`（缺省 `"0.1.0"`，
與框架檔 v0.2.0 不一致——遷移時如實保留原值並標示來源，不得靜默改寫）、`savedAt`；
匯出 Markdown/JSON 經 `sanitizeGrowthCycle` 去敏感欄位。

遷移原則（additive、non-destructive）：

1. **原紀錄不回溯改寫**：舊 cycle、舊階段、舊數字欄位原樣保留，固定引用當時架構版本；
   新欄位以新增方式並列（`teacherProgress.specVersion`、逐維度 `state/goal/next/history`），
   舊數字欄位移入 `legacyTeacherProgress` 唯讀保存，呈現層不再顯示 change。
2. **起始狀態誠實**：遷移不產生任何 `supported-Lx`；無新證據判讀者起始 `no-evidence`，
   有舊證據文本但未依 COMP-003 判讀者起始 `insufficient` 並列缺口；舊階段僅作
   `hypothesis-proposed` 的候選錨點引用（標 OLD- 前綴），經教師確認+補證才可推進。
3. **冪等與可回復**：遷移函數可重跑不重複新增；執行前提供 JSON 匯出備份；
   失敗時保留原 envelope 不寫入（all-or-nothing per envelope）；未知欄位原樣保留。
4. **版本標示**：envelope `schemaVersion` 升版須與讀取端向後相容（舊版可讀新版 cycles 的
   舊欄位）；`frameworkVersion` 分別記錄網站相容層與 CD 候選層版本，不合併成單一數字。
5. **隱私不變**：遷移在本機完成、不上傳；sanitize 規則沿用；證據引用只存去識別摘要與 ID。
6. **觸點清單（後續實作工單）**：`guided-demo.js` 示範維度、`demo-growth-cycle.json`、
   `dashboard.js`（移除 change 減法與數字呈現）、`persistence.js`（匯出改四欄敘述）、
   `workspace-integration.js`/`script.js` 的 teacherProgress 傳遞；每觸點須有遷移前後測試
   （舊 cycle 讀取、冪等、備份匯出、無證據呈現、不排名斷言）。

## 5. 驗收條件（本規格轉實作前）

- MAP-001 crosswalk 經審查（作者≠審查者）；needs-review 4 項與合規替代 5 項旗標在 UI/匯出一致。
- 合成案例走查：舊四階段各一、無證據、證據不足、衝突、教師拒絕、合規替代、逾界主張，
  全數不產生直接換算等級、不產生排名/總分/數字變化量。
- 教師理解度測試（「尚無證據」不被誤讀為未達標）與判讀者一致性未做前，
  呈現維持 draft/needs-review 標示，不得宣稱正式診斷。
