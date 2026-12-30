# CURR-005｜課程 QA 與交接（Curriculum QA and Handoff）

- 版本：v0.2-needs-review（2026-12-12，Asia/Taipei）
- **Phase 4 gate 判定：NEEDS REVIEW（未 PASS）。** 結構整合與追溯全數通過（§1），但前置 gate 與證據層核心阻斷未清零（§2），依工單驗收「重大缺陷未修復不得宣稱完成」與共通規則「重大阻斷不得以註記直接放行」，**Phase 4 硬煞車（同步 COMP-005 v0.2）**：在 Phase 2（INT-007）、Phase 3（COMP-005）與 Phase 4（CURR-005）gate 通過前，Phase 4 交付物屬非阻斷草案（draft-only），不得啟動 Phase 5 正式內容開發交接或全站量產；至多經創作者明示核准後，僅限 P0（OEW-COURSE-11）進行非阻斷規格試行草案。 不得宣稱 Phase 4 已驗收、課程已核准或內容已驗證有效。
- 方法：程式化獨立重跑（僅讀寫出／輸入之 CSV 與 JSON，不沿用前置自報數字）＋衝突對照盤點。未進行真人研究、專家審查、網站開發或 Agent 實作。

## 1. 結構檢核結果（程式化實測）

| 檢查 | 結果 |
|---|---|
| 課程／單元／路徑／評量計數 | 21 課程、157 單元（blocked 6）、6 路徑、480 評量列（151×3 形成性／表現／實踐＋6 blocked 走查＋21 結業）——與 CURR-001～004 一致 |
| 模組歸屬 | Course-Catalog module_ids 157 個不重複＝Unit-Catalog module_id 157 個，一模組一單元 |
| 時數一致 | 課程 estimated_hours 合計 496 小時＝單元 estimated_minutes 合計 29,760 分鐘（總規劃）；現行可修習 487.25 小時（29,235 分鐘），blocked 規劃值 525 分鐘拆列不計入可修習宣稱 |
| 概念外鍵 | 單元 active concept_ids 554 個、各恰入一單元、對 INT-007 Knowledge-Nodes.csv 無效 0、node status 全為 active；排除概念 206 個（97 單元）未混入 concept_ids |
| 能力外鍵 | 單元 competency_ids 185 次引用、74 項 provisional 全覆蓋；4 項 needs-review（OEW-C-0023／0045／0049／0063）混入 0；Course-Competency-Matrix 99 列（core 94＋excluded 5） |
| 先備圖 | 單元必要先備 226 邊、建議先備 37 邊、課程建議先備 22 邊；懸空端點 0、DFS 循環 0 |
| 路徑 | 必備 170 單元次＋推薦 89 單元次；blocked 單元混入 0；18 驗證案例全標 synthetic |
| 評量對應 | 151 非 blocked 單元各恰 3 列、6 blocked 各恰 1 走查列、結業列 21（unit_id=course-level）；unit↔course 對應正確 |
| 追溯表（本工單） | Curriculum-Traceability.csv 760 列（554 active＋206 排除概念［blocked 23＋非 blocked 183］，760/760 全量），assessment_ref 以 assessment_id（OEW-A-0001–0480）join，排除列 none-excluded |
| Backlog（本工單） | Content-Development-Backlog.csv 610 項，每個正式單元 4 項＝604，blocked 各 1 項 evidence-remediation＝6；含 learning_objective／material_requirements 欄；status：draft-pilot-candidate-pending-gate 32（P0）／hold-scaling-pending-gate 572（P1–P4）／blocked-excluded-do-not-produce 6，無「就緒可撰寫」類狀態 |
| 能力對應依據揭露 | concept-overlap 134 單元；supporting-design-assignment（無概念重疊、設計指派待審）23 單元（含 6 blocked），逐列標 basis |

結論：**結構層 PASS；證據層與驗證層未 PASS**（§2）。兩者不得混為一談——結構完整不構成內容效度證據。

## 2. Phase 4 gate：阻斷 vs 非阻斷

### 2.1 阻斷項（blocking，未清零前 gate 不得 PASS）

