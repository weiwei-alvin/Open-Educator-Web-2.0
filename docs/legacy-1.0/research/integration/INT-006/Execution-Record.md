# INT-006｜執行紀錄（Execution Record）

- 工單：INT-006 建立統一知識分類體系
- 狀態：**NEEDS REVIEW**（分類完整可用；未達 DONE，理由見閘門判定）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-006/`

## 輸入版本

| 輸入 | sha256 前12碼 | 狀態 |
|---|---|---|
| `research/integration/INT-002/Concept-Inventory.csv`（760 概念） | e5d539933ba6 | NEEDS REVIEW |
| `research/integration/INT-002/Concept-Crosswalk.csv`（831 原始項目） | 1dac4873fe61 | NEEDS REVIEW |
| `research/integration/INT-003/Coverage-Matrix.csv` | 7dd638033ec5 | NEEDS REVIEW |
| `research/integration/INT-003/Knowledge-Gap-Backlog.csv`（105 列全 open） | 04c68f940f66 | NEEDS REVIEW |
| `research/integration/INT-004/Terminology-Register.csv`（760 列） | af23af1aee45 | NEEDS REVIEW |
| `research/integration/INT-005/Knowledge-Sequence.csv`（760 列） | f15564fc51ce | NEEDS REVIEW |
| `research/integration/INT-005/Knowledge-Relations.csv`（405 列） | ca08fd93d9b1 | NEEDS REVIEW |
| `core-disciplines.json`（v0.2.0，5 領域／21 學科） | 74cf980f5653 | approved（新學科內容待審） |
| `knowledge-graph.json`（v0.2.0，63 節點／57 邊） | e29f79ecf271 | approved（新學科節點待審） |
| 21 門 `research/disciplines/OEW-R-xx/02-knowledge-map.md`（模組標題） | — | Phase 1 原始檔，未覆寫、未修改 |

## 完成項目

1. `Education-Taxonomy.csv`（405,107 bytes，sha256 前 12 碼 `bc1da35ceb32`）：760 列，每個正式概念唯一主分類（domain_id OEW-D01–D05、subject_id OEW-R-01–21、module_id、concept_id），含工單最低欄位 `domain_id,subject_id,module_id,module_label,concept_id,concept_type,status`，另加領域／學科標籤、site_area_id、site_discipline_id、module_key、概念中英標籤、type_basis、depth_level、cross_subject_tags、citing_subject_ids、term_id、terminology_status、source_ids、classification_decision、locator。UTF-8、首列欄名、多值分號分隔。
2. 配置正式 `module_id` OEW-M-0001–OEW-M-0157（157 個研究知識模組，依學科序號、模組序號排序）；模組標題以各學科 02 標題清理版為準，INT-005 標題缺失（R-07／R-12）與前綴殘留（R-02）已回修（agy 複驗 m-4）。
3. 裁決 INT-005 交接的 8 個無主責模組項目概念，暫定置入主責學科最相關模組並逐列標 provisional（清單見 Taxonomy-Spec §1）；主分類學科與 INT-002 主責 760／760 一致，模組所屬學科與主責學科不一致 0 筆。
4. 跨學科標籤：81 個概念有 `cross_subject_tags`（citing 引用學科、applied-in 65 條 INT-005 應用關係、site-node 圖譜節點），不改所有權。
5. 概念類型八類逐概念指派（分布見 Taxonomy-Spec §4），`type_basis` 明示關鍵詞規則暫定（325 列）與預設構念類待審（435 列）。
6. `Taxonomy-Crosswalk.csv`（285,103 bytes，sha256 前 12 碼 `263da4409889`）：1,078 列，含工單最低欄位 `original_module,canonical_module_id,concept_id,decision`。組成：157 模組正規化、831 原始項目映射（primary-placement 752、citing-reference 76、merged-within-subject-reference 3）、63 知識圖譜節點判定（exact 10、near-provisional 14、composite-or-unmapped-待查 39）、5 領域映射、21 學科映射、1 網站 L3 範例 not-equivalent 待查。
7. `Taxonomy-Spec.md`（10,617 bytes，sha256 前 12 碼 `7d8b20a89951`）：分層、所有權、標籤、概念類型、分類深度 vs 呈現深度 L1–L4、ID／版本／別名／廢止重導／更新規則，及與網站結構的衝突對照（§7）。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 五領域與 21 學科完整且不改名 | PASS | OEW-D01–D05、OEW-R-01–21 全數在列，名稱沿 core-disciplines.json；概念分布 D01 154／D02 203／D03 189／D04 101／D05 113 |
| 每個正式概念有唯一主分類 | PASS | 760／760 恰一列，concept_id 集合與 INT-002 Inventory 全等，必填欄位空值 0；其中 8 列模組歸屬為暫定裁決（已標 provisional） |
| 跨學科標籤不改所有權 | PASS | 主責學科與 INT-002 一致 760／760；標籤僅 citing／applied-in／site-node |
| 所有原始模組有映射或待查紀錄 | PASS | 157／157 模組配 module_id；831／831 原始項目有映射；63 圖譜節點全數有判定（含 39 待查）；網站 L3 範例標 not-equivalent 待查 |
| 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設 | PASS | 輸入指紋如上；concept_id／term_id／source_ids 沿前置配置不重配；缺陷與假設見下節 |

程式化驗證（獨立重跑）：列數 760、concept_id 唯一 760、與 Inventory 集合全等、領域 5、學科 21、模組 157、模組—學科不一致 0、主責不一致 0、必填空值 0、Crosswalk 原始項目映射 831——全數通過。

## 閘門判定（為何不是 DONE）

分類本身完整，但：(1) 前置 INT-002–INT-005 皆 NEEDS REVIEW，181 個 needs-review 與 25 個 background-only 概念、INT-003 核心阻斷缺口 13 列（backlog 105 列全 open）未修復，分類不升級證據狀態；(2) 概念類型為關鍵詞規則暫定，435 列屬預設構念類，未逐概念人工審定；(3) 8 個概念模組歸屬為本工單暫定裁決，待學科維護者確認；(4) 知識圖譜 39／63 節點無單一正式概念對應、1 個所有權衝突（KN-PEER-FEEDBACK），網站端未裁決；(5) 呈現深度 L1–L4 未逐概念指派。故標 NEEDS REVIEW，不得宣稱知識分類已驗證定版。

## 缺陷及責任方

- 概念類型暫定（435 列預設類）：各學科維護者或詞彙／分類審查工單逐概念審定，審定後更新 `type_basis`。
- 8 個暫定模組歸屬：對應學科維護者（R-01、R-02、R-03、R-07、R-14、R-17）確認或改置，變更依 Taxonomy-Spec §6 升版記錄。
- 圖譜 39 節點未映射與 KN-PEER-FEEDBACK 所有權衝突：網站／學科維護者裁決拆分、登錄新概念或保留展示層；裁決前不得把 KN 節點當正式概念引用。
- 兩套學科編號錯位（R-xx vs DISC-xx，9–19 號）：本分類已逐列並列對照；網站端是否統一編號屬產品裁決，本工單未改網站檔案。
- 上游缺陷回修狀態（2026-12-12 agy 複驗）：INT-005 8 列 `owner_subject_id` 與模組標題已回修；原「INT-003 R-11 亂碼」指稱為誤報（上游 UTF-8 乾淨，m-2），已移除。
- 背景／待查概念與 INT-003 缺口：各學科維護者依既有 backlog 回補（承前置）。

## 未解假設與限制

- 假設 INT-002 主責學科與 INT-005 模組定位（8 列除外）為主分類權威來源；模組邊界沿 02 原始切分，未評估模組粒度一致性（各學科模組數 6–8、概念數 29–47 不均）。
- 概念類型規則以標籤關鍵詞為據，複合概念僅歸主要成分一類；類型分布反映標籤用詞而非經審定的本體論。
- 圖譜節點 near-provisional 對應依標籤與主學科判定，未回讀節點定義與概念定義逐項比對等值性；exact 亦僅標籤全等（KN-PEER-FEEDBACK 除外另有所有權衝突）。
- `source_ids` 為模組層級歸屬（承 INT-002 精度限制），不代表每筆來源支撐該概念的分類位置。
- 本分類未映射能力架構 D01–D15（Phase 3 COMP 主責）、未建立課程（L4）與知識模組對應（CURR 主責）、未指派呈現深度。

## 交接

後續工單引用規則：以 `concept_id`＋`module_id` 為鍵，`module_key` 為別名；跨系統引用學科必帶 subject_id 與 site_discipline_id 對照，禁止只寫數字；引用 needs-review／background-only 概念、暫定類型與 8 個暫定歸屬須揭露；KN 節點僅 exact／near 可作檢索標籤，39 個待查節點不得當正式概念。升級 DONE 條件：前置閘門解除或經裁決接受、概念類型人工審定、8 歸屬確認、圖譜節點裁決完成。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW）

m-2：移除亂碼誤報與本檔替換字元；m-3：3 個學科內合併概念次要列改 `merged-within-subject-reference`（primary-placement 755→752）；M-4／M-6 同步：applied-in 標籤補 4 條（61→65）、13 列 `terminology_status` 同步降 `needs-review-en`。詳見 `research/integration/INT-FIX-LOG-2026-12-12.md`。
