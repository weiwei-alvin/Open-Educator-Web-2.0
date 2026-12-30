# Phase 2 知識整合（INT-001–INT-007）跨 AI 驗收審查報告（Cross-AI Review）

- **審查對象**：Muse 產出之 Phase 2 知識整合成果 `research/integration/INT-001/` 至 `INT-007/`（共 29 檔：14 份 CSV、15 份 Markdown）
- **對照規格**：`research/work-orders-phase234/Open-Educator-Web-Phase-2-3-4-Work-Orders/README.md` 與 `Phase-2-Knowledge-Integration/INT-001`–`INT-007` 工單規格
- **審查者**：agy（唯讀獨立檢核，未修改任何整合成果、Phase 1 檔案或工單）
- **審查日期**：2026-12-12（台灣時間）
- **審查方法**：逐份核對 7 張工單規格與交付物＋Python 腳本全量獨立複算（SHA-256 指紋、UTF-8 編碼、CSV 欄位與唯一性、6,129 條邊外鍵、226 條必要先備 DFS 無環、HOLD 隔離、125 題工單問題對照、21 門 Phase 1 檔案與 locator 抽樣／全量回查、`core-disciplines.json`／`knowledge-graph.json` 核對）

---

## 一、總體判定（Verdict）

- **判定：`Needs-fix`（有條件可用於 Phase 3 非阻斷草案準備；完全同意 Muse 將 Phase 2 Gate 維持為 `NEEDS REVIEW`／未 PASS，不放行 Phase 3 正式移交；須修補下述 7 項 Major 缺陷並複驗）**
- **嚴重度統計**：**Critical 0 項 ｜ Major 7 項 ｜ Minor 7 項**

### 核心評價

本批 Phase 2 交付物在**架構完整性、機讀一致度、ID 治理與閘門誠實度**上表現優秀：
1. **閘門高度誠實，未浮報 PASS**：7 張工單全數誠實標註 `NEEDS REVIEW`，`INT-007` 驗收條件第 4 條明確標示 `FAIL（gate 未 PASS）`，清楚列出 13 列核心阻斷缺口、8 題 `gap-blocking`、25 個 `background-only` 與 181 個 `needs-review` 概念，並提出具體升級條件，未以圖譜結構完整掩蓋證據層缺口。
2. **結構與外鍵驗證零失誤**：獨立複算確認 29 檔必交成果齊全、14 份 CSV 最低必備欄位 100% 滿足；`INT-001` `Input-Manifest.csv`（194 列）與 `INT-007` `Knowledge-Release-Manifest.md`（24 檔）之 SHA-256 指紋與檔案大小 **0 不符**；`Knowledge-Nodes.csv`（1,996 節點）ID 唯一、`Knowledge-Edges.csv`（6,129 邊）**0 無效外鍵、0 重複三元組**、226 條 `required_prerequisite` **DFS 0 循環**；`active` 概念對 `supported_by_source` 之 **HOLD 來源混入為 0 筆**。
3. **跨系統對齊到位**：`INT-006` 精準對齊 `core-disciplines.json`（5 領域、21 學科 0 不符）並主動揭露 `OEW-R-09`–`19` 與網站 `DISC-xx` 編號錯位，以及 `knowledge-graph.json` 63 節點（含 `KN-PEER-FEEDBACK` 主責衝突）無法 1:1 等同正式概念之事實。
4. **原始檔案保護完整**：Phase 1（21×8＝168 檔）與工單均未遭覆寫或修改，全數沿用既定 ID 編碼規則（`OEW-D01`–`D05`、`OEW-R-01`–`21`、`OEW-M-0001`–`0157`、`OEW-K-0001`–`0760`、`OEW-T-0001`–`0760`、`OEW-SRC-0001`–`0393`），無跨工單重新配號。

然而，獨立全量檢核與 Phase 1 實檔比對仍揭露出 **7 項 Major 實質缺陷**，集中於：(1) `INT-007` 邊層級排除狀態未隨終點降級與 `INT-003` `OEW-R-13-Q2` 過度評為 `covered`；(2) `INT-001` 漏檢 490 處裸簡碼 `S0xx` 並連鎖造成 `INT-003` 誤降級 `OEW-R-12`；(3) `INT-001` 跨學科引用 locator 錯位 14 處（含 11 處超出行數上限）；(4) `INT-002` 8 個合成概念引發跨工單所有權錯亂與漏邊；(5) `INT-001` 漏併 2 組重複官方來源及混合驗證等級 canonical 來源升格未明示；(6) `INT-004` 13 列異常英文首選詞（純縮寫／混中文）仍標 `preferred-provisional`；(7) Phase 3 進入條件語句張力與上游已知資料缺陷未回修。

---

## 二、規格合規矩陣（INT-001–INT-007）