| ID | 阻斷 | 證據 | 責任方／修復 |
|---|---|---|---|
| B-01 | INT-007 Phase 2 gate 未 PASS：gap-blocking 8 題、核心阻斷缺口 13 列 open、background-only 25＋needs-review 181 概念 | INT-007 Manifest gate 判定 | R-05／R-06／R-13 維護者回補、INT-001 規則複驗；或創作者裁決降級／廢止 |
| B-02 | COMP-005 Phase 3 gate 未 PASS（D-01～D-03 核心阻斷）：4 項 needs-review 核心能力（0023／0045／0049／0063）恰為語言教學／教材／評量／差異化核心 | COMP-005 QA Report §4–5 | 同 B-01 補證後重新裁決 status；補證前維持排除 |
| B-03 | 6 blocked 單元（U-0067／0090／0091／0092／0120／0124）使 COURSE-10／13／16／17 無法全課程完成，相關路徑內容缺口（語言測驗構念、教材評估、差異化持續調整） | CURR-002／003／004 | 各學科維護者回補概念定義／來源核驗→INT-001 複驗→CURR-002／004 修訂升版；或正式剔除裁決 |
| B-04 | 無真人驗證：教師試用、專家內容審查、判讀者一致性、效度／信度、路徑負荷與跳過規則誤用全缺 | COMP-005 D-03；CURR-003／004 NOT TESTED | 後續試行／審查工單（P0 Reference Implementation 先行，§4） |
| B-05 | 規格模板生成、未經專家逐項改寫：單元目標／活動（CURR-002）、評量案例與表現任務（CURR-004）、能力等級／證據描述（COMP-005 D-04 實測模板化）內容品質 NOT TESTED | 各 Execution Record 缺陷欄 | Phase 5 撰寫時逐單元學科專家審查；不得以模板文字直接上架 |

### 2.2 非阻斷項（non-blocking，可在排除／揭露下先行，須排修復）

| ID | 項目 | 處理 |
|---|---|---|
| N-01 | 23 單元能力對應為 supporting-design-assignment 待審 | backlog 撰寫前由 COMP 維護者審定或補概念連結；審定前標 provisional |
| N-02 | 206 排除概念散布 97 單元 | 撰寫時隔離（backlog acceptance 明示）；補證後升版納入 |
| N-03 | 時數／路徑負荷／活動配比／互評窗等設計假設未校準（±30%） | P0／P1 試行校準；對外一律標暫定、非學分 |
| N-04 | 課程缺口：專門統計、質性編碼實作無對應單元（研究者路徑） | 後續工單裁決是否新增模組（須經 INT 登錄，不得自創） |
| N-05 | 隱私／作品集政策未經台灣個資／教育法規審查；peer 不可得與一對一小樣本替代證據路徑未定義（COMP D-08／D-10） | 法規審查工單＋COMP-003／004 修訂；試行前完成 |
| N-06 | 分類代碼碰撞與 15 門狀態矛盾、63 節點圖譜映射（§5） | 創作者裁決＋SSOT 修訂；裁決前引用帶全稱、不互換 |
| N-07 | 英文術語待確認 397、逐概念先備未建、模組粒度一致性未評估 | 詞彙核實／專家審查工單；撰寫時不自創對譯 |

### 2.3 排除範圍（gate 未 PASS 期間的硬邊界）

見 Master Blueprint §7：INT-007 六項、4 項 needs-review 能力、6 blocked 單元、未核實框架 descriptor。違反任一項即不得發布／推薦該內容。

## 3. Gate 升級條件

1. INT-007 gate PASS（8 題 gap-blocking 回補複驗、核心阻斷 13 列關閉或裁決降級、background-only 升級或廢止）。
2. COMP-005 gate PASS（4 項能力補證或正式降級、專家審查＋教師試用通過、隱私法規審查完成）。
3. 6 blocked 單元補證納入（CURR-002／003／004 升版補齊路徑與評量列）或正式剔除裁決並修訂課程完成標準。
4. P0 Reference Implementation（COURSE-11）完成專家審查＋教師試行，負荷／判讀／場域情境校準後，才解除 hold-scaling 量產其餘課程。
5. §5 三項衝突經創作者裁決並修訂 SSOT／引用規範。

## 4. Phase 5 內容開發交接（硬煞車下之草案交接，非正式啟動）

**Phase 4 硬煞車（同步 COMP-005 v0.2）**：在 Phase 2（INT-007）、Phase 3（COMP-005）與 Phase 4（CURR-005）gate 通過前，Phase 4 交付物屬非阻斷草案（draft-only），不得啟動 Phase 5 正式內容開發交接或全站量產；至多經創作者明示核准後，僅限 P0（OEW-COURSE-11）進行非阻斷規格試行草案。 本節順序與輸入包僅供 gate 通過後或創作者明示核准 P0 非阻斷試行草案時使用。

### 4.1 製作順序（優先序，backlog priority 對應）

