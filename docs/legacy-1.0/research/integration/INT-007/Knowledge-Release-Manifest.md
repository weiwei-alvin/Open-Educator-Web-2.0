# INT-007｜知識發布清單（Knowledge Release Manifest）

- 版本：v0.2-needs-review（2026-12-12 agy 複驗修復後，Asia/Taipei）
- 發布判定：**Phase 2 gate = NEEDS REVIEW（未 PASS）**。**Phase 2 gate 未 PASS 前，Phase 3 僅得建立非阻斷草案（draft），不得宣稱 `COMP-005` 通過或啟動 Phase 4 正式移交**；草案引用仍須遵守下列排除範圍。不得宣稱 Phase 2 已驗收通過、知識完整或分類定版。

## 輸入（版本指紋 sha256 前 12 碼）

| 輸入 | sha256 前12碼 | 位元組 |
|---|---|---:|
| `research/integration/INT-001/Academic-QA-Report.md` | 99715cf39be6 | 15136 |
| `research/integration/INT-001/Claim-Evidence-Audit.csv` | 6b5a9ccba760 | 282056 |
| `research/integration/INT-001/Execution-Record.md` | 1171745af202 | 4920 |
| `research/integration/INT-001/Input-Manifest.csv` | c15764fa0f44 | 20140 |
| `research/integration/INT-001/Master-Source-Register.csv` | cc9a0cf84d62 | 153699 |
| `research/integration/INT-002/Concept-Crosswalk.csv` | 872bb9ebab97 | 341693 |
| `research/integration/INT-002/Concept-Inventory.csv` | 332ce26caab2 | 280414 |
| `research/integration/INT-002/Deduplication-Report.md` | 83c4c48a3671 | 32297 |
| `research/integration/INT-002/Execution-Record.md` | 09baa4fbf301 | 5348 |
| `research/integration/INT-003/Coverage-Matrix.csv` | 7dd638033ec5 | 80157 |
| `research/integration/INT-003/Coverage-Report.md` | 310304136ecb | 13634 |
| `research/integration/INT-003/Execution-Record.md` | 786676e8da9b | 4735 |
| `research/integration/INT-003/Knowledge-Gap-Backlog.csv` | 1cd46f00cefa | 46784 |
| `research/integration/INT-004/Execution-Record.md` | bac02707a08b | 8428 |
| `research/integration/INT-004/Terminology-Register.csv` | f074aa99c114 | 550694 |
| `research/integration/INT-004/Terminology-Style-Guide.md` | 252da05574c0 | 14079 |
| `research/integration/INT-005/Dependency-Analysis.md` | 81763849e95d | 9805 |
| `research/integration/INT-005/Execution-Record.md` | 3203849c9b68 | 5623 |
| `research/integration/INT-005/Knowledge-Relations.csv` | 2f5b53ef19be | 152114 |
| `research/integration/INT-005/Knowledge-Sequence.csv` | f15564fc51ce | 117362 |
| `research/integration/INT-006/Education-Taxonomy.csv` | bc1da35ceb32 | 405107 |
| `research/integration/INT-006/Execution-Record.md` | 6d82f5f3fe75 | 8462 |
| `research/integration/INT-006/Taxonomy-Crosswalk.csv` | 263da4409889 | 285103 |
| `research/integration/INT-006/Taxonomy-Spec.md` | 7d8b20a89951 | 10617 |

另經 INT-001 Input-Manifest 追溯 Phase 1：21 門各 8 檔共 168 檔齊全、缺檔 0。INT-001 至 INT-006 執行狀態全數為 NEEDS REVIEW，本工單全數繼承其限制，未自行升級。

## 驗證結果（程式化，獨立重跑）

