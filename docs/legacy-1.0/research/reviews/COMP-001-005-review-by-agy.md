# Phase 3 教師專業能力架構（COMP-001–COMP-005）跨 AI 驗收審查報告（Cross-AI Review）

- **審查對象**：Muse 產出之 Phase 3 教師專業能力架構成果 `research/competency/COMP-001/` 至 `COMP-005/`（共 19 檔：6 份 CSV、13 份 Markdown）
- **對照規格**：`research/work-orders-phase234/Open-Educator-Web-Phase-2-3-4-Work-Orders/README.md` 與 `Phase-3-Competency-Architecture/COMP-001`–`COMP-005` 工單規格，並對照 `docs/ssot/PHILOSOPHY.md` 與 `docs/ssot/COMPETENCY-FRAMEWORK.md`
- **審查者**：agy（唯讀獨立檢核，未修改任何能力架構檔案、Phase 1/2 成果、工單或網站檔案）
- **審查日期**：2026-12-12（台灣時間）
- **審查方法**：逐份核對 5 張工單規格與 19 份交付物＋Python 腳本全量獨立複算（43 處 SHA-256 指紋、UTF-8 編碼與空欄檢查、6 份 CSV 欄位與主外鍵、21 門 Phase 1 `03-competency-framework.md` 原能力項目全量比對、`competency-framework.json`／`demo-growth-cycle.json`／`diagnosis-validation.js` 實檔對照、INT-007 概念與來源狀態穿透追蹤、模板骨架量化分析、`Growth-Record-Schema.md` JSON 範例解析驗證、全量不排名／無認證／無個資掃描）

---

## 一、總體判定（Verdict）

- **判定：`Needs-fix`（有條件可用於 Phase 4 非阻斷草案規劃；完全同意 Muse 將 Phase 3 Gate 維持為 `NEEDS REVIEW`／未 PASS，不放行 Phase 4 正式移交；須修補下述 6 項 Major 缺陷並複驗）**
- **嚴重度統計**：**Critical 0 項 ｜ Major 6 項 ｜ Minor 7 項**

### 核心評價

本批 Phase 3 交付物在**結構完整性、數量精準度、閘門誠實度與不排名原則落實**上表現非常紮實：
1. **閘門高度誠實，未浮報 PASS**：5 份 `Execution-Record.md` 全數誠實標示 `NEEDS REVIEW`，`COMP-005` 將「核心阻斷清零才交 Phase 4」明標為 `FAIL（gate 未 PASS）`、「所有正式能力可回溯已驗收知識與證據」明標為 `PASS（結構）／FAIL（證據層，繼承）`，且於 `Competency-QA-Report.md` 主動量化自身模板化程度、列出 4 個合成情境走查暴露的場域偏差與 `peer` 不可得問題（D-01–D-10），未掩蓋未經真人試評、未驗證效度信度與隱私協議未經法規審查之事實。
2. **不排名、不認證與隱私原則 100% 遵守**：全量 19 檔掃描確認 **0 處違規**——無總分、無平均級別、無排名、無百分位、無「合格／不合格教師」標籤、無官方教師資格或外部框架級別對等宣稱、無以年資／學歷／完成率直接推定等級、無等級減法（`+1`）、無可識別學生資料；明確區分「尚無證據 ≠ 證據不足 ≠ 尚未達標」，並落實教師對診斷假設逐項確認／修改／拒絕／擱置及無 API Key 完整操作規格。
3. **檔案、指紋、計數與基礎外鍵驗證零失誤**：19 檔必交成果全數齊備、6 份 CSV 最低必備欄位 100% 滿足、0 空欄、0 UTF-8 亂碼或 BOM；跨工單與上游輸入共 **43 處 SHA-256 指紋 0 不符**；21 門 `03-competency-framework.md` 原能力項目全量比對確為 **175/175 精確吻合**，`competency-framework.json` **45/45 精確吻合**；78 項能力 ID（`OEW-C-0001`–`0078`）全程沿用不重編；313 筆概念引用（305 個不重複概念）在 INT-007 `Knowledge-Nodes.csv` 均為有效 `active` 概念，穿透追蹤 `supported_by_source` 之 **HOLD 來源混入為 0 筆**；Phase 1、Phase 2 與網站程式／資料均未遭修改。

然而，獨立全量檢核與跨檔邏輯交叉比對仍揭露出 **6 項 Major 實質缺陷**，集中於：(1) `COMP-002`（390 列僅 6 套句型骨架）與 `COMP-003`（229 列完全重複 `criterion`）高度模板化，且 `COMP-002` L5 條件不適用 5 列之 `evidence`/`boundary` 未同步改寫；(2) `COMP-003` 漏標 10 列 L5 條件不適用之 `applicability` 狀態，且 `COMP-004` Schema 對 L5 合規替代無合法目標／狀態代碼；(3) `COMP-004` 存在三處內部規則衝突（Schema 規則 1 放寬 AI/self 至 L1/L2、`SYN-12` 置信上限與 Spec §4.3 矛盾、決策表 14/20 列未對齊 9 狀態 enum）；(4) `COMP-001` 4 項 `needs-review` 能力配接偏離核心構念之鄰近概念且將狀態警告混入 `observable_performance` 污染下游 60 列，另 `OEW-C-0048` 100% 概念僅具 `conditional` 來源未揭露；(5) `COMP-001` Crosswalk 去重理由全為兩句罐頭文、相依無外鍵，且 `COMP-005` 追溯表 `diagnostic_refs` 漏連 18 個已命名的 `SYN` 案例；(6) Phase 3→Phase 4 放行語句仍缺「僅限非阻斷草案、不得宣稱 `CURR-005` 通過」硬煞車條款，且繼承 INT-002 5 個合成概念引發同列概念冗餘。