| 波次 | 課程（依序） | 單元 | 理由／注意 |
|---|---|---:|---|
| P0 Reference Implementation | 11 課程設計 | 8 | Backward Design 先行驗證整體架構；對接 MOD-C01 pilot；試行核准前不量產 |
| P1 優先候選 | 03 學習科學→12 教學設計→14 教育評量→18 教學實習與反思實踐 | 30 | 工單指定四領域；14 守 OEW-C-0049 排除；18 須真實／模擬雙路徑 |
| P2 共同核心 | 02 教育心理學→16 班級經營→04 教育哲學與倫理→20 政策法規→15 數位與 AI→17 差異化與融合→13 教材設計 | 53（blocked 5 排除） | 16／17／13 部分先行，不得宣稱全課程完成 |
| P3 語言專精 | 07 語言教學法→08 英語學科教學→09 教師語言能力→06 第二語言習得→05 英語語言學→10 語言測驗與評量 | 44（blocked 1 排除） | 05／06 核心缺口主張隔離；10 部分先行 |
| P4 選修 | 01 教育學基礎→19 教育研究方法→21 專業關係職涯福祉 | 22 | 19 含 3 supporting 單元先審定 |

### 4.2 內容撰寫者每單元需要的輸入包

1. CURR-002 `Unit-Specifications/{unit_id}.md`（Stage 1 目標／Stage 2 證據／Stage 3 活動、場域調適、替代體驗需求）。
2. `Curriculum-Traceability.csv` 該單元列（active concept_ids、competency_ids、level、assessment_ref）與 Unit-Catalog 的 excluded_concept_ids（隔離清單）。
3. CURR-004 該單元 3 評量列＋課程結業列（criterion、claim_scope、judge_source）；COMP-003 對應 criterion 原文。
4. INT-007 概念節點（label／locator）與來源追溯；04-learning-path 活動設計參考（學科內 U 編號與 OEW-U 未逐項映射，引用時補映射並記錄）。
5. 授權清單：外部框架／資源僅 reference-only；未核實 descriptor 不入正文；原創案例或已授權素材逐項登錄。

### 4.3 QA checklist（每單元交付前逐項勾稽）

- [ ] 僅用 active concept_ids；excluded 概念／4 項 needs-review 能力未作正式主張；blocked 單元未被撰寫或引用為涵蓋。
- [ ] Stage 1 目標可觀察（行為／條件／判準）且回指 concept_id＋competency_id；Stage 2 證據先於 Stage 3 活動（Backward Design 順序未倒置）。
- [ ] 兩案例形成性檢核附答案鍵、理由、不適用條件；無未驗證切截分數；測驗分數不單獨成立能力主張。
- [ ] 實踐任務真實／合成標示分開、主張限縮；證據去識別；完成≠認證／排名文案無誤導。
- [ ] 場域調適齊全（學校／補習班／線上／成人，含一對一）；低頻寬、非同步、無 AI 路徑等值；WCAG 2.2 AA 檢核。
- [ ] 授權查核：原創或已授權、來源 ID 與授權逐項登錄；無未核實框架 descriptor；英文術語未自創對譯。
- [ ] 學科專家審查簽核（作者≠審查者）；版本標 v0.2-needs-review（試行通過前不移除）；ID 引用帶全稱（§5 代碼碰撞）。

### 4.4 Phase 6／Agent 交接（僅交接，不實作）

Agent 需求（診斷假設生成、路徑建議、證據初判）僅以規格交接：引用 COMP-004 診斷規格與 CURR-003 分支規則；硬邊界——AI 不定級、不決定路徑、不排名、教師逐項確認／拒絕、無 API Key 可完成全部核心流程、未核實 descriptor 不入 agent instructions。本工單未實作任何 Agent 或網站功能。

## 5. 衝突對照（reconcile，記錄不覆寫）

### 5.1 三套分類代碼碰撞

| 代碼系 | 來源 | 意義 | 例 |
|---|---|---|---|
| D01–D15 | RS-001／`docs/curriculum-map.md`／competency-framework.json v0.2.0 | 15 能力領域 | D05 Curriculum Design 課程設計 |
| CD01–CD12 | COMP-001～005 | 12 能力領域（78 項能力） | CD03–CD05 語言專精 |
| OEW-D01–D05 | INT-006／007、CURR-001 | 5 課程領域 | OEW-D03 課程與教學 |
| （另）OEW-R-01–21／DISC-xx | Phase 1 學科／網站 core-disciplines.json | 21 學科（顯示編號 vs 穩定 ID） | OEW-R-11 課程設計 |

D01–D05 字面三重碰撞（D05 同時指課程設計能力領域與「教師專業與教育治理」課程領域的尾碼）。裁決前規則：引用必帶全稱與來源系（例「RS-001 D05」「OEW-D03」），禁止裸代碼互換；三系之間尚無逐項 crosswalk（RS-001 45 子能力 ↔ COMP 78 能力 ↔ CURR 課程），不得宣稱等值。責任：創作者裁決主系與 crosswalk 工單。

