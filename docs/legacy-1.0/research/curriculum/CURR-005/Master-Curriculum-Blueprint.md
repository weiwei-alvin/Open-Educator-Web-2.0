# Master Curriculum Blueprint（課程藍圖整合版）

- 版本：**v0.2-needs-review**（2026-12-12，Asia/Taipei）；工單 CURR-005（Phase 4 最終整合與內容開發交接）
- 狀態：**NEEDS REVIEW — Phase 4 gate 未 PASS（判定與理由見 `Curriculum-QA-and-Handoff.md`）。** 本藍圖整合 CURR-001～004 的結構成果。**Phase 4 硬煞車（同步 COMP-005 v0.2）**：在 Phase 2（INT-007）、Phase 3（COMP-005）與 Phase 4（CURR-005）gate 通過前，Phase 4 交付物屬非阻斷草案（draft-only），不得啟動 Phase 5 正式內容開發交接或全站量產；至多經創作者明示核准後，僅限 P0（OEW-COURSE-11）進行非阻斷規格試行草案。 不得宣稱 Phase 2／3／4 已驗收、課程已核准上架、具官方認證／學分效力，或內容已經專家審查／真人試行驗證。
- 輸入（sha256 前 12 碼）：上游 INT／COMP 為 v0.2-needs-review；CURR-001 `Course-Catalog.csv` `8fe5ec229988`、`Teacher-Education-Curriculum-Blueprint.md` `3ce85cb301f8`；CURR-002 `Unit-Catalog.csv` `d5429d0d49f2`、`Unit-Design-Standard.md` `ba88304136c7`；CURR-003 `Learning-Path-Catalog.csv` `a6eb6a2e4481`、`Learning-Path-Specifications.md` `2dff8eb0faee`；CURR-004 `Course-Assessment-Blueprint.csv` `41989711d299`、`Practice-Task-Specifications.md` `6cc5cf57b391`、`Completion-and-Portfolio-Policy.md` `c5651180642d`；COMP-005 `Master-Teacher-Competency-Framework.md` `646a00835d3e`、`Competency-QA-Report.md` `c68da21d1b8d`；INT-007 `Knowledge-Nodes.csv` `5f44bae32859`、`Knowledge-Edges.csv` `1183ebdf8867`、`Knowledge-Release-Manifest.md` `9598dcffee47`。前置狀態全數 NEEDS REVIEW；原始檔未覆寫、網站未修改、未新增概念／能力、未重編既有 ID（本工單僅新配 backlog 的 `content_id` OEW-CONT-0001 起）。

## 1. 整合總覽（程式化實測，非沿用自報）

| 層 | 數量 | 來源 | 狀態 |
|---|---:|---|---|
| 領域 domain（OEW-D01–D05） | 5 | CURR-001／INT-007 | provisional |
| 課程 course（OEW-COURSE-01–21，與 subject OEW-R-01–21 一一對應） | 21 | CURR-001 | provisional-needs-review 14／exclusions-apply 7（含 COURSE-16） |
| 模組 module（OEW-M-0001–0157） | 157 | INT-007→CURR-001 | 每門 6–8 個，全數歸屬無重複 |
| 單元 unit（OEW-U-0001–0157，一模組一單元） | 157（正式先行 151＋blocked 6） | CURR-002 | 規格模板生成，未經專家逐單元審查 |
| active 概念 concept（OEW-K）入正式單元 | 554（各恰一次） | INT-007→CURR-002 | 排除概念 206 個（97 單元）逐列隔離 |
| 能力 competency（OEW-C） | provisional 74 入課程／單元；needs-review 4 排除 | COMP-005→CURR-001／002 | 4 項不得作正式主張（§5） |
| 學習路徑 path（OEW-PATH-01–06） | 6 | CURR-003 | 必備合計 170 單元次、推薦 89 單元次 |
| 評量列 assessment | 480 | CURR-004 | 151×3＋blocked 走查 6＋結業 21 |
| 暫定總時數 | 總規劃 496 小時（29,760 分鐘）；**現行可修習 487.25 小時（29,235 分鐘）**，blocked 規劃值 525 分鐘（8.75 小時）不計入可修習宣稱 | CURR-001／002 | 設計假設 ±30%，非學分／認證時數 |