| 工單 | 必交檔案 | 最低 CSV 欄位 | ID 規則與不可重配 | 執行紀錄要素 | 自報狀態 | 獨立審查評註 |
|---|---|---|---|---|---|---|
| **INT-001** | 5/5 齊全 | 3 份 CSV 100% 合規 | 合規（`OEW-SRC-0001` 起；原 `source_id` 保留） | 齊全（唯撤回未查建議標 `NOT TESTED`） | `NEEDS REVIEW` | 漏檢 490 處裸簡碼（M-2）、14 處跨引 locator 錯位（M-3）、漏併 2 組重複來源（M-5）、Manifest 漏列晚 3 分鐘之 `OEW-R-12-review-by-agy.md` |
| **INT-002** | 4/4 齊全 | 2 份 CSV 100% 合規 | 合規（`OEW-K-0001`–`0760`） | 齊全 | `NEEDS REVIEW` | 831→760 映射與 HOLD 過濾乾淨；但 8 個合成概念跨工單副作用大（M-4）、報告 `label_en` 空白數多算 1（m-1）、近義表 34 處缺標點（m-5） |
| **INT-003** | 4/4 齊全 | 2 份 CSV 100% 合規 | 合規（沿用前置 ID；未設第 22 學科） | 齊全 | `NEEDS REVIEW` | 125/125 題與 104 列 backlog 完整；但 `OEW-R-13-Q2` 誤判 `covered`（M-1）、因未解析裸簡碼誤降 `OEW-R-12` Q5/Q6（M-2） |
| **INT-004** | 3/3 齊全 | 1 份 CSV 100% 合規 | 合規（`OEW-T-0001`–`0760` 1:1 綁定 `concept_id`） | 齊全（步驟 4 誠實標 `NOT TESTED`） | `NEEDS REVIEW` | 469 別名 0 碰撞、0 HOLD 混入、未冒充官方標準；但 13 列異常英文首選詞誤標 `preferred-provisional`（M-6） |
| **INT-005** | 4/4 齊全 | 2 份 CSV 100% 合規 | 合規（暫用 `OEW-R-xx-Mn`，未搶配 `module_id`） | 齊全 | `NEEDS REVIEW` | 226 條必要先備 DFS 無環、拓撲 `sequence_group` 760/760 零誤差；但 8 列 `owner_subject_id` 錯誤（M-4）、14 模組標題空白（m-4） |
| **INT-006** | 4/4 齊全 | 2 份 CSV 100% 合規 | 合規（`OEW-D01`–`D05`、`OEW-M-0001`–`0157`） | 齊全 | `NEEDS REVIEW` | 5 領域 21 學科與 `core-disciplines.json` 0 不符；但誤報上游亂碼反而在己檔留 `\ufffd`（m-2）、Crosswalk 3 概念重複 `primary-placement`（m-3） |
| **INT-007** | 5/5 齊全 | 2 份 CSV 100% 合規 | 合規（全數沿用前置 ID，無偽節點） | 齊全（驗收條目 4 誠實標 `FAIL`） | `NEEDS REVIEW` | 1,996 節點／6,129 邊結構全通過、3 則教師追溯示範與資料吻合；但邊層級狀態未對終點降級形成排除風險（M-1）、Phase 3 先行界線需收緊（M-7） |

---

## 三、數量、ID 與實檔抽樣獨立驗證摘要