---

## 二、規格合規矩陣（COMP-001–COMP-005）

| 工單 | 必交檔案 | 最低 CSV 欄位 | ID 規則與不可重配 | 不排名與非認證 | 執行紀錄與自報狀態 | 獨立審查評註 |
|---|---|---|---|---|---|---|
| **COMP-001** | 4/4 齊全 | 2 份 CSV 100% 合規（0 空欄） | 合規（`OEW-C-0001`–`0078` 主責配號；175+45 全映射） | 合規（0 違規） | 齊全（唯缺自身產出指紋 m-7）；`NEEDS REVIEW` | 21 門原能力 175/175 與既有 45/45 精確吻合；但 4 項 `needs-review` 配接偏離概念且警告汙染正文（M-4）、Crosswalk 去重理由罐頭化與相依無外鍵（M-5）、`OEW-C-0048` 全 conditional 未點名（M-4）、CD09 誤寫六項與 `OEW-C-0053` 漏 `OEW-R-08`（m-1/m-2） |
| **COMP-002** | 3/3 齊全 | 1 份 CSV 100% 合規（0 空欄） | 合規（沿用 `OEW-C-0001`–`0078`，舊碼明訂加 `OLD-`） | 合規（0 違規） | 齊全；`NEEDS REVIEW` | 五級四軸定義、四階段／三層對照裁決與非線性限制撰寫清楚；但 390 列高度模板化（僅 6 套句型骨架，4 欄各僅 5 唯一值），且 L5 條件不適用 5 列之 `evidence`/`boundary` 仍留一般 L5 模板（M-1）、`OEW-C-0022` 單引號嵌套（m-5） |
| **COMP-003** | 4/4 齊全 | 1 份 CSV 100% 合規（0 空欄） | 合規（沿用 78 ID；`source_refs` 780/780 吻合） | 合規（0 違規） | 齊全；`NEEDS REVIEW` | 規準四面向、4 合成錨點／反例、四狀態區分與隱私協議品質佳；但 229 列 `criterion` 完全重複且 19 門 05 檔未萃取（M-1）、L5 條件不適用 10 列 `applicability` 仍標 `provisional`（M-2） |
| **COMP-004** | 4/4 齊全 | 1 份 CSV 100% 合規（0 空欄） | 合規（沿用 `OEW-C-xxxx`；與既有網站產品行為逐項對照） | 合規（0 違規） | 齊全；`NEEDS REVIEW` | 教師逐項處置、三類建議區分、無 API Key 路徑與 JSON 範例設計周延；但存在 AI/self 驗證規則降格、`SYN-12` 置信矛盾、決策表 14 列未對齊 enum（M-3），且 Schema 無法容納 L5 合規替代目標／狀態（M-2） |
| **COMP-005** | 4/4 齊全 | 1 份 CSV 100% 合規（0 空欄） | 合規（未新增能力、未重配 ID、未升級前置狀態） | 合規（0 違規） | 齊全（驗收條目 5 誠實標 `FAIL`）；`NEEDS REVIEW` | 整合清單 78/78 零誤差、四合成情境走查與模板化自我揭露誠實度極高；但 `diagnostic_refs` 漏連 18 個 `SYN` 案例（M-5）、Phase 4 先行界線缺草案硬煞車（M-6）、QA 報告欄位值簡寫不符（m-4） |

---

## 三、數量、指紋、外鍵與不排名獨立驗證摘要

