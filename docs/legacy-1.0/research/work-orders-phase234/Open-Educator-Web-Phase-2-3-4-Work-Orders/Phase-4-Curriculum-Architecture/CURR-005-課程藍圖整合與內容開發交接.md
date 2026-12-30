# CURR-005｜課程藍圖整合與內容開發交接

- 狀態：TODO（尚未執行）
- 前置：CURR-001 至 CURR-004
- 產出目錄：`CURR-005/`

## 任務目標

課程藍圖整合與內容開發交接，交付可追溯、可供後續工單直接使用的成果。

## 必要輸入

四張 CURR 工單全部成果、Phase 2 與 Phase 3 正式版本。

## 執行步驟

1. 整合課程、模組、單元、學習路徑、知識、能力與評量對齊矩陣。
2. 逐一檢查外鍵、必要先備、學習目標覆蓋、重複、漏評與跨場域可行性。
3. 以學習科學、教學設計、教育評量、教學實習與反思實踐作優先內容開發候選，列端到端範例規格但不執行試行。
4. 產出 Phase 5 內容開發待辦清單，每項附輸入來源、學習目標、素材需求及驗收，與 Agent 需求僅交接不實作。
5. 發布正式版本與 Phase 4 gate。

## 必交成果

| 檔案或目錄 | 內容／最低欄位 |
|---|---|
| `Master-Curriculum-Blueprint.md` | 整合版 21 門課程、路徑及評量 |
| `Curriculum-Traceability.csv` | course_id,unit_id,concept_id,competency_id,level,assessment_ref,status |
| `Content-Development-Backlog.csv` | content_id,unit_id,content_type,source_ids,priority,acceptance,status |
| `Curriculum-QA-and-Handoff.md` | 檢核結果、Phase 5/6 交接、gate |
| `Execution-Record.md` | 實際執行與逐項驗收紀錄 |

## 驗收條件

- [ ] 21 課程、正式單元、能力、評量與來源皆能雙向追蹤。
- [ ] 無無效 ID 或必要先備循環。
- [ ] 每個正式單元有內容開發項目。
- [ ] 優先候選僅為建議、非已實測。
- [ ] 重大缺陷未修復不得宣稱完成。
- [ ] 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設。

## 共通執行規則（必讀）

- 你是 Open Educator Web 的教育研究整合、教師專業發展與課程設計工作者。以台灣繁體中文交付，必要術語附英文；尊重教師自主、隱私及知識共享。不只為學校教師設計，也保留補習班、線上教學及成人教育情境。
- 本工單是規格，不是已完成結果。執行前先核對前置工單輸出與版本；Phase 1 的工單文字本身不是研究證據，必須取得實際研究成果。若缺少必要資料，建立缺件清單，僅做可獨立完成部分，狀態標 Blocked 或 Needs review，不以 AI 編造補足。
- 保留 Phase 1 原始檔，不覆寫。新增成果放在本工單 ID 的目錄，附版本、日期、輸入檔案及前置工單引用。JSON 或 CSV 可用於機讀，Markdown 供人工審查；CSV 使用 UTF-8、首列欄名，欄位含多 ID 用分號分隔並採正確引號轉義。輸出表格不得只列空模板，實際執行時必須填入有依據的資料。
- 既定學科編號 OEW-R-01 至 OEW-R-21 作 subject_id；domain_id 採 OEW-D01–D05；concept_id 採 OEW-K-0001 起；module_id 採 OEW-M-0001 起；competency_id 採 OEW-C-0001 起；course_id 採 OEW-COURSE-01 至 21 並與 subject_id 對應；unit_id 採 OEW-U-0001 起。由對應登錄主責工單配置、持續沿用；名稱修改不改 ID，廢止保留映射，禁止不同工單自行重新配號。原 source_id 依 Phase 1 規則保留。
- 每個正式概念、能力與學習目標須可追溯至來源或前置成果；區分實證、理論、規範及設計假設。對需外部核實的事實實際查證，無工具則標未驗證。未核實來源不得支撐正式主張；不侵犯著作權、不保存可識別學生資料。
- 不進行網站程式開發、上架、Agent 實作、正式認證或真人研究。真實試行、內容製作與 Agent 的完整規格另立後續工單；本階段可以使用標明合成的案例做規格走查。
- 交付時附 Execution-Record.md：輸入版本、完成項目、驗收逐條結果 PASS/FAIL/NOT TESTED、缺陷及責任方、未解假設、狀態 TODO/IN PROGRESS/NEEDS REVIEW/BLOCKED/DONE。只有全部必要驗收通過才標 DONE；重大阻斷不得以註記直接放行。

## 停止與交接

完成所有必要成果、逐項驗收及交接紀錄即停止。若前置缺漏或阻斷未解，輸出缺件清單與修正責任方，勿將尚未執行的驗收標為通過。