| 檢核項目 | 報告宣稱 | 獨立程式複算結果 | 一致性 |
|---|---|---|---|
| Phase 1 檔案盤點（`Input-Manifest.csv`） | 168 學科檔＋26 審查檔＝194 列；0 缺檔 | 194 列 SHA-256 與位元組 0 不符；惟 `research/reviews/` 實存 **27 檔**（漏列晚 3 分鐘寫入的 `OEW-R-12-review-by-agy.md`） | ⚠️ 部分落差（M-2） |
| 來源總數與去重（`Master-Source-Register.csv`） | 431 筆 → 393 canonical（30 組重複、68 筆） | 431 筆與 21 份 `06-evidence-register.csv` 100% 吻合；393 canonical 正確；但查出 **2 組漏併重複官方來源**（`OEW-SRC-0020`/`0041`；`OEW-SRC-0209`/`0243`） | ⚠️ 2 組漏併（M-5） |
| 引用完整性（未知 ID／未引用／簡碼） | 未知 0、未引用 0、簡碼 `[S001]` 0 | 未知全碼 0、未引用 0；但**裸簡碼 `S0xx` 實存 490 處**（R-12 446 處、R-07 39 處、R-05 4 處、R-04 1 處） | ❌ 簡碼漏檢（M-2） |
| `Claim-Evidence-Audit.csv` locator 全量回查 | 431 列均附內文檔名與行號 | 417 列有效；**7 列共 14 處 locator 錯位**（全為 `OEW-R-12` 跨引 `OEW-R-14` 被剝除目錄前綴，其中 11 處超出行數上限） | ❌ 14 處錯位（M-3） |
| `Concept-Inventory`／`Crosswalk` 計數 | 831 原始項 → 760 概念；`label_en` 空 398；831 行 locator | 831→760、active 554／nr 181／bg 25、831/831 locator 0 錯；惟 `label_en` 空實為 **397**（非 398）；且 6 個「合併群」實為單一項目重歸主責 | ⚠️ 輕微不符（M-4、m-1） |
| 工單核心研究問題（`Coverage-Matrix.csv`） | 21 門共 125 題（60/35/22/8）；backlog 104 列（13/67/24） | 與 `research/work-orders/OEW-R-01`–`21` 逐門核對確為 **125 題**；ID 100% 有效；惟 `OEW-R-13-Q2` 具 4 個 `background-only` 概念且 4/4 `CONDITIONAL` 仍標 `covered` | ⚠️ 規則漏洞（M-1） |
| 術語登錄（`Terminology-Register.csv`） | 760 列、469 異名 0 碰撞、2,409 來源 0 HOLD、5 列 `needs-review-en` | 760 列、469 異名 0 碰撞、2,409 來源 0 HOLD 全吻合；惟另有 **13 列**（8 純縮寫＋5 混中文）誤標 `preferred-provisional` | ⚠️ 品質漏標（M-6） |
| 依賴與拓撲排序（`INT-005`） | 386 邊（226 必要先備無環）、760 概念全定位 | 226 必要先備 DFS 無環、760/760 `sequence_group` 與 `required_predecessors` 0 誤差、0 無效端點；惟 8 列 `owner_subject_id` 誤寫引用學科、14 模組標題空白 | ⚠️ 欄位錯誤（M-4、m-4） |
| 分類體系與 JSON 對齊（`INT-006`） | 5 領域、21 學科、157 模組、760 概念、1,078 Crosswalk | `core-disciplines.json` 21/21 0 不符、`knowledge-graph.json` 63 節點／57 邊吻合；惟誤報上游亂碼（實為 0 亂碼）、3 概念重複 `primary-placement` | ⚠️ 小瑕（m-2、m-3） |
| 知識圖譜與 3 則追溯示範（`INT-007`） | 1,996 節點、6,129 邊、0 無效外鍵、0 重複三元組、0 HOLD 混入 active 概念 | 節點／邊數、外鍵、去重、DFS 無環、`active` 概念 HOLD 0 混入、3 則示範（§5.1–§5.3 節點 ID／狀態／來源數）**全數吻合**；惟 23 條 `covered` `evidenced_by_claim` 指向 `excluded-hold` 主張、4 條 `covered` `addresses_concept` 指向 `background-only` 概念 | ⚠️ 邊層級漏防（M-1） |

---

## 四、問題清單（Critical / Major / Minor）

### Critical：0 項

未發現捏造來源／主張、未發現蓄意放行 Phase 2 Gate、未發現必要先備循環或圖譜無效外鍵、未發現 `active` 概念之 `supported_by_source` 混入 HOLD 來源、亦未修改任何 Phase 1 原始檔案。

---

### Major：7 項

#### M-1｜`INT-007` 邊層級排除狀態未隨終點降級，且 `INT-003` 將含全數 `background-only` 模組之 `OEW-R-13-Q2` 評為 `covered`
- **影響檔案**：
  - `research/integration/INT-007/Knowledge-Edges.csv`
  - `research/integration/INT-003/Coverage-Matrix.csv`、`Coverage-Report.md`
- **實測證據**：
  1. `INT-007/Knowledge-Edges.csv` 中，`evidenced_by_claim` 與 `addresses_concept` 邊的 `status` 欄位直接複製起點 `research_question` 的 `coverage_status`，未對終點節點狀態取交集降級：
     - **23 條** `status=covered` 的 `evidenced_by_claim` 邊指向 `status=excluded-hold` 主張（分布於 15 個 `covered` 題目，例如 `OEW-R-01-Q3` → `INT001-C-0008`/`0009`、`OEW-R-04-Q1` → `INT001-C-0066`/`0069`、`OEW-R-13-Q2` → `INT001-C-0261`/`0273` 等）；另有 **42 條** `status=covered-with-limits` 邊指向 `excluded-hold` 主張。
     - **4 條** `status=covered` 的 `addresses_concept` 邊指向 `status=background-only` 概念（全在 `OEW-R-13-Q2` → `OEW-K-0436`、`OEW-K-0437`、`OEW-K-0438`、`OEW-K-0439`）；另有 **4 條** `status=covered-with-limits` 邊指向 `background-only` 概念（`OEW-R-17-Q2` → `OEW-K-0592`–`0595`）。
  2. `INT-003/Coverage-Matrix.csv` 中，`OEW-R-13-Q2`（內容正確性與難度分級）之 4 筆非 HOLD 主張**全數為 `CONDITIONAL`（摘錄核對，4/4）**，且其涵蓋的 M3（內容正確性查核）4 個概念（`OEW-K-0436`–`0439`）**全數為 `background-only`（0 來源登錄）**、01 本題亦未明示限制字樣；但因腳本未檢核 `background_only == 0` 與非全 `CONDITIONAL`，仍將其標為最高級 `covered（覆蓋）`。同類邊界問題亦見 `OEW-R-19-Q5`（非 HOLD 3 筆全為 `CONDITIONAL`，仍標 `covered`）。
