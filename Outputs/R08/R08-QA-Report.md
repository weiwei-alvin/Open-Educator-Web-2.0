# R08 品質驗收與稽核報告（R08-QA-Report）

- **紀錄者**：agy（Open Educator Web 2.0 課程整合研究員）
- **日期**：2026-12-30
- **重要聲明（嚴格區分四層驗證）**：
  1. **自動化結構與圖論驗證（Automated Structural Verification）**：**12/12 PASS**（已實跑獨立腳本 `verify_phase_d.py` 讀取磁碟全檔檢驗，詳見第二節）。
  2. **一手來源、法規與統計主張複核（Primary-Source & Legal Audit）**：**已完成 R08 範圍內 24 筆一手複核＋15 項法規／官方版本查核＋478 筆 R01–R07 五維重審**（詳見第三節；287 筆過度標記 `Verified` 之來源已誠實降級為 `Partial`）。
  3. **獨立跨 AI／人類複驗（Independent Review per `AGENTS.md`）**：**尚未執行**（做的人不驗自己；本報告提供完整逐項證據與再現腳本，交由外部獨立驗收者與專案負責人覆核）。
  4. **外部領域專家審查與真實課堂試用（External Expert Review & Field Trial）**：**尚未執行**（117 門研究提案為 `Proposed-Needs-Expert-Review`，既有 `MOD-C01` 為 `Developed-Draft-Pilot`，5 門為 `RESEARCH_UNFINALIZED`；**不得宣稱已完成正式學術驗收**）。

---

## 一、交付物完整度清點（原指令＋強制補正 #7 合計 21 份核心檔案）

所有檔案已同步保存並通過 SHA-256 一致性檢核於：
- `/home/antigravity/OEW-R08-Ready/Outputs/R08/`
- `/home/antigravity/weiwei-alvin/Open-Educator-Web-2.0/Outputs/R08/`（Git 分支 `research/r08-dual-track-integration`）

| 階段 | 交付檔名 | 來源要求 | 紀錄筆數／規模 | 狀態 |
| :---: | :--- | :--- | :--- | :---: |
| A | `R08-Sources.csv` | 原指令 | 26 筆 R08 一手來源（`R08-S001`–`R08-S026`，含 `COMP-001`/`002`） | PASS |
| A | `R08-Legal-Verification.csv` | 強制補正 #1, #7 | 15 筆（`TW-L01`–`L12`＋`TW-Q01`–`Q03`） | PASS |
| A | `R08-Evidence-Audit.csv` | 強制補正 #1, #7 | 478 筆（全覆蓋 R01–R07 來源表，統一五維欄位） | PASS |
| B | `R08-Knowledge-Gap-Audit.csv` | 強制補正 #3, #7 | 14 筆知識與粒度缺口（對應 10 門補建課） | PASS |
| B | `R08-Cross-Batch-Resolution.csv` | 強制補正 #4, #5, #7 | 78 筆（8 項架構／循環衝突＋70 條跨批 TBD/待接解析） | PASS |
| B | `R08-PhaseB-Frozen-Requirements.md` | 原指令＋強制補正 #8 | 開啟 `R08-only/` 前凍結之獨立研究基準表 | PASS |
| C | `existing-course-crosswalk.csv` | 原指令 | 198 筆（198 個原 ID 各一筆主處置，零缺漏） | PASS |
| C | `R08-Course-ID-Crosswalk.csv` | 強制補正 #5, #7 | 126 筆（118 現役＋5 `RESEARCH`＋3 `REMOVE` 雙向對照） | PASS |
| C | `course-evidence-matrix.csv` | 原指令 | 118 筆（含逐課官方 78 項能力細碼、五級目標、督導與無 AI 任務） | PASS |
| D | `disciplines.json` | 原指令 | 5 L1 領域、33 L2 學科（12 共同核心 / 21 英語 / 24 華語＋78 項細碼） | PASS |
| D | `modules.json` | 原指令 | 54 個 L3 主題模組（覆蓋全院 118 課，0 孤立＋78 項細碼） | PASS |
| D | `courses.json` | 原指令 | 118 現役課（全映射 `OEW-C-0001`–`0078`）＋5 `RESEARCH`＋3 `REMOVE` | PASS |
| D | `competencies.json` | 原指令 | 官方 `COMP-001`（12 `CD` 領域／78 項）＋`COMP-002` 五級＋6 華語擴充＋舊 `D01`–`D15` 橋接 | PASS |
| D | `prerequisites.json` | 原指令 | 118 課雙軌必要／建議／共修／RPL 抵免規則（0 TBD） | PASS |
| D | `R08-Global-Prerequisite-Graph.json` | 強制補正 #5, #7 | 英軌（81）、華軌（101）、全院聯集（118）完整 DAG 與驗證碼 | PASS |
| D | `learning-pathways.json` | 原指令 | 15 條學習路徑（全數通過先備閉包與去重計時檢核） | PASS |
| D | `references.json` | 原指令 | 504 筆彙整來源（26 一手＋478 稽核）與 15 項法規驗證 | PASS |
| E | `R08-Unresolved-Issues.md` | 強制補正 #7 | R01–R08 全院 P0–P3 專家待審與未解缺口清冊（含 `R08-U01` 狀態更新） | PASS |
| E | `R08-QA-Report.md` | 強制補正 #7 | 本驗收報告（結構驗證 vs 學術驗證嚴格分離） | PASS |
| E | `R08-Report.md` | 原指令 | 結論先行＋逐項回答 `R08.md` 全數必答與強制補正 | PASS |
| E | `R08-Handoff.md` | 原指令 | 交接紀錄、覆蓋率量化統計與精確續接點 | PASS |

