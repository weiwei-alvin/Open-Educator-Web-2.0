# QA-003｜OEW-R-12 新增 3 來源增量攝入與下游影響（INT-001–007／COMP／CURR）

- 日期：2026-12-12（Asia/Taipei）；執行：Muse；未 push、未改網站程式、未升級任何 gate／status（全數維持 NEEDS REVIEW）
- 背景：R-12 修復新增 `OEW-R-12-S021` Neck et al. 2025、`OEW-R-12-S022` Barbieri et al. 2023、`OEW-R-12-S023` 蔡寶桂與林志成 2021（來源 20→23，見 `research/disciplines/OEW-R-12/fix-log.md`），Phase 2 快照此前未攝入（INT fix log 延後事項 1；QA-001 agy 複驗確認未偷計入）。
- 結論：**增量攝入已完成**（INT-001–007 機讀檔＋計數文件同步）；COMP／CURR 無結構變更、僅證據基礎強化與指紋／計數同步。覆蓋狀態、能力狀態、課程／單元狀態**全數不變**，不因新來源升級任何判定。

## 1. 來源判定（攝入前查核）

| 來源 | 內容 | 核驗 | canonical 判定 |
|---|---|---|---|
| OEW-R-12-S021 | Neck, Leuders & Reinhold (2025) 4C/ID 專業發展系統性回顧（55 篇、在職教師 11 篇；前後測 g=0.76, SE=0.31），DOI 10.3389/feduc.2025.1631375 | full_text_verified（CC BY 全文） | **新配 `OEW-SRC-0394`**（廢止 ID 0041／0209 不重用）；decision PASS |
| OEW-R-12-S022 | Barbieri et al. (2023) 數學範例效果統合分析（43 篇／55 研究／181 效果量，g=0.48），DOI 10.1007/s10648-023-09745-1 | abstract_and_bibliographic_verified | **與既有 `OEW-R-03-S020` 同 DOI 重複，合併至 `OEW-SRC-0062`**（duplicate_group_size 1→2）；decision PASS-WITH-SCOPE。非新增 canonical |
| OEW-R-12-S023 | 蔡寶桂、林志成 (2021) 新竹縣公開授課調查（429 位國中小教師自陳問卷，議課回饋最弱） | full_text_verified（國圖公開全文） | **新配 `OEW-SRC-0395`**；decision PASS（限單一縣市自陳，不推論全國／因果） |

新增主張：`INT001-C-0432`（S021）、`INT001-C-0433`（S022）、`INT001-C-0434`（S023），locator 全量列示（8／5／16 處，逐行驗證該行含 source_id，0 無效）。另依 QA-001 INT-m1 移除 `INT001-C-0281` 之 `OEW-R-12/fix-log.md` locator。

## 2. 計數變化（前 → 後）

| 指標 | 前 | 後 |
|---|---:|---:|
| 來源登錄／主張（Master／Claim 列） | 431 | **434** |
| canonical 來源（重複群／涉及筆數） | 391（30／70） | **393（31／72）** |
| decision PASS／PASS-WITH-SCOPE／CONDITIONAL／HOLD | 68／214／62／87 | **70／215／62／87** |
| 全文核對／摘要核對 | 21（4.9%）／214 | **23（5.3%）／215** |
| HOLD 占比 | 87/431（20.2%） | 87/434（20.0%，HOLD 絕對數不變） |
| INT-007 節點（source／claim） | 1,995（391／431） | **2,000（393／434）** |
| INT-007 邊（supported_by_source／evidenced_by_claim） | 6,161（2,815／573） | **6,173（2,824／576）** |
| 覆蓋 covered／with-limits／partial／gap-blocking | 58／39／20／8 | 不變 |
| 概念／術語／關係／backlog | 760／760／405／105 | 不變（僅 source_ids 欄更新） |

邊增減明細：supported_by_source +9（M3 五概念→SRC-0394 +5；M5 五概念→SRC-0062 +4，OEW-K-0081 原已連 SRC-0062；M7 五概念→SRC-0395 +5、移除誤掛 S020→SRC-0233 −5）；evidenced_by_claim +3（Q4→C-0432、Q3→C-0433、Q6→C-0434）。

## 3. 下游影響與已套用修訂

歸屬方式沿用 INT-002 既有**模組層級歸屬**慣例（邊 note 已明示「非逐概念精確對應」）：S021→R-12 M3、S022→M5、S023→M7。直接語意錨點分別為 OEW-K-0409（4C/ID）、OEW-K-0418／0081（範例／漸隱）、OEW-K-0610／0426（備觀議課／課後迭代）。

