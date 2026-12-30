# COMP-004｜執行紀錄（Execution Record）

- 工單：COMP-004 教師能力診斷與成長歷程規格
- 狀態：**NEEDS REVIEW**（交付完成且結構驗證通過；前置 COMP-001／002／003 與 INT-007 gate 未 PASS、未經教師試用與判讀者一致性測試，故不標 DONE）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/competency/COMP-004/`

## 輸入版本

| 輸入 | 版本／指紋（sha256 前 12 碼） |
|---|---|
| COMP-002 Competency-Level-Model.md | v0.1-needs-review，`925127d667e3`，狀態 NEEDS REVIEW |
| COMP-002 Competency-Level-Descriptors.csv | 390 列（78×5），`7658ab4423e6` |
| COMP-003 Assessment-Rubrics.md | v0.1-needs-review，`d9838a1a9f2e`，狀態 NEEDS REVIEW |
| COMP-003 Competency-Evidence-Matrix.csv | 780 列（78×5×2），`acb30253888d` |
| COMP-003 Evidence-Privacy-Protocol.md | v0.1-needs-review，`a917cd7c2377` |
| COMP-001 Competency-Register.csv | 78 項（OEW-C-0001–0078），經 COMP-002／003 引用，未重編 ID |
| 既有產品行為：demo-growth-cycle.json | `203aa6812099`（成長循環、診斷假設、teacherProgress 短板／進步示範） |
| 既有產品行為：competency-framework.json | v0.2.0，`e08f86b64385`（四階段舊碼 L1–L4、不排名原則） |
| 既有產品行為：diagnosis-validation.js | `724724c0a776`（≤3 假設、結構驗證、無 API Key 錯誤路徑） |
| SSOT：docs/ssot/COMPETENCY-FRAMEWORK.md、LEARNING-SUPPORT-FRAMEWORK.md | 原則 1–4（不排名、短板／進步、假設逐項接受／修改／拒絕、版本固定引用） |

原始檔未覆寫；網站程式與資料未修改；未開發 Agent、未進行真人研究或認證設計。

## 完成項目

1. `Competency-Diagnostic-Spec.md`（`4959514c9366`）：五種輸入角色（自評／情境題／實踐作品／同儕回饋／人工複核，AI 僅輔助）、判定狀態（含顯式未知、risk-blocked 與 supported-L5-compliance-alt，見 Spec §3）、證據優先順序與五類衝突處理、類別置信上限、教師逐項確認／修改／拒絕／擱置流程、差距建議三分類（自主選擇／必要先備／風險提醒）、短板與進步呈現、重評／補證／無 API Key 完整操作規則；與既有成長循環／短板-進步產品行為逐項對照（§1）。
2. `Diagnostic-Decision-Table.csv`（`08614665346d`）：20 個明示合成案例，欄位 case_id、input_evidence、condition、expected_status、action、reason；涵蓋缺證（2）、證據矛盾（2）、自評過高、自評過低、具實踐證據（2）、近期改善、教師拒絕／修改假設、無 API Key、needs-review 阻斷、L5 不適用、證據逾時效、僅 AI 判讀、判讀者分歧、隱私退回、建議分類、排名要求拒絕。
3. `Growth-Record-Schema.md`（`30f41c2f1bbb`）：GrowthRecord／Goal／CompetencyState／Hypothesis／EvidenceRef／ProgressSnapshot 六實體欄位規格（含能力 ID、證據引用、時間、使用者選擇與處置）、合成 JSON 範例、六條實作驗證規則、與既有 `demo-growth-cycle.json` 格式對照。

關鍵裁決：既有成長循環診斷對象為學習者證據、COMP-004 對象為教師能力證據狀態，兩者連結但不混同（學習者進步不換算教師等級）；教師未確認假設前不產生建議或短板結論，拒絕不得變相生效；進步呈現保留 baseline／revised／transfer 三時點與 shortfall，但不做等級減法（與既有示範數字變化量的差異交產品裁決，不回溯改寫）；自評永遠最弱證據、僅作假設來源；核心診斷無帳號／API 金鑰／個資可完整操作，AI 為選配且永不定級；needs-review 4 項（OEW-C-0023／0045／0049／0063）阻斷正式診斷，L5 不適用 5 項沿用合規替代。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 至少涵蓋缺證、互相矛盾、自評過高、具實踐證據及近期改善案例 | PASS（結構） | 決策表 20 案例逐類命中（缺證 2、矛盾 2、自評過高 1、實踐證據 2、近期改善 1，程式化計數）；合成走查僅驗規則自洽，不證明真實效度 |
| 所有決策可解釋、可拒絕或修正 | PASS（規格） | 每假設須附證據引用、規準引用、缺口與推翻方式；教師 confirm／modify／reject／defer 逐項處置入 schema；未真人測試理解度 |
| 不要求真實帳號、API 金鑰或個資 | PASS（規格） | Spec §8 無 API Key 完整流程；schema 本地優先、可匯出刪除；未在真實系統實施驗證 |
| 不把算法分級當官方認證 | PASS | 三份產出明示非認證／非排名；schema 無總分／名次／認證欄位；分享須含聲明 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷及未解假設 | PASS | 輸入指紋如上；competency_id 沿用 COMP-001；缺陷與假設見下 |
| 教師確認假設、不排名（任務追加要求） | PASS（規格） | Spec §5 確認流程、§7 剖面呈現；決策表 SYN-10／11／20 走查拒絕／修改／排名要求 |
| 與既有成長循環／短板-進步行為對照（任務追加要求） | PASS | Spec §1 與 Schema §5 對照表；差異（診斷對象、等級減法、舊碼）明示裁決與待產品裁決項 |
| 前置 gate（COMP-001／002／003、INT-007） | **FAIL（繼承）** | 四者皆 NEEDS REVIEW；本規格僅在排除範圍內先行，不得宣稱 Phase 3 已驗收 |

程式化驗證：決策表欄位與工單指定一致、20 列、空欄 0、case_id 唯一 20；Schema 合成 JSON 範例可解析（11 個頂層欄位）。

## 缺陷及責任方

- 狀態機、置信上限、確認流程與建議分類為設計假設，未經教師試用（假設確認理解度、短板呈現誤讀、「尚無證據」視覺區分）與判讀者一致性測試（責任：後續試行工單）。
- 與既有產品的兩項差異待產品裁決：`teacherProgress` 數字變化量是否改為狀態敘述、舊四階段紀錄遷移方式；本工單未修改網站（責任：產品裁決＋實作工單）。
- 證據層阻斷（繼承）：needs-review 4 項不作正式診斷；補證責任同 COMP-001 紀錄（R-05／R-06／R-13 維護者、INT-001 複驗）。
- 建議內容僅定義分類與約束，具體課程／資源推薦屬 CURR 工單；78 項評量負荷與分核心／延伸未裁決（繼承 COMP-002）。
- 隱私與留存要求繼承 COMP-003 未經法規審查狀態；schema 驗證規則未在真實系統實施。

## 未解假設

- 「最多三項優先假設＋逐項處置」的負荷與教師完成率可接受——待試用。
- 規則式缺口提示（無 AI）在假設品質上足以支撐形成性用途——待試用對照。
- 短板由教師排序、未知不列短板的呈現能避免被誤讀為排名或低等級——待理解度測試。
- 類別置信（low／medium／high）不被誤讀為達標機率——待理解度測試。

## 交接

後續工單（CURR 學習路徑、實作工單）引用本規格時：診斷輸出只能是經教師確認的假設、短板與進步幅度；尚無證據與尚未達標分開呈現；不輸出總級／排名／認證；AI 不定級；needs-review 4 項不作正式主張；無 API Key 路徑為必須而非降級模式。升級 DONE 條件：INT-007／COMP-001／002／003 gate PASS、教師試用與判讀者一致性測試完成、產品裁決兩項差異、隱私協議法規審查通過。

## 修訂紀錄（2026-12-12，agy 跨 AI 審查）

依 agy 審查修訂：Schema §4 規則 1 改為僅 AI／僅 self 不得為任何 supported-*（含 L1／L2）；Spec §4.3／§8 與 SYN-12 置信矛盾修正（SYN-12 改 insufficient、置信上限 low）；決策表 expected_status 全數對齊 Spec §3 enum，新增 competency_id／level_code／expected_disposition／confidence_cap／notes 欄，SYN-14 改 risk-blocked 與 not-yet 區分；Schema／Spec 補 L5-compliance-alt 目標與 supported-L5-compliance-alt 狀態代碼。狀態維持 NEEDS REVIEW。

修訂明細見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；本工單產出與輸入指紋已於修訂後重算（見上文各指紋）。
