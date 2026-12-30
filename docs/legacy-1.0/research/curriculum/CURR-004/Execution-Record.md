# CURR-004｜執行紀錄（Execution Record）

- 工單：CURR-004 課程評量與實踐體系
- 狀態：**NEEDS REVIEW**（四項必交成果交付且結構驗證全 PASS；前置 CURR-002／CURR-003／COMP-003 與上游 INT-007、COMP-005 gate 均未 PASS，4 門課程含 blocked 單元僅得部分完成，依「重大阻斷不得放行」不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/curriculum/CURR-004/`

## 輸入版本

| 輸入 | sha256 前12碼 | 狀態 |
|---|---|---|
| CURR-002 Unit-Catalog.csv（157 單元，6 blocked） | d5429d0d49f2 | NEEDS REVIEW |
| CURR-002 Unit-Specifications（抽查 OEW-U-0001）／Unit-Design-Standard.md | — | NEEDS REVIEW |
| CURR-003 Learning-Path-Catalog.csv／Learning-Path-Specifications.md | a6eb6a2e4481／2dff8eb0faee | NEEDS REVIEW |
| COMP-003 Competency-Evidence-Matrix.csv（780 列） | acb30253888d | NEEDS REVIEW |
| COMP-003 Assessment-Rubrics.md／Evidence-Privacy-Protocol.md | d9838a1a9f2e／a917cd7c2377 | NEEDS REVIEW |
| CURR-001 Course-Catalog.csv（21 課程） | 8fe5ec229988 | NEEDS REVIEW |
| COMP-001 Competency-Register.csv（78 能力） | 191f68824e72 | NEEDS REVIEW |

原始檔未覆寫；網站未修改；未新增概念／能力／單元 ID；未進行真人試評、認證或排名設計。排除範圍全數適用：needs-review 4 項能力（OEW-C-0023／0045／0049／0063）與排除概念不入正式評量。

## 完成項目

1. `Course-Assessment-Blueprint.csv`（`41989711d299`）：480 列＝151 非 blocked 單元×3＋6 blocked 合成走查列（不計完成）＋21 課程結業任務列，穩定主鍵 assessment_id OEW-A-0001–0480。含工單最低欄位及 judge_source、claim_scope、status、remediation_ref；evidence_ref 以 COMP-003 v0.2 evidence_id 精確 join（474/480 列，6 blocked 刻意不掛）；criterion／claim_scope／remediation_ref 逐單元錨定概念標的；OEW-C-0048 引用列逐列標 conditional 來源限制。UTF-8、多 ID 分號分隔。
2. `Practice-Task-Specifications.md`（`6cc5cf57b391`）：21 門逐門規格——結業實踐任務（逐門學科專屬）、最低證據組合、規準、反思問題、低資源／合成替代（主張限縮）、未達標補強、證據重用；COURSE-10／13／16／17 明示 blocked 誠實 gate（僅部分完成），COURSE-05／06／14 補 exclusions-apply 誠實 gate；COURSE-06／13／17 結業任務正文限非 blocked／provisional 範圍。
3. `Completion-and-Portfolio-Policy.md`（`c5651180642d`）：誠實 gate（不以看完文章代表能力、無真實實作不得冒稱實踐完成、blocked 僅部分完成）、完成課程≠證明專業能力對照表、五項完成門檻、知識測驗 vs 能力評量、四狀態補強與申覆、跨課程證據重用（情境／支援／時效／規準版本核對、只計一次）、blocked 升級路徑、匿名化作品集＋同儕／人工回饋＋低資源替代。
4. 程式化驗證（產出後獨立腳本僅讀寫出檔案重跑）：480 列、空欄 0、151 單元各恰 3 列、6 blocked 各恰 1 列且標不計完成、結業列 21、課程集合＝21、無 needs-review 能力混入、unit↔course 對應正確、evidence_ref 齊全、實踐列全含合成限縮、實踐規格 21 節、政策關鍵 gate 齊全——全數 PASS。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 21 門各有完成標準及可驗收實踐 | PASS（結構，附 gate） | 21 門結業任務＋五項完成門檻；其中 4 門因 blocked 單元僅部分完成標準，明示不得宣稱全課程完成 |
| 所有正式學習目標有相應證據 | PASS（結構） | 151 非 blocked 單元目標各有形成性／表現／實踐三類證據列回指 COMP-003；blocked 單元無正式目標，僅走查列 |
| 能力評量與知識測驗區別清楚 | PASS（規格） | Policy §4；藍圖形成性列明示測驗分數不得單獨成立，跨級不得拼湊 |
| 不以看完文章代表具備能力 | PASS（規格） | Policy §1.1／§3；閱讀與時數不計入完成門檻 |
| 無真實實作不得冒稱實踐完成 | PASS（規格） | 合成標示 evidence_context=synthetic、主張限縮、紀錄不得改寫（Policy §1.2） |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 指紋如上；evidence_ref 逐列；缺陷與假設見下 |
| 前置 gate（CURR-002／003、COMP-003、INT-007、COMP-005） | **FAIL（gate 未 PASS，繼承）** | 均 NEEDS REVIEW；本工單僅在排除範圍內先行，狀態 NEEDS REVIEW |
| 真人試評效度／信度、判讀負荷 | NOT TESTED | 未執行；不得宣稱已驗證 |

## 缺陷及責任方

- 證據層阻斷（繼承）：6 blocked 單元使 COURSE-10／13／16／17 無法全課程完成——各學科維護者回補、INT-001 複驗、CURR-002 修訂後本工單補評量列升版。
- 藍圖 criterion／claim_scope／remediation 已逐單元錨定概念標的（形成性／實踐唯一值 151/151、表現任務重複清零），惟共同句型骨架殘留、未逐單元經學科專家改寫情境案例與表現任務細節；案例庫、答案鍵、錨點屬正文製作工單，內容品質 NOT TESTED。
- 21 門 05 檔已由 COMP-003 v0.2 §9 全數補萃，逐項對齊效度未經專家驗證——專家審查補強。
- 23 單元能力對應為設計指派待審（繼承 CURR-002），其評量列隨之 provisional——COMP 維護者審定。
- 隱私／作品集政策未經台灣個資／教育法規審查（繼承 COMP-003）——法規審查工單。

## 未解假設

繼承 CURR-002／003、COMP-003 全部未解假設。本工單新增設計假設：每單元三類證據的負荷可承受、補強次數不設懲罰上限、反思 300–500 字等值、72 小時互評窗、證據時效（24／36／48 個月）與重用核對流程可被正確執行、部分完成紀錄不被誤讀為全課程完成。均未經試用驗證。

## 交接

後續工單（CURR-005、正文製作、實作）引用規則：帶 course_id／unit_id／competency_id 與 v0.2-needs-review 版本；blocked 單元與 4 門課程不得宣稱全課程完成或涵蓋；合成證據標示不得移除；完成紀錄不得作認證／排名／績效用途；AI 不定級、self 不單獨定級；不得宣稱 Phase 4 已驗收。升級 DONE 條件：INT-007 與 COMP-005 gate 升級、6 blocked 單元補證或正式剔除裁決並補齊評量列、真人試評（判讀一致性、負荷、補強流程）與專家／法規審查通過。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查修復，v0.2-needs-review）

依 `research/reviews/CURR-001-005-review-by-agy.md`（Needs-fix，Major 6／Minor 7）修復，詳 `research/curriculum/CURR-FIX-LOG-2026-12-12.md`。狀態維持 **NEEDS REVIEW**、Phase 4 gate 維持未 PASS；ID 未重編（新增 `assessment_id` OEW-A-0001–0480 為新配主鍵）；版本 v0.1→v0.2 僅表修訂版次。上游輸入已同步 INT／COMP v0.2-needs-review 指紋與統計。