| 檢核項目 | 報告宣稱 | 獨立程式複算結果 | 一致性 |
|---|---|---|---|
| 交付檔案數與 UTF-8 編碼 | 19 檔（6 CSV、13 MD），UTF-8 無亂碼 | 19 檔齊全、0 UTF-8 錯誤、0 `\ufffd`、0 BOM、6 份 CSV 共 **0 空欄** | ✅ 完全一致 |
| SHA-256 指紋核對（跨 5 工單＋上游輸入） | 共載 43 處指紋（15 份本階段檔＋21 門 03 檔＋2 門 05 檔＋INT-007 2 檔＋SSOT＋3 網站檔） | **43/43 精確吻合（0 不符）**；Phase 1／2 與網站原始檔均未遭修改 | ✅ 完全一致 |
| 能力總數、領域、範圍與狀態（`COMP-001`） | 12 領域、78 項；通用 51／語言專精 20／情境專屬 7；provisional 74／needs-review 4 | 12 領域、78 唯一 ID（`OEW-C-0001`–`0078`）；51/20/7；74/4；`Master` §3 與 `Register` **78/78 零誤差**（惟 `COMP-001` §4 #9 誤寫 CD09 六項） | ⚠️ 幾乎一致（m-1） |
| 原始能力全量映射（`Competency-Crosswalk.csv`） | 220 列＝21 門 175 項（merge-rewrite）＋既有 D01–D15 45 項（reconcile-merge） | 逐門解析 21 份 `03-competency-framework.md` 確為 **175/175 精確吻合**；`competency-framework.json` **45/45 精確吻合**；0 無效目標、0 重複 `original_ref`；惟 `rationale` 僅 2 句罐頭文、`OEW-C-0053` 漏 `OEW-R-08` | ⚠️ 結構全合、內容偏簡（M-5、m-2） |
| 概念外鍵與 HOLD 來源隔離（`INT-007` 對照） | 313 概念引用（每項 2–8、305 不重複），0 無效、0 非 active、0 HOLD | 313 引用、305 唯一（涵蓋 INT-007 active 概念 305/554＝55.1%）、0 無效、0 非 active；穿透 `supported_by_source` 得 active 來源 917 邊＋conditional 來源 152 邊、**HOLD 來源 0 邊**；惟 `OEW-C-0048` 100% 僅 conditional 來源且 5 項引用 INT-002 合成概念 | ⚠️ 隔離乾淨、有邊界缺口（M-4、M-6） |
| 五級能力描述（`COMP-002`） | 390 列＝78×5；provisional 365／needs-review 20／L5 conditional-not-applicable 5 | 390 列（每級 78）、365/20/5 吻合；實測 `support`/`evidence`/`boundary`/`distinguishing_from_previous` 各僅 **5 唯一值**，`observable_behavior` 抽換引號後僅 **6 句型骨架**，且 L5 條件不適用 5 列之 `evidence`/`boundary` 未改寫 | ⚠️ 高度模板化（M-1） |
| 證據矩陣與判讀來源（`COMP-003`） | 780 列＝78×5×2；self 473／AI 385／peer 707／expert 546；criterion 唯一 587/780 | 780 列、473/385/707/546、587 唯一、780/780 `source_refs` 吻合；惟 **229 列（36 組）`criterion` 完全重複**，且 L5 條件不適用 **10 列**之 `applicability` 全誤標 `provisional` | ❌ 狀態漏標＋模板重複（M-1、M-2） |
| 診斷決策表與成長 Schema（`COMP-004`） | 20 合成案例（`SYN-01`–`20`）；JSON 範例 11 頂層欄位可解析；對照既有產品 3 檔 | 20 列 0 空欄、JSON 11 頂層欄位可解析且內部 `evidence_ids` 參考完整、既有 3 檔行為描述吻合；惟僅 6/20 列 `expected_status` 為精確 9 狀態碼、`SYN-12` 置信矛盾、Schema 規則 1 漏防 L1/L2 且缺 L5 合規替代代碼 | ❌ 規則矛盾（M-2、M-3） |
| 總追溯表（`COMP-005`） | 390 列（78×5）；365/20/5；`evidence_refs` 對應 `COMP-003` | 390 列、`concept_ids` 與 `COMP-001` 0 誤差、`evidence_refs` 390×2 前綴吻合；惟 `diagnostic_refs` 漏連 18 個 `SYN` 案例、QA 報告 L18 簡寫狀態值 | ⚠️ 連結偏粗（M-5、m-4） |
| 不排名／無認證／無個資掃描（全 19 檔） | 全程禁止排名、總分、平均級別、百分位、認證、等級減法與學生個資 | 全量正規式＋人工覆核：**0 處違規**（所有關鍵字皆位於禁止條款、反例或流程負荷說明中） | ✅ 完全合規 |

---

## 四、問題清單（Critical / Major / Minor）

### Critical：0 項

未發現捏造概念／來源／證據鏈、未發現蓄意放行 Phase 3 Gate 或提前宣稱 `DONE`、未發現任何違反「不排名／不單一總分／不認證／去識別化」之設計、未發現 `HOLD` 來源或非 `active` 概念混入 `concept_ids`、亦未修改任何 Phase 1、Phase 2 或網站原始檔案。

---

### Major：6 項

#### M-1｜`COMP-002`（390 列）與 `COMP-003`（780 列）高度模板化，且 `COMP-002` 5 項 L5 條件不適用列之 `evidence`/`boundary` 欄位未同步改寫
- **影響檔案**：
  - `research/competency/COMP-002/Competency-Level-Descriptors.csv`
  - `research/competency/COMP-003/Competency-Evidence-Matrix.csv`
