# COMP-001–005 agy 跨 AI 審查修復紀錄（Fix Log）

- 日期：2026-12-12（Asia/Taipei）
- 審查報告：`research/reviews/COMP-001-005-review-by-agy.md`（Verdict：Needs-fix；Critical 0、Major 6、Minor 7）
- 修復範圍：`research/competency/COMP-001/` 至 `COMP-005/` 共 19 檔；未修改網站程式、Phase 1／2 成果；未 push。
- 約束遵守：能力 ID `OEW-C-0001`–`0078` 未重編；所有工單狀態維持 **NEEDS REVIEW**、Phase 3 gate 維持**未 PASS**（未升級任何 gate／status）；版本標示由 v0.1-needs-review 進至 v0.2-needs-review 僅表修訂版次，不表驗收。
- 誠實邊界：本輪去模板化為「逐列錨定該能力自身 label／observable_performance」之錨定式去重，**不宣稱專家逐項改寫或真人驗證**；句型骨架殘留列為已知缺陷（QA D-04，owner：學科專家／外部審查）。

## Major 處置

### M-1 模板化＋COMP-002 L5 條件不適用 5 列未改寫 — 已修（錨定式）／殘留已知缺陷

- COMP-002 五項 L5 條件不適用（OEW-C-0015／0060／0069／0075／0076）之 `context`／`support`／`evidence`／`boundary`／`distinguishing_from_previous` 全數改寫為合規替代：證據改為「流程改進／倡議文件＋規範依據查驗紀錄＋同儕試用回饋與修訂紀錄」，與 COMP-003 合規替代證據一致；boundary 明示 conditional-not-applicable-as-innovation 與逾界不計入。
- COMP-002 390 列 `support`／`evidence`／`boundary`／`distinguishing_from_previous` 逐列錨定該能力 label 與 observable_performance：四欄唯一值各由 5 → 390。
- COMP-003 229 列完全重複 `criterion` 逐列錨定能力標的（判讀焦點：label＋observable_performance）並引用對應學科 05 專項：重複列 229 → 0（criterion 唯一 587 → 780）；`minimum_evidence`／`limitation` 亦逐列錨定（唯一值 → 780）。
- 19 門未萃取之 `05-practice-and-assessment.md` 已補萃：`Assessment-Rubrics.md` 新增 §9，逐門列專項成果／案例型態（原文標題）與證據型態參照，並註明合成案例性質與未驗證對齊效度。
- 殘留：共同句型骨架仍在，未經學科專家逐項改寫；QA Report §2 與 D-04 已更新實測與 owner（學科專家逐項改寫）。

### M-2 COMP-003 applicability 漏標＋Schema 無合規替代代碼 — 已修

- COMP-003 對應 10 列 `applicability` 全數改標 `conditional-not-applicable-as-innovation（合規替代，未經真人試評驗證）`（分布：provisional 730／needs-review 40／conditional 10）；`evidence_type` 前綴 `conditional-not-applicable-as-innovation：` 已清除，欄位語意純粹。
- `Growth-Record-Schema.md`：`Goal.target_level` enum 補 `L5-compliance-alt`（僅 L5 不適用 5 項可用、其他能力禁用）；`CompetencyState.status` enum 補 `supported-L5-compliance-alt` 與 `risk-blocked`；§4 規則 4 同步更新。
- `Competency-Diagnostic-Spec.md` §3 狀態表補 `supported-L5-compliance-alt` 與 `risk-blocked` 兩列及代碼使用界線；COMP-002 Level Model 同步註記代碼。

### M-3 COMP-004 三處規則衝突 — 已修

1. Schema §4 規則 1 改為「`judge_sources` 僅 `AI` 或僅 `self` 時不得為任何 `supported-*`（含 L1／L2）」，並明示 AI 永不最終定級、self 不單獨定級、含 AI 須另有 peer／expert 人工判讀；Spec §4.3 同步（僅自評／僅情境題不得輸出任何 supported-*）。
2. 置信矛盾釐清：Spec §4.3 新增「規則式無 AI 模式下最低證據組合齊全時置信上限始得為 medium」；§8 改為依 §4.3 分流；決策表 SYN-12 改為 `insufficient`＋置信上限 `low`（缺 L1 第二類證據），action／reason 同步改寫。
3. 決策表 20 列 `expected_status` 全數收斂為 Spec §3 狀態 enum（SYN-20 為系統拒答碼 `request-refused-ranking`，已於 Spec §3 明示非能力狀態、不得寫入 CompetencyState.status）；新增 `competency_id`／`level_code`／`expected_disposition`／`confidence_cap`／`notes` 欄，處置值（rejected／modified 等）移出 expected_status；SYN-14 改 `risk-blocked`，與 `not-yet` 語意區分並註明不計分須修正。

