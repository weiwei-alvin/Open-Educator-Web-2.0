# CURR-002｜單元設計標準（Unit Design Standard）

- 版本：v0.2-needs-review（2026-12-12，Asia/Taipei）
- 適用：`Unit-Catalog.csv` 157 單元（OEW-U-0001–OEW-U-0157）與 `Unit-Specifications/` 逐單元規格；後續正文製作、CURR-003 路徑組裝與試行工單引用本標準時須帶版本。
- 上游 gate：INT-007（Phase 2）與 COMP-005（Phase 3）均 NEEDS REVIEW 未 PASS；CURR-001 亦 NEEDS REVIEW。本標準與全部單元規格為 provisional，不得宣稱課程已核准、能力已驗證或具官方認證效力。

## 1. 粒度與 ID 規約

- **一知識模組一教學單元**：157 個正式 module_id（OEW-M-0001–OEW-M-0157，INT-006 配置）各對應恰一 unit_id，依 module_id 序配號 OEW-U-0001 起；名稱修改不改 ID，廢止保留映射，禁止下游重配號。
- 理由：INT-005 必要先備僅達模組粒度（226 邊），一對一使先備可直接轉換執行；模組概念數 1–8，單元時長 60–420 分鐘（見 §6），粒度可自學分段完成。模組粒度一致性未經專家審定（繼承 INT-006 限制），拆分／合併須升版並保留 unit_id 映射，不得靜默改號。
- 學科 04-learning-path 的學科內 U 編號（如 R-12 U1–U6）**不沿用**，避免與 OEW-U 碰撞；其單元活動設計僅作正文製作參考，映射關係未逐項建立（已知缺陷，見 Execution-Record）。
- 單元標題沿 INT-006 module_label，不另造行銷式標題；正文可加副標但不得取代正式標題。

## 2. Backward Design 順序（每單元強制）

1. **Stage 1 預期結果**：先定可觀察學習目標（行為＋條件＋判準），目標須回指 active concept_id 與 competency_id；needs-review／background-only 概念排除於目標之外並逐列記錄（`excluded_concept_ids`）。
2. **Stage 2 評量證據**：再定形成性檢核與實踐任務，判準沿 COMP-003 證據矩陣；不設未驗證百分比切截分數；選擇題分數、完成紀錄不得單獨作為能力證據；AI 初判須可申覆複核。
3. **Stage 3 學習活動**：最後安排活動序列（激活對比→概念建構→引導應用→檢核反思），活動配比為設計假設，試行後校準。
- 禁止先寫教材正文再補目標／評量；本工單僅交付規格，不製作正文。

## 3. 目標與等級

- 每單元三目標：L1 案例辨識（正例＋反例／邊界例）、目標等級應用產出、邊界與誤解說明。目標動詞須可觀察（辨識、區分、設計、修訂、辯護等），禁用「了解、熟悉、培養」等不可評量表述作唯一判準。
- `target_level` 沿 CURR-001 Course-Competency-Matrix 對該能力的課程目標（L1 或 L2；COMP-002 五級語意）。等級是證據狀態，不是擋修門檻、職級或認證；L3 以上須真實學習者證據，不由修畢自動取得；不排名、不給總分。
- 能力對應兩級依據，逐單元標 `competency_mapping_basis`：
  - `concept-overlap`（134 單元）：COMP-001 該能力 concept_ids 與模組概念重疊，且屬該課程 core。
  - `supporting-design-assignment`（23 單元）：無概念重疊，由課程設計指派同課程 core 能力作支持對應，**待能力維護者審定**；審定前不得宣稱該單元已證明該能力。
- 4 項 needs-review 能力（OEW-C-0023／0045／0049／0063）不入任何單元 competency_ids，僅在 CURR-001 以 excluded 列追溯。

## 4. 先備規則

- `prerequisite_unit_ids` 僅由 INT-005 `required_prerequisite` 模組邊（226 邊）轉換，圖無循環（程式驗證）。先備為課程設計斷言，非實證因果；學習者可經入口診斷（CURR-003）證明已具備而豁免，不得硬化為不可挑戰的門檻。
- `recommended_prerequisite_unit_ids`（37 邊，模組→模組）與 related／applied／contested／contrasts 關係**不得**作硬性門檻。學科→模組的建議先備（28 條）未轉單元邊，屬 CURR-003 路徑層處理。
- 逐概念必要先備未建（繼承 INT-005）；同模組概念順序由正文製作依 02-knowledge-map 順序與目標邏輯安排並記錄。

## 5. 共用單元引用（避免重複開發）