- **實測證據**：
  1. `COMP-002/Competency-Level-Descriptors.csv` 390 列中，`support`、`evidence`、`boundary`、`distinguishing_from_previous` 四欄各僅有 **5 個唯一值**（每級 78 列完全相同）；將 `observable_behavior` 中引號插值抽換後，全部 390 列僅由 **6 個固定句型骨架**機械套用 `COMP-001` 的 `label`/`observable_performance` 生成。
  2. 更具體的欄位矛盾在於：5 項 L5 條件不適用能力（`OEW-C-0015／0060／0069／0075／0076`）雖在 `observable_behavior` 改寫為合規替代（規範內流程改進／倡議），但其同列的 `evidence`、`support`、`boundary` 與 `distinguishing_from_previous` **完全未改寫**，仍照抄一般 L5 的「`探究紀錄（問題、方法、資料治理、結果與限制）＋公開分享的資源／指引…`」，與 `COMP-003` 為該 5 項設計的合規替代證據（`流程改進／倡議文件＋規範依據查驗紀錄`）不一致。
  3. `COMP-003/Competency-Evidence-Matrix.csv` 780 列中，`minimum_evidence` 僅 11 唯一、`limitation` 僅 12 唯一；`criterion` 僅 587 唯一，**多達 229 列（36 組）為跨能力完全逐字重複的領域公版**（例如 CD02 全部 9 項在 L3 第二列、L4 第二列完全相同；CD03 全部 9 項在 L3/L4/L5 第二列完全相同；CD05 全部 9 項亦同），單看該列 `criterion` 無法辨識測的是哪一項具體能力。且 21 門 `05-practice-and-assessment.md` 僅萃取 R-10 與 R-14，其餘 19 門既有實踐證據型態皆未併入。
- **肯定與風險**：Muse 已於 `COMP-005/Competency-QA-Report.md` §2 與 D-04 誠實揭露模板化問題，但就 `COMP-002` 步驟 2（為每項能力逐級撰寫）與 `COMP-003` 步驟 1（為每項能力設計對齊規準）而言，尚未達到可供教師或評分者直接使用的具體度，亦使 L5 條件不適用列在 `COMP-002` 內部出現欄位互撞。
- **修正要求**：
  1. 立即修補 `COMP-002` 該 5 項 L5 條件不適用列之 `evidence`、`boundary`、`distinguishing_from_previous` 欄位，使其與 `observable_behavior` 及 `COMP-003` 合規替代證據一致。
  2. 針對 `COMP-003` 229 列完全重複之 `criterion`，至少逐列錨定該能力具體標的（而非僅寫領域產出型態），並從其餘 19 門 `05-practice-and-assessment.md`（優先四門驗證候選學科與 CD03–CD05 語言專精）補入學科專屬證據型態與範例。

#### M-2｜`COMP-003` 漏標 10 列 L5 條件不適用之 `applicability` 狀態，且 `COMP-004` Schema 對 L5 合規替代無合法目標／狀態代碼
- **影響檔案**：
  - `research/competency/COMP-003/Competency-Evidence-Matrix.csv`
  - `research/competency/COMP-004/Growth-Record-Schema.md`（§2.2 L37、§2.3 L47、§4 規則 4 L170）
- **實測證據**：
  1. `COMP-002`（5 列）與 `COMP-005`（5 列）均在狀態／適用性欄將 `OEW-C-0015／0060／0069／0075／0076` 的 L5 明確標為 `conditional-not-applicable-as-innovation`。然而 `COMP-003/Competency-Evidence-Matrix.csv` 對應的 **10 列**（5 項×2 類證據），其 `applicability` 欄全部仍標為 `provisional（未經真人試評驗證）`（致該欄僅有 `provisional 740 / needs-review 40`，**0 列**不適用標記）；僅在第 1 類證據的 `evidence_type` 文字前綴加上 `conditional-not-applicable-as-innovation：`，第 2 類證據（`同儕支持與分享（peer support within compliance）`）更無此標記。
  2. 連鎖斷裂延伸至 `COMP-004/Growth-Record-Schema.md`：§2.2（L37）規定「L5 不適用 5 項不得選 L5，改選合規替代目標」，§4 規則 4（L170）規定「L5 不適用 5 項不得出現 `supported-L5` 或 L5 目標」。但 `Goal.target_level` enum 僅允許 `L1`–`L5`，`CompetencyState.status` enum 亦無合規替代狀態（例如 `L5-compliance-alt` / `supported-L5-compliance-alt`），導致 `COMP-002`／`003` 定義的合規替代路徑在資料結構中**既無法設為目標、也無法記錄達標狀態**。
- **修正要求**：
  1. 將 `COMP-003/Competency-Evidence-Matrix.csv` 該 10 列之 `applicability` 統一改標為 `conditional-not-applicable-as-innovation（合規替代，未經真人試評驗證）`，並清理 `evidence_type` 前綴使證據類型欄語意純粹，確保跨 `COMP-002`/`003`/`005` 機讀一致。
  2. 在 `COMP-004/Growth-Record-Schema.md` 的 `Goal.target_level` 與 `CompetencyState.status`（及 `Competency-Diagnostic-Spec.md` §3）補齊合規替代代碼（如 `L5-compliance-alt` 與 `supported-L5-compliance-alt`），並同步更新 §4 規則 4。