雙向追溯：`Curriculum-Traceability.csv`（760 列＝554 active 概念列＋206 排除概念列［blocked 單元 23＋非 blocked 單元 183］，760/760 概念全量；欄位 course_id, unit_id, concept_id, competency_id, level, assessment_ref, status，另加 module_id, source_refs）。assessment_ref 以 CURR-004 穩定主鍵 `assessment_id`（OEW-A-0001–0480）精確 join；排除概念列 assessment_ref=`none-excluded`、status=`excluded-needs-review-do-not-produce`／`excluded-background-only-do-not-produce`（blocked 23 列為 `blocked-needs-review-excluded-do-not-produce` 並指向合成走查列）。由任一 course／unit／concept／competency／assessment_id 皆可反查；排除能力（4 項、5 列）保留於 CURR-001 `Course-Competency-Matrix.csv` 的 excluded 列，不在本表偽裝為正式對應。

## 2. 修習原則（繼承 CURR-001／003，設計假設未實測）

- **不強制全修 21 門。** 三型：共同核心 12 門（02、03、04、11、12、13、14、15、16、17、18、20）、語言專精核心 6 門（05–10，僅語言教師）、選修 3 門（01 基礎素養、19 進階探究、21 職涯福祉）。
- **先備為建議序列、非硬門檻**：課程層 22 條建議先備邊、單元層必要先備 226 邊＋建議先備 37 邊（皆無循環、端點有效）；可由診斷證據豁免或改序，教師逐項確認／拒絕診斷假設。provisional 關係不得硬化為門檻。
- **目標等級**：課程出口 L2（引導式應用）為設計目標（COURSE-01 為 L1）；L3 須真實場域證據與複核，修畢不自動等同 L3，更不等同任何外部級別。不排名、不總分、不認證。
- **共享能力證據只計一次**：74 項 provisional 能力以 94 列 core 對應 21 門（含跨門共享）；相同能力可經不同途徑發展（口徑並陳：6 路徑必備單元母集內 5 項跨 ≥2 課程；全站矩陣 94 core 列母集內 19 項、Unit-Catalog 母集內 14 項、6 路徑目標能力母集內跨 ≥2 路徑 25 項，見 CURR-003 §6）。
- **場域**：學校、補習班、線上（一對一／小班）、成人教育皆保留調適；證據去識別、不保存可識別學生資料。

## 3. 21 門課程整合表

就緒度定義（本工單整合判定，非核准、非撰寫放行）：**先行**＝無 blocked 單元、無排除能力；**先行（核心缺口）**＝無 blocked 單元，但有排除能力／gap-blocking，相關主張不得撰寫為正式內容；**部分先行**＝含 blocked 單元，課程不得宣稱全課程完成／涵蓋。全部課程仍為 NEEDS REVIEW、規格未經專家審查；就緒度不解除上文 Phase 4 硬煞車（draft-only），backlog status 以 `draft-pilot-candidate-pending-gate`（P0 32 項）／`hold-scaling-pending-gate`（P1–P4 572 項）／`blocked-excluded-do-not-produce`（6 項）機讀標示，不使用「就緒可撰寫」類狀態。