`OEW-R-xx` 與網站 `DISC-xx` 錯位對照（來源：INT-006 Education-Taxonomy.csv `subject_id`／`site_discipline_id` 逐列並列，詳 `research/integration/INT-006/Taxonomy-Spec.md` §「兩套學科編號錯位」；1–8、20、21 號相同，9–19 號錯位，跨系統引用禁止只寫數字）：

| subject_id | site_discipline_id | 學科 |
|---|---|---|
| OEW-R-09 | DISC-17 | 教師語言能力與課堂語言 |
| OEW-R-10 | DISC-18 | 語言測驗與評量 |
| OEW-R-11 | DISC-09 | 課程設計 |
| OEW-R-12 | DISC-10 | 教學設計 |
| OEW-R-13 | DISC-11 | 教材設計與資源發展 |
| OEW-R-14 | DISC-12 | 教育評量 |
| OEW-R-15 | DISC-19 | 數位教育與人工智慧 |
| OEW-R-16 | DISC-13 | 班級經營與課室互動 |
| OEW-R-17 | DISC-14 | 差異化與融合教育 |
| OEW-R-18 | DISC-16 | 教學實習與反思實踐 |
| OEW-R-19 | DISC-15 | 教育研究方法 |

### 5.2 既有 15 門課程狀態矛盾

既有資產＝14 微模組（`micro-modules.json`）＋MOD-C01 Backward Design（`backward-design-module.json`，pilot），定位為課程內入門／試行單元（對照表見 CURR-001 §5），不取代 21 門學科課程。狀態矛盾實測仍在：`docs/system-03-instructional-system.md:126` 稱「課程維持 pending-human-approval，核准前不得推薦」；`docs/ssot/CURRICULUM-ARCHITECTURE.md:77` 稱「15 門課程已於 2026-12-11 核准可正式推薦」；JSON 標 approved。本工單不自行裁定；推薦資格以創作者裁決與 SSOT 修訂為準，裁決前 Phase 5 不得引用「已核准可正式推薦」作為製作／上架依據。

### 5.3 63 節點網站圖譜 vs INT-007 研究圖譜

網站 `knowledge-graph.json`（v0.2.0、status approved、63 節點／57 邊、KN- 前綴、DISC 學科、D01–D15 能力代碼）與 INT-007 v0.2 研究圖譜（QA-003 攝入後 2,000 節點／6,173 邊；concept 760、module 157、source 393、claim 434、knowledge_gap 105 等；OEW-K／OEW-M ID）是**不同粒度、不同 ID 系的兩張圖**。輸入中無 KN- ↔ OEW-K 逐項映射表（INT-006 尚有 39 個 KN 節點未映射）；63 節點不得宣稱涵蓋 760 概念或 157 模組，INT-007 亦未取代網站圖譜。Phase 5 引用概念以 OEW-K 為準；網站整合須另立映射工單（KN→OEW-K／OEW-M、DISC→OEW-R、D→CD／OEW-D 對照與審查），本工單未改網站程式或資料。

### 5.4 其他已記錄不一致

- CURR-001 三型分類已機讀化（v0.2）：Course-Catalog `tier` 為標準枚舉 common-core 12／language-specialization 6／elective 3，原中文標籤保留於 `tier_note`（含進階選修延伸、實踐型等註記）。
- 網站舊四階段（Foundation→Innovation）與 COMP 五級（L1–L5）並存遷移未裁決（COMP D-10）；課程出口 L2 不得與網站階段名直接等值宣稱。
- 04-learning-path 學科內單元編號與 OEW-U 未逐項映射（CURR-002 缺陷）；撰寫引用活動設計時補映射。

## 6. 需創作者裁決事項

1. 是否明示核准 P0（COURSE-11）非阻斷規格試行草案（硬煞車例外），及試行設計（對象、專家審查、判讀一致性）工單立案；正式 Phase 5 交接仍待三 gate 通過。
2. 6 blocked 單元與 4 項 needs-review 能力：補證投入 vs 正式剔除／降級裁決（含 R-05／06／13 回補責任與時程）。
3. 三套分類代碼主系與 crosswalk（D01–D15／CD01–CD12／OEW-D01–D05）、63 節點圖譜映射工單是否立案。
4. 15 門課程狀態矛盾裁決並修訂 SSOT（pending-human-approval vs 已核准可正式推薦）。
5. 78 能力核心／延伸分層與評量負荷上限（COMP D-07）；peer 不可得替代證據路徑（D-08）。
6. 專門統計／質性編碼課程缺口是否新增模組；隱私法規審查立案。