---

## 二、自動化結構與圖論驗證實測紀錄（Automated Structural Checks）

- **執行工具**：獨立腳本 `verify_phase_d.py`（直接讀取磁碟上 CSV 與 JSON，並對照官方 `Competency-Register.csv` 78 列原表與三色 DFS 檢核）。
- **執行結果**：**12/12 PASSED，0 FAILED**（執行時間：2026-12-30，COMP-001 補齊重測通過）。

| 檢核項目 | 判定 | 實測證據摘要 |
| :--- | :---: | :--- |
| `V01_Files_And_DualDir_SHA256_Sync` | **PASS** | 全數 21 檔於兩處 `Outputs/R08/` 均存在且 SHA-256 雜湊 100% 一致（0 mismatch）。 |
| `V02_Disciplines_3Layer_Counts` | **PASS** | 去重學科總數 = 33；Layer-1 共同核心 = 12（含升格之 `16`）；英語軌 = 21；華語軌 = 24。 |
| `V03_Courses_And_Crosswalks_Consistency` | **PASS** | 現役課 = 118、`RESEARCH` = 5、`REMOVE` = 3；原目錄 198 個唯一 ID 全數 100% 映射；R02–R07 109 門提案 100% 映射；`course-evidence-matrix.csv` 與 `courses.json` ID 集合完全一致。 |
| `V04_Zero_Orphan_Modules_And_Courses` | **PASS** | L3 模組 = 54，空模組 = 0，覆蓋現役課 = 118/118，0 孤立課程或模組。 |
| `V05_COMP001_78Items_And_COMP002_5Levels_Verified` | **PASS** | 官方 `COMP-001` 78 項（`OEW-C-0001`–`0078`）全數核對無誤且 118 課雙向覆蓋 **78/78**（0 編造碼、0 缺漏、0 無主責課）；12 個 `CD` 領域完備；7 門 Tier-1 微學習全數鎖定 `L1 知識理解`（0 違規）；4 項 `needs-review` 警示傳遞 0 漏標；6 項華語擴充建議另表列管。 |
| `V06_Zero_TBD_Placeholders_In_Prereq_And_DAG` | **PASS** | 全文正規表達式掃描 `prerequisites.json` 與 `R08-Global-Prerequisite-Graph.json`，`\bTBD\b|待接` 命中數 = **0**。 |
| `V07_Independent_DFS_DAG_english_track` | **PASS** | 英語軌 81 節點、101 條必要邊、74 條建議邊；失效 ID = **0**；DFS 必要圖與全圖循環皆 = **0**；拓撲排序長度 = 81（最大深度 4）。 |
| `V07_Independent_DFS_DAG_mandarin_track` | **PASS** | 華語軌 101 節點、146 條必要邊、102 條建議邊；失效 ID = **0**；DFS 必要圖與全圖循環皆 = **0**；拓撲排序長度 = 101（最大深度 6）。 |
| `V07_Independent_DFS_DAG_global_union` | **PASS** | 全院聯集 118 節點、173 條必要邊、120 條建議邊；失效 ID = **0**；DFS 必要與全圖循環皆 = **0**。 |
| `V08_15_Pathways_Closure_And_Deduplicated_Hours` | **PASS** | 15/15 條學習路徑全數通過必要先備閉包檢查（0 違規；PW-15 明確宣告 `entry_rpl_prerequisites`）且逐課加總去重時數與標示值誤差 = **0**。 |
| `V09_MOD_C01_And_Honesty_Guards` | **PASS** | `MOD-C01` 狀態為 `Developed-Draft-Pilot`、顯示碼 `11.2`、M0–M8 完整、案例數據 `24/28`／`32%`／`9/28` 未更動；7 門 Tier-1 微學習 `claims_classroom_transfer=false` 違規 = **0**；IGTP 選用數 = 15/118（非強制全套）。 |
| `V10_References_Registry_And_Evidence_Traceability` | **PASS** | 26 筆 R08 一手來源（含 `R08-S025`/`S026`）＋478 筆 R01–R07 稽核紀錄＋15 筆法規查核；全院 118 門課引用之所有 `evidence_source_ids` 可 100% 回查（0 斷鏈）。 |