### M-4 needs-review 警告污染＋鄰近概念＋OEW-C-0048 — 已修

- 登錄表新增 `status_note` 欄；4 項 needs-review（OEW-C-0023／0045／0049／0063）之狀態警告全數移出 `observable_performance`，下游 COMP-002（20 列）／COMP-003（40 列）受污染正文同步清除（程式驗證：observable 欄與下游 CSV 無警告字串）。
- OEW-C-0045／0063 於 status_note 明示所列 concept_ids 僅為鄰近背景參考而非核心構念（0045 鄰近概念屬 OEW-C-0046 難度分析、0063 屬特教支持），並補註 OEW-R-13 M3 正確性查核 4 概念（OEW-K-0436–0439）無承載能力之缺口；OEW-C-0023／0049 同步明示鄰近參考性質。框架文件 §5 同步揭露。
- OEW-C-0048 納入框架文件 §5 證據較薄／僅 conditional 來源清單並於 status_note 警示：全部概念僅具 conditional 來源、僅連 OEW-SRC-0249／0250 著作權來源，下游不得以之支撐教材試用評估與偏見反思之實證主張（status 維持 provisional，未升級亦未擅自降級）。

### M-5 Crosswalk 罐頭理由／dependencies 無外鍵／diagnostic_refs 漏連 — 已修

- Crosswalk 220 列 `rationale` 逐列具體化：載明原條目、目標能力與領域、同目標其他來源 refs、共享可觀察表現與切分界線（唯一值 2 → 220）。理由由登錄表與映射資料推導，未捏造專家裁決。
- 登錄表 `dependencies` 結構化為 `soft:OEW-C-xxxx;non-gating（…）` 或 `none;non-gating（…）`：僅登錄框架 §3 明示關係之代表性入口 ID（CD06／CD10←CD02 以 OEW-C-0007、CD04／CD05←CD03 以 OEW-C-0017、OEW-C-0027←OEW-C-0020／0025、OEW-C-0039↔OEW-C-0049／0051、OEW-C-0063 另加 OEW-C-0044），保留非硬性門檻語意；殘留「非窮舉相依圖」記於 QA D-05。
- Traceability `diagnostic_refs` 回連全部 20 個 SYN 案例至所屬能力與等級（決策表新增 competency_id／level_code 供 join；SYN-13 代表 needs-review 4 項全級回連）；同時移除 SYN-14 對非案例能力（其餘 L5 不適用 4 項）之誤連，SYN-14 僅連 OEW-C-0060 L5。

### M-6 Phase 4 硬煞車＋INT-002 合成概念冗餘 — 已修（煞車）／追蹤中（合成概念）

- Master §7、QA Report 卷首與 §5、COMP-005 Execution-Record（驗收列與交接）明文寫入：「在 Phase 2（INT-007）與 Phase 3（COMP-005）gate 雙雙 PASS 前，Phase 4（CURR）僅得產出非阻斷草案（draft-only），不得宣稱 `CURR-005` 通過或啟動正式內容開發交接。」
- INT-002 5 個合成概念（OEW-K-0040／0078／0116／0263／0577）於 OEW-C-0001／0010／0012／0033／0061 登錄表 status_note 逐項標記冗餘警示，框架 §5 與 QA 新增缺陷 D-11 追蹤；待 INT-002／INT-005 修補決議後同步去冗，本輪不未經上游裁決刪改 concept_ids（概念引用數維持 313）。

## Minor 處置

- m-1：框架 §4 #9「CD09 六項」改「五項（OEW-C-0056–0060）」；§4 表格 14 列末尾多餘空欄清除；OEW-C-0016 截斷補完（accentedness）、OEW-C-0049 截斷改為完整摘要並指向 status_note。
- m-2：OEW-C-0053 `subject_ids` 補 `OEW-R-08`（現為 OEW-R-08;OEW-R-10;OEW-R-14），COMP-003 該項 10 列 `source_refs` 同步更新。
- m-3：OEW-C-0004 `contexts` 補「線上」（QA contexts 計數同步：線上 77/78）；QA §3.2 跨文化表述與框架 §4 #11 統一（四項跨領域分工、OEW-C-0037 為專項承載）。
- m-4：QA Report 追溯表狀態代碼改全稱 `conditional-not-applicable-as-innovation`。
- m-5：OEW-C-0022 內層引號改『會解釋但不會用』（登錄表、框架、COMP-002／003 同步），消除雙層「」嵌套。
- m-6：COMP-002／003／005 新增 `level_code`（L1–L5 短碼）欄與中文全稱 `level` 分欄；COMP-003 新增穩定主鍵 `evidence_id`（`OEW-E-xxxx-Lx-n`，780 唯一），COMP-005 `evidence_refs` 改以 evidence_id 精確 join。
- m-7：COMP-001 Execution-Record 補自身 3 份產出指紋；五份 Execution-Record 皆新增修訂紀錄並重算輸入／產出指紋，Master §1 輸入指紋同步重算。

