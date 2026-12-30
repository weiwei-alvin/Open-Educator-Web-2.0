# INT-001｜執行紀錄（Execution Record）

- 工單：INT-001 學術內容與引用驗收
- 狀態：**NEEDS REVIEW**（有條件可用；未達 DONE，理由見 Academic-QA-Report.md 閘門判定）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-001/`

## 輸入版本

- `research/disciplines/OEW-R-01` 至 `OEW-R-21`，每門 01–08 共 168 檔，缺檔 0；逐檔 sha256 前 12 碼與位元組數見 `Input-Manifest.csv`。
- `research/reviews/` 跨 AI 審查 27 份（agy 20 份 Needs-fix、muse 7 份 PASS／accept-with-fixes；含 2026-12-12 補登之 `OEW-R-12-review-by-agy.md`），列為補充輸入；注意審查結論部分落後於檔案現況（修正已套用、複驗未全數紀錄）。
- 來源登錄 access_date 為 2026-12-11（112 筆）與 2026-12-12（319 筆）。
- Phase 1 原始檔未覆寫、未修改。

## 完成項目

1. 21×8 輸入盤點（`Input-Manifest.csv`，195 列含 27 份審查報告）。
2. 434 筆來源逐筆驗證等級歸類（六級）與主張稽核（`Claim-Evidence-Audit.csv`，434 列，含內文 locator 與 decision）。
3. 重複來源 canonical 合併：434 → 393 筆（31 組重複、涉及 72 筆），原 source_id 對照全數保留（`Master-Source-Register.csv`，434 列）；alias `OEW-SRC-0041`→`OEW-SRC-0020`、`OEW-SRC-0209`→`OEW-SRC-0243`（agy 複驗 M-5）。
4. 引用完整性、個資、長引文、授權登錄、法規官方入口程式化檢查。
5. 高風險外部抽查 4 項（教師法 2026 修正、個人資料保護法 2025 修正未施行、2026 年 DOI 論文 2 項），全數與登錄一致。
6. 問題清單依嚴重度分級（Critical 0、Major 6、Minor 4）與修正／再驗證交接表（`Academic-QA-Report.md`）。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 21 門輸入均盤點，缺檔明確列示 | PASS | 168／168 齊全，manifest 含版本指紋 |
| 所有納入主張有可核查的證據鏈 | PASS（附條件） | 434 筆主張全數有 source_id、locator、驗證等級與 decision；HOLD 87 筆證據鏈止於二手／書目，已明標排除於正式核心主張 |
| Retraction Watch 撤回查核 | **NOT TESTED** | 未系統比對撤回／更正清單（2026-12-12 agy 複驗 m-7 補列）；查核前不得宣稱無撤回 |
| 高風險錯引及未核實法律主張不得通過 | PASS | 未發現高風險錯引；法規主張皆經官方頁核對，個資法未生效狀態正確標示；抽查 4 項外部查證一致 |
| 來源合併不破壞原始引用 | PASS | canonical 對照表保留全部原 source_id；原檔未改 |
| 所有未核對來源有排除或待查狀態 | PASS | 9 筆 URL 未核驗與 78 筆二手／書目皆標 HOLD-待查 |
| 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設 | PASS | manifest 版本指紋、claim_id／canonical_source_id 配置、缺陷清單與下節未解假設 |

## 缺陷及責任方

見 `Academic-QA-Report.md` 問題清單 M-1 至 M-6、m-1 至 m-4 與交接表。摘要：HOLD 主張升級（各學科維護者）、授權補登（教材前置工單）、核心數字全文複核（Phase 4）、撤回查核（發布前）、14 門定點複驗（跨 AI 審查）、法規每季重查（R-20 維護者）。

## 未解假設與限制

- 未逐篇重讀 434 筆來源全文；主張—原文對應依各學科自陳驗證狀態、跨 AI 審查與 4 項外部抽查推定，摘要／摘錄範圍外的主張精確性未驗證。
- 未系統查核撤回／更正（Retraction Watch），不得宣稱無撤回。
- 「台灣來源」計數為關鍵字啟發式，僅供相對比較，非逐筆人工判定。
- verification_category 為本工單對自由文字狀態的歸類，邊界案例（如摘要＋二手）歸入二手／書目從嚴處理；原文字保留於 CSV 可複核。
- 法規狀態以 2026-12-12 查證為準，之後修正不在本驗收範圍。

## 交接

後續工單引用過濾規則：PASS／PASS-WITH-SCOPE 可用；CONDITIONAL 限已核驗範圍、核心數字須全文複核；HOLD 僅作背景並揭露二手性，不得支撐正式核心主張。canonical_source_id（OEW-SRC-0001 起）由本工單配置，後續沿用、不重新配號。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW）

依 `research/reviews/INT-001-007-review-by-agy.md` 修復 M-2（裸簡碼 490 處補掃與更正、補登 R-12 審查檔）、M-3（14 處跨學科 locator 全量列示含目錄前綴）、M-5（2 組漏併來源 alias 重導，canonical 393→391）、m-7（撤回查核獨立列 NOT TESTED）。QA-003（2026-12-12）已增量攝入 OEW-R-12-S021–S023：新增主張 INT001-C-0432–0434、canonical OEW-SRC-0394／0395（S022 合併至 OEW-SRC-0062）、Input-Manifest R-12 八檔指紋刷新；gate 維持 NEEDS REVIEW。詳見 `research/governance/QA-003-r12-ingestion.md`。
