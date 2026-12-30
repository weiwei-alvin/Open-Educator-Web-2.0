# COMP-003｜執行紀錄（Execution Record）

- 工單：COMP-003 能力證據與評量規準
- 狀態：**NEEDS REVIEW**（交付完成且結構驗證通過；前置 COMP-001／COMP-002／INT-007 gate 未 PASS、未經真人試評驗證效度信度、隱私協議未經法規審查，故不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/competency/COMP-003/`

## 輸入版本

| 輸入 | 版本／指紋（sha256 前 12 碼） |
|---|---|
| COMP-001 Competency-Register.csv | 78 項（OEW-C-0001–0078），`191f68824e72`，狀態 NEEDS REVIEW |
| COMP-002 Competency-Level-Descriptors.csv | 390 列（78×5），`7658ab4423e6`，狀態 NEEDS REVIEW |
| COMP-002 Competency-Level-Model.md | v0.1-needs-review，`925127d667e3` |
| 21 門 `05-practice-and-assessment.md` | 全數存在；重點參照 OEW-R-14（`68443cc0c772`，目標—證據—工具矩陣、規準校準）與 OEW-R-10（`43a8b359cad3`，語言測驗主張對齊、雙評仲裁、AI 評分邊界 OEW-R-10-S020）；其餘 19 門已於 2026-12-12 修訂時萃取專項型態至 Assessment-Rubrics §9 並引用於矩陣 criterion（指紋見各學科目錄） |
| 教育評量／語言測驗證據 | 經 OEW-R-14／OEW-R-10 的 06-evidence-register.csv 引用（多為 abstract／secondary verified，未全文核驗）；本工單未新增外部查證 |

原始檔未覆寫；網站程式與資料未修改；未進行真人試評、認證或排名設計。

## 完成項目

1. `Competency-Evidence-Matrix.csv`（`acb30253888d`）：780 列＝78 項×5 級×每級 2 類證據。必備欄位 competency_id、level、evidence_type、criterion、minimum_evidence、limitation，另加 judge_source（self／AI／peer／expert 權限區分）、claim_scope、applicability、source_refs。每列 criterion 錨定該能力 COMP-001 可觀察表現或名稱，並依 12 能力領域給定產出型態、觀課焦點與學習者證據型態。
2. `Assessment-Rubrics.md`（`d9838a1a9f2e`）：證據類型強弱表（知識測驗／案例／模擬／真實成果／觀課／學習者證據／反思／決策遷移／探究，依主張對齊判讀）、最低證據組合（每級兩類證據須可對照）、四判讀來源權限邊界、通用四面向規準、4 個合成匿名案例錨點與反例（含 L2／L3 分界、AI 代作反例、過度主張、L5 不適用）、尚無證據／證據不足／尚未達標／證據支持四狀態、評分者校準與申覆流程、證據時效與再評估、場域差異／無障礙／偏誤控制。
3. `Evidence-Privacy-Protocol.md`（`a917cd7c2377`）：資料最少化、匿名化程序（移除／概化／合成化／小群體 n<5 保護）、四判讀來源資料邊界、同意與刪除權、人工判斷責任、留存存取設計要求、事件處理；明示未經法規審查、不構成法律意見。

關鍵裁決：不設未驗證的百分比切截分數；AI 永不作最終定級（僅 L1 封閉題初判、彙整與缺口提示，須可申覆）；self 不單獨定級（L3+ 須 peer／expert 複核）；證據時效（L1／L2 24 個月、L3／L4 36 個月、L5 48 個月）標為設計假設，逾期只標待更新不降級；L5 conditional-not-applicable 5 項（OEW-C-0015／0060／0069／0075／0076）沿用 COMP-002 裁決並給合規替代證據；needs-review 4 項（OEW-C-0023／0045／0049／0063）40 列全數標示不得作正式診斷主張。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 每項適用能力等級有評量依據 | PASS（結構） | 780 列覆蓋 78×5，每級 2 類證據；程式化驗證：ID 集合與登錄表一致、每能力—等級恰 2 列、空欄 0；L5 不適用 5 項附合規替代 |
| 規準可區分等級且具有樣例 | PASS（設計）／NOT TESTED（實證） | 相鄰級以證據類型、支援申報、學習者證據閉環、遷移再驗證區分；4 合成案例含錨點與反例。真人判讀者區分度未測試 |
| 真實課堂證據不使用可識別學生資料 | PASS（規格） | 矩陣 L3 學習者證據列與隱私協議明定去識別彙總、小群體保護、含個資直接退回；未在真實系統實施驗證 |
| 未經真人試評不宣稱已驗證效度或信度 | PASS | 三份產出皆標 NEEDS REVIEW 與未驗證聲明；無切截分數、無 κ 等一致性宣稱、無外部級別對等宣稱 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | 輸入指紋如上；矩陣 source_refs 逐列保留 COMP-001／002 與 subject_ids；缺陷與假設見下 |
| 區分 self／AI／peer／expert（任務追加要求） | PASS | judge_source 逐列標示（self 473 列、AI 385 列、peer 707 列、expert 546 列提及）；權限邊界見 Rubrics §2 與 Privacy §3 |
| 不排名／不認證（任務追加要求） | PASS | 合法結論僅三種形式（支持／證據不足／尚未達標）；禁止總分、名次、合格結論寫入規準與協議用途限制 |
| 前置 gate（COMP-001／002、INT-007） | **FAIL（繼承）** | 三者皆 NEEDS REVIEW；本規格僅在排除範圍內先行，不得宣稱 Phase 3 已驗收 |

程式化驗證：列數 780、能力 ID 78 唯一且與登錄表一致、每級 156 列、空欄 0、criterion 唯一 780／780（2026-12-12 修訂後；原 229 列完全重複已逐列錨定能力標的清零）。

## 缺陷及責任方

- 矩陣生成方式：以五級共同證據語意＋12 領域產出／觀課／學習者證據型態套用各能力可觀察表現生成，未逐項經學科專家改寫；個別能力（尤其 CD03–CD05 語言專精）的證據型態具體度待專家審查與試評複核（責任：外部審查＋COMP-004 執行者回饋）。
- 21 門 05 檔專項型態已萃取至 Assessment-Rubrics §9 並引用於矩陣 criterion；惟逐項對齊效度未經學科專家驗證（責任：專家審查補強）。
- 證據層阻斷（繼承）：needs-review 4 項證據規格僅作設計假設；補證責任同 COMP-001 紀錄。
- 隱私協議未經台灣個資／教育法規專家審查；AI 服務資料政策、未成年學習者同意模式未確認（責任：法規審查工單）。
- 判讀負荷（78×5×2 類證據）與判讀者一致性未驗證；證據時效數字為未驗證設計假設。

## 未解假設

- 每級「兩類證據可對照」足以支持該級主張且負荷可承受——待真人試評。
- peer 為主要判讀者、expert 抽查仲裁的模式在補習班／線上／成人場域同樣可行——待情境試用。
- AI 初判 L1 封閉題＋缺口提示的錯誤率可接受且申覆機制有效——待稽核樣本驗證。
- 「尚無證據」與「尚未達標」的呈現區分能避免被誤讀為低等級——待 COMP-004 介面與教師理解度測試。

## 交接

COMP-004 以本矩陣為診斷證據規格：輸出可推翻假設、短板與進步幅度，尚無證據與尚未達標分開呈現，不輸出總級／排名／認證結論；AI 判讀不得定級；needs-review 4 項不作正式主張。升級 DONE 條件：INT-007／COMP-001／COMP-002 gate PASS、真人試評（判讀者一致性、相鄰級別區分度、評量負荷）完成、隱私協議法規審查與專家審查通過。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查）

依 agy 審查修訂：L5 條件不適用 10 列 applicability 改標 conditional-not-applicable-as-innovation（合規替代）並清理 evidence_type 前綴；229 列完全重複 criterion 逐列錨定能力標的＋學科 05 專項參照（重複清零）；minimum_evidence／limitation 逐列錨定；Assessment-Rubrics 新增 §9 補齊 21 門 05 萃取；新增 level_code／evidence_id 穩定主鍵；needs-review 警告污染清除。狀態維持 NEEDS REVIEW。

修訂明細見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；本工單產出與輸入指紋已於修訂後重算（見上文各指紋）。
