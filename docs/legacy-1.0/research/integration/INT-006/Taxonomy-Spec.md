# INT-006｜統一知識分類體系規格（Taxonomy Specification）

- 版本：v0.1（2026-12-12，Asia/Taipei）
- 狀態：**NEEDS REVIEW**（分類可供後續工單引用；未達 DONE，理由見 Execution-Record.md 閘門判定）
- 產出：`Education-Taxonomy.csv`（760 列）、`Taxonomy-Crosswalk.csv`（1,078 列）、本規格、`Execution-Record.md`
- 前置：INT-002（760 正式概念）、INT-003（覆蓋與缺口）、INT-004（術語）、INT-005（157 模組定位與關聯），皆 NEEDS REVIEW，限制全數繼承。

## 1. 主分類分層（唯一主分類）

```text
領域 domain（OEW-D01–D05）
└─ 學科 subject（OEW-R-01–OEW-R-21，主責學科）
   └─ 知識模組 module（OEW-M-0001–OEW-M-0157，本工單配置）
      └─ 概念 concept（OEW-K-0001–OEW-K-0760，INT-002 配置）
```

- 每個正式概念恰有一個主分類路徑（domain_id／subject_id／module_id／concept_id），見 `Education-Taxonomy.csv`，760／760。
- 模組邊界：沿各學科 `02-knowledge-map.md` 原始模組（共 157 個），不新切、不合併；`module_key`（`OEW-R-xx-Mn`，INT-005 定位鍵）保留為人類可讀別名，`module_id` 為正式穩定 ID。
- 學科主責：沿 INT-002 `owner_subject_id`，本工單不改所有權。752 個概念沿 INT-005 模組定位；8 個「主責學科無原始模組項目」概念（INT-005 交接事項）由本工單暫定置入主責學科最相關模組，標 `provisional-owner-module-assignment`，待學科維護者確認：

| concept_id | 概念 | 主責學科 | 暫定模組 | 原引用模組（INT-005） |
|---|---|---|---|---|
| OEW-K-0040 | 教育三功能 | OEW-R-01 | OEW-R-01-M1 教育的目的與功能 | OEW-R-04-M1 |
| OEW-K-0078 | 自我調節學習 | OEW-R-02 | OEW-R-02-M6 自我調節與後設認知 | OEW-R-15-M3 |
| OEW-K-0079 | 自我效能 | OEW-R-02 | OEW-R-02-M5 自我效能、歸因與心態 | OEW-R-21-M1 |
| OEW-K-0116 | 練習安排（提取／分散／交錯） | OEW-R-03 | OEW-R-03-M3 練習的科學 | OEW-R-13-M6 |
| OEW-K-0117 | 學習遷移 | OEW-R-03 | OEW-R-03-M4 遷移與專家—新手差異 | OEW-R-15-M8 |
| OEW-K-0263 | 跨語實踐 | OEW-R-07 | OEW-R-07-M5 多模態與教學性跨語資源 | OEW-R-09-M7 |
| OEW-K-0502 | 構念效度威脅 | OEW-R-14 | OEW-R-14-M7 品質檢查 | OEW-R-19-M5 |
| OEW-K-0577 | 通用學習設計 | OEW-R-17 | OEW-R-17-M3 通用學習設計 UDL | OEW-R-11-M6 |

注意：INT-005 `Knowledge-Sequence.csv` 對此 8 個概念的 `owner_subject_id` 原誤填引用學科，已於 2026-12-12 agy 複驗修復 M-4 回修對齊 INT-002 主責學科與本分類暫定模組。

## 2. 五領域與 21 學科（不改名、不增刪）

