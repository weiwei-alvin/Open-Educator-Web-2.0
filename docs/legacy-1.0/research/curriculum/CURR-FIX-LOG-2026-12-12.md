# CURR-001–005 agy 跨 AI 審查修復紀錄（Fix Log）

- 日期：2026-12-12（Asia/Taipei）
- 審查報告：`research/reviews/CURR-001-005-review-by-agy.md`（Verdict：Needs-fix；Critical 0、Major 6、Minor 7；同意 Phase 4 gate 維持 NEEDS REVIEW／未 PASS）
- 修復範圍：`research/curriculum/CURR-001/` 至 `CURR-005/`（含 157 份單元規格）；未修改網站程式、Phase 1–3 成果；未 push。
- 約束遵守：既有 ID（課程、OEW-U 單元、OEW-M 模組、OEW-K 概念、OEW-C 能力、OEW-PATH、OEW-CONT）未重編；新增穩定主鍵 `assessment_id`（OEW-A-0001–0480）為新配；所有工單狀態維持 **NEEDS REVIEW**、Phase 4 gate 維持**未 PASS**（未升級任何 gate／status）；版本 v0.1-needs-review → v0.2-needs-review 僅表修訂版次，不表驗收。
- 誠實邊界：去模板化為「逐列／逐單元錨定概念標的與能力」之錨定式去重，**不宣稱專家逐項改寫或真人驗證**；共同句型骨架殘留列為已知缺陷（owner：學科專家／外部審查）。P2–P4 單元規格明示為模板草案待專家改寫。

## 計數總覽（前 → 後）

| 指標 | 前 | 後 |
|---|---:|---:|
| 課程／單元／blocked／路徑／評量列／backlog | 21／157／6／6／480／610 | 不變 |
| 追溯列（Curriculum-Traceability） | 577（554 active＋23 blocked 排除） | **760**（554 active＋206 排除［blocked 23＋非 blocked 183］，760/760 概念全量） |
| 時數宣稱 | 496 小時（未拆列） | 總規劃 496 小時（29,760 分）／**現行可修習 487.25 小時（29,235 分）**，blocked 規劃值 525 分（8.75 小時）拆列 |
| backlog status | ready-for-writing-needs-review 604／blocked 6 | draft-pilot-candidate-pending-gate 32（P0）／hold-scaling-pending-gate 572（P1–P4）／blocked-excluded-do-not-produce 6 |
| evidence_id 引用評量列 | 0/480 | 474/480（6 blocked 走查列無正式證據、刻意不掛） |
| 活動跨課程引用單元 | 76 | 75（U-0067 凍結移出；U-0013／U-0049 補引用課程） |
| exclusions-apply 課程 | 6 | 7（補 COURSE-16） |

## Major 處置

### M-1 上游 v0.2 同步與指紋漂移 — 已修

- 全鏈輸入指紋刷新至 INT／COMP v0.2-needs-review 現行實檔（16 份上游檔＋CURR 內部引用），文件內引述之 54 處 sha256 前 12 碼經程式逐一核對與實檔相符（0 不符）。
- 統計同步：INT-007 1,995 節點／6,161 邊、source 391、provisional 關係 107 條、partial 20 題（CURR-001 藍圖 §1、CURR-005 Master §7、QA §5.3 及各 Execution-Record）。
- CURR-004 `evidence_ref` 升級為 COMP-003 v0.2 `evidence_id`（OEW-E-xxxx-Lx-n）精確 join：474/480 列（725 個 evidence_id 引用全數可 join）；6 blocked 合成走查列無正式證據，刻意不掛 evidence_id 並明示。
- `OEW-U-0041`／`0042` 規格與評量 criterion 雙層引號修正為『會解釋但不會用』。
- 「05 檔僅重點萃取」舊述更正：COMP-003 v0.2 §9 已補萃全部 21 門 05 檔（CURR-004 Policy §9、Execution-Record），逐項對齊效度未驗證仍揭露。
- `OEW-C-0048` conditional 來源限制：引用之 6 列評量 criterion 逐列標示，Policy 新增 §1.5，Practice COURSE-13 節與 Master §7 同步警示（status 維持 provisional）。
- INT-005 v0.2 新增 applied_in 邊重核 `referenced_by_course_ids`：OEW-U-0013 補 OEW-COURSE-21（OEW-K-0079→OEW-R-21-M1）、OEW-U-0049 補 OEW-COURSE-17（OEW-K-0263→OEW-R-17-M2），單元規格跨課程引用行同步；OEW-K-0040／0502 之引用課程原已涵蓋。
- 檔案：CURR-001–005 全部 Execution-Record、Teacher-Education-Curriculum-Blueprint.md、Learning-Path-Specifications.md、Course-Assessment-Blueprint.csv、Completion-and-Portfolio-Policy.md、Practice-Task-Specifications.md、Master-Curriculum-Blueprint.md、Curriculum-QA-and-Handoff.md、Unit-Catalog.csv、OEW-U-0013／0041／0042／0049.md。