- 每單元恰一主責 `course_id`；其他課程以 `referenced_by_course_ids` 引用（75 單元有活動跨課程引用；blocked 單元 OEW-U-0067 原引用 OEW-COURSE-14 已凍結並移出活動引用欄，見 Unit-Catalog source_refs 之 frozen-cross-reference 註記），來源為 INT-005 applied_in 關係與 COMP-001 能力 subject_ids 跨學科歸屬。
- 引用課程不得複製改寫單元內容；場域調適以案例層附加，不分叉正文。學習證據只計一次，跨課程完成紀錄互認。
- 引用關係為 provisional：applied_in 僅表示概念在該模組被應用，不保證整單元適合引用課程的出口等級，CURR-003 組裝路徑時須逐項確認。

## 6. 時長估算

- `estimated_minutes` 由 CURR-001 課程 estimated_hours（合計 496 小時）依單元權重（2＋active 概念數）分配、15 分鐘取整，逐課程加總與 CURR-001 完全一致（程式驗證）。
- 明標設計假設 ±30%，非學分／認證等價；blocked 單元時長僅為補證後規劃值（合計 525 分鐘／8.75 小時），不計入可修習時數宣稱；總規劃 496 小時（29,760 分鐘）與現行可修習 487.25 小時（29,235 分鐘）須並列拆列。試行須以實際完成時間校準。

## 7. 替代體驗與無障礙（每單元製作需求）

- **低頻寬**：文字版單元包可下載／列印（≤2 MB 為設計目標值）；關鍵內容不得只存在於影音。
- **非同步**：全部活動可非同步；同儕互評預設 72 小時交換窗（設計假設）；無即時出席要求。
- **無 AI**：答案鍵、判準表、範例修訂對照齊備時，學習者可完全以自評＋同儕互評完成；AI 僅選配初判。
- **無障礙**：WCAG 2.2 AA 目標——字幕與逐字稿、替代文字、顏色非唯一編碼、鍵盤可操作、時間可延長、術語中英對照與白話說明。正文製作工單須逐項驗收，不得僅宣稱符合。
- **場域涵蓋**：學校、補習班、線上、成人教育各至少一則案例或調適說明；無真實班級者可用標明合成的案例，證據主張相應限縮。
- **隱私**：實踐證據去識別，不保存可識別學生資料；資料最低化。

## 8. 狀態與 gate

- `provisional-needs-review`（151 單元）：有 active 概念可支撐規格，但上游 gate 未 PASS，僅供規格審查與合成案例走查；正式上架／招生宣稱須待 gate 解除。
- `blocked-needs-review`（6 單元：OEW-U-0067、0090、0091、0092、0120、0124）：模組概念全數非 active，僅保留骨架，不得製作正式教材、不得列入正式修習路徑；補證並重審後始得改狀態。
- 含排除概念的 97 單元：補證後須修訂目標與評量並升版，不得直接把排除概念併入既有證據主張。

## 9. 版本與追溯

- CSV 為 UTF-8、首列欄名、多 ID 分號分隔；每列含 source_refs 回指 INT-006／INT-005／CURR-001／COMP-001 與學科 04-learning-path。
- **空值規約（全 CURR 套件一致）**：可空關聯欄（Course-Catalog `prerequisite_ids`／`excluded_competency_ids`；Unit-Catalog `prerequisite_unit_ids`／`recommended_prerequisite_unit_ids`／`referenced_by_course_ids`／`excluded_concept_ids`／`excluded_concept_statuses`／`concept_ids`［僅 6 blocked］）以**空字串**表示無值，不用 `none`；例外：Curriculum-Traceability 排除概念列 `assessment_ref=none-excluded` 為明示代碼（表示不入評量，非空值），Course-Competency-Matrix 排除列 `target_level=none-excluded` 同。ID 欄只存純 ID（分號分隔），狀態另欄（如 `excluded_concept_statuses` 與 `excluded_concept_ids` 逐項對位），不得內嵌括號後綴，以利機讀 join。
- **模板化揭露（v0.2）**：P0（COURSE-11，8 單元）與 P1（COURSE-03／12／14／18，30 單元）規格已逐單元錨定概念標的並參照各學科 04-learning-path 活動與 COMP-003 v0.2 §9 之 05 專項型態；其餘 P2–P4 單元規格仍為模板草案（共同句型骨架），待專家逐單元改寫，不得宣稱已客製化或可直接上架。錨定式去重不宣稱專家改寫或真人驗證。
- 變更規則：概念狀態、能力對應、先備邊或時長任一變更，須記錄變更理由、影響單元與版本號；unit_id 不重用。