- **風險**：下游 Phase 3 工具或 Agent 若直接依 `Knowledge-Edges.csv` 的 `status=covered` 篩選證據鏈而未二次 join 終點節點，將把已被排除的 `excluded-hold` 主張與 0 來源 `background-only` 概念誤作正式依據，直接削弱 `INT-007`「未驗收研究不得成為正式建議證據」之機讀防線。
- **修正要求**：
  1. `INT-007` 生成 `evidenced_by_claim` 與 `addresses_concept` 邊時，若終點為 `excluded-hold` 或 `background-only`（或 `needs-review`），邊的 `status` 必須同步降級為 `excluded-hold`／`background-only`／`needs-review`（或新增 `edge_usability` 欄），確保單表篩選不漏防。
  2. `INT-003` 覆蓋規則增列「含 `background-only` 概念或非 HOLD 主張全為 `CONDITIONAL` 者，最高僅得為 `covered-with-limits`（含整個子模組無來源者降為 `partial`）」，重新評定 `OEW-R-13-Q2`（至少降為 `covered-with-limits` 或 `partial`）與 `OEW-R-19-Q5`。

#### M-2｜`INT-001` 漏檢 490 處裸簡碼 `S0xx` 並誤報「簡碼引用 0」，連鎖扭曲 `INT-003` 對 `OEW-R-12` 的覆蓋判定
- **影響檔案**：
  - `research/integration/INT-001/Academic-QA-Report.md`（L19、L34、L91）、`Input-Manifest.csv`
  - `research/integration/INT-003/Coverage-Matrix.csv`、`Coverage-Report.md`（L21、L42、L82–84）
- **實測證據**：
  1. `INT-001` 僅掃描方括號樣式 `[S001]`，因此宣稱「簡碼引用 0」並據以判斷跨 AI 審查指出的簡碼問題已修復。獨立正規式掃描（`(?<![A-Za-z0-9\-])S0\d\d(?![A-Za-z0-9])`）證實 Phase 1 Markdown 實存 **490 處裸簡碼**：
     - `OEW-R-12`：**446 處**（`01`: 83、`02`: 118、`03`: 52、`04`: 26、`05`: 57、`07`: 74、`08`: 36），完全符合晚 3 分鐘寫入而未被 `INT-001` 盤點的 `OEW-R-12-review-by-agy.md` 所揭露之事實；
     - `OEW-R-07`：**39 處**（`08`: 38、`07`: 1）；`OEW-R-05`：4 處（`08`）；`OEW-R-04`：1 處（`01:L75`）。
  2. **跨階段連鎖失真**：`OEW-R-12/05-practice-and-assessment.md` 內僅 1 處全碼（`OEW-R-12-S020`），卻有 **57 處裸簡碼涵蓋 18/20 筆來源**（`S001`、`S003`–`S005`、`S007`–`S020`）。`INT-003` 腳本未展開裸簡碼，誤判「R-12 的 05 引用密度低」，導致 `OEW-R-12-Q5`（非 HOLD 5、HOLD 1）與 `OEW-R-12-Q6`（非 HOLD 6、HOLD 2）因 `practice_ref` 空白被錯誤降級為 `partial`；同時 `R-12/01` 各題亦漏計未帶全碼的裸簡碼來源（如 Q2 漏 `S009`/`S015`、Q3 漏 `S006`/`S013`/`S015`）。
  3. `INT-001/Input-Manifest.csv` 僅列 26 份審查檔，漏列 `research/reviews/OEW-R-12-review-by-agy.md`（實存 27 份：agy 20、muse 7）。
- **修正要求**：
  1. `INT-001` 補掃裸簡碼（不含前綴 `OEW-R-xx-` 之 `S\d{3}`）並更正 `Academic-QA-Report.md` 統計，將 `OEW-R-12` 446 處裸簡碼（及 R-07 等 44 處）列為 Major 問題並派交學科維護者修復；同步補登 `OEW-R-12-review-by-agy.md` 至 `Input-Manifest.csv`。
  2. `INT-003` 在 `OEW-R-12` 原檔修正前，應在解析器中相容同目錄裸簡碼（或明確揭露因裸簡碼致 `R-12` 實踐與主張計數失真），重算 `OEW-R-12` Q1–Q6 覆蓋狀態。

