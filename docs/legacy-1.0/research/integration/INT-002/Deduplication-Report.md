# INT-002｜跨學科知識去重報告（Deduplication Report）

- 工單：INT-002 跨學科知識去重（Phase 2 Knowledge Integration）
- 執行日期：2026-12-12（Asia/Taipei）
- 狀態：**NEEDS REVIEW**（去重映射完整可用；定義品質與 HOLD 背景概念未達 DONE，理由見文末閘門判定）
- 輸入：`research/disciplines/OEW-R-01` 至 `OEW-R-21` 之 `01-research-report.md`、`02-knowledge-map.md`（共 42 檔，與 INT-001 `Input-Manifest.csv` 指紋逐檔一致，0 不符）；`research/integration/INT-001/` 證據審查（決策過濾：HOLD 僅作背景）
- 產出：`Concept-Inventory.csv`、`Concept-Crosswalk.csv`、本報告、`Execution-Record.md`
- 原始檔未覆寫、未修改。

## 方法與範圍（誠實揭露）

1. **原始概念單位**：21 門 `02-knowledge-map.md` 各模組明列的「核心概念／概念」清單項目（R-13 為模組條列、R-14 為模組總覽表核心概念欄、R-03／R-07／R-09／R-12 為編號清單、R-19 的 ①–⑥ 概念群拆分）。共抽取 **831 個原始項目**。僅出現在 `01` 內文、未列入 `02` 核心清單的術語不在本工單盤點範圍，後續工單若需擴充須另行登錄，不得假設已涵蓋。
2. **複合項目不拆分**：原始項目本身含多個成分者（如「自主／勝任／關係需求」「分析 vs 評估」）保留原貌映射至單一概念，並在待裁決清單標記；僅在跨學科比對需要時另建上位概念（如教育三功能、練習安排、構念效度威脅），成分概念仍獨立保留。
3. **合併判準**：禁止僅以名稱或相似度自動合併。逐組人工比對定義與操作化：定義與操作化相同者合併並指定主責學科；譯名變體合併並記錄；近義但構念內容、對象或用途不同者保留並標 `near-synonym-not-merged`；同名異構者改標籤消歧。
4. **定義來源**：合併概念定義由本工單依各學科論述撰寫；學科特有概念優先取 `02` 自帶 gloss，其次取 `01`／`02` 中含該術語的脈絡句（標「依01研究報告脈絡：」），兩者皆無者標定義待查。脈絡句是可追溯的暫定定義，不是正式詞彙表定義，正式發布前須人工改寫。
5. **證據過濾（INT-001 決策）**：概念 `source_ids` 只列模組來源中非 HOLD 者；HOLD 來源列於 `evidence_note` 與 Crosswalk `evidence_decision`，僅作背景。模組來源全為 HOLD 或無來源登錄的概念標 `background-only`，不得支撐正式主張。來源歸屬以模組為單位（`02` 多數模組只給模組層來源清單），不是逐概念精確對應，此為已知精度限制。
6. **ID 配置**：`concept_id` 採 `OEW-K-0001` 起連續配置（本工單為登錄主責），依主責學科與首次出現排序；名稱修改不改 ID，後續工單沿用、不重新配號。舊 ID 映射即 `Concept-Crosswalk.csv`（原始項目＋subject_id＋locator → concept_id）。

## 總體結果

| 指標 | 結果 |
|---|---:|
| 原始項目（02 核心概念清單） | 831 |
| 正式概念（Inventory） | 760 |
| 多項目合併群 | 60 群，涵蓋 131 個原始項目 |
| 上位合成概念（主責學科無原始項目） | 8 個概念、10 個原始項目，其中 6 個為單項目跨科歸屬（非多項目合併群）、2 個為雙項目（OEW-K-0263、OEW-K-0577）；與上列合計 66 組、137 項（淨減少 71）（2026-12-12 agy 複驗修復 M-4 分類） |
| 近義不同構念保留 | 51 項 |
| 學科特有保留 | 635 項 |
| 待查（來源缺） | 8 項（全在 OEW-R-13 M1／M3；與上列合計 137＋51＋635＋8＝831） |
| 概念狀態 active | 554 |
| 概念狀態 needs-review（定義待查） | 181 |
| 概念狀態 background-only（來源全 HOLD 或無登錄） | 25 |
| 無來源登錄原始項目 | 8（全在 OEW-R-13 M1／M3） |
| label_en 空白（來源未給英文，未編造） | 397 |

每門原始項目數：R-01 40、R-02 41、R-03 36、R-04 41、R-05 46、R-06 35、R-07 31、R-08 44、R-09 37、R-10 43、R-11 40、R-12 34、R-13 34、R-14 46、R-15 47、R-16 37、R-17 36、R-18 40、R-19 43、R-20 45、R-21 35。