### M-2 Phase 5 交接硬煞車 — 已修

- Master 卷首、QA 卷首與 §4、CURR-005 Execution-Record 交接明文同步 COMP-005 v0.2 硬煞車：「在 Phase 2（INT-007）、Phase 3（COMP-005）與 Phase 4（CURR-005）gate 通過前，Phase 4 交付物屬非阻斷草案（draft-only），不得啟動 Phase 5 正式內容開發交接或全站量產；至多經創作者明示核准後，僅限 P0（OEW-COURSE-11）進行非阻斷規格試行草案。」刪除「可供 Phase 5 先行內容開發」表述；就緒度定義改明示非撰寫放行。
- Backlog 604 列 status 分流：P0 32 項 `draft-pilot-candidate-pending-gate`、P1–P4 572 項 `hold-scaling-pending-gate`（blocked 6 項不變），全套件無 ready-for-writing 字串。

### M-3 blocked 規格矛盾、跨課引用、COURSE-16、時數拆列 — 已修

- 6 份 blocked 單元規格（OEW-U-0067／0090／0091／0092／0120／0124）Stage 1–3 改寫為純阻斷骨架：無正式學習目標、Stage 2 僅合成走查且「不支持任何等級主張」（對齊 Policy §7）、Stage 3 無正式活動；移除「（待補證概念）」「每單元必備」「最高支持 L2 主張」與分鐘配比表。
- OEW-U-0067 跨課程引用凍結：Unit-Catalog `referenced_by_course_ids` 清空、source_refs 加 frozen-cross-reference 註記，規格檔同步標凍結。
- CURR-001 COURSE-16 status 改 `provisional-needs-review-exclusions-apply`（Course-Catalog＋藍圖 §3），exclusions-apply 課程 6→7。
- 時數拆列：總規劃 496 小時／現行可修習 487.25 小時（blocked 525 分鐘：COURSE-10 75、13 270、16 105、17 75）並列於 CURR-001 藍圖、Unit-Design-Standard §6、Master §1、QA §1 與各 Execution-Record。

### M-4 結業任務越界與誠實 gate — 已修

- COURSE-06 結業任務改寫：聚焦中介語、顯性／隱性知識、多語語言庫與糾錯回饋，明示不含 OEW-C-0023 輸入／輸出／互動比例調整主張（Practice-Task-Specifications.md 與藍圖結業列同步）。
- COURSE-13 結業任務改寫：聚焦文字／多媒體設計、無障礙、文化適切與 OER 授權；需求適配／教材評估／內容正確性（blocked U-0090–0092、OEW-C-0045）移出任務範圍。
- COURSE-17 結業任務改寫：聚焦融合邊界、UDL 事前設計、合理調整與公平評量；持續證據調整（blocked U-0124、OEW-C-0063）移出任務範圍。
- COURSE-05（gap-blocking Q2／Q4／Q6）、06（OEW-C-0023＋gap-blocking Q1／Q2）、14（OEW-C-0049）補 ⚠ 誠實 gate，與既有 10／13／16／17 並列。