- **INT-001**：Master +3 列（S022 合併、S021／S023 新配）、Claim +3 列、Input-Manifest R-12 八檔指紋刷新至現行原檔（195 列不變）；Academic-QA-Report 與 Execution-Record 計數同步（R-12 列改 23 來源／PASS 4／摘要 14／DOI 19／2021+ 5／台灣來源 2）。
- **INT-002**：Concept-Inventory 15 概念 source_ids 更新（M3: K-0406–0410 加 S021；M5: K-0396／0416／0417／0418／0081 加 S022；M7: K-0423–0426／0610 加 S023 並**移除誤掛 S020**——R-12 修復 m-1 已將 S020 自 M7 標頭移除，下游此前未同步）；evidence_note 非 HOLD 筆數同步。Concept-Crosswalk 對應 15 列（R-12 M3／M5／M7）source_ids／evidence_decision 同步。
- **INT-003**：Coverage-Matrix Q3（nonhold 11→12）、Q4（7→8）、Q6（6→7）加主張／來源，coverage_note 改為已攝入；**狀態不變**（Q3 covered、Q4／Q6 仍 covered-with-limits，HOLD 占比限制未解）。Backlog INT003-G-016／017／018／040 改寫為「已攝入、限制未解」，維持 open。Coverage-Report 證據行同步。
- **INT-004／INT-006**：Terminology-Register、Education-Taxonomy 對應 15 概念 source_ids 同步（含 M7 移除 S020）。
- **INT-005**：Knowledge-Relations 涉及上述概念之 applied_in 列 source_ids 同步（K-0396×2、K-0081×2、K-0418、K-0610）；關係列數／先備圖不變。Knowledge-Sequence 無來源欄、locator 已對齊新版，不變。
- **INT-007**：Nodes +5（source 2、claim 3）、SRC-0062 owner 補 OEW-R-12 並註明合併；Edges +12 淨增（如 §2）；Map／Manifest／Execution-Record 計數與 24 檔輸入指紋刷新（驗證 0 不符）。
- **COMP（Phase 3）**：無結構／狀態變更。證據基礎強化對象：OEW-C-0043（K-0409，S021）、OEW-C-0042（K-0418，S022）、OEW-C-0011（K-0081，S022 原已由 R-03 側計入）、OEW-C-0044（K-0423／0425 模組層級 S023）。Register／Evidence source_refs 為學科層級（已含 OEW-R-12），不需改列；能力維持 provisional、needs-review 4 項不變。僅同步 COMP-001／002／005 之上游輸入指紋（QA-001 COMP-m1）。
- **CURR（Phase 4）**：無結構／狀態變更。相關單元 OEW-U-0085（M3）、U-0087（M5）、U-0089（M7）、U-0135（K-0610）之概念／能力／評量／backlog 引用不變（引用概念 ID，非來源 ID）；COURSE-12 狀態不變、P0 為 COURSE-11 不受影響。僅同步 CURR-005 QA 圖譜計數與各 Execution-Record／藍圖之 INT-007 輸入指紋；CURR-005 backlog 指紋補記 GOV-001.1 更名後值（QA-001 CURR-m1）。
- **治理文件**：DECISIONS-NEEDED（圖譜計數、全文比例、R-12 攝入狀態、QA-001 完成）、PROGRESS.md 同步。三份 fix log 為歷史紀錄，**不回改**其攝入前數字。

## 4. 驗證（程式化重跑）

- Master 434 列／canonical 393 唯一；Claim 434 列，decision 分布 70／215／62／87；新主張 locator 29 處逐行驗證 0 無效；fix-log locator 殘留 0。
- Nodes 2,000 唯一 ID；Edges 6,173，端點外鍵無效 0、重複三元組 0；概念 supported_by_source 與 Inventory source_ids（經 canonical 映射）對照缺漏 0。
- Input-Manifest R-12 十列（含 2 審查檔）指紋與現行實檔全數吻合；INT-007 Manifest 24 檔指紋／位元組 0 不符。
- COMP 313 筆 concept 引用外鍵 0 無效；CURR 追溯 760 概念不變；17 份 Execution-Record 維持 NEEDS REVIEW；integration／competency／curriculum U+FFFD 0。

## 5. 誠實邊界與未做事項

1. 模組層級歸屬非逐概念精確對應（沿用既有慣例並已在邊／inventory 註明）；逐概念證據精確化待專家審查工單。
2. S021 前後測無對照、S022 限數學且摘要核驗、S023 單一縣市自陳——主張範圍已限縮於 claim limitation 與 decision，不得擴大引用（尤其不得以 S023 推論全國或學生學習成效、不得以 S021 宣稱 4C/ID 教師培訓因果效果）。
3. HOLD 87、needs-review 概念 181、background-only 25、gap-blocking 8 等證據層缺口不變；覆蓋與 gate 未因攝入升級。
4. COMP／CURR 內容正文未引用新來源數字（如 g=0.76／0.48）；是否寫入 OEW-C-0042／0043 證據敘述與 U-0085／U-0087 規格，待內容工單裁決，本輪不擅自改寫。