## 合併群（主責學科與引用學科）

| concept_id | 正式概念 | 主責 | 原始項目（學科） | 關係 |
|---|---|---|---|---|
| OEW-K-0033 | 批判意識 | OEW-R-01 | 批判意識 critical consciousness（R-01）；銀行式教育與批判意識（R-04） | citing-application、exact-synonym |
| OEW-K-0034 | 知識資金 | OEW-R-01 | 知識資金 funds of knowledge（R-01）；知識基金 funds of knowledge（R-17） | exact-synonym、translation-variant |
| OEW-K-0037 | 實質平等與形式平等 | OEW-R-01 | 實質公平 equity vs 形式平等 equality（R-01）；形式平等 vs 實質平等（R-20） | citing-application、exact-synonym |
| OEW-K-0040 | 教育三功能 | OEW-R-01 | 資格化/社會化/主體化 （能力取向歸 M3）（R-04） | citing-application（上位合成概念，單項目跨科歸屬） |
| OEW-K-0060 | 動機分診 | OEW-R-02 | 分診思維（R-02）；動機分診流程（R-02） | exact-synonym |
| OEW-K-0070 | 師生關係品質 | OEW-R-02 | 親近／衝突（正／負向關係品質）（R-02）；師生關係品質（R-16） | exact-synonym |
| OEW-K-0072 | 學校歸屬感 | OEW-R-02 | 學校歸屬感（R-02）；歸屬感（R-16） | exact-synonym |
| OEW-K-0073 | 心理安全 | OEW-R-02 | 心理安全（R-02）；心理安全（R-16） | citing-application、exact-synonym |
| OEW-K-0078 | 自我調節學習 | OEW-R-02 | 自我調節（R-15） | citing-application（上位合成概念，單項目跨科歸屬） |
| OEW-K-0079 | 自我效能 | OEW-R-02 | 效能感（self-efficacy）（R-21） | citing-application（上位合成概念，單項目跨科歸屬） |
| OEW-K-0080 | 學習風格配對假設 | OEW-R-03 | 學習風格配對迷思（R-02）；學習風格配對假設（meshing hypothesis）與其驗證標準（R-03） | exact-synonym |
| OEW-K-0081 | 引導淡出 | OEW-R-03 | 支架淡出（R-02）；引導淡出（guidance fading）（R-03）；示範、範例漸隱與權變鷹架｜步驟漸隱與專家反轉防範（Guidance Fading & Expertise Reversal）（R-12）；示範例 → 部分完成 → 獨立完成的撤除路徑（fading）（R-13） | citing-application、exact-synonym、translation-variant |
| OEW-K-0082 | 證據強度判讀 | OEW-R-03 | 證據強度判讀（R-02）；證據層級判讀（R-03） | citing-application、exact-synonym |
| OEW-K-0091 | 專家反轉效應 | OEW-R-03 | 專家反轉效應（expertise reversal effect）（R-03）；專家反轉效應：支持過量傷害已精熟者（R-13） | citing-application、exact-synonym |
| OEW-K-0116 | 練習安排（提取／分散／交錯） | OEW-R-03 | 回想練習、分散練習、交錯練習寫入教材結構（R-13） | citing-application（上位合成概念，單項目跨科歸屬） |
| OEW-K-0117 | 學習遷移 | OEW-R-03 | 保留與遷移（R-15） | citing-application（上位合成概念，單項目跨科歸屬） |
| OEW-K-0118 | 專業判斷 | OEW-R-04 | 專業判斷 professional judgment（R-01）；專業判斷（R-04） | citing-application、exact-synonym |
| OEW-K-0142 | 知情同意 | OEW-R-04 | 知情同意（R-04）；知情同意與撤回（R-19） | citing-application、exact-synonym |
| OEW-K-0149 | 人類最終責任 | OEW-R-04 | 人類最終責任（R-04）；人類終判（R-15） | exact-synonym、translation-variant |
| OEW-K-0161 | 詞族 | OEW-R-05 | 詞素與詞族（R-05）；詞族與高頻詞（R-08） | citing-application、exact-synonym |
| OEW-K-0172 | 搭配 | OEW-R-05 | 搭配與習語原則（R-05）；搭配與語塊（collocation/chunk）（R-08） | citing-application、exact-synonym |
| OEW-K-0199 | 中介語 | OEW-R-06 | 中介語與過度類推（R-05）；中介語（interlanguage）（R-06）；中介語與錯誤類型（發展／遷移／失誤）（R-08） | citing-application、exact-synonym |
| OEW-K-0203 | 意義協商 | OEW-R-06 | 意義協商（negotiation of meaning）（R-06）；課堂互動與口語糾錯回饋機制｜意義協商與修正輸出（Negotiation & Modified Output）（R-07） | citing-application、exact-synonym |
| OEW-K-0214 | 形式聚焦 | OEW-R-06 | 形式聚焦（focus on form）（R-06）；形式聚焦教學 FFI（R-08） | citing-application、exact-synonym |
| OEW-K-0228 | 糾錯回饋 | OEW-R-06 | 糾錯回饋（corrective feedback）（R-06）；課堂互動與口語糾錯回饋機制｜口語糾錯回饋類型光譜（R-07）；糾錯回饋類型（corrective feedback types）（R-09） | citing-application、exact-synonym |
| OEW-K-0232 | 學習者回應與修復 | OEW-R-06 | 學習者回應（uptake）（R-06）；吸收與修復（uptake and repair）（R-09） | exact-synonym |
| OEW-K-0250 | 明示與隱示教學 | OEW-R-07 | 形式聚焦｜明示與隱示教學的實證邊界（R-07）；明示／隱示之別（R-08） | citing-application、exact-synonym |
| OEW-K-0263 | 跨語實踐 | OEW-R-07 | 跨語實踐（translanguaging）與語言資源庫（linguistic repertoire）（R-09）；跨語言實踐 translanguaging（R-17） | citing-application、translation-variant |
| OEW-K-0265 | 任務複雜度 | OEW-R-08 | 任務複雜度調節（R-08）；任務複雜度梯度（R-08） | exact-synonym |
| OEW-K-0275 | 體裁 | OEW-R-08 | 體裁寫作（R-08）；體裁與社會目的（R-08） | citing-application、exact-synonym |
| OEW-K-0281 | 中介 | OEW-R-08 | 中介 mediation（R-08）；中介（mediation）（R-09） | citing-application、exact-synonym |
| OEW-K-0286 | 接收—產出—互動—中介活動框架 | OEW-R-08 | 接收—產出—互動—中介框架（R-08）；接收／產出／互動／中介四類活動（R-10） | citing-application、exact-synonym |
| OEW-K-0294 | 發音可理解度 | OEW-R-09 | 可理解性 vs. 口音（R-05）；可理解度優先的發音目標（R-08）；可理解度／易懂度／口音程度（intelligibility / comprehensibility / accentedness）（R-09） | citing-application、exact-synonym |
| OEW-K-0295 | 多語能力 | OEW-R-09 | 多語多文化能力（R-08）；多語能力（plurilingual competence）（R-09） | citing-application、exact-synonym |
| OEW-K-0296 | 語言覺察 | OEW-R-09 | 教師語言覺察（R-08）；語言覺察（language awareness）（R-09） | citing-application、exact-synonym |
| OEW-K-0308 | 等待時間 | OEW-R-09 | 等待時間一／二（wait time 1 / 2）（R-09）；等待時間（R-16） | citing-application、exact-synonym |
| OEW-K-0324 | CEFR描述語與級別 | OEW-R-10 | CEFR can-do 描述（A1–C2、Pre-A1）（R-08）；描述語 descriptors 與級別 bands（R-10）；CEFR 描述語對應學習者表現，非文本屬性（R-13） | citing-application、exact-synonym |
| OEW-K-0358 | 螺旋課程 | OEW-R-11 | 螺旋重訪（R-08）；螺旋課程（spiral curriculum）（R-11） | citing-application、exact-synonym |
| OEW-K-0372 | 建構對齊 | OEW-R-11 | 建構對齊（constructive alignment）（R-11）；可觀察學習目標與對齊基準｜目標—活動—評量三方對齊（Instructional Alignment）（R-12） | citing-application、exact-synonym |
| OEW-K-0373 | 教師能動性 | OEW-R-11 | 教師能動性（teacher agency，生態取向）（R-11）；能動性（agency）（R-21） | citing-application、exact-synonym |
| OEW-K-0386 | 實施忠實度 | OEW-R-11 | 忠實度（fidelity）（R-11）；實施忠誠度（R-16）；實施忠實度與調適（R-19） | citing-application、exact-synonym、translation-variant |
| OEW-K-0394 | 歸因保守原則 | OEW-R-11 | 歸因保守原則（R-11）；歸因謹慎（關聯≠因果）（R-16） | citing-application、exact-synonym |
| OEW-K-0396 | 鷹架 | OEW-R-12 | 鷹架三要件（依表現調整、逐步撤除、責任轉移）（R-08）；鷹架與撤除（scaffolding and fading）（R-09）；示範、範例漸隱與權變鷹架｜鷹架三核心特徵（Contingency, Fading, Transfer of Responsibility）（R-12）；鷹架 scaffolding 與逐步撤除（R-17） | citing-application、exact-synonym |
| OEW-K-0397 | 修訂版Bloom分類 | OEW-R-12 | 修訂版 Bloom 二維分類（R-11）；可觀察學習目標與對齊基準｜修訂版 Bloom 二維分類矩陣（Knowledge × Cognitive Process）（R-12） | citing-application、exact-synonym |
| OEW-K-0418 | 認知示範 | OEW-R-12 | 示範、範例漸隱與權變鷹架｜認知示範與完整範例學習（Cognitive Modeling & Worked Examples）（R-12）；認知示範（cognitive modeling）（R-18） | citing-application、exact-synonym |
| OEW-K-0427 | 詞彙覆蓋率 | OEW-R-13 | 詞彙覆蓋率校準難度（R-08）；詞彙覆蓋（lexical coverage）與 95%／98% 經驗法則及其不確定性（R-13） | citing-application、exact-synonym |
| OEW-K-0456 | 形成性評量 | OEW-R-14 | 形成性 formative（R-10）；形成 formative（R-14） | citing-application、exact-synonym |
| OEW-K-0457 | 診斷性評量 | OEW-R-14 | 診斷性 diagnostic（R-10）；診斷 diagnostic（R-14） | citing-application、exact-synonym |
| OEW-K-0458 | 利害關係 | OEW-R-14 | 利害關係 stakes（R-10）；利害關係 stakes（R-14） | exact-synonym |
| OEW-K-0459 | 評量藍圖 | OEW-R-14 | 藍圖 blueprint／規格表 test specifications（R-10）；藍圖 blueprint（R-14） | citing-application、exact-synonym |
| OEW-K-0460 | 差異題項功能 | OEW-R-14 | 差異題項功能 DIF（R-10）；DIF（R-14） | citing-application、exact-synonym |
| OEW-K-0461 | 分析式與整體式評分 | OEW-R-14 | 整體式／分析式量尺 holistic/analytic scales（R-10）；分析／整體 analytic/holistic（R-14） | citing-application、exact-synonym |
| OEW-K-0462 | 評分範例 | OEW-R-14 | 錨定範例 anchor scripts（R-10）；範例 exemplar（R-14） | citing-application、exact-synonym |
| OEW-K-0464 | 一般評量構念 | OEW-R-14 | 構念 construct（R-14）；構念 construct vs. 取用障礙（交 OEW-R-14）（R-17）；構念（R-19） | citing-application、exact-synonym |
| OEW-K-0490 | 一般評量信度 | OEW-R-14 | 信度 reliability（R-14）；信度與測量誤差（R-19） | citing-application、exact-synonym |
| OEW-K-0502 | 構念效度威脅（代表不足／無關變異） | OEW-R-14 | 構念代表不足／無關變異（R-19） | exact-synonym |
| OEW-K-0503 | 資料最小化 | OEW-R-15 | 數據最小化（R-04）；資料最低化（R-15） | exact-synonym、translation-variant |
| OEW-K-0517 | 探究社群 | OEW-R-15 | 探究社群 CoI（R-15）；探究社群三臨場感（R-16） | citing-application、exact-synonym |
| OEW-K-0547 | 對話式教學 | OEW-R-16 | 對話式教學（dialogic teaching）與探索性談話（exploratory talk）（R-09）；對話式教學（R-16） | citing-application、exact-synonym |
| OEW-K-0577 | 通用學習設計 | OEW-R-17 | 通用學習設計（UDL，目標不變路徑多元）（R-11）；UDL 三原則九指引：參與、表徵、行動與表達（R-13） | citing-application |
| OEW-K-0598 | 個別化教育／支持計畫 | OEW-R-17 | IEP 團隊與學生／家長參與（R-17）；個別化教育計畫（IEP）／個別化支持計畫（ISP）（R-20） | citing-application、exact-synonym |
| OEW-K-0609 | 刻意練習 | OEW-R-18 | 個人課堂語料庫（personal phrase bank）與刻意練習（deliberate practice）（R-09）；刻意練習（R-18） | citing-application、exact-synonym |
| OEW-K-0610 | 授課研究 | OEW-R-18 | 形成性檢核、即時調適與課後迭代｜授課研究與臺灣備觀議課（Lesson Study & Public Lesson Observation）（R-12）；授業研究／公開授課循環（R-18） | citing-application、translation-variant |
| OEW-K-0626 | 教練 | OEW-R-18 | 教練（coaching）五特徵（R-18）；教練（coaching）（R-21） | citing-application、exact-synonym |
| OEW-K-0648 | 操作化／操作型定義 | OEW-R-19 | 操作化 operationalization（R-10）；操作型定義（R-19） | citing-application、exact-synonym |
| OEW-K-0686 | 合理調整 | OEW-R-20 | 合理調整（R-04）；合理調整 reasonable accommodation 的脈絡判斷（R-17）；合理調整（R-20） | citing-application、exact-synonym |