#### M-3｜`INT-001` `Claim-Evidence-Audit.csv` 跨學科引用 locator 剝除目錄前綴，造成 14 處錯位（含 11 處超出行數上限）
- **影響檔案**：`research/integration/INT-001/Claim-Evidence-Audit.csv`
- **實測證據**：全量驗證 431 列 `locator` 發現 `OEW-R-14` 的 7 筆主張（`INT001-C-0274`、`0277`、`0278`、`0280`、`0281`、`0282`、`0288`，對應 `OEW-R-14-S001`/`S004`/`S005`/`S007`/`S008`/`S009`/`S015`）共有 **14 處 locator 指向錯誤**：
  - **11 處超出行數上限**：如 `INT001-C-0274`（`OEW-R-14-S001`）列 `01-research-report.md:L138`、`L142`（`OEW-R-14/01` 僅 77 行）與 `02-knowledge-map.md:L141`（僅 51 行）；`INT001-C-0277`/`0282`/`0288` 列 `08-research-gaps.md:L71`（僅 31 行）；`INT001-C-0278`/`0280`/`0281` 列 `01-research-report.md:L86`/`L92`（僅 77 行）與 `02-knowledge-map.md:L136`（僅 51 行）。
  - **3 處行號在範圍內但該行不含對應 `source_id`**：`INT001-C-0274` (`01:L20`)、`INT001-C-0278` (`01:L6`、`01:L20`)。
  - 經回查，上述 **14/14 處全數為 `OEW-R-12/` 檔案中的合法跨學科引用**，因腳本僅寫檔名未附學科目錄前綴而誤歸 `OEW-R-14`。
- **修正要求**：修正 `INT-001` locator 格式，跨學科引用一律顯式加註學科目錄前綴（如 `OEW-R-12/01-research-report.md:L138`），或將本學科 locator 與跨學科引用分欄記錄，確保每筆 locator 皆可機讀定位。

#### M-4｜`INT-002` 8 個「無主責模組合成概念」引發跨工單所有權錯亂、上位—下位斷裂與 `applied_in` 漏邊
- **影響檔案**：
  - `research/integration/INT-002/Concept-Inventory.csv`、`Concept-Crosswalk.csv`、`Deduplication-Report.md`
  - `research/integration/INT-005/Knowledge-Sequence.csv`、`Knowledge-Relations.csv`
  - `research/integration/INT-007/Knowledge-Edges.csv`
- **實測證據**：
  1. `OEW-K-0040`（教育三功能，主責 R-01）、`OEW-K-0078`（自我調節學習，主責 R-02）、`OEW-K-0079`（自我效能，主責 R-02）、`OEW-K-0116`（練習安排，主責 R-03）、`OEW-K-0117`（學習遷移，主責 R-03）、`OEW-K-0263`（跨語實踐，主責 R-07）、`OEW-K-0502`（構念效度威脅，主責 R-14）、`OEW-K-0577`（通用學習設計，主責 R-17）等 8 個概念，其 `owner_subject_id` 在 `Concept-Crosswalk.csv` 中**完全沒有原始項目**，`source_ids` 100% 來自引用學科；其中 6 個（除 `0263`、`0577` 外）甚至只映射了 **1 個**原始項目，卻列入 `Deduplication-Report.md` 的「66 個合併群」。
  2. 多數合成概念與主責學科既有成分概念明顯重疊（如 `OEW-K-0040` vs `OEW-K-0001` 資格化／`0002` 社會化／`0003` 主體化；`OEW-K-0116` vs `OEW-K-0092` 提取／`0093` 分散／`0094` 交錯練習；`OEW-K-0502` vs `OEW-K-0492` 代表不足／`0493` 無關變異），卻未在 `INT-005`／`INT-007` 建立任何上位—下位（broader／part-of）關聯邊，易致知識圖譜呈現重複孤立節點。
  3. **下游連鎖錯誤**：
     - `INT-005/Knowledge-Sequence.csv` 直接將這 8 列的 `owner_subject_id` 填成**引用學科**（如 `OEW-K-0040` 填 `OEW-R-04`、`OEW-K-0078` 填 `OEW-R-15`），與 `INT-002`／`INT-006` 衝突；雖 `INT-006` 已揭露，但 `INT-005` 未修正。
     - `INT-005/Knowledge-Relations.csv` 與 `INT-007/Knowledge-Edges.csv` 中，`OEW-K-0040`、`OEW-K-0079`、`OEW-K-0502` 均**缺少**指向引用學科模組的 `applied_in` 邊（因 `INT-002` Crosswalk 將其 `relation` 標為 `exact-synonym`/`narrower` 而非 `citing-application`），`OEW-K-0263` 亦漏掉對 `OEW-R-17` 模組的 `applied_in` 邊。