| 檢查 | 結果 |
|---|---|
| 節點 ID 唯一 | PASS：2,000 節點、唯一 ID 2,000（source 393、knowledge_gap 105；QA-003 攝入 R-12 S021–S023 後） |
| 邊外鍵有效 | PASS：6,173 邊，端點無效 0（ALL-21 缺口已展開至 21 學科，未造偽節點） |
| 邊層級排除（agy M-1） | PASS：`evidenced_by_claim`／`addresses_concept` 邊 status 已對終點降級（終點 excluded-hold／background-only／needs-review 者邊同步降級並註記），單表篩選 `status=covered` 不再指向被排除終點 |
| 重複關係 | PASS：25 筆重複三元組已合併（note 保留全部 original_source_id），輸出無重複三元組 |
| 必要先備循環 | PASS：226 條 required_prerequisite DFS 無循環 |
| 21 門追溯 Phase 1 | PASS：每門 8／8 檔（INT-001 manifest），概念 locator 指向各門 02-knowledge-map |
| 未驗收內容隔離 | PASS（以排除達成）：active 概念 HOLD 來源混入 0；background-only 25、needs-review 181、excluded-hold 主張 87 皆以 status 明標排除 |
| canonical 來源狀態聚合（agy M-5） | 規則：canonical source 節點取同組最高已核驗等級（最寬），主張可用性以 claim 節點 status 為準、不得僅看 source 為 active 即放行。excluded-hold 主張 87 筆對應 excluded-hold 來源節點 78 筆，差額 9 筆來自 6 組混合驗證等級 canonical 來源（OEW-SRC-0015、0096、0116、0130、0179、0243，組內含 HOLD 主張但 canonical 升格 active）與同來源多筆主張重複計數。alias：`OEW-SRC-0041`→`OEW-SRC-0020`、`OEW-SRC-0209`→`OEW-SRC-0243`（廢止不重用） |
| 覆蓋率揭露 | 研究問題 covered 58／125（46.4%）、covered-with-limits 39、partial 20、gap-blocking 8；active 概念 554／760（73%） |

## 排除範圍（Phase 3 不得作正式建議證據）

1. background-only 概念 25 個（含 R-06 可理解輸入群、R-10 語言測驗構念群、R-17 差異化調整群、R-13 教材需求與正確性群 12 個）。
2. needs-review 概念 181 個（定義待查）——可作背景與待補清單，不得支撐正式核心主張。
3. HOLD 主張 87 筆與其來源；conditional 主張 62 筆之核心數字未全文複核前不得正式引用。
4. gap-blocking 研究問題 8 題（R-05 Q2／Q4／Q6、R-06 Q1／Q2、R-13 Q1／Q4／Q5）及 partial 20 題之未覆蓋部分。
5. provisional 關係 107 條不得作硬性門檻；概念類型暫定 435 列、8 個暫定模組歸屬、39 個未映射 KN 節點不得作正式分類依據。
6. 英文術語待確認 397 個不得自創對譯；未核實譯名不得稱官方標準。

## Gate 判定理由（為何不是 PASS）

工單條件「重大阻斷不得放行」未滿足：核心阻斷缺口 13 列全 open（backlog 共 105 列）、gap-blocking 8 題集中於語言教師核心主題（SLA 輸入／中介語、教材需求／鷹架／無障礙、英語語言學三題），且六張前置工單全為 NEEDS REVIEW、181＋25 個概念未達正式證據標準。此非圖譜結構缺陷（結構驗證全 PASS），而是證據層阻斷；以排除清單縮小 Phase 3 非阻斷草案範圍可以先行，但把 gate 標 PASS 會誤示 Phase 2 已驗收；**gate PASS 前 Phase 3 僅得產出非阻斷草案，`COMP-005` 不得宣稱通過、不得啟動 Phase 4 正式移交**。

升級 PASS 條件：8 題 gap-blocking 回補並經 INT-001 規則複驗、核心阻斷 13 列關閉或經產品裁決降級、background-only 概念來源升級或正式廢止、needs-review 定義補齊或裁決接受。責任方見各 gap 節點 owner 與 INT-001～006 交接表。

## 缺陷與未解假設

- 概念—來源為模組層級歸屬（繼承 INT-002），證據鏈精度至模組而非逐概念；主張—原文對應未逐篇全文重讀（繼承 INT-001），撤回／更正未系統查核。
- 必要先備為課程設計斷言、未經學習者實證，僅模組粒度（繼承 INT-005）。
- 分類主責與模組邊界沿 INT-002／005／006，未評估模組粒度一致性；呈現深度 L1–L4 未指派。
- 本工單未重新核驗任何來源、未新增概念或重新配號；所有 ID 沿前置配置。