## 近義不同構念：保留理由（不得誤合併）

| concept_id | 保留概念 | 主責 | 理由 |
|---|---|---|---|
| OEW-K-0039 | 對話式教育（哲學取向） | OEW-R-01 | 上位哲學取向，與課堂對話式教學分開。模組來源含HOLD 2筆，已排除於正式source_ids。 |
| OEW-K-0132 | 能力取向與轉換因素 | OEW-R-04 | capabilities取向，與溝通能力、素養分開。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0135 | 教師權力邊界 | OEW-R-04 | 與專業邊界、容量邊界條件分開。 |
| OEW-K-0148 | 教師可辯護自主 | OEW-R-04 | 倫理取向，與法規專業自主分開。 |
| OEW-K-0209 | 學習者迴避 | OEW-R-06 | 與程序迴避、利益衝突迴避同名異構。模組來源含HOLD 2筆，已排除於正式source_ids。 |
| OEW-K-0211 | 注意與覺察（noticing） | OEW-R-06 | 指意識到特定語言形式，與一般注意焦點不同。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0218 | 第二語言發展階段 | OEW-R-06 | 與兒童發展、職涯階段分開。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0229 | 糾錯重述（recast） | OEW-R-06 | 與教師改述同名異構。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0230 | 糾錯提示 | OEW-R-06 | 與AI提示規格、教材分層提示同名異構。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0239 | 溝通能力（教學取向） | OEW-R-07 | 與測驗構念版本定義相近但用途不同，保留雙版本待裁決。 |
| OEW-K-0309 | 課堂示範 | OEW-R-09 | 與認知示範、觀察學習示範分開。 |
| OEW-K-0312 | 教師改述（revoicing） | OEW-R-09 | 與糾錯重述（recast）同名異構。 |
| OEW-K-0325 | 語言測驗構念 | OEW-R-10 | 與一般評量構念近義但構念內容為目標語言使用能力，不合併。模組來源全為HOLD，僅作背景。 |
| OEW-K-0326 | 溝通能力（測驗構念） | OEW-R-10 | 與教學取向版本保留雙版本待裁決。模組來源全為HOLD，僅作背景。 |
| OEW-K-0327 | 語言測驗構念代表不足 | OEW-R-10 | 語言測驗特有詮釋，不與一般評量合併。模組來源全為HOLD，僅作背景。 |
| OEW-K-0328 | 語言測驗構念無關變異 | OEW-R-10 | 語言測驗特有詮釋，不與一般評量合併。模組來源全為HOLD，僅作背景。 |
| OEW-K-0332 | 成就測驗 | OEW-R-10 | 測驗目的類型。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0333 | 能力測驗（proficiency） | OEW-R-10 | 測驗目的類型，與能力構念分開。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0335 | 語言測驗真實性 | OEW-R-10 | 指與目標語言使用領域的對應，與一般表現任務真實性不同構念。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0338 | 語言測驗整合任務 | OEW-R-10 | 與技能整合任務分開。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0345 | 語言測驗信度與精確度 | OEW-R-10 | 與一般評量信度分開保留。模組來源含HOLD 2筆，已排除於正式source_ids。 |
| OEW-K-0347 | 語言測驗公平性與可及性 | OEW-R-10 | 與一般評量公平分開保留。模組來源含HOLD 2筆，已排除於正式source_ids。 |
| OEW-K-0349 | 語言測驗倫理規範 | OEW-R-10 | 脈絡特定定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0443 | 多媒體設計原則（一致性／標示／冗餘／鄰近／分段） | OEW-R-13 | 此「一致性」為多媒體連貫原則，與評分者一致性同名異構。 |
| OEW-K-0448 | 數位無障礙（WCAG 2.2 AA） | OEW-R-13 | 與法規無障礙、測驗可及性分開。模組來源含HOLD 3筆，已排除於正式source_ids。 |
| OEW-K-0477 | 表現任務真實性 | OEW-R-14 | 與語言測驗真實性不同構念。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0479 | 學習檔案 | OEW-R-14 | 與教師作品集對象不同。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0489 | 一般評量效度 | OEW-R-14 | 效度屬解讀與使用論證；與語言測驗效度論證、研究效度分開。 |
| OEW-K-0491 | 一般評量公平 | OEW-R-14 | 與語言測驗公平性分開保留。 |
| OEW-K-0492 | 一般評量構念代表不足 | OEW-R-14 | 與語言測驗版本分開保留。 |
| OEW-K-0493 | 一般評量構念無關變異 | OEW-R-14 | 與語言測驗版本分開保留。 |
| OEW-K-0494 | 評量調整 | OEW-R-14 | 評量脈絡調整，與合理調整權利概念分開。 |
| OEW-K-0526 | AI提示規格 | OEW-R-15 | 與糾錯提示同名異構。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0536 | 數位無障礙與通用設計 | OEW-R-15 | 與UDL、法規通用設計分開。 |
| OEW-K-0543 | AI實施公平監測 | OEW-R-15 | 脈絡特定定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0546 | AI實施證據分級 | OEW-R-15 | 脈絡特定定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0551 | 課室覺察（withitness） | OEW-R-16 | 與教師覺察（teacher noticing）同名異構。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0581 | 融合情境教師專業邊界 | OEW-R-17 | 不診斷、不否決核定調整。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0588 | UDL多種表徵 | OEW-R-17 | UDL成分，與知識表徵分開。 |
| OEW-K-0615 | 觀課抽樣 | OEW-R-18 | 與研究抽樣、任務抽樣同名異構。 |
| OEW-K-0647 | 實習同意與保密 | OEW-R-18 | 脈絡特定，保留。模組來源含HOLD 1筆，已排除於正式source_ids。 |
| OEW-K-0670 | 測量效度六面向 | OEW-R-19 | 特定效度面向框架，與一般評量效度分開。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0688 | 法規授權依據 | OEW-R-20 | 與著作權授權同名異構。 |
| OEW-K-0699 | 通報保密 | OEW-R-20 | 與保密義務、實習保密脈絡不同。 |
| OEW-K-0702 | 法規通用設計 | OEW-R-20 | 與通用學習設計UDL近義不同構念。 |
| OEW-K-0703 | 法規無障礙與可及性 | OEW-R-20 | 與數位無障礙分開。 |
| OEW-K-0707 | 法規資料最小必要 | OEW-R-20 | 法律原則，與設計層資料最小化分開。 |
| OEW-K-0708 | 個資告知與同意 | OEW-R-20 | 法律程序，與知情同意倫理概念分開。 |
| OEW-K-0716 | 程序迴避、保密與陳述意見 | OEW-R-20 | 與學習者迴避同名異構。定義待查：02未給定義且01未檢得定義句。 |
| OEW-K-0732 | 教師韌性 | OEW-R-21 | 與學術韌性對象不同。 |
| OEW-K-0744 | 關係專業邊界 | OEW-R-21 | 與融合教師專業邊界、權力邊界分開。 |

