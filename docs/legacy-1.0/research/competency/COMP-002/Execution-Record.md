# COMP-002｜執行紀錄（Execution Record）

- 工單：COMP-002 五級能力發展模型
- 狀態：**NEEDS REVIEW**（交付完成且結構驗證通過；前置 COMP-001／INT-007 gate 未 PASS、描述未經專家審查與教師試用，故不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/competency/COMP-002/`

## 輸入版本

| 輸入 | 版本／指紋（sha256 前 12 碼） |
|---|---|
| COMP-001 Competency-Register.csv | 78 項（OEW-C-0001–0078），`191f68824e72` |
| COMP-001 Teacher-Competency-Framework.md | v0.1-needs-review，`6f2afa8d903d`（§4 #13 層級衝突交本工單裁決） |
| competency-framework.json（既有四階段） | v0.2.0，`e08f86b64385`；stages：Foundation／Application／Integration／Innovation（舊碼 L1–L4） |
| docs/ssot/COMPETENCY-FRAMEWORK.md | `f2a7f176acc6`（四階段與不排名原則） |
| 21 學科 03-competency-framework.md 三層 | 理解／應用／分析・反思（抽查 R-01／02／03／05／06 原文確認語意） |
| Phase 2 證據邊界 | 經 COMP-001 繼承 INT-007 排除範圍；本工單未重新核驗來源 |

原始檔未覆寫；網站程式與資料未修改。

## 完成項目

1. `Competency-Level-Model.md`（`925127d667e3`）：五級共同定義（支援／情境複雜性／證據／界線四軸）、與既有四階段及三層的逐項對照裁決、非線性發展與限制、不排名／不認證原則。
2. `Competency-Level-Descriptors.csv`（`7658ab4423e6`）：390 列＝78 項×5 級，欄位 competency_id、level、observable_behavior、context、support、evidence、applicability，另加 boundary、distinguishing_from_previous、source_competency_status。每列行為錨定該能力 COMP-001 可觀察表現原文。

## 對照裁決摘要

- 四階段→五級：Foundation≈L1；Application 拆分 L2（引導）＋L3（獨立）；Integration≈L4（部分 L3）；Innovation 拆分 L4（批判檢驗）＋L5（研究引領）。舊紀錄不可直接換算，須看支援條件；舊碼引用須寫 OLD-L1…OLD-L4 避免與新 L1–L5 混淆。
- 三層（理解／應用／分析反思）是條目分類而非熟練程度：理解≈L1、應用橫跨 L2–L4、分析反思為跨級橫向活動；僅作映射，不強行等同。
- 五級為 COMP 系列後續工單唯一等級語意；網站四階段是否更新屬後續工單。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 每項能力五級皆有描述或合理不適用 | PASS | 390 列、78 項全覆蓋、空欄 0；L5 條件不適用 5 項（OEW-C-0015／0060／0069／0075／0076 法規／轉介／邊界類）附理由與合規替代；needs-review 4 項全級標示 |
| 相鄰等級可從行為證據區分 | PASS（結構）／NOT TESTED（實證） | 程式化檢查：相鄰級 support 與 evidence 欄皆不同，不可區分對 0；distinguishing_from_previous 逐列說明。真人判讀者區分度未測試 |
| 不以年資、學歷或課程完成率直接推定等級 | PASS | 模型 §1 共同禁止推定；L1 明定完成率／分數不作單獨證據，L5 明定篇數／職稱不作單獨證據；無總分／排名／認證結論 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 輸入指紋如上；competency_id 沿用 COMP-001 不重編；缺陷與假設見下 |
| 前置 gate（COMP-001／INT-007） | **FAIL（繼承）** | 兩者皆 NEEDS REVIEW；本模型僅在排除範圍內先行，不得宣稱 Phase 3 已驗收 |

程式化驗證：列數 390、能力 ID 78 唯一、每級 78 列、行為描述重複 0、與登錄表 ID 集合一致。

## 缺陷及責任方

- 描述生成方式：390 列由共同五級語意套用各能力可觀察表現生成，未逐項經學科專家改寫；個別能力 L4／L5 具體度待 COMP-003 證據規格與專家審查逐項複核（責任：COMP-003 執行者＋外部審查）。
- 證據層阻斷（繼承）：needs-review 4 項（OEW-C-0023／0045／0049／0063）五級描述僅作待驗證假設；補證責任同 COMP-001 紀錄（R-05／R-06／R-13 維護者、INT-001 複驗）。
- 78×5 評量負荷與判讀者一致性未驗證；網站四階段與五級並存期間的遷移方式未裁決（產品裁決）。
- 未做外部框架級別對等核對，不得宣稱與任何外部級別對等。

## 未解假設

- 五級四軸（支援撤除、複雜性、判斷責任、證據類型）足以區分相鄰級別——待教師試用與判讀者一致性測試。
- L2／L3 以「有無例行支援」切分在補習班／線上／成人情境同樣可判讀——待情境試用。
- L5 條件不適用清單（5 項）完整性未經法規／倫理專家確認。

## 交接

COMP-003 以本 CSV evidence 欄為證據類型起點定義證據規格；所有後續工單遵守：五級語意唯一、舊碼加 OLD- 前綴、逐項剖面不算總級、不排名不認證、needs-review 4 項不作正式主張。升級 DONE 條件：INT-007／COMP-001 gate PASS、專家審查與教師試用（含相鄰級別區分度與評量負荷）通過。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查）

依 agy 審查修訂：L5 條件不適用 5 列 evidence／boundary／support／distinguishing_from_previous／context 改寫為合規替代並與 COMP-003 一致；390 列四欄逐列錨定能力 label 與 observable_performance 去重（各 5→390 唯一值，屬錨定式去重非專家改寫，模板骨架殘留見 QA D-04）；needs-review 警告污染清除；OEW-C-0022 內層引號改『』；新增 level_code 欄。狀態維持 NEEDS REVIEW。

修訂明細見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；本工單產出與輸入指紋已於修訂後重算（見上文各指紋）。