### M-5 模板化 — 已修（錨定式）／殘留已知缺陷

- CURR-002：P0（COURSE-11，8 單元）＋P1（COURSE-03／12／14／18，30 單元）共 38 份規格逐單元客製化——目標 3、Stage 2 形成性檢核與實踐任務、Stage 3 活動 1／3／4、場域調適、替代體驗標題皆錨定該單元概念標的與能力，並參照各學科 04-learning-path 活動標題與 COMP-003 v0.2 §9 之 05 專項型態（38/38 唯一）；P2–P4 明示為模板草案待專家改寫（Unit-Design-Standard §9、CURR-002 Execution-Record）。
- CURR-004：480 列 criterion／claim_scope／remediation_ref 逐單元錨定——形成性、表現、實踐三類 criterion 唯一值各 151/151（表現任務原 60 列重複清零）；Practice-Task-Specifications 21 門評量規準／未達標補強／證據重用逐門錨定課程與結業任務。
- CURR-005：backlog 610 列 acceptance 逐單元錨定概念／能力／assessment_id（唯一值 610/610，原罐頭 459 列清零），並新增 learning_objective／material_requirements 欄逐列具體化。
- 殘留：共同句型骨架仍在，未經學科專家逐項改寫；內容品質 NOT TESTED（owner：學科專家／外部審查）。

### M-6 機讀外鍵與追溯完整性 — 已修

- Unit-Catalog `excluded_concept_ids` 改存純 `OEW-K-xxxx` 分號清單（206/206 可直接 join INT-007），狀態移至新欄 `excluded_concept_statuses` 逐項對位並與節點表 status 全數吻合。
- Course-Assessment-Blueprint 新增穩定主鍵 `assessment_id`（OEW-A-0001–0480，依原列序新配）；Traceability `assessment_ref` 與 Backlog `source_ids` 改以 assessment_id 精確 join。
- Traceability 補列 183 個非 blocked 單元排除概念（status `excluded-needs-review-do-not-produce` 178＋`excluded-background-only-do-not-produce` 5，assessment_ref `none-excluded`），達成 760/760 概念全量雙向追溯（577→760 列，引用文件同步更新）。

## Minor 處置

- m-1：COURSE-01 目標等級統一 L1（Course-Catalog、藍圖 §3、Practice-Task-Specifications 標題與規準、藍圖結業列 level）。
- m-2：Course-Catalog `tier` 改標準枚舉（common-core 12／language-specialization 6／elective 3），原中文標籤保留於新欄 `tier_note`；QA §5.4 同步。
- m-3：Master §6 補 P1 指定候選 OEW-COURSE-12 端到端範例摘要（規格走查、未試行、受硬煞車約束）；Backlog 新增 `learning_objective`／`material_requirements` 欄（610 列全填）。
- m-4：Unit-Design-Standard §9 明定全套件空值規約（可空關聯欄空字串、不用 none；`none-excluded` 為明示代碼例外）與 ID 欄純淨度規則。
- m-5：跨課程能力計數口徑並陳（路徑必備母集 5 項／矩陣 94 core 母集 19 項／Unit-Catalog 母集 14 項／路徑目標母集跨路徑 25 項），CURR-003 §6、Master §2、CURR-003 Execution-Record 同步。
- m-6：CURR-002／005 Execution-Record 補自身產出指紋表（CURR-002 含 157 份單元規格逐檔指紋串接彙總）；五份 Execution-Record 皆新增修訂紀錄並重算輸入／產出指紋。
- m-7：QA §5.1 補 OEW-R-09–19 與 DISC-xx 錯位對照表（11 列，來源 INT-006 Education-Taxonomy.csv），並指向 Taxonomy-Spec 對照表。

## 驗證（程式化，2026-12-12）

