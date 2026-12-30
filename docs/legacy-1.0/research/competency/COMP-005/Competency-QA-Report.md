# COMP-005｜能力架構 QA 報告（Competency QA Report）

- 版本：v0.2-needs-review（2026-12-12，Asia/Taipei）（2026-12-12 依 agy 跨 AI 審查 `research/reviews/COMP-001-005-review-by-agy.md` 修訂，見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；狀態維持 NEEDS REVIEW、gate 未 PASS）
- **Phase 3 gate 判定：NEEDS REVIEW（未 PASS）**。結構整合全數通過，但核心阻斷未清零（§5），依工單「核心阻斷清零才交 Phase 4」與共通規則「重大阻斷不得以註記直接放行」，Phase 4 僅得在排除範圍內先行規劃，不得宣稱 Phase 3 已驗收。**Phase 4 硬煞車：在 Phase 2（INT-007）與 Phase 3（COMP-005）gate 雙雙 PASS 前，Phase 4（CURR）僅得產出非阻斷草案（draft-only），不得宣稱 `CURR-005` 通過或啟動正式內容開發交接。**
- 方法：程式化重跑外鍵／覆蓋檢查（不沿用前置自報數字）＋四個明示合成情境走查。未進行真人研究、專家審查或外部框架核對。

## 1. 覆蓋與外鍵檢查（程式化實測）

| 檢查 | 結果 |
|---|---|
| 能力登錄 | 78 項、ID 唯一 78/78（OEW-C-0001–0078）、空欄 0；通用 51／語言專精 20／情境專屬 7；provisional 74／needs-review 4 |
| concept 外鍵 | 313 引用（每項 2–8、305 個不重複概念），對 INT-007 Knowledge-Nodes.csv 無效 0、非 active 混入 0 |
| subject 覆蓋 | OEW-R-01～21 全數出現 |
| Crosswalk | 220 列（175 merge-rewrite＋45 reconcile-merge），目標 ID 無效 0、original_ref 重複 0、78 項皆有來源 |
| 等級描述 | 390 列＝78×5，每級 78 列，ID 集合與登錄一致，空欄 0；applicability：provisional 365／needs-review 20／conditional-not-applicable-as-innovation 5；新增 level_code 欄 |
| 證據矩陣 | 780 列＝78×5×2，每能力—等級恰 2 列，空欄 0；provisional 730／needs-review 40／conditional-not-applicable-as-innovation 10；source_refs 逐列保留 COMP-001/002 與 subject_ids；新增 level_code 與 evidence_id（OEW-E-xxxx-Lx-n）穩定主鍵 |
| 診斷決策表 | 20 列、case_id 唯一、空欄 0；expected_status 全數對齊 Spec §3 狀態 enum（含 supported-L5-compliance-alt／risk-blocked，另 request-refused-ranking 為系統拒答碼）；新增 competency_id／level_code／expected_disposition／confidence_cap／notes 欄；涵蓋缺證／矛盾／自評偏差／實踐證據／改善／拒絕修改／無 API Key／阻斷／L5 不適用／逾時效／僅 AI／分歧／隱私／排名拒絕 |
| 追溯表（本工單） | Competency-Traceability.csv 390 列（78×5），欄位 competency_id,concept_ids,level,evidence_refs,diagnostic_refs,status,level_code；status：provisional 365／needs-review-blocked 20／conditional-not-applicable-as-innovation 5；evidence_refs 以 COMP-003 evidence_id 精確 join；diagnostic_refs 已回連全部 20 個 SYN 案例至所屬能力與等級 |
| contexts 覆蓋 | 學校 76/78、補習班 76/78、線上 77/78（OEW-C-0004 已補列線上）、成人 76/78；一對一僅 1 項（OEW-C-0059）、CLIL 僅 1 項（OEW-C-0031）——見缺陷 D-06 |

## 2. 模板化程度（誠實揭露）

等級與證據規格由共同五級語意套用各能力可觀察表現生成，未逐項經學科專家改寫。2026-12-12 修訂後實測：level descriptors 的 support／evidence／boundary／distinguishing_from_previous 已逐列錨定該能力 label 與 observable_performance（各 390 種唯一值），evidence matrix 的 criterion／minimum_evidence／limitation 已逐列錨定能力標的（criterion 原 229 列完全重複已清零，780 種唯一值；重複列另引用對應學科 05 專項，見 Assessment-Rubrics §9）。惟此為**錨定式去重，非專家逐項改寫**：句型骨架仍為共同模板，逐項具體度仍不足，尤其 CD03–CD05 語言專精與 CD09／CD11／CD12 證據較薄領域；相鄰級「可區分」目前是欄位層級的設計區分，非判讀者實證區分。結論維持：**結構完整、逐項具體度不足**（D-04，責任：學科專家逐項改寫）。

## 3. 合成情境走查（synthetic，非真人資料）

### 3.1 初任教師（學校、第一年）
路徑：自評＋情境題 → 多數能力 no-evidence／insufficient，少數 L1/L2 假設，教師逐項確認。成立：未知狀態顯式、不被誤呈為低等級（規格層）；無 API Key 可操作。問題：78 項全量剖面對初任者負荷過重，核心／延伸分層未裁決（D-07）；peer 複核在校內未必可得，L3+ 主張會長期卡在 insufficient——規格未給 peer 不可得時的替代路徑（D-08）。