| course_id | 課程（subject） | 領域 | 型態 | 單元（blocked） | 暫定時數 | 排除能力 | 就緒度 |
|---|---|---|---|---:|---:|---|---|
| OEW-COURSE-01 | 教育學基礎（OEW-R-01） | OEW-D01 教育基礎 | 選修・基礎素養 | 8（0） | 24 | — | 先行 |
| OEW-COURSE-02 | 教育心理學（OEW-R-02） | OEW-D01 | 共同核心 | 8（0） | 26 | — | 先行 |
| OEW-COURSE-03 | 學習科學（OEW-R-03） | OEW-D01 | 共同核心 | 7（0） | 24 | — | 先行 |
| OEW-COURSE-04 | 教育哲學與倫理（OEW-R-04） | OEW-D01 | 共同核心 | 7（0） | 22 | — | 先行 |
| OEW-COURSE-05 | 英語語言學（OEW-R-05） | OEW-D02 語言教育專精 | 語言專精核心 | 8（0） | 26 | —（gap-blocking Q2/Q4/Q6） | 先行（核心缺口） |
| OEW-COURSE-06 | 第二語言習得（OEW-R-06） | OEW-D02 | 語言專精核心 | 6（0） | 22 | OEW-C-0023 | 先行（核心缺口） |
| OEW-COURSE-07 | 語言教學法（OEW-R-07） | OEW-D02 | 語言專精核心 | 7（0） | 32 | — | 先行 |
| OEW-COURSE-08 | 英語學科教學專業（OEW-R-08） | OEW-D02 | 語言專精核心 | 8（0） | 26 | — | 先行 |
| OEW-COURSE-09 | 教師語言能力與課堂語言（OEW-R-09） | OEW-D02 | 語言專精核心 | 7（0） | 20 | — | 先行 |
| OEW-COURSE-10 | 語言測驗與評量（OEW-R-10） | OEW-D02 | 語言專精核心 | 8（1） | 26 | OEW-C-0049 | 部分先行 |
| OEW-COURSE-11 | 課程設計（OEW-R-11） | OEW-D03 課程與教學 | 共同核心 | 8（0） | 26 | — | 先行（Reference Implementation，§6） |
| OEW-COURSE-12 | 教學設計（OEW-R-12） | OEW-D03 | 共同核心 | 7（0） | 24 | — | 先行 |
| OEW-COURSE-13 | 教材設計與資源發展（OEW-R-13） | OEW-D03 | 共同核心 | 8（3） | 24 | OEW-C-0045 | 部分先行 |
| OEW-COURSE-14 | 教育評量（OEW-R-14） | OEW-D03 | 共同核心 | 8（0） | 18 | OEW-C-0049 | 先行（核心缺口） |
| OEW-COURSE-15 | 數位教育與人工智慧（OEW-R-15） | OEW-D03 | 共同核心（進階選修延伸） | 8（0） | 20 | — | 先行 |
| OEW-COURSE-16 | 班級經營與課室互動（OEW-R-16） | OEW-D04 課室與教育實踐 | 共同核心 | 7（1） | 22 | — | 部分先行 |
| OEW-COURSE-17 | 差異化與融合教育（OEW-R-17） | OEW-D04 | 共同核心 | 7（1） | 22 | OEW-C-0063 | 部分先行 |
| OEW-COURSE-18 | 教學實習與反思實踐（OEW-R-18） | OEW-D04 | 共同核心・實踐型 | 8（0） | 26 | — | 先行 |
| OEW-COURSE-19 | 教育研究方法（OEW-R-19） | OEW-D05 教師專業與教育治理 | 選修・進階 | 8（0） | 26 | — | 先行 |
| OEW-COURSE-20 | 教育政策、法規與學生權益（OEW-R-20） | OEW-D05 | 共同核心 | 8（0） | 22 | — | 先行 |
| OEW-COURSE-21 | 教師專業關係、職涯與福祉（OEW-R-21） | OEW-D05 | 選修 | 6（0） | 18 | — | 先行 |

逐門定位／受眾／入門／模組清單／預期能力／範圍分工以 CURR-001 藍圖 §3 為準；逐單元規格以 CURR-002 `Unit-Specifications/OEW-U-0001.md`–`OEW-U-0157.md`（Backward Design Stage 1 目標→Stage 2 證據→Stage 3 活動）為準。本藍圖不複製其全文，避免雙份維護漂移；引用時帶 ID 與 v0.2-needs-review 版本。