- **修正要求**：
  1. 在 `INT-002` 明確區分「多項目合併群（60 群）」與「單項目跨科歸屬／上位合成概念（6–8 項）」，並對與主責成分概念重疊者補建 `INT-005`/`INT-007` 之階層關聯（如 `related_to` 或 `broader_than`）。
  2. 回修 `INT-005/Knowledge-Sequence.csv` 該 8 列之 `owner_subject_id`（對齊 `INT-002` 與 `INT-006` 暫定模組），並補齊 `OEW-K-0040`/`0079`/`0502`/`0263` 對引用模組的 `applied_in` 邊。

#### M-5｜`INT-001` 漏併 2 組明確重複官方來源，且 5 組「混合驗證等級」canonical 來源在 `INT-007` 升格未揭露
- **影響檔案**：
  - `research/integration/INT-001/Master-Source-Register.csv`、`Academic-QA-Report.md`
  - `research/integration/INT-007/Knowledge-Nodes.csv`、`Master-Education-Knowledge-Map.md`、`Knowledge-Release-Manifest.md`
- **實測證據**：
  1. **漏併 2 組相同官方來源**：
     - 教育部（2021）《十二年國民基本教育課程綱要總綱》：`OEW-R-01-S020`、`OEW-R-04-S019`、`OEW-R-11-S015` 合併為 `OEW-SRC-0020`，但同文件的 `OEW-R-02-S021`（《十二年國民基本教育課程綱要總綱（103年11月發布、110年2月修正）》）卻另配 `OEW-SRC-0041`。
     - CAST（2024）*Universal Design for Learning Guidelines 3.0*：`OEW-R-13-S011`、`OEW-R-17-S004` 合併為 `OEW-SRC-0243`，但同文件的 `OEW-R-11-S016`（*Universal Design for Learning Guidelines version 3.0*，`https://udlguidelines.cast.org/`）卻另配 `OEW-SRC-0209`。
  2. **混合驗證等級升格未揭露**：5 組重複來源同時含 `HOLD-待查` 與 `PASS`/`PASS-WITH-SCOPE`（`OEW-SRC-0015`、`OEW-SRC-0096` CEFR、`OEW-SRC-0116`、`OEW-SRC-0130`、`OEW-SRC-0179`）。`INT-007` 將這 5 個 canonical `source` 節點採「最高已核驗等級」升格為 `active`，造成 `excluded-hold` 主張 87 筆對應 `excluded-hold` 來源僅 79 筆（例如 `INT001-C-0273` `excluded-hold` → `OEW-SRC-0096` `active`）。此一差額與「取最寬 vs 取最嚴」聚合規則在 `INT-007` 報告與 Manifest 中完全未說明。
- **修正要求**：
  1. 依「廢止保留映射、不重配其餘 ID」規則，將 `OEW-SRC-0041` 重導至 `OEW-SRC-0020`、`OEW-SRC-0209` 重導至 `OEW-SRC-0243`（或保留別名映射）。
  2. 在 `INT-007/Knowledge-Release-Manifest.md` 明示 canonical 來源狀態聚合規則（並註明 87 筆 `excluded-hold` 主張 vs 79 筆 `excluded-hold` 來源之 8 筆差額來源：5 組跨科混合＋同來源多筆重複），提醒下游判斷主張可用性須以 `claim` 節點狀態為準，不得僅看 `source` 節點為 `active` 即放行二手主張。

#### M-6｜`INT-004` `Terminology-Register.csv` 13 列異常英文首選詞（純縮寫／混中文）仍標 `preferred-provisional`
- **影響檔案**：`research/integration/INT-004/Terminology-Register.csv`、`Execution-Record.md`（L26、L47）
- **實測證據**：`INT-004` 僅將 5 列標為 `needs-review-en`，但全量檢核 `Terminology-Register.csv` 發現另有 **13 列**標為 `preferred-provisional`（依風格指南 §2 定義為「中英首選詞俱備，可撰寫使用」），實際上英文欄存在明顯缺陷：
  - **純縮寫未展開（8 列）**：`OEW-T-0244` (`TBLT`)、`OEW-T-0270` (`ER`)、`OEW-T-0280` (`ICC`)、`OEW-T-0392` (`CIPP`)、`OEW-T-0413` (`PS-I`)、`OEW-T-0561` (`FBI`——風格指南 §4 自己明確禁止只寫 FBI 並指出全稱應為 function-based intervention)、`OEW-T-0585` (`CSP`)、`OEW-T-0733` (`PLC`)。（另有 `OEW-T-0021` `SES` 因 `INT-002` 定義待查而為 `needs-review`，同樣缺英文全稱。）
  - **英文首選詞混入中文說明或頓號清單（5 列）**：`OEW-T-0303`（`scaffolding、direct repair、extended wait-time…等`）、`OEW-T-0380`（`learning progressions，錨點與中間層級`）、`OEW-T-0384`（`alignment index，主題×認知要求`）、`OEW-T-0393`（`change log：改什麼、依據、預期、何時再檢視`）、`OEW-T-0612`（`teacher noticing：注意→詮釋→回應`）。