| domain_id | 領域 | site_area_id | 學科（subject_id＝顯示序號） |
|---|---|---|---|
| OEW-D01 | 教育基礎 | AREA-01 | R-01 教育學基礎、R-02 教育心理學、R-03 學習科學、R-04 教育哲學與倫理 |
| OEW-D02 | 語言教育專精 | AREA-02 | R-05 英語語言學、R-06 第二語言習得、R-07 語言教學法、R-08 英語學科教學專業、R-09 教師語言能力與課堂語言、R-10 語言測驗與評量 |
| OEW-D03 | 課程與教學 | AREA-03 | R-11 課程設計、R-12 教學設計、R-13 教材設計與資源發展、R-14 教育評量、R-15 數位教育與人工智慧 |
| OEW-D04 | 課室與教育實踐 | AREA-04 | R-16 班級經營與課室互動、R-17 差異化與融合教育、R-18 教學實習與反思實踐 |
| OEW-D05 | 教師專業與教育治理 | AREA-05 | R-19 教育研究方法、R-20 教育政策、法規與學生權益、R-21 教師專業關係、職涯與福祉 |

概念分布：D01 154、D02 203、D03 189、D04 101、D05 113（合計 760）。狀態分布沿 INT-002：active 554、needs-review 181、background-only 25；分類不升級證據狀態。

## 3. 跨學科標籤（不改所有權）

`cross_subject_tags` 為多值標籤（分號分隔），共 81 個概念有標籤：

- `citing:OEW-R-xx`：INT-002 引用學科（63 個概念有引用學科）。
- `applied-in:OEW-R-xx-Mn`：INT-005 `applied_in` 關係（65 條概念→模組應用）。
- `site-node:KN-*`：網站知識圖譜節點對應（僅 exact／near，見 §7）。

標籤僅供檢索與路徑生成，不得用於改判主責學科、不得作為必要先備門檻（先備語意沿 INT-005：僅 226 條模組必要先備邊可作門檻）。

## 4. 概念類型（concept_type，暫定）

八類，逐概念指派於 `Education-Taxonomy.csv`，`type_basis` 明示依據強度：

| concept_type | 定義 | 列數 |
|---|---|---:|
| concept-construct | 實質構念／現象（非主要屬下列各類者） | 435 |
| process-mechanism | 歷程、機制、發展與學習心理過程 | 77 |
| practice-strategy | 教學實踐、策略與介入 | 70 |
| assessment-measure | 評量、測驗、測量與品質判準 | 66 |
| normative-principle | 規範、倫理、權利與原則 | 51 |
| framework-model-theory | 理論、模型、框架與典範 | 28 |
| policy-governance | 政策、法規、制度與治理 | 18 |
| tool-resource | 工具、教材、資源與平台 | 15 |

誠實限制：指派為關鍵詞規則 v1（`keyword-rule-v1-provisional`，325 列）與預設構念類（`default-construct-provisional-needs-review`，435 列），**未逐概念人工審定**。類型僅供篩選與呈現分組，不得支撐學術主張；人工審定前引用須揭露暫定性。複合標籤概念（如「練習安排」含三成分）以主要成分歸一類，次要成分回查 INT-002 Crosswalk 原始項目。

## 5. 深度層（兩種深度不可混淆）

- **分類深度**：領域＞學科＞模組＞概念四層，本分類的 `depth_level` 固定為概念層。
- **呈現深度**（網站 knowledge-graph.json `presentationLevels`）：L1 快速理解、L2 概念學習、L3 專業應用、L4 學術探究，為同一節點的呈現梯度，非分類層級。本工單**未逐概念指派呈現深度**；760 概念目前僅有定義與定位，L1–L4 內容覆蓋待課程工單（CURR）建立後回填，不得宣稱概念已具四層呈現。
- 能力架構 D01–D15（competency domains）為跨切層，不是領域（OEW-D01–D05），編號相近易混：引用時必寫全稱。能力對應由 Phase 3（COMP）主責，本分類不預先映射。

## 6. ID、版本、別名、廢止與更新規則