### 3.2 語言教師（英語、學校＋補習班）
路徑：CD03–CD05 共 22 項為核心。問題（阻斷級）：其中 OEW-C-0023（輸入輸出互動）needs-review 被阻斷正式診斷，而它正是語言教學日常核心；OEW-C-0049（評量構念）同樣阻斷，影響 CD08 整體主張。教師目標語言熟練度無已核實基準，架構內無對應能力項（COMP-001 已明標缺口，未裁決）——語言教師剖面會系統性缺一塊（D-02、D-09）。跨文化／多語為跨領域能力（OEW-C-0003／0024／0033／0037，見 COMP-001 §4 #11），其中僅 OEW-C-0037 為整合與跨文化中介任務專項承載 D13 缺口，其餘三項為知識資金／語言庫／多模態跨語支持之分工。

### 3.3 補習班跨科教師（國英社跨科、一對一＋小班）
路徑：通用 51 項 contexts 含補習班，但內容以學校課室為預設想像（班級經營、家長溝通、通報流程）；一對一情境僅 1 項明示，跨科的學科內容知識（非英語科目）不在架構內——語言專精 20 項只涵蓋英語，國文／社會科教學知識無對應項，剖面會把「跨科負荷」誤讀為通用能力不足（D-06）。L2/L3 以「例行支援」切分在補習班（無教練、但有教材包與主管審課）是否可判讀未驗證。

### 3.4 成人線上教師（一對一線上、成人學習者）
路徑：OEW-C-0067（混成線上）＋通用項 contexts 含線上／成人。問題：成人學習者的動機、契約關係、缺課與續課等場域特徵未在 descriptors 具體化（context 欄為通用列舉）；觀課證據在線上需錄影同意，隱私協議未經法規審查且未涵蓋平台錄影／AI 服務資料政策；peer／expert 在獨立接案情境幾乎不可得，L3+ 複核路徑同 D-08。成人情境的「學習者證據」去識別在小樣本（一對一）下 n<5 保護會使多數證據不可用，規格未給一對一替代證據型態（D-08）。

## 4. 缺陷清單

| ID | 嚴重度 | 缺陷 | 責任方 |
|---|---|---|---|
| D-01 | 阻斷 | INT-007 Phase 2 gate 未 PASS：gap-blocking 8 題、核心阻斷 13 列、background-only 25＋needs-review 181 概念 | R-05/06/13 維護者回補、INT-001 複驗 |
| D-02 | 阻斷 | 4 項核心能力 needs-review（0023/0045/0049/0063）不得正式診斷，恰為語言教學／教材／評量／差異化核心 | 同 D-01；補證後重新裁決 status |
| D-03 | 阻斷 | 無真人驗證：教師試用、專家審查、判讀者一致性、效度信度全缺；不得宣稱已驗證 | 後續試行／審查工單 |
| D-04 | 重大 | 等級／證據描述模板化（§2 實測）：2026-12-12 已錨定去重（criterion 重複 229→0、descriptors 四欄各 5→390 唯一值）並補 21 門 05 萃取（Rubrics §9），惟句型骨架仍為共同模板，未經專家逐項改寫，逐項具體度不足 | 學科專家逐項改寫（owner：外部審查／學科維護者） |
| D-05 | 中 | （2026-12-12 已修）dependencies 已結構化為 soft:OEW-C-xxxx;non-gating／none；決策表已補 competency_id 等欄、diagnostic_refs 已回連全部 20 SYN；殘留：軟相依僅代表性入口 ID、非窮舉相依圖，待專家驗證 | COMP-001/004 維護者 |
| D-06 | 重大 | 場域偏差：一對一僅 1 項、CLIL 1 項、非英語學科內容知識缺席、補習班／成人線上特徵未具體化 | 產品裁決＋架構修訂 |
| D-07 | 重大 | 78×5×2 評量負荷未驗證，核心／延伸分層未裁決 | 產品裁決＋試用 |
| D-08 | 重大 | peer/expert 不可得（獨立／線上／補習班）與一對一小樣本去識別的替代證據路徑未定義 | COMP-003/004 修訂 |
| D-09 | 中 | 教師目標語言熟練度基準、跨文化專門學科、證據時效數字、L5 不適用清單完整性皆未裁決／未驗證 | 產品／法規倫理審查 |
| D-11 | 中 | 繼承 INT-002 5 個合成概念（OEW-K-0040／0078／0116／0263／0577）致 OEW-C-0001／0010／0012／0033／0061 同列概念冗餘；已於登錄表 status_note 標記，待 INT-002／005 決議後去冗；另 OEW-C-0048 僅 conditional 來源已揭露（COMP-001 §5） | INT-002/005 維護者、COMP-001 維護者 |
| D-10 | 中 | 隱私協議未經台灣個資／教育法規審查；網站舊四階段與五級並存遷移未裁決；teacherProgress 數字變化量 vs 狀態敘述未裁決 | 法規審查、產品裁決 |

## 5. Gate 判定與升級條件

- 結構驗收：PASS（§1 全數實測通過）。
- **Phase 3 gate：NEEDS REVIEW（未 PASS）**——D-01～D-03 為核心阻斷，未清零。
- Phase 4 交接條件（現況）：僅得在排除範圍內先行（74 項 provisional、形成性用途、帶版本引用）；正式交接須 D-01～D-03 清零，且 D-04/D-06～D-08 有修訂計畫與責任方確認。**Phase 4 硬煞車：在 Phase 2（INT-007）與 Phase 3（COMP-005）gate 雙雙 PASS 前，Phase 4（CURR）僅得產出非阻斷草案（draft-only），不得宣稱 `CURR-005` 通過或啟動正式內容開發交接。**
- 升級 DONE 條件：INT-007 gate PASS、4 項 needs-review 補證或正式降級、專家審查＋教師試用（含相鄰級區分度、評量負荷、四場域情境）通過、隱私法規審查完成。