## 驗證（程式化，2026-12-12）

- 計數：能力 78（ID 連續 OEW-C-0001–0078、provisional 74／needs-review 4）、descriptors 390、evidence 780、traceability 390、Crosswalk 220、決策表 20；六份 CSV 空欄 0。
- 去重實測：descriptors 四欄唯一值各 390；evidence criterion／minimum_evidence／limitation 唯一值各 780（完全重複 0）；Crosswalk rationale 唯一 220。
- 一致性：L5 條件不適用 descriptors 5 列合規替代證據、evidence 10 列 applicability 標記；traceability evidence_refs 全數可 join evidence_id、diagnostic_refs 涵蓋 SYN-01–20 全數；決策表 expected_status 全數屬 Spec §3 enum（含系統拒答碼）；Schema JSON 範例可解析。
- 指紋：COMP-001–005 19 檔內載之 sha256 前 12 碼與實檔逐一核對相符（見下表）。註：執行期間上游 `research/integration/INT-007/Knowledge-Nodes.csv` 經並行工作修改（指紋由 `06d92abb6259` 變更），本套件內載 INT-007 輸入指紋為修復起始時點版本，待上游修復定版後須同步刷新；經複查，本套件 313 個 concept 引用於新版節點表仍全數存在且為 active。
- 閘門：五份 Execution-Record 維持 NEEDS REVIEW；未宣稱 gate PASS、未宣稱 CURR-005 通過。

## 修訂後指紋（sha256 前 12 碼）

| 檔案 | 指紋 |
|---|---|
| COMP-001/Teacher-Competency-Framework.md | `6f2afa8d903d` |
| COMP-001/Competency-Register.csv | `191f68824e72` |
| COMP-001/Competency-Crosswalk.csv | `c5e05e4c989b` |
| COMP-001/Execution-Record.md | `71f29420156d` |
| COMP-002/Competency-Level-Model.md | `925127d667e3` |
| COMP-002/Competency-Level-Descriptors.csv | `7658ab4423e6` |
| COMP-002/Execution-Record.md | `e14d467da219` |
| COMP-003/Assessment-Rubrics.md | `d9838a1a9f2e` |
| COMP-003/Competency-Evidence-Matrix.csv | `acb30253888d` |
| COMP-003/Evidence-Privacy-Protocol.md | `a917cd7c2377` |
| COMP-003/Execution-Record.md | `3332172a47fc` |
| COMP-004/Competency-Diagnostic-Spec.md | `4959514c9366` |
| COMP-004/Diagnostic-Decision-Table.csv | `08614665346d` |
| COMP-004/Growth-Record-Schema.md | `30f41c2f1bbb` |
| COMP-004/Execution-Record.md | `cd1447956f48` |
| COMP-005/Master-Teacher-Competency-Framework.md | `f350b07f6f79` |
| COMP-005/Competency-Traceability.csv | `d87e08e98ac3` |
| COMP-005/Competency-QA-Report.md | `c68da21d1b8d` |
| COMP-005/Execution-Record.md | `182d0aaf2fd8` |

## 延後事項（deferred，含 owner）

1. 專家逐項改寫 descriptors／evidence（去共同句型骨架）— owner：學科專家／外部審查（QA D-04）。
2. INT-002／INT-005 合成概念修補決議後同步去冗（5 項能力）— owner：INT-002/005 維護者＋COMP-001 維護者（QA D-11）。
3. needs-review 4 項核心概念補證與鄰近概念替換、OEW-R-13 M3 4 概念歸屬裁決、OEW-C-0048 來源歸屬修正 — owner：R-05/06/13 維護者、INT-001 複驗（QA D-01／D-02）。
4. 軟相依代表性入口 ID 之專家驗證與窮舉相依圖 — owner：COMP-001/004 維護者（QA D-05 殘留）。
5. 真人驗證（教師試用、判讀者一致性、效度信度、隱私法規審查）— owner：後續試行／審查工單（QA D-03／D-10）。
6. 請 agy 就本修復定點複驗（M-1–M-6、m-1–m-7）。