#### M-3｜`COMP-004` 規格、Schema 與決策表內部存在三處規則衝突（AI/self 定級規則降格、`SYN-12` 置信矛盾、決策表未對齊 9 狀態碼）
- **影響檔案**：
  - `research/competency/COMP-004/Growth-Record-Schema.md`（§2.3 L55 vs §4 規則 1 L167）
  - `research/competency/COMP-004/Competency-Diagnostic-Spec.md`（§4.3 L72–73 vs §8 L108）
  - `research/competency/COMP-004/Diagnostic-Decision-Table.csv`（`SYN-01`–`SYN-20`，尤以 `SYN-10`/`11`/`12`/`14`/`20`）
- **實測證據**：
  1. **AI／self 定級驗證規則意外降格**：`COMP-003/Assessment-Rubrics.md` §2（L31–32）、`Evidence-Privacy-Protocol.md` §4（L40）、`COMP-004/Competency-Diagnostic-Spec.md` §2 & §4.3（L74）及 `Growth-Record-Schema.md` §2.3（L55）皆規定「AI 永不最終定級」「無人工複核的 AI 結論不得呈現為正式判讀」「含 AI 時須另有人工判讀才可為 `supported-*`」「self 不單獨定級」。但 `Growth-Record-Schema.md` §4 實作驗證規則 1（L167）卻寫成：「`judge_sources` 僅 `AI` 或僅 `self` 時不得為 `supported-L3` 以上」——變相允許純 `["AI"]` 或純 `["self"]` 通過規則 1 成為 `supported-L1` 或 `supported-L2`，直接與前揭核心防線衝突。
  2. **無 API Key 置信上限自相矛盾**：`Competency-Diagnostic-Spec.md` §4.3（L72–73）明定 `medium` 須「最低組合齊全」，且「僅自評或僅情境題時，置信上限 `low`」。但同文件 §8（L108）寫「無 AI 時假設由規則式缺口比對＋教師自述生成，置信上限 `medium`」；且 `Diagnostic-Decision-Table.csv` 的 **`SYN-12`** 輸入僅為「`自評＋情境題封閉題答案鍵對照＋規則式缺口提示`」（缺 L1 第二類證據「概念說明與反例建構」，既未達最低組合，又屬僅自評＋情境題），預期狀態卻寫 `hypothesis-proposed（置信上限 medium）`，違反 §4.3 L73。
  3. **決策表 `expected_status` 與狀態機脫節**：20 列中僅 **6 列**（`SYN-02/07/13/15/17/18`）使用 Spec §3 定義的 9 種狀態代碼；其餘 14 列混入自由敘述、`teacher_disposition` 值（`SYN-10` `hypothesis rejected`、`SYN-11` `hypothesis modified`）或系統拒答動作（`SYN-20` `拒絕輸出`）；且 `SYN-14`（違規繞過校內通報申請 L5）標為 `not-yet`，與 `COMP-003` §5「`not-yet`＝證據完整但行為未達 criterion」及案例 D「不計分且須修正」語意衝突。
- **修正要求**：
  1. 修正 `Growth-Record-Schema.md` §4 規則 1 為「`judge_sources` 僅 `AI` 或僅 `self` 時不得為任何 `supported-*`（含 L1/L2）」。
  2. 釐清 `Spec §4.3`、`§8` 與 `SYN-12`：規則式無 AI 模式下，**證據最低組合齊全時**置信上限始得為 `medium`；若如 `SYN-12` 僅有自評＋封閉題（缺第二類證據），狀態應為 `insufficient` 或 `hypothesis-proposed` 且置信上限為 `low`。
  3. 清理 `Diagnostic-Decision-Table.csv`：將 `expected_status` 統一收斂為 Spec §3 的合法狀態 enum（或另拆 `expected_disposition` / `notes` 欄），並為 `SYN-14` 區分「違規不適用（`risk-blocked` 或 `not-applicable-violation`）」與一般「證據完整但未達標（`not-yet`）」。

#### M-4｜`COMP-001` 4 項 `needs-review` 能力配接偏離核心構念之鄰近概念並將狀態警告寫入 `observable_performance` 污染下游 60 列；另 `OEW-C-0048` 全 `conditional` 來源未揭露
- **影響檔案**：
  - `research/competency/COMP-001/Competency-Register.csv`、`Teacher-Competency-Framework.md`（§5）
  - `research/competency/COMP-002/Competency-Level-Descriptors.csv`（20 列受污染）
  - `research/competency/COMP-003/Competency-Evidence-Matrix.csv`（40 列受污染）