**Blocked 單元（6，概念全數非 active，僅保留骨架）**：OEW-U-0067 語言能力與構念（COURSE-10）、OEW-U-0090 需求與適配判斷／OEW-U-0091 教材評估與分析／OEW-U-0092 內容正確性查核（COURSE-13）、OEW-U-0120 以證據反思與調整（COURSE-16）、OEW-U-0124 差異化教學：依證據持續調整（COURSE-17）。其必要先備下游（COURSE-10 整門結業、OEW-U-0093／0095／0097、OEW-U-0126 等）依 CURR-003 排除於正式路徑，替代路線明示不等值。

## 4. 六條學習路徑（CURR-003）

| path_id | 受眾 | 必備單元 | 必備時數（暫定） | 主模式（教師自選、可換） |
|---|---|---:|---:|---|
| OEW-PATH-01 | 初任教師（含補習班、線上與成人教育新手） | 29 | 約 93.8 小時 | structured 結構化 |
| OEW-PATH-02 | 英語教師（學校、補習班、線上一對一與成人英語） | 28 | 約 95.2 小時 | competency-based 能力本位 |
| OEW-PATH-03 | 課程設計者（含教材與教學設計工作者） | 30 | 約 93.5 小時 | project-based 專案式 |
| OEW-PATH-04 | 教育研究者（含行動研究與教學探究者） | 30 | 約 93.5 小時 | self-directed inquiry 自主探究 |
| OEW-PATH-05 | 數位教育工作者（含線上教師、AI 應用與混成學習設計者） | 27 | 約 80.2 小時 | just-in-time 即時需求 |
| OEW-PATH-06 | 資深教師（含導師、教研領導與專業社群帶領者） | 26 | 約 83.8 小時 | collaborative 協作式 |

六種模式（structured／competency-based／just-in-time／project-based／self-directed inquiry／collaborative）共用同一套單元，不重製教材；11 條全域分支（證據豁免、缺先備補強、blocked 暫停、needs-review 阻斷、教師拒絕假設、無 AI、退出／重入等）與 18 個明示合成驗證案例見 CURR-003。必備＋推薦清單先備閉包、無 blocked、無懸空 ID（本工單重跑驗證，見 QA 文件）。路徑負荷（必備約 80–95 小時）未經教師試用，屬設計假設。

## 5. 評量與完成體系（CURR-004）

- 480 列藍圖（穩定主鍵 `assessment_id` OEW-A-0001–0480）：151 非 blocked 單元各 3 列（形成性檢核：兩案例情境判斷／表現任務／實踐＋反思）＋6 blocked 合成走查列（不計完成）＋21 課程結業表現任務列。evidence_ref 以 COMP-003 v0.2 `evidence_id`（OEW-E-xxxx-Lx-n）精確 join（474/480 列；6 blocked 走查列無正式證據、刻意不掛 evidence_id）；OEW-C-0048 引用列逐列標 conditional 來源限制。
- 誠實 gate：不以看完文章／時數代表能力；無真實實作不得冒稱實踐完成（合成證據明示 `synthetic`、主張限縮）；COURSE-10／13／16／17 僅部分完成；知識測驗分數不得單獨成立能力主張；AI 不定級、self 不單獨定級；完成紀錄不得作認證／排名／績效用途。
- 作品集：匿名化＋同儕／人工回饋＋低資源替代；跨課程證據重用須核對情境／支援／時效／規準版本且只計一次；補強與申覆流程見 CURR-004 Policy。
- 未驗證：真人試評效度／信度、判讀一致性與負荷全數 NOT TESTED。

## 6. 優先內容開發候選與端到端範例（建議，非已實測）

依工單步驟 3 與既定 Reference Implementation 原則（Backward Design 課程先行驗證整體架構，hold-scaling：試行核准前不量產其餘學科）：