- **修正要求**：將上述 13 列改標為 `needs-review-en`（或依既有學科原文確有全稱者清理中文附註並填回正確英文首選詞），同步更新 `Terminology-Style-Guide.md` §2 統計與 `Execution-Record.md`。

#### M-7｜Phase 3 進入條件之語句張力與上游已揭露缺陷未回修累積
- **影響檔案**：
  - `research/integration/INT-007/Knowledge-Release-Manifest.md`（L4、L60）、`Execution-Record.md`（L26、L43）
  - `research/integration/INT-005/Knowledge-Sequence.csv`（8 列錯誤 `owner_subject_id`）
- **實測證據**：
  1. `README.md`（L7、L10）與 `INT-007` 規格明定「Phase 3 進入條件：Phase 2 gate PASS；若前置成果缺漏，先完成盤點或非阻斷草案；不得提前宣稱後續階段驗收」。`INT-007` 誠實將 Phase 2 gate 判為 `NEEDS REVIEW`／驗收條件 4 標 `FAIL`，值得肯定；但 Manifest L4／L60 與 Execution-Record L26 卻表述為「圖譜可供 Phase 3 在下列排除範圍內使用」「Phase 3 僅得在排除範圍內先行」，未明確加上 `README.md` 的核心煞車條款——即**在 Phase 2 gate PASS 前，Phase 3 僅能產出「非阻斷草案（draft）」，且 `COMP-005` 不得宣稱通過或移交 Phase 4**。
  2. 上游已知資料缺陷（如 `INT-005` `Knowledge-Sequence.csv` 8 列 `owner_subject_id` 錯誤與 14 個模組標題空白）僅在 `INT-006` 記錄而未回修 `INT-005`，若 Phase 3 任何工單依賴 `INT-005` 原檔將繼承錯誤。
- **修正要求**：
  1. 在 `INT-007/Knowledge-Release-Manifest.md` 與 `Execution-Record.md` 明確寫入：「Phase 2 gate 未 PASS 前，Phase 3 僅得建立非阻斷草案，不得宣稱 `COMP-005` 通過或啟動 Phase 4 正式移交」。
  2. 修補本報告所列上游實質錯誤（M-1 至 M-6）後，依序重跑受影響下游並更新 `Knowledge-Release-Manifest.md` 指紋表，維持全鏈指紋閉環。

---

### Minor：7 項

1. **m-1｜`INT-002` 報告 `label_en` 空白數多算 1（398 vs 實測 397）且總表決策小計缺 8 筆**
   - `INT-002/Deduplication-Report.md`（L32、L213）、`Execution-Record.md`（L36）及 `INT-003/Coverage-Report.md`（L56、L106）均稱 `label_en` 空白為 398，實測 `Concept-Inventory.csv` 空白為 **397**（`INT-004` 實測 397 正確）。
   - `Deduplication-Report.md` 總體結果表（L25–27）列合併涵蓋 137＋近義保留 51＋學科特有 635＝**823**，未於該組明確加上 8 筆 `待查（來源缺）`（雖於 L31 另列「無來源登錄原始項目 8」，但合計易令讀者誤以為少 8 筆）。
2. **m-2｜`INT-006` 誤報上游檔案編碼亂碼，反而在自身兩份 Markdown 留下 `\ufffd` 字元**
   - `INT-006/Taxonomy-Spec.md`（L92–93）與 `Execution-Record.md`（L55）指稱 `INT-003/Coverage-Matrix.csv` R-11 學科名為亂碼「程設計」，以及 `INT-005` `R-18-M1` 含亂碼字元。
   - 全量 UTF-8 位元組檢核證實 `INT-003` 與 `INT-005` 全部檔案均為合法乾淨 UTF-8（R-11 確為「課程設計」、R-18-M1 確為「教學證據與教師覺察」），毫無亂碼（推測為執行時終端機位元組截斷預覽造成誤判）；反倒是 `INT-006` 上述兩份 Markdown 成為整個 `research/integration/` 唯一含 `\ufffd` 替換字元的檔案。建議移除該誤報紀錄。
3. **m-3｜`INT-006` `Taxonomy-Crosswalk.csv` 3 個學科內合併概念重複標記 `primary-placement`**
   - `OEW-K-0060`（動機分診，R-02 M4／M8 → `OEW-M-0012`／`0016`）、`OEW-K-0265`（任務複雜度，R-08 M1／M7 → `OEW-M-0052`／`0058`）、`OEW-K-0275`（體裁，R-08 M4／M5 → `OEW-M-0055`／`0056`）在 `Taxonomy-Crosswalk.csv` 各出現 2 列 `decision=primary-placement` 指向不同模組（使 `primary-placement` 為 755 列而非 752 列），與 `Education-Taxonomy.csv` 唯一主分類模組略有落差；次要項目宜改標 `merged-within-subject-reference`。