- **實測證據**：
  1. **偏離核心構念的替代配接**：為滿足「每項能力至少 2 個 active `concept_id`」，4 項核心概念被 INT-007 排除的 `needs-review` 能力中，至少 2 項配接了鄰近但非核心的概念：
     - `OEW-C-0063`（依形成性證據實施差異化與彈性分組）：因核心 `OEW-K-0592`–`0595` 為 `background-only`，遂配接 `OEW-K-0597`（功能需求）、`0598`（個別化教育／支持計畫 IEP）、`0599`（輔助科技），實際屬於特教支持而非彈性分組。
     - `OEW-C-0045`（評估、選擇與改作教材）：因核心 `OEW-K-0428`–`0435` 為 `background-only`，遂配接 `OEW-K-0427`（詞彙覆蓋率）、`0440`（可讀性公式）、`0441`（真實素材難度調整），實為 `OEW-C-0046` 的難度分析概念。
     - 另 INT-007 `OEW-R-13` M3 的 4 個 `background-only` 概念（`OEW-K-0436`–`0439` 三層正確性／查核來源層級／勘誤流程／AI 生成待查草稿）在 `COMP-001` 並無明確承載能力或單列缺口說明。
  2. **中繼警告污染行為正文**：`COMP-001/Competency-Register.csv` 將 `（核心概念 background-only，僅作待驗證設計假設）` 等狀態警告直接寫進 4 項的 `observable_performance` 欄，結果經 `COMP-002`（20 列）與 `COMP-003`（40 列）模板插值後，成為如 `面對給定案例能辨識何處符合／不符合「在計畫中標明…（核心概念 background-only，僅作待驗證設計假設）」` 之異常評量語句。
  3. **`OEW-C-0048` 全 `conditional` 來源未揭露**：獨立追蹤 INT-007 概念→來源邊發現，305 個引用概念中有 21 個僅具 `conditional`（摘錄／二手核對）來源；其中 **`OEW-C-0048`**（以試用證據評估修訂教材並反思偏見：`OEW-K-0451`、`0454`）更是全部 78 項中唯一 **100% 概念僅具 `conditional` 來源**（且僅連至 `OEW-SRC-0249` CC 授權與 `OEW-SRC-0250` 智慧財產局著作權解釋，凸顯模組層級歸屬偏差）之能力，卻標為 `provisional` 且未列入 `COMP-001` §5 證據較薄清單。
- **修正要求**：
  1. 將 `COMP-001` 4 項 `needs-review` 能力之狀態警告移出 `observable_performance`，改放獨立註記欄（如 `status_note`），並重跑 `COMP-002`／`003` 清除受污染的 60 列正文。
  2. 對 `OEW-C-0045`／`0063` 明示所列 `concept_ids` 僅為鄰近背景參考而非核心構念（並補註 `OEW-R-13` M3 正確性查核 4 概念缺口），待上游補證後替換回核心概念 ID。
  3. 將 `OEW-C-0048` 納入 `COMP-001` §5 證據較薄／僅 `conditional` 來源清單，並提醒下游勿誤以該兩筆著作權來源支撐「教材試用評估與偏見反思」之實證主張。

#### M-5｜`COMP-001` Crosswalk 去重理由全為兩句罐頭文、相依無外鍵，且 `COMP-005` 追溯表 `diagnostic_refs` 漏連 18 個具體 `SYN` 案例
- **影響檔案**：
  - `research/competency/COMP-001/Competency-Crosswalk.csv`、`Competency-Register.csv`
  - `research/competency/COMP-005/Competency-Traceability.csv`
- **實測證據**：
  1. `COMP-001` 步驟 5 明定「保留原能力 ID 映射與去重理由」，但 `Competency-Crosswalk.csv` 220 列的 `rationale` 欄實測僅有 **2 句完全相同的罐頭文字**（175 列 `merge-rewrite` 全相同、45 列 `reconcile-merge` 全相同），無法從 Crosswalk 查知為何跨科條目合併至特定 `OEW-C-xxxx`（例如為何 `OEW-R-08:C7` 併入 `OEW-C-0053`、`d01.grammar` 與 `d01.discourse` 同併 `OEW-C-0017`）。
  2. `COMP-001/Competency-Register.csv` 的 `dependencies` 欄 78 列全部填入同一句文字 `見 Teacher-Competency-Framework.md 相依關係節；不作硬性門檻`，無機讀 `competency_id` 外鍵（雖於 `COMP-005` QA Report D-05 承認，但仍影響 Phase 4 課程路徑程式化讀取）。
  3. `COMP-005/Competency-Traceability.csv` 390 列中，`diagnostic_refs` 有 365 列僅填泛稱 `COMP-004:Competency-Diagnostic-Spec.md`，只連結了 `SYN-13`（20 列）與 `SYN-14`（5 列），**漏未連結** `Diagnostic-Decision-Table.csv` 中明確指定該能力 ID 的其餘 18 個案例：`OEW-C-0026`（`SYN-01/03/05/06/10/15/18/20`）、`OEW-C-0044`（`SYN-02/07/08/09/17/19`）、`OEW-C-0052`（`SYN-04/11/16`）與 `OEW-C-0016`（`SYN-12`）。
- **修正要求**：
  1. 補齊 `Competency-Crosswalk.csv` 跨科多對一合併與既有架構歸併之具體去重理由（至少針對 78 項中由多學科合併而成的條目，標明合併維度與切分界線）。
  2. 將 `COMP-001` `dependencies` 改為結構化軟相依 ID 清單（如 `soft:OEW-C-0039;soft:OEW-C-0051` 或空值標 `none`），同時保留「非硬性門檻」語意。
  3. 更新 `COMP-005/Competency-Traceability.csv`，將全部 20 個 `SYN` 案例依所屬能力與等級精準回連至 `diagnostic_refs`（並於 `Diagnostic-Decision-Table.csv` 補 `competency_id` 欄以利機讀 join）。

