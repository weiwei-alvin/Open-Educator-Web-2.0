# Phase 2 INT-001–INT-007 agy 複驗修復日誌（2026-12-12）

- 依據：`research/reviews/INT-001-007-review-by-agy.md`（Verdict `Needs-fix`，Critical 0、Major 7、Minor 7）
- 範圍：`research/integration/INT-001/` 至 `INT-007/` 共 29 檔；未改網站程式碼、未 push、未改 Phase 1 原檔
- 約束遵守：未重新配號／重assign 任何 ID（OEW-K／T／M／SRC）；重複來源合併採 alias 重導（廢止 ID 不重用）；未升級任何 gate／狀態至 PASS／DONE，七工單與 Phase 2 gate 維持 **NEEDS REVIEW**
- 重要背景：修復期間 OEW-R-12 原檔已由學科維護者全碼化（原 446 處裸簡碼歸零）並新增來源 OEW-R-12-S021–S023（20→23，見其 `fix-log.md`）。本整合快照**尚未重新攝入**該新版：INT-001 Input-Manifest 為攝入前快照（R-12 八檔指紋與現行原檔不符，已明示），新增 3 來源不計入主張／覆蓋計數，列待辦重新攝入。

## 逐項處置

| Finding | 處置 | 檔案 | 前 → 後 |
|---|---|---|---|
| M-1 邊層級排除未降級；OEW-R-13-Q2 誤評 covered | 已修。INT-007 `evidenced_by_claim`／`addresses_concept` 邊 status 對終點降級（終點 excluded-hold／background-only／needs-review 時邊同步降級並註記，含 needs-review 概念邊）；INT-003 覆蓋規則增列「含 background-only 概念或非HOLD全 CONDITIONAL 最高 covered-with-limits、含整個子模組無來源最高 partial」，OEW-R-13-Q2 covered→partial、OEW-R-19-Q5 covered→covered-with-limits，新增 backlog INT003-G-105 | INT-003 Coverage-Matrix／Coverage-Report／Knowledge-Gap-Backlog／Execution-Record；INT-007 Knowledge-Nodes／Knowledge-Edges／Manifest／Map／Execution-Record | covered 60→58、with-limits 35→39（合 M-2）、partial 22→20、gap-blocking 8 不變；邊洩漏（covered 邊指向被排除終點）→0 |
| M-2 裸簡碼 490 處漏檢；漏登 R-12 審查檔；R-12 覆蓋誤降 | 已修（整合層）。補掃更正統計（審查時 R-12 446、R-07 39、R-05 4、R-04 1；現行 R-12 已全碼化、殘留 44 處列 Major 派工）；Input-Manifest 補登 `OEW-R-12-review-by-agy.md`；INT-003 以展開全碼重算 R-12 Q1–Q6（Q1／Q5／Q6 partial→covered-with-limits，Q2／Q4 維持 with-limits，Q3 維持 covered），backlog G-016／017／018／040 改寫。R-12 新增 S021–S023 待 INT-001 重新攝入（延後，見下） | INT-001 Academic-QA-Report／Input-Manifest／Execution-Record；INT-003 三檔＋Execution-Record；INT-007 evidenced 邊 +12 | Input-Manifest 194→195 列；R-12 覆蓋 1/2/3/0→1/5/0/0（covered/with/partial/blocking） |
| M-3 跨學科 locator 14 處錯位 | 已修。7 筆主張（INT001-C-0274／0277／0278／0280／0281／0282／0288）locator 全量列示、明含學科目錄前綴（本學科在前、跨學科在後）；另 R-12 本學科 20 筆主張 locator 依全碼化新版重算。全表 locator 逐處驗證行號存在且該行含 source_id（或其簡碼尾） | INT-001 Claim-Evidence-Audit／Academic-QA-Report | locator 列示 1,764→2,192 處，無效 0 |
| M-4 8 合成概念所有權錯亂、漏邊 | 已修。INT-002 明分多項目合併群 60 群／131 項 vs 上位合成概念 8 個／10 項（6 單項目跨科歸屬）；OEW-K-0040／0079／0502／0263 引用列 relation 改 citing-application；INT-005 8 列 owner 回修並對齊 INT-006 暫定模組（sequence_group／先備隨模組重算）、補 applied_in 4 條、broader_than 14 條（0040→0001/2/3、0079→0061、0116→0092/3/4、0117→0098/9、0502→0492/3、0577→0587/8/9，provisional）、related_to 1 條（0078–0067；0263 已有 contested_with 0253）；INT-006 applied-in 標籤同步；INT-007 邊同步 | INT-002 Inventory／Crosswalk／Report／Execution-Record；INT-005 Sequence／Relations／Analysis／Execution-Record；INT-006 Taxonomy；INT-007 Edges | applied_in 61→65；關係 386→405 列（active 298／provisional 107） |
| M-5 漏併 2 組來源；混合等級升格未揭露 | 已修。alias 重導 `OEW-SRC-0041`→`OEW-SRC-0020`（總綱）、`OEW-SRC-0209`→`OEW-SRC-0243`（CAST UDL 3.0），Master／Claim canonical 與 INT-007 節點／邊全數同步、廢止節點移除；Manifest 明示 canonical 取最高已核驗等級聚合規則與差額（excluded-hold 主張 87 vs 來源節點 78，6 組混合等級＋多筆重複） | INT-001 Master／Claim／Report／Execution-Record；INT-007 Nodes／Edges／Manifest／Map | canonical 393→391（30 組、涉及 70 筆）；source 節點 393→391 |
| M-6 13 列異常英文首選詞 | 已修。8 純縮寫（T-0244/0270/0280/0392/0413/0561/0585/0733）＋5 混中文（T-0303/0380/0384/0393/0612）降 needs-review-en 並註記；T-0021 SES 附註；INT-006 terminology_status 同步。英文全稱回填待維護者核實（延後） | INT-004 Register／Style-Guide／Execution-Record；INT-006 Taxonomy | preferred-provisional 302→289、needs-review-en 5→18 |
| M-7 Phase 3 進入條件語句；上游缺陷未回修 | 已修。Manifest／Map／INT-007 Execution-Record 明載「Phase 2 gate 未 PASS 前，Phase 3 僅得建立非阻斷草案，不得宣稱 COMP-005 通過或啟動 Phase 4 正式移交」；上游實質錯誤（M-1–M-6、m-2–m-4）已回修原檔並重算下游指紋 | INT-007 Manifest／Map／Execution-Record；全鏈指紋 | 版本 v0.1→v0.2-needs-review（gate 不變） |
| m-1 label_en 398 誤報；總表缺 8 筆 | 已修。397 更正（INT-002/003 各處）；總表補「待查（來源缺）8 項」，137＋51＋635＋8＝831 | INT-002 Report／Execution-Record；INT-003 Report | 398→397 |
| m-2 INT-006 亂碼誤報與 \ufffd | 已修。移除誤報紀錄、更正為上游 UTF-8 乾淨；全 integration 無 U+FFFD | INT-006 Spec／Execution-Record | \ufffd 2→0 |
| m-3 Crosswalk 3 概念重複 primary-placement | 已修。次要列（K-0060/M-0016、K-0265/M-0058、K-0275/M-0056）改 merged-within-subject-reference | INT-006 Crosswalk／Execution-Record | primary-placement 755→752 |
| m-4 INT-005 模組標題空白／冒號 | 已修。R-07／R-12 共 14 模組標題回填（依 INT-006 清理版）、R-02 前導「：」清除 | INT-005 Sequence；INT-006 Spec／Execution-Record 敘述同步 | 空白標題模組 14→0 |
| m-5 近義表 34 處標點黏連 | 已修。理由欄補句號（模組來源／定義待查前） | INT-002 Report | — |
| m-6 applied_in 狀態敘述不符 | 已修。改為「本版 65 條均 active，未來涉 needs-review／background-only 須降 provisional」 | INT-005 Analysis | — |
| m-7 撤回查核粒度；owner_subject_id 多語意 | 已修。INT-001 驗收表獨立列 Retraction Watch NOT TESTED；INT-007 Map §1 補欄位語意規則（單值／空值／分號多值／ALL-21） | INT-001 Execution-Record；INT-007 Map | — |