## 同名異構與多義詞群（標籤已消歧，後續工單引用須帶 concept_id）

- **一致性**：多媒體連貫原則（OEW-R-13）≠ 評分者一致性指標（OEW-R-10）。
- **提示**：糾錯提示 prompt（OEW-R-06）≠ AI 提示規格（OEW-R-15）≠ 教材分層提示（OEW-R-13）。
- **授權**：法規授權依據（OEW-R-20）≠ 著作權／CC 授權（OEW-R-13）。
- **迴避**：學習者迴避 avoidance（OEW-R-06）≠ 程序迴避（OEW-R-20）≠ 利益衝突迴避（OEW-R-04）。
- **重述**：糾錯重述 recast（OEW-R-06）≠ 教師改述 revoicing（OEW-R-09）。
- **抽樣**：研究抽樣（OEW-R-19）≠ 觀課抽樣（OEW-R-18）≠ 任務抽樣（OEW-R-14）。
- **教師覺察**：課室覺察 withitness（OEW-R-16）≠ 教師覺察 teacher noticing（OEW-R-18）。
- **範例**：完整範例學習 worked examples（OEW-R-12）≠ 評分範例 exemplar／錨定範例（OEW-R-14／R-10）。
- **負荷**：認知負荷（OEW-R-03）≠ 工作負荷（OEW-R-21）≠ 課程超載（OEW-R-11）≠ 選擇負荷（OEW-R-17）。
- **能力**：溝通能力（OEW-R-07／R-10）≠ 能力取向 capabilities（OEW-R-04）≠ 素養 competency（OEW-R-11）≠ 能力測驗 proficiency（OEW-R-10）≠ 課堂語言能力（OEW-R-09）。
- **自主／能動性**：自主需求（OEW-R-02）≠ 啟蒙自主（OEW-R-04）≠ 教師可辯護自主（OEW-R-04）≠ 專業自主（OEW-R-20）≠ 學習者自主（OEW-R-15）≠ 學生／教師能動性（OEW-R-11）。
- **階段**：兒童發展（OEW-R-02）≠ 第二語言發展階段（OEW-R-06）≠ 職涯階段（OEW-R-21）。
- **期望**：教師期望（OEW-R-01）≠ 成功期望（OEW-R-02）≠ 家長期望（OEW-R-21）≠ 標籤與期待（OEW-R-17）。
- **任務**：語言任務 TBLT（OEW-R-07）≠ 測驗任務特徵（OEW-R-10）≠ 表現任務（OEW-R-14）≠ 任務分析（OEW-R-12）≠ 分層任務（OEW-R-17）。
- **調整／調適**：合理調整（權利，OEW-R-20）≠ 評量調整 accommodation（OEW-R-14）≠ 差異化調整面向（OEW-R-17）≠ 即時調適（OEW-R-12）≠ 相互調適（OEW-R-11）。
- **邊界**：教師權力邊界（OEW-R-04）≠ 關係專業邊界（OEW-R-21）≠ 融合情境教師專業邊界（OEW-R-17）≠ 轉介界線（OEW-R-02）≠ 容量邊界條件（OEW-R-03）。
- **量尺／量表／規準**：評分量尺（OEW-R-10）≠ 研究量表（OEW-R-19）≠ 評量規準 rubric（OEW-R-14）≠ 觀察規準（OEW-R-19）。
- **評量／評估／評鑑**：學習評量（OEW-R-14）≠ 課程評估（OEW-R-11）≠ 教材評估（OEW-R-13）≠ 實施評估（OEW-R-15），層級與對象不同，不合併。
- **認同**：專業認同 identity（OEW-R-21）≠ 認同調節 identified regulation（OEW-R-02）。
- **衝突／修復／後果**：關係衝突、利益衝突、價值衝突、衝突升級分屬不同學科；誤解修復（OEW-R-08）≠ 修復式對話（OEW-R-16）≠ 吸收與修復（OEW-R-09）；增強後效（OEW-R-02）≠ 評量後果（OEW-R-14）≠ 教育性後果（OEW-R-16）。
- **規範／規則／程序**：課室規範（OEW-R-16）≠ 考試與溝通規範（OEW-R-05）≠ 規範位階（OEW-R-20）；程序教學（OEW-R-16）≠ 程序正義（OEW-R-04）≠ 取向—設計—程序（OEW-R-07）。
- **安全**：心理安全（OEW-R-02）≠ 保密 vs 安全（OEW-R-04）≠ 兒少保護（OEW-R-20）。
- **偏誤／偏見／錯誤／誤差**：演算法偏誤（OEW-R-15）≠ 發表偏誤（OEW-R-19）≠ 偏見與排除系統（OEW-R-17）；語言錯誤 error（OEW-R-05）≠ 測量誤差（OEW-R-10）。
- **支持系統**：PBIS 三層級（OEW-R-16）≠ MTSS／RTI（OEW-R-17）≠ 教師支持（OEW-R-02）≠ 組織支持（OEW-R-21），對象與層級不同。
- **社群**：探究社群 CoI（OEW-R-15）≠ 專業學習社群 PLC（OEW-R-21）≠ 協作學習／共同建構（OEW-R-03）。
- **作品集／檔案**：學習檔案（OEW-R-14）≠ 教學作品集（OEW-R-18）≠ 發展性／展示性作品集（OEW-R-21）。
- **反思／改進循環**：反思模型（OEW-R-18）≠ 行動研究螺旋（OEW-R-19）≠ PDSA（OEW-R-18）≠ 課程評估迭代（OEW-R-11）≠ 教學證據迭代（OEW-R-12）≠ 政策循環（OEW-R-20），層級不同。
- **文化群**：文化資本（OEW-R-01）≠ 文化回應教學（OEW-R-01）≠ 文化維持教學法 CSP（OEW-R-17）≠ 代表性審查（OEW-R-13）≠ 跨文化溝通能力（OEW-R-08），理論來源與操作不同，保留並互引。
- **回饋層級**：一般評量回饋（OEW-R-14）≠ 糾錯回饋（OEW-R-06）≠ 書面糾正回饋（OEW-R-08）≠ 教材解析式回饋（OEW-R-13）≠ 教師描述性回饋（OEW-R-18）≠ 同儕回饋（學生，OEW-R-14）≠ 同儕觀察（教師，OEW-R-18）。
- **需求層級**：課程需求落差（OEW-R-11）≠ 教材目標／學習需求（OEW-R-13）≠ 心理需求（OEW-R-02）。