1. **P0 Reference Implementation：OEW-COURSE-11 課程設計**（8 單元，OEW-U-0075–0082），與既有 MOD-C01 Backward Design for Language Teachers 對接為入門／pilot 單元。端到端範例規格（不執行試行）：診斷入口（目標—證據—活動對齊短板）→ 單元正文（Stage 1–3）→ 兩案例形成性檢核 → 表現任務（逆向設計一份真實單元並修訂對照）→ 實踐＋反思（真實實施或明示合成）→ 作品集條目與證據主張限縮 → 無 AI／低頻寬等值路徑。此範例僅為規格走查，未經真人試行，不得宣稱有效。
2. **P1 優先候選**（工單指定四領域）：OEW-COURSE-03 學習科學、OEW-COURSE-12 教學設計、OEW-COURSE-14 教育評量（OEW-C-0049 排除範圍內）、OEW-COURSE-18 教學實習與反思實踐。P0／P1 單元規格（38 單元）已逐單元錨定概念並參照 04-learning-path 與 COMP-003 v0.2 §9 之 05 專項；P2–P4 明示為模板草案待專家改寫。
   - **P1 端到端範例摘要（OEW-COURSE-12 教學設計，規格走查、未試行）**：診斷入口（目標—活動—證據對齊短板）→ 單元正文（OEW-U-0083 任務分析→0084 可觀察目標→0085 模式選用→0086 活動順序→0087 示範鷹架漸隱→0088 引導練習遷移→0089 形成性檢核迭代，Stage 1–3）→ 兩案例形成性檢核（assessment_id 逐列）→ 表現任務（將一項課程目標轉為教學活動序列，參照 OEW-R-12 05 專項）→ 實踐＋反思（真實實施或明示合成）→ 作品集條目與主張限縮 → 無 AI／低頻寬等值路徑。此範例僅為規格走查，未經真人試行，不得宣稱有效；且受硬煞車約束，gate 通過前不啟動正式撰寫。
3. 其後波次與逐課順序見 `Curriculum-QA-and-Handoff.md` §4 與 `Content-Development-Backlog.csv` 的 priority 欄（P0 32 項／P1 120 項／P2 192 項／P3 172 項／P4 88 項／blocked 6 項，合計 610 項）。

## 7. 排除範圍（繼承，內容開發全程適用）

1. INT-007 六項：background-only 概念 25、needs-review 概念 181、HOLD 主張 87（conditional 62 核心數字未全文複核不得正式引用）、gap-blocking 8 題（R-05 Q2/Q4/Q6、R-06 Q1/Q2、R-13 Q1/Q4/Q5）與 partial 20 題未覆蓋部分、provisional 關係 107 條不得作硬門檻、英文術語待確認 397 不得自創對譯。
2. COMP-005：4 項 needs-review 能力 OEW-C-0023（調整輸入輸出互動，COURSE-06）、OEW-C-0045（評估選擇改作教材，COURSE-13）、OEW-C-0049（界定評量構念，COURSE-10／14）、OEW-C-0063（差異化彈性分組，COURSE-17）不得作正式主張、診斷或評量依據。
3. 6 blocked 單元不得撰寫正式正文、排入路徑或宣稱涵蓋（backlog 以 evidence-remediation 項隔離）；OEW-C-0048 僅具 conditional／著作權來源，不得支撐教材試用評估實證主張（CURR-004 Policy §1.5）。
4. 授權：未確認授權的外部框架 descriptor 不得進入公開 JSON、agent instructions、投稿材料或教材正文；公開層僅名稱、結構、高層次轉述與官方連結。外部資源 reference-only；教材須原創或已授權並逐項記錄來源與授權。

## 8. 版本與升級條件

本藍圖 v0.2-needs-review。升級正式版（gate PASS／DONE）條件見 QA 文件 §3：INT-007 與 COMP-005 gate 升級、6 blocked 單元與 4 項 needs-review 能力補證或正式裁決、專家審查＋教師試行（含負荷、判讀一致性、場域情境）通過、分類代碼與 15 門狀態矛盾經創作者裁決並修訂 SSOT。在此之前，任何引用須帶版本與 NEEDS REVIEW 狀態。