- 計數：課程 21、單元 157（blocked 6）、路徑 6（必備 170／推薦 89）、評量 480、追溯 760、backlog 610；總規劃 496 小時＝29,760 分鐘、可修習 487.25 小時、blocked 525 分鐘。
- 外鍵：active 概念 554 唯一且全 active；排除概念 206 純 ID 可 join 且狀態欄逐項吻合；追溯表概念集合＝INT-007 全部 760 概念；assessment_id 480 唯一、追溯／backlog 引用全數可 join；evidence_id 725 個引用全數存在於 COMP-003。
- 隔離：needs-review 4 項能力混入課程／單元／路徑／評量正式欄 0；74 provisional 能力矩陣 core 全覆蓋；路徑 blocked 6 及其必要先備下游 11 單元混入 0；18 驗證案例全標 synthetic。
- 先備圖：單元必要 226 邊、建議 37 邊、課程建議 22 邊，懸空 0、DFS 循環 0（必要＋建議合併亦無環）。
- 去重實測：評量三類 criterion 唯一值各 151/151；backlog acceptance 唯一 610/610；P0／P1 38 份規格目標 3 與形成性檢核各 38/38 唯一。
- 文字檢核：全套件 UTF-8、U+FFFD 0；無 ready-for-writing、舊統計（1,996／6,129／partial 22／92 條）、「（待補證概念）」、雙層引號、v0.1-needs-review 殘留；硬煞車明文 9 處。
- 指紋：文件內引述 54 處 sha256 前 12 碼與實檔逐一核對 0 不符；五份 Execution-Record 維持 NEEDS REVIEW，Phase 4 gate 未 PASS。

## 修訂後指紋（sha256 前 12 碼）

| 檔案 | 指紋 |
|---|---|
| CURR-001/Teacher-Education-Curriculum-Blueprint.md | `dd083cc6edcf` |
| CURR-001/Course-Catalog.csv | `8fe5ec229988` |
| CURR-001/Course-Competency-Matrix.csv | `e758094a9e3d` |
| CURR-001/Execution-Record.md | `50c52b42ddf5` |
| CURR-002/Unit-Catalog.csv | `d5429d0d49f2` |
| CURR-002/Unit-Design-Standard.md | `ba88304136c7` |
| CURR-002/Unit-Specifications/（157 檔彙總） | `9adcbe76de81` |
| CURR-002/Execution-Record.md | `ea760db47e7e` |
| CURR-003/Learning-Path-Catalog.csv | `a6eb6a2e4481` |
| CURR-003/Learning-Path-Specifications.md | `2dff8eb0faee` |
| CURR-003/Path-Validation-Cases.csv | `62e37007ae70` |
| CURR-003/Execution-Record.md | `febc5d83ffb6` |
| CURR-004/Course-Assessment-Blueprint.csv | `41989711d299` |
| CURR-004/Practice-Task-Specifications.md | `6cc5cf57b391` |
| CURR-004/Completion-and-Portfolio-Policy.md | `c5651180642d` |
| CURR-004/Execution-Record.md | `5d4ba1c16428` |
| CURR-005/Master-Curriculum-Blueprint.md | `18a830b39868` |
| CURR-005/Curriculum-Traceability.csv | `7fa7fe87828b` |
| CURR-005/Content-Development-Backlog.csv | `d14a128e6e55` |
| CURR-005/Curriculum-QA-and-Handoff.md | `c6a65015e341` |
| CURR-005/Execution-Record.md | `5be0fa768afa` |

## 延後事項（deferred，含 owner）

1. P2–P4 單元規格（113 單元）與全套件共同句型骨架之專家逐項改寫 — owner：學科專家／外部審查。
2. 6 blocked 單元與 4 項 needs-review 能力補證或正式剔除裁決、OEW-C-0048 來源歸屬修正 — owner：R-05／06／10／13／17 維護者、INT-001 複驗。
3. 真人驗證（教師試用、專家內容審查、判讀一致性、效度信度、路徑負荷）與隱私法規審查 — owner：後續試行／審查工單；P0 試行須創作者明示核准（硬煞車例外）。
4. 三套分類代碼 crosswalk、15 門狀態矛盾、63 節點圖譜映射 — owner：創作者裁決＋SSOT 修訂工單。
5. 請 agy 就本修復定點複驗（M-1–M-6、m-1–m-7）。