## 定義矛盾與待裁決紀錄

| 編號 | 爭議 | 各學科立場 | 本工單處置 | 待裁決責任方 |
|---|---|---|---|---|
| D-1 | 溝通能力雙版本 | OEW-R-07 教學取向四構面 vs OEW-R-10 測驗構念，成分定義相近、用途不同 | 保留雙概念並消歧標籤 | INT-003 知識圖譜整合時裁決是否合併為一概念加用途面向 |
| D-2 | 形成性／診斷性是類型還是功能 | OEW-R-10 列測驗目的類型，OEW-R-14 強調依使用方式判定功能 | 合併至 OEW-R-14，定義採功能說，R-10 為引用應用 | OEW-R-10 維護者確認語言測驗文本是否改寫 |
| D-3 | 公平的定義層級 | 分配正義（OEW-R-04）、實質平等（OEW-R-01／R-20）、評量公平（OEW-R-14）、語言測驗公平性（OEW-R-10）、AI 公平監測（OEW-R-15）並存 | 分開保留，僅實質／形式平等合併 | INT-003 建立上位—下位關係，不直接合併 |
| D-4 | 跨語使用的界線 | OEW-R-07 強調目標語接觸量與逐步撤除，OEW-R-09／R-17 強調語言庫資源運用 | 跨語實踐合併，界線概念保留於 OEW-R-07 | 語言學科群（R-07／R-09／R-17）裁決用量原則表述 |
| D-5 | 譯名不統一 | 知識資金／基金、支架／鷹架、提取／回想練習、授課／授業研究、數據／資料最小化／最低化、忠實度／忠誠度、形成／形成性、構念／構面 | 合併者以主責學科譯名為正式標籤，變體記於定義與 Crosswalk relation | 各學科維護者在下次修訂時統一；正式標籤以本 Inventory 為準 |
| D-6 | 複合原始項目 | 多個原始項目含兩個以上成分（如「中介語與過度類推」映射至中介語，過度類化另有概念） | 保留原貌單一映射，成分遺失風險已標記 | 後續工單引用複合項目時須回查 Crosswalk 原始項目全文 |
| D-7 | background-only 核心概念 | 可理解輸入、攝入、被迫輸出（OEW-R-06 M1）、語言測驗構念群（OEW-R-10 M1）、差異化調整群（OEW-R-17 M4）、教材需求與正確性群（OEW-R-13 M1–M3）之模組來源全為 HOLD 或無登錄 | 標 background-only，排除於正式主張 | 各學科維護者依 INT-001 交接升級來源核驗後，本工單狀態始可轉 active |
| D-8 | 定義缺口 | 181 個概念在 01／02 未檢得定義句 | 標 needs-review 並給模組脈絡與 locator | 各學科維護者補定義；補齊前不得作為正式詞彙表條目 |