## 計數總覽（前 → 後）

| 指標 | 前 | 後 |
|---|---:|---:|
| canonical 來源 | 393 | 391 |
| Input-Manifest 列 | 194 | 195 |
| 覆蓋 covered／with-limits／partial／gap-blocking | 60／35／22／8 | 58／39／20／8 |
| backlog（核心／重要／延伸） | 104（13／67／24） | 105（13／68／24） |
| 術語 preferred-provisional／needs-review-en | 302／5 | 289／18 |
| INT-005 關係列（applied_in） | 386（61） | 405（65） |
| INT-007 節點（source／knowledge_gap） | 1,996（393／104） | 1,995（391／105） |
| INT-007 邊（evidenced_by_claim／applied_in／broader_than） | 6,129（561／61／0） | 6,161（573／65／14） |
| primary-placement | 755 | 752 |

## 驗證（程式化重跑，全數通過）

- 29 檔 UTF-8、14 CSV 可解析、U+FFFD 0；概念 760 唯一、Crosswalk 831、label_en 空 397。
- 外鍵：Coverage concept/claim FK 0 無效；INT-007 邊端點無效 0、重複三元組 0、節點 ID 唯一 1,995。
- 必要先備 DFS 無循環（INT-005 與 INT-007 各 226 條）。
- HOLD 隔離：active 概念 source_ids 含 HOLD 0；active 概念→excluded-hold 來源邊 0；M-1 邊洩漏（covered／with-limits 邊指向 excluded-hold／background-only／needs-review 終點）0。
- locator 全量 2,192 處逐行驗證無效 0；INT-007 Manifest 24 檔 sha256／位元組指紋 0 不符；各 Execution-Record 輸入指紋已刷新。
- 七工單狀態皆 NEEDS REVIEW；Phase 2 gate 未 PASS。

## 延後／未修（理由）

1. **OEW-R-12 新版重新攝入**：新增來源 S021–S023 與全碼化後之概念／模組定位（02 行號位移）須 INT-001 起重跑攝入與 INT-002 映射複核，超出本輪「修復審查發現」範圍且會牽動概念登錄；已明示快照落差與待辦，未假裝完成。
2. **裸簡碼殘留 44 處**（R-07 39、R-05 4、R-04 1）：屬 Phase 1 原檔，派交各學科維護者全碼化；整合層已揭露並相容解析。
3. **13＋1 列英文全稱回填、8 合成概念暫定歸屬確認、broader_than 暫定階層審定**：須學科維護者／詞彙核實工單裁決，本輪僅降級標記，不自創譯名或定版。
4. **證據層缺口本身**（HOLD 87、background-only 25、needs-review 181、gap-blocking 8、核心阻斷 13）：維持 open 與 NEEDS REVIEW，待回補複驗後另請 agy 定點複驗。