- ID 配置權：domain_id（OEW-D01–D05）與 module_id（OEW-M-0001 起）由本工單配置並持續沿用；subject_id（OEW-R-01–21）、concept_id（OEW-K-0001 起，INT-002）、term_id（OEW-T-0001 起，INT-004）沿用不重配。新增模組自 OEW-M-0158 起續配，禁止回收已用編號。
- 改名不改 ID：模組／概念改名時保留 ID，舊名登錄為別名（術語別名沿 INT-004 登錄表；模組別名含 `module_key` 與原始標題變體，見 Crosswalk）。
- 廢止與重導：廢止的模組／概念保留列，`status` 改 `deprecated`，並在 Crosswalk 新增 `decision=deprecated-redirect` 列指向承接 ID；禁止刪除列、禁止 ID 再利用。概念合併／拆分須回 INT-002 登錄程序辦理，本分類同步更新主分類與標籤。
- 版本：本分類 v0.1。任何主分類變更（改模組、改主責）須升小版本並在 Execution-Record 追加變更紀錄（概念、舊值、新值、理由、核准者）；僅標籤增補可不升版但須記錄日期。
- 更新觸發：INT-002 概念增刪或主責變更、INT-003 缺口回補改變概念狀態、學科 02 模組結構變更、網站 DISC／KN 結構變更，皆須重跑本分類映射並更新 Crosswalk；輸入指紋（sha256 前 12 碼）記錄於 Execution-Record。

## 7. 與既有網站結構的對照與衝突（reconcile）

1. **兩套學科編號錯位（最重要）**：研究 `OEW-R-xx` 跟隨創作者顯示序號（`core-disciplines.json` 的 `number`），網站 `DISC-xx` 為穩定 ID。1–8、20、21 號相同；9–19 號錯位：R-09=DISC-17、R-10=DISC-18、R-11=DISC-09、R-12=DISC-10、R-13=DISC-11、R-14=DISC-12、R-15=DISC-19、R-16=DISC-13、R-17=DISC-14、R-18=DISC-16、R-19=DISC-15。`Education-Taxonomy.csv` 逐列並列 `subject_id` 與 `site_discipline_id`；任何跨系統引用禁止只寫數字。
2. **網站六層階層 vs 本分類四層**：網站 L1 領域、L2 學科與本分類領域、學科對應；但網站 L3 課程模組（`L3-<DISC>-nn`，目前僅範例 L3-DISC09-01）、L4 課程（`MOD-*`／`micro-*`）、L5 單元、L6 知識節點（`KN-*`）是課程交付層，**不等同**本分類的知識模組（157 個研究模組）與概念（760 個）。Crosswalk 已將 L3 範例標 `not-equivalent-待查`；課程與知識模組的對應由 CURR 工單建立。
3. **知識圖譜 63 節點非概念全集**：每學科恰 3 個展示節點，與 760 正式概念非一對一。本工單逐節點判定：exact-concept 10 個、near-provisional 14 個、composite-or-unmapped-待查 39 個（無單一正式概念，不另造節點、不強行等同）。其中 `KN-PEER-FEEDBACK` 網站主學科為 DISC-16（R-18 教學實習），正式概念 OEW-K-0487 主責為 R-14，標 `exact-concept-owner-conflict`，主分類以正式概念為準，網站端待裁決。39 個未映射節點的處置（拆分對應、新增概念登錄或保留為展示層）責任方為網站／學科維護者。
4. **模組標題變體**：INT-005 模組標題原與 02 標題有出入（R-02 前綴殘留「：」、R-07／R-12 缺失、R-14 擴寫版），已於 2026-12-12 agy 複驗修復 m-4 回填清理；本分類模組標題一律以 02 標題清理版為準。
5. **編碼誤報更正（agy 複驗 m-2）**：原指稱 INT-003 R-11 學科名與 INT-005 R-18-M1 含亂碼，經全量 UTF-8 位元組檢核證實上游檔案乾淨（R-11 為「課程設計」、R-18-M1 為「教學證據與教師覺察」），誤報紀錄已移除。
6. **新學科內容狀態**：DISC-17–21（R-09、R-10、R-15、R-20、R-21）網站狀態為 structure-adopted-content-pending-review，圖譜節點同；本分類照常納入其研究概念，但引用時須揭露內容待審。

## 8. 使用規則（交接）

- 後續工單以 `concept_id` 為鍵、`module_id` 為模組鍵；`module_key` 僅作別名。
- 引用 needs-review／background-only 概念須揭露狀態，不得支撐正式核心主張（沿 INT-002／003 閘門；INT-003 核心阻斷缺口 13 列未修復）。
- 概念類型與 8 個暫定模組歸屬引用時須揭露 provisional。
- 本分類不授權網站程式變更；網站端 DISC／KN 對齊另立工單。