#### M-6｜Phase 3→Phase 4 閘門放行語句仍缺「僅限非阻斷草案、不得宣稱 `CURR-005` 通過」硬煞車條款，且繼承 INT-002 5 個合成概念造成同列概念冗餘
- **影響檔案**：
  - `research/competency/COMP-005/Master-Teacher-Competency-Framework.md`（§7 L197）、`Competency-QA-Report.md`（L4、L58）、`Execution-Record.md`（L26、L39）
  - `research/competency/COMP-001/Competency-Register.csv`（`OEW-C-0001/0010/0012/0033/0061`）
- **實測證據**：
  1. **閘門煞車語句張力**：`README.md`（L7–10）規定 Phase 4 進入條件為 `Phase 3 gate PASS`，前置未過時僅能完成「盤點或非阻斷草案；不得提前宣稱後續階段驗收」。`COMP-005` 雖誠實判 Phase 3 gate 為 `NEEDS REVIEW`／`FAIL（gate 未 PASS）`，但 §7 L197 與 QA Report L4／L58 僅表述為「Phase 4 僅得在排除範圍內先行規劃，不得宣稱 Phase 3 已驗收」，**未明文加入「Phase 4 產物僅屬非阻斷草案（draft），且在 Phase 2 與 Phase 3 gate 雙雙 PASS 前，`CURR-005` 不得宣稱通過或啟動內容開發正式移交」**（此與 Phase 2 審查 M-7 屬同一系統性語句張力；且工作區 `research/curriculum/` 已開始執行 Phase 4，更須收緊界線）。
  2. **上游 INT-002 合成概念繼承冗餘**：`COMP-001` 引用了 5 個 Phase 2 審查 M-4 揭露之「無主責模組合成概念」（`OEW-K-0040`、`0078`、`0116`、`0263`、`0577`），導致同一能力列中同時出現上位合成概念與其成分概念（如 `OEW-C-0001` 同列 `OEW-K-0001` 資格化、`0003` 主體化與 `0040` 教育三功能；`OEW-C-0012` 同列 `0092` 提取、`0093` 分散、`0094` 交錯與 `0116` 練習安排），待 INT-002／005 修補後須同步檢視去冗。
- **修正要求**：
  1. 於 `COMP-005` 的 `Master-Teacher-Competency-Framework.md` §7、`Competency-QA-Report.md` §5 與 `Execution-Record.md` 明確寫入：「在 Phase 2（INT-007）與 Phase 3（COMP-005）gate 雙雙 PASS 前，Phase 4（CURR）僅得產出非阻斷草案，不得宣稱 `CURR-005` 通過或啟動正式內容開發交接」。
  2. 追蹤 INT-002／INT-005 對 5 個合成概念的修補決議，確認 `OEW-C-0001/0010/0012/0033/0061` 之 `concept_ids` 是否保留上位概念或改依階層關聯引用。

---

### Minor：7 項

1. **m-1｜`COMP-001/Teacher-Competency-Framework.md` 表格與數字小瑕（CD09 誤寫六項、§4 表格多餘空欄、2 處截斷）**
   - §4 衝突表 #9（L184）稱「展開為 CD09 **六項**」，實為 **5 項**（`OEW-C-0056`–`0060`，見 §2 L117）。
   - §4 衝突表 L176–L189 全部 14 列末尾多出一個空欄 `| |`（表頭僅 3 欄），影響 Markdown 表格渲染。
   - §2 表格 `OEW-C-0016`（L51）截斷為 `accen…`、`OEW-C-0049`（L109）截斷為 `僅作待驗證…`（未閉合括號），建議改為完整精簡摘要。
2. **m-2｜`COMP-001/Competency-Register.csv` `OEW-C-0053` 的 `subject_ids` 漏列 `OEW-R-08`**
   - `Competency-Crosswalk.csv` 將 `OEW-R-08:C7`（學習證據判讀）、`OEW-R-10:C6`、`OEW-R-14:C8` 併入 `OEW-C-0053`，但 `Competency-Register.csv` 該列 `subject_ids` 僅填 `OEW-R-10;OEW-R-14`，漏列 `OEW-R-08`（其餘 77 項皆與 Crosswalk 一致）。
3. **m-3｜`OEW-C-0004` 通用能力漏列「線上」情境，且跨文化能力數量敘述跨檔小落差**
   - 通用能力 `OEW-C-0004`（判讀分布、不均機制與證據強度）的 `contexts` 僅列 `學校;補習班;成人教育`，為全部 51 項通用能力中唯一缺少「線上」者（無合理排除理由，並造成 QA Report L19 出現「線上 76/78」）。
   - `COMP-001/Teacher-Competency-Framework.md` §4 #11（L186）列 4 項跨文化／多語跨領域能力（`OEW-C-0003／0024／0033／0037`），而 `COMP-005/Competency-QA-Report.md` §3.2（L31）寫「跨文化僅 `OEW-C-0037` 一項承載 D13 缺口」，建議統一表述分工。