> **嚴正警示**：以上 12 項 PASS 僅證明資料結構、圖論邏輯與跨表參照一致性，**絕不等同於「課程內容、78 項映射或教學順序已經過外部領域專家或實證驗證」**（且 `COMP-001` 本身仍屬 `v0.2-needs-review`）。

---

## 三、強制整合補正（#1–#8）與 `Tools/Acceptance.md` 逐項驗收矩陣

| 檢核依據 | 條目要求 | 狀態 | 具體證據與尚未完成之邊界 |
| :--- | :--- | :---: | :--- |
| **強制補正 #0** | 先讀 `Review/R01-Reviewed/` 5 檔與 `Outputs/R01` 比對並保留修訂軌跡 | **PASS** | 已完成 5 檔逐字比對（4 檔異動、1 檔一致），記錄於 `R08-Report.md` 第一節與 `R08-Evidence-Audit.csv`。 |
| **強制補正 #1** | 統一五維來源查核；網址有效≠主張成立；優先核對 `TW-L04`、TBCL、TOCFL、效果量與已／未施行法規 | **PASS（R08 查核完成；287 筆待全文）** | `R08-Evidence-Audit.csv` 全覆蓋 478 筆（287 筆自 `Verified` 降級為 `Partial`）；`R08-Legal-Verification.csv` 一手核實 `TW-L04`（116-01-01 施行）、`TW-L05`（更正 PCode 為 `H0080097`）、`TW-L08`（114 修法未施行）、`TBCL 2026`（13,290 詞）、`TOCFL 2027`、`MOE 116 新制`（解決 `R06-U06`）。付費牆全文尚待後續補查。 |
| **強制補正 #2** | IGTP 為選用非強制每課四機制；區分知識／模擬／真實遷移；重核 `R01-S064` 完整報告與統計結論 | **PASS** | 已核實 `R01-S064`（Garet 2016 `ED569154`/`ED569156`：含 80h 暑訓＋13h PLC 與 3 次錄影教練，非純講授，州考呈顯著負向 -2 百分位點）；IGTP 僅於 15/118 課選用；建立 Tier 1–4 實作與督導分級。 |
| **強制補正 #3** | 重審教育學、哲學、心理學、學習科學、英漢語言學、研究方法；補查教育史社公平與社會文化；保留三層研究方法、英語語言學粒度、漢語基礎與華語獨立口說 | **PASS（設計與一手文獻補齊；待專家審查）** | `R08-Knowledge-Gap-Audit.csv` 識別 14 項缺口並補建 10 門課：`01-01`、`03-04`、`04-03`、`05-02`/`05-05`、`08-09`、`19-03`/`19-04`、`C01-02`、`C06-02`。 |
| **強制補正 #4** | 裁定 16 班級經營共用；重算共同核心與兩軌；三層分層；統一實習驗收；區分教師語言門檻與課室話語；對照既有 M0–M8 | **PASS（結構與 repo 實檔核對完成；M0–M8 待專家審查）** | `16` 正式升格共同核心（12 共同 / 21 英語 / 24 華語 / 33 全院）；`09-01` 與 `09-02..04` 明確切分；已實讀 repo `content/courses/backward-design.json` 與 `teaching-present-perfect.json`（`R08-S024`）並完整對照。 |
| **強制補正 #5** | 解析全部跨批 TBD／待接；建立全院 DAG、路徑先備閉包與抵免判準；統一 schema、保留原 ID、查孤立與循環 | **PASS** | `R08-Cross-Batch-Resolution.csv` 解析 78 項（含 3 組雙向循環）；0 TBD、0 循環、0 孤立、15 路徑 100% 閉包、每課皆附 RPL 判準與硬閘門不可抵免紅線。 |
| **強制補正 #6** | 78 項原表取得前不編造、取得後逐課映射並保留上游暫定狀態；198 與 109 雙向逐門實核不預設目標數；保留三層選擇 | **PASS（已補齊官方 78 項映射，保留 `COMP-001` NEEDS REVIEW 標記）** | 專案負責人補供正式 `COMP-001`/`COMP-002` 後完成 78/78 核實映射（0 編造、完整傳遞 4 項 `needs-review` 與 6 項華語擴充建議）；實際核算為 **118 門現役＋5 `RESEARCH`＋3 `REMOVE`**；三層分布：專業基礎 19、專業實踐 71、進階專精 24、整合實作 4。 |
| **強制補正 #7** | 額外交付 8 份指定檔案並保留原指令全部交付物；不得以結構測試代替學術驗證 | **PASS** | 全部 21 份檔案交付完畢並於本報告明示結構測試與學術驗證之界線。 |
| **強制補正 #8** | 依階段 A→B→C→D→E 嚴格順序執行與保存；未完成不宣稱正式驗收 | **PASS** | 嚴格於階段 B 凍結基準後才開啟 `R08-only/`；各階段均實時落盤；明示本交付尚未經外部專家與真人課堂正式驗收。 |
| **Acceptance #1** | R01 有官方規範、學程、研究證據與轉用限制，區分開課事實及教學成效 | **PARTIAL（R01-Reviewed＋R08 補強）** | 經 `R01-Reviewed` 與 R08 複核 `R01-S059`/`S060`/`S061`/`S064` 後已嚴格區分開課事實與實證成效；惟 R01 內仍有 16 筆 `Title-only` 與 18 筆待全文統計核對之來源。 |
| **Acceptance #2** | R02–R07 合計覆蓋 4+6+5+6+6+6=33 科，未查與部分查證另列 | **PASS** | 33 科全數覆蓋並納入 `disciplines.json`；未查與部分查證逐筆列於 `R08-Evidence-Audit.csv` 與 `R08-Unresolved-Issues.md`。 |
| **Acceptance #3** | R08 原 ID 198 個各有一主處置；新增不計入原分母；RESEARCH 不算已定案 | **PASS** | `existing-course-crosswalk.csv` 恰為 198 筆；15 門 `ADD` 另計於 `R08-Course-ID-Crosswalk.csv`；5 門 `RESEARCH` 隔離不計入 118。 |
| **Acceptance #4** | 分開列出新舊數量、去重邏輯、共同核心雙軌路徑與跨科銜接 | **PASS** | 完整呈現於 `R08-Report.md` 第四、五、七節及 `R08-Cross-Batch-Resolution.csv`。 |
| **Acceptance #5** | 兩軌各自檢查先備循環、失效 ID、抵免機制、15 條路徑及不重複計時 | **PASS** | 英軌（81 節點）與華軌（101 節點）各自獨立通過 Kahn 與 DFS 檢驗，0 循環、0 失效 ID，15 路徑去重計時與閉包全過。 |
| **Acceptance #6** | 每門課可回查主張、來源、教師能力、評量作品與實作條件；78 項依官方原表核實映射 | **PASS** | `courses.json`、`competencies.json` 與 `course-evidence-matrix.csv` 118/118 課全欄位完備、來源 ID 0 斷鏈、官方 78 項 `OEW-C-0001`–`0078` 雙向映射 78/78 核實（保留上游 `NEEDS REVIEW` 標示）。 |
| **Acceptance #7** | 確認來源節次及官方版本，列專家待審項，保留反證與未解決缺口 | **PARTIAL（關鍵法規與官方版本已一手核實；付費牆文獻與專家審查待續）** | 15 項台灣法規與官方測驗版本＋`COMP-001`/`002` 原表已一手確認；每課與每來源保留反證；專家待審項與未解缺口完整列於 `R08-Unresolved-Issues.md`。 |

---

## 四、誠實邊界聲明（What Is NOT Verified Yet）

1. **尚未經外部人類領域專家審查**：117 門規劃課程與 1 門已開發草稿（`MOD-C01`）之教學適切性、台灣補教實務可行性及評量規準信效度，均須經外部專家評議。
2. **尚未經獨立第二 AI／人類複核（依 `AGENTS.md`）**：本批次所有檔案由 `agy` 產出與自測，須由未參與建置之獨立驗收者（如人類專案負責人或另一 AI 審查員）執行獨立驗收。
3. **287 筆降級為 `Partial` 之跨批文獻尚未逐篇取得付費牆全文 PDF**：已誠實標記存取深度與主張限制，於各課程實際教材撰寫前須補齊全文驗證。
4. **未經真人教師試用與課室證據回收**：所有學習時數與路徑體驗均屬研究估算，須於實際試點後依真實教師數據迭代修正。