一致性確認（無矛盾）：學習風格配對不受證據支持（OEW-R-02／R-03／R-17 一致）、教師期望效應通常小（OEW-R-01／R-17 一致）、CEFR 級別不等於考試分數或文本屬性（OEW-R-08／R-10／R-13 一致）、UDL 不取代個別合理調整（OEW-R-11／R-13／R-17 一致）、AI 偵測分數不等於作弊證據（OEW-R-04／R-15 一致）、重述在班級情境易被誤解（OEW-R-06／R-07／R-09 一致）。

## 閘門判定

**NEEDS REVIEW（映射可用，不得標 DONE）。** 831 個原始項目全數有唯一主映射、760 個正式概念各有一個主責學科、HOLD 來源已排除於正式 `source_ids`；但 181 個概念定義待查、25 個概念僅有 HOLD 或無來源背景、397 個概念缺英文標籤，且定義多為脈絡句暫定版。INT-003 以後可使用本映射與 concept_id，但引用 needs-review／background-only 概念時須揭露其狀態，不得支撐正式核心主張。

## 2026-12-12 agy 複驗修復註記（M-4／m-1／m-5）

8 個上位合成概念（OEW-K-0040、0078、0079、0116、0117、0263、0502、0577）主責學科均無原始項目、來源全來自引用學科；其中 6 個僅映射 1 個原始項目，屬「單項目跨科歸屬／上位合成概念」，非多項目合併群（多項目合併群為 60 群／131 項）。與主責成分概念之階層關聯已於 INT-005／INT-007 補建 `broader_than`（14 條，provisional）與 `related_to`（OEW-K-0078–OEW-K-0067；OEW-K-0263 已有 `contested_with` OEW-K-0253）。`label_en` 空白更正為 397（原誤報 398）。近義保留表理由欄標點黏連已補句號。狀態維持 NEEDS REVIEW。