4. **m-4｜`COMP-005/Competency-QA-Report.md` L18 狀態代碼簡寫與實際 CSV 不符**
   - QA 報告 L18 寫 `status：provisional 365／needs-review-blocked 20／conditional-not-applicable 5`，實際 `Competency-Traceability.csv`（與 `COMP-005/Execution-Record.md` L15）之代碼為 `conditional-not-applicable-as-innovation`。
5. **m-5｜`COMP-002`（5 列）與 `COMP-003`（4 列）之 `OEW-C-0022` 出現雙層單引號嵌套**
   - 因 `OEW-C-0022` 原文含 `「會解釋但不會用」`，模板插值後形成 `「判斷測驗主要測到哪種知識，預測並處理「會解釋但不會用」的落差」`，建議內層改為雙引號『會解釋但不會用』。
6. **m-6｜`level` 欄混用全名與短碼，且 `COMP-005` `evidence_refs` 採截斷文字而非獨立主鍵**
   - `COMP-002`/`003`/`005` 的 `level` 欄填中文全稱（`L1 知識理解`），而 `COMP-004` Schema 與 `COMP-005` `evidence_refs` 用短碼 `L1`–`L5`；且 `COMP-005` `evidence_refs`（如 `COMP-003:OEW-C-0001:L1:知識測驗＋案例辨識`）剝除了 `COMP-003` `evidence_type` 括號內英文，無法精確等值 join。建議為 `COMP-003` 補穩定主鍵（如 `OEW-E-0001-L1-1`）並將 `level_code` 與 `level_label` 分欄。
7. **m-7｜`COMP-001/Execution-Record.md` 漏附自身產出檔 SHA-256 指紋**
   - `COMP-002`–`COMP-005` 執行紀錄皆附自身產出檔指紋，唯 `COMP-001/Execution-Record.md` 僅列輸入指紋未列自身 3 份產出指紋（雖已在 `COMP-005` 補齊，建議回補保持 5 份紀錄體例一致）。

---

## 五、建議修補順序（交接給 Muse／能力架構維護者）

1. **第一優先（機讀規則自洽與閘門煞車，建議於 Phase 4 草案擴大引用前完成）**：
   - 修正 **M-2**：`COMP-003` 補標 10 列 L5 條件不適用之 `applicability` ＋ `COMP-004` Schema 補齊 L5 合規替代目標／狀態代碼。
   - 修正 **M-3**：修補 `Growth-Record-Schema.md` §4 規則 1（禁止純 AI／純 self 產出任何 `supported-*`）、修正 `SYN-12` 與 Spec §4.3／§8 置信上限矛盾、規範化決策表 `expected_status` enum。
   - 修正 **M-6**：於 `COMP-005` 交付物明載 Phase 4 在 Phase 2 & 3 gate 雙雙 PASS 前僅限「非阻斷草案、不得宣稱 `CURR-005` 通過」。
2. **第二優先（資料品質、去污染與追溯補強）**：
   - 修正 **M-4**：移出 `COMP-001` 4 項 `needs-review` 正文內狀態警告並重產 `COMP-002`/`003` 60 列；明標 `OEW-C-0045`/`0063` 概念為鄰近背景參考並將 `OEW-C-0048` 列入僅 `conditional` 來源警示清單。
   - 修正 **M-1（立即部分）**：先修補 `COMP-002` 5 項 L5 條件不適用列的 `evidence`/`boundary`/`distinguishing_from_previous` 欄位，再逐步針對 `COMP-003` 229 列重複 `criterion` 錨定能力標的與補萃其餘 19 門 `05-practice-and-assessment.md`。
   - 修正 **M-5**：補齊 `Competency-Crosswalk.csv` 個別合併理由、結構化 `COMP-001` `dependencies` 軟相依 ID、將全部 20 個 `SYN` 案例回連 `COMP-005` `diagnostic_refs`。
3. **第三優先（報表與文件細修）**：同步處理 **m-1 至 m-7**，並重算受影響檔案指紋更新至 `COMP-005/Master-Teacher-Competency-Framework.md` §1 與 `Execution-Record.md` 後請 agy 定點複驗。

---

## 六、審查結論確認

本審查確認 **Phase 3 Gate 維持 `NEEDS REVIEW`（未 PASS）為完全正確且高度誠實之判定**。Muse 在 21 門原能力全量對齊（175/175＋45/45）、零 HOLD 來源隔離、不排名／不認證／去識別化原則落實，以及主動揭露模板化與四場域情境缺口（D-01–D-10）上展現了優良的工程與治理紀律。只要修補上述 6 項 Major 缺陷（尤其 M-2 跨表 L5 狀態斷裂、M-3 `COMP-004` 規則內部衝突與 M-4 警告字串污染），本能力架構套件即可成為嚴謹、機讀自洽的 Phase 3 `v0.2-needs-review` 草案基準，供團隊在 Phase 2 證據回補與後續專家／教師試行前安全推進 Phase 4 非阻斷草案規劃。