4. **m-4｜`INT-005` `Knowledge-Sequence.csv` 14 個模組標題空白與 R-02 前導冒號殘留**
   - `OEW-R-07-M1`–`M7` 與 `OEW-R-12-M1`–`M7` 共 14 個模組之 `module_title` 全為空字串，`OEW-R-02-M1`–`M8` 殘留前導全形冒號「：」（例如 `：發展與個別差異`）。雖 `INT-006` 已於 `Education-Taxonomy.csv` 清理，仍建議同步回填 `INT-005`。
5. **m-5｜`INT-002` `Deduplication-Report.md` 近義保留表 34 處缺標點黏連**
   - L111–L161 表格「理由」欄拼接 `evidence_note` 時漏加句號或分號（例如 L111 `與課堂對話式教學分開模組來源含HOLD 2筆`、L112 `與溝通能力、素養分開定義待查：`），共 34 處；CSV 本身正常，僅為 Markdown 產製腳本字串拼接小瑕。
6. **m-6｜`INT-005` `Dependency-Analysis.md` §7 對 `applied_in` 狀態敘述與實表不符**
   - L98 寫「其中涉及 needs-review／background-only 概念者為 provisional，引用須揭露」，但實測 `Knowledge-Relations.csv` 全數 61 條 `applied_in` 皆為 `active`（0 條 `provisional`），因 `INT-002` 所有合併概念均具定義與非 HOLD 來源。建議改寫為「本版 61 條均屬 active 概念；未來若涉及 needs-review／background-only 概念須降標 provisional」。
7. **m-7｜`INT-001` 撤回查核驗收標記粒度與 `INT-007` `owner_subject_id` 多語意欄位說明**
   - `INT-001/Execution-Record.md` 將「所有納入主張有可核查的證據鏈」標為 `PASS（附條件）`，未比照 `INT-004` 把未執行的「Retraction Watch 撤回查核」獨立列為 `NOT TESTED`；建議補列以提升驗收表一致性。
   - `INT-007/Knowledge-Nodes.csv` 的 `owner_subject_id` 欄依節點類型承載四種不同格式：單一 `OEW-R-xx`、空值（`domain`）、分號多值（共享 `source`，如 `OEW-R-05;OEW-R-07;...`）、以及 `ALL-21`（跨學科 `knowledge_gap`）。建議於 `Master-Education-Knowledge-Map.md` §1 補註欄位語意規則，避免機讀解析程式誤以單一外鍵處理。

---

## 五、建議修補順序（交接給 Muse／整合維護者）

1. **第一優先（排除防線與實質數據修正，建議於 Phase 3 草案使用前完成）**：
   - 修正 **M-1**：`INT-007` 邊層級狀態對終點降級 ＋ `INT-003` 重評 `OEW-R-13-Q2`／`OEW-R-19-Q5`。
   - 修正 **M-2** 與 **M-3**：`INT-001` 補掃 490 處裸簡碼、補登 `OEW-R-12-review-by-agy.md`、修正 14 處跨學科引用 locator；`INT-003` 重算 `OEW-R-12` 實踐與主張覆蓋。
   - 修正 **M-7**：於 `INT-007` Manifest／Execution-Record 明載 Phase 3 在 Phase 2 gate PASS 前僅限「非阻斷草案、不得宣稱 `COMP-005` 通過」。
2. **第二優先（資料治理與下游一致性清理）**：
   - 修正 **M-4**：回修 `INT-005` 8 列 `owner_subject_id` 與補建漏失之 `applied_in` 邊，並釐清 8 個合成概念與主責成分概念的階層連結。
   - 修正 **M-5**：處理 2 組漏併官方來源映射（`OEW-SRC-0041`→`0020`、`OEW-SRC-0209`→`0243`），並補註 87 vs 79 混合 canonical 來源聚合規則。
   - 修正 **M-6**：將 `INT-004` 13 列純縮寫／混中文英文首選詞降為 `needs-review-en` 或清理回填。
3. **第三優先（文件與報表細修）**：同步處理 **m-1 至 m-7**，並重算 `INT-007/Knowledge-Release-Manifest.md` 全套輸入指紋後再請 agy 定點複驗。

---

## 六、審查結論確認

本審查確認 **Phase 2 Gate 維持 `NEEDS REVIEW`（未 PASS）為完全正確且誠實之判定**。Muse 在整合工程、ID 穩定性、跨系統核對與閘門誠信上建立了堅實基礎；只要修補上述 7 項 Major 整合層缺陷（尤其 M-1 邊層級排除防線、M-2 簡碼漏檢連鎖效應與 M-3 locator 錯位），本整合套件即可作為高品質的 Phase 2 `v0.2-needs-review` 基準，供團隊安全進行 Phase 1 缺口回補（8 題 `gap-blocking`、13 列核心阻斷）及 Phase 3 非阻斷草案設計。
