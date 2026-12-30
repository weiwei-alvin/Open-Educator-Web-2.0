# QA-001｜三份 Fix Log 跨 AI 定點複驗（agy 複驗、Muse 彙整）

- 日期：2026-12-12（Asia/Taipei）
- 作者／審查者：fix log 作者 Muse；複驗者 **agy**（`~/.local/bin/agy -p` print mode、`--dangerously-skip-permissions`、`--add-dir` workspace，嚴格唯讀指示：未改檔、未執行 repo 程式／測試、未跑 git）
- 對象：`research/integration/INT-FIX-LOG-2026-12-12.md`、`research/competency/COMP-FIX-LOG-2026-12-12.md`、`research/curriculum/CURR-FIX-LOG-2026-12-12.md` 及底層 INT-001–007／COMP-001–005／CURR-001–005 產出
- agy 原始輸出（全文未刪改）：`research/governance/QA-001-agy-raw-output.md`
- 本文件為 Muse 對 agy 結果之彙整與處置紀錄；verdict 以 agy 複驗為準，Muse 另做唯讀抽查對照（見 §4），不取代跨 AI 複驗。

## 1. 總判定

| Fix Log | agy verdict | Critical | Major | Minor |
|---|---|---:|---:|---:|
| INT（INT-001–007，29 檔） | **Verified-with-minor-discrepancies** | 0 | 0 | 1 |
| COMP（COMP-001–005，19 檔） | **Verified-with-minor-discrepancies** | 0 | 0 | 2 |
| CURR（CURR-001–005，177 檔） | **Verified-with-minor-discrepancies** | 0 | 0 | 3 |

**「fix log 待複驗」狀態：可解除。** 三份 log 之 Major 修復（INT 7/7、COMP 6/6、CURR 6/6）、計數宣稱、外鍵／locator、延後事項誠實性均經 agy 對底層實檔獨立重算驗證成立；未發現虛報、未落實之 Major 修復或擅自升級 gate。

**界線：解除「fix log 待複驗」≠ Phase gate PASS。** agy 實測 17 張工單（INT-001–007、COMP-001–005、CURR-001–005）與 Phase 2／3／4 gate 全數維持 **NEEDS REVIEW（未 PASS）**。

## 2. agy 實測要點（摘要，證據全文見 raw output）

- **INT**：邊層級洩漏 0（evidenced 573＋addresses 904 邊全量）；canonical 391（30 群／70 筆）、覆蓋 58／39／20／8、節點 1,995、邊 6,161、Manifest 24 檔指紋 0 不符；2,192 處 locator 全量回查 0 無效；R-12 S021–S023 在 Master／Claim／Nodes 中筆數皆 0（未偷計入）、Input-Manifest 恰僅 R-12 八檔指紋與現行原檔不符——未攝入揭露誠實。
- **COMP**：能力 78（74 provisional／4 needs-review）、descriptors 四欄唯一值各 390、evidence 三欄唯一值各 780、applicability 730／40／10、Crosswalk rationale 220/220 唯一、19 檔指紋 19/19 相符；313 筆 concept 引用全 active、780 筆 evidence_refs 精確 join。
- **CURR**：課程 21／單元 157（blocked 6）／路徑 6／評量 480（evidence_id 474 列 725 筆 0 無效）／追溯 760／backlog 610 acceptance 唯一 610；時數 496h／487.25h／blocked 525 分；先備圖 226／37／22 無循環；760 概念外鍵 0 無效。

## 3. Minor 差異與處置（6 項）

| # | 差異（agy） | 處置 |
|---|---|---|
| INT-m1 | `INT001-C-0281` locator 末項收錄 `OEW-R-12/fix-log.md:L11`（維護日誌非 Phase 1 主檔），且 Claim（新版行號）與 Input-Manifest（舊快照指紋）基準混合 | **QA-003 已修**：移除該 locator；Input-Manifest R-12 八檔指紋刷新至現行原檔，基準統一（見 QA-003） |
| COMP-m1 | 上游輸入指紋漂移揭露不完整：COMP-001/002 Execution-Record 另有 3 處（INT-007 Manifest、R-12 03 檔、docs/ssot COMPETENCY-FRAMEWORK）與現行實檔不符 | **QA-003 同步時已刷新**該 3 處及 COMP-005 Master 之 INT-007 輸入指紋至現行實檔 |
| COMP-m2 | COMP-005 `evidence_refs` 帶 `COMP-003:` 命名空間前綴，機讀 join 須先剝除（剝除後 780/780） | 記錄為已知格式約定，不改（改名將牽動 CURR 引用）；後續機讀工單須剝前綴 |
| CURR-m1 | GOV-001.1 後發裁決將 backlog P0 32 列改 `approved-for-draft-pilot`，CSV 指紋變 `20d69a9cc012`，CURR-005 MD 與 fix log 未回寫（agy 以還原狀態重算 sha256 精確證實非 fix log 虛報） | **已補記** CURR-005 Execution-Record 指紋表（註明 GOV-001.1 更名與歷史值）；fix log 保留歷史值不改寫 |
| CURR-m2 | COURSE-13／17 結業證據清單殘留舊措辭（「教材評估表」「差異化計畫＋調整紀錄」）與已改寫之非 blocked 任務範圍未完全呼應 | 待 CURR-004 維護者微調措辭（非阻斷）；本輪未改，避免未經審查之內容改寫 |
| CURR-m3 | 157 份單元規格彙總指紋 `9adcbe76de81` 未註明串接序列化算法，外部無法獨立重現 | 待 CURR-002 維護者補註計算公式（非阻斷） |

## 4. Muse 對照抽查（唯讀，非跨 AI 替代）

Muse 於 agy 複驗期間另行重算：INT 節點 1,995／邊 6,161／覆蓋 58-39-20-8／canonical 391；COMP 78（74/4）、descriptors 四欄唯一 390、evidence criterion 唯一 780、applicability 730/40/10；CURR 單元 157（blocked 6、29,760 分）、backlog 610（572 hold／32 approved-for-draft-pilot／6 blocked）、追溯 760、評量 480（474 列掛 evidence_id）；17 份 Execution-Record 皆含 NEEDS REVIEW。與 agy 實測一致（含 backlog P0 狀態差異係 GOV-001 後發裁決）。

## 5. 後續

1. QA-003 已完成 R-12 S021–S023 增量攝入（計數更新為 434 主張／393 canonical／2,000 節點／6,173 邊）；本複驗之數字為攝入前快照，fix log 歷史紀錄不回改，現行數字以 QA-003 為準。
2. CURR-m2／m3 兩項輕量清理待維護者處理，不阻斷推送前置（推送仍須敏感檢查，依 GOV-001）。
3. Phase gate 維持 NEEDS REVIEW；解除的僅是「fix log 待複驗」狀態。
