# INT-004｜執行紀錄（Execution Record）

- 工單：INT-004 專業術語標準化
- 狀態：**NEEDS REVIEW**（登錄表與風格指南可供後續工單使用；未達 DONE，理由見閘門判定）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-004/`

## 輸入版本

| 輸入 | 版本指紋（sha256 前 12 碼） | 狀態 |
|---|---|---|
| `research/integration/INT-002/Concept-Inventory.csv`（760 概念） | `e5d539933ba6` | NEEDS REVIEW |
| `research/integration/INT-002/Concept-Crosswalk.csv`（831 原始項目） | `1dac4873fe61` | NEEDS REVIEW |
| `research/integration/INT-002/Deduplication-Report.md` | `83c4c48a3671` | NEEDS REVIEW |
| `research/integration/INT-002/Execution-Record.md` | `09baa4fbf301` | NEEDS REVIEW |
| `research/integration/INT-001/Master-Source-Register.csv`（434 筆，QA-003 攝入後） | `cc9a0cf84d62` | NEEDS REVIEW，有條件可用 |
| `research/integration/INT-001/Execution-Record.md` | `1171745af202` | NEEDS REVIEW |

- 前置工單 INT-002（規格要求之前置）與 INT-001 均為 NEEDS REVIEW，本工單依其交接規則使用：`concept_id` 沿用不重配、HOLD 來源不入正式 `source_ids`、needs-review／background-only 概念揭露狀態。
- 21 門學科原始研究成果經 INT-002 映射引用；Phase 1 原始檔未覆寫、未修改。
- 外部權威來源僅作存在與爭議查證（國教院《教育學名詞》與辭書「教學評量」，見風格指南 §9），未逐詞核對。

## 完成項目

1. `Terminology-Register.csv`（550,694 bytes，sha256 前 12 碼 `f074aa99c114`）：760 列，一列綁定一個 `concept_id`，配置 `term_id` OEW-T-0001–OEW-T-0760。欄位含工單最低欄位 `term_id,concept_id,preferred_zh,preferred_en,aliases,context,source_ids,status`，另加 `abbreviation,regional_variants,forbidden_mistranslations,disambiguation_note,verification_basis,owner_subject_id`。CSV 為 UTF-8、首列欄名、多值以分號分隔並正確引號轉義。
2. 首選詞：中文首選詞 760／760 沿用 INT-002 正式標籤；英文首選詞 363 列有值、397 列明標「待確認（來源未給英文）」，未自創對譯。狀態分布：`preferred-provisional` 289、`preferred-zh-only-en-pending` 247、`needs-review-en` 18、`needs-review` 181、`background-only` 25。無任何列標為官方標準。
3. 異名：由 INT-002 Crosswalk 原始項目萃取 469 個異名條目（412 列有異名），含譯名變體（知識基金、支架淡出、授業研究、跨語言實踐、實施忠誠度、數據最小化／資料最低化、人類終判等）；同名異名加學科標記消歧，程式化驗證別名碰撞 0 筆，每個異名恰回到一個 `concept_id`。
4. 縮寫 71 列、跨地區差異註記 88 列（台灣首選 vs 中國大陸常見寫法、英美拼寫）、禁用誤譯註記 496 列、同名異義消歧註記 317 列，逐列寫入登錄表。
5. `Terminology-Style-Guide.md`（14,079 bytes，sha256 前 12 碼 `252da05574c0`）：首選詞／英文標記／縮寫／例外規則、assessment／evaluation／measurement／test 區隔與歷史對譯爭議保留、同名異義核心群、禁用誤譯摘要、台灣與跨地區用語表、搜尋別名與索引規則、權威核對路徑、改名不改 ID 規則。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 所有正式概念有首選詞或待確認狀態 | PASS | 760／760 有中文首選詞；英文 363 有值、397 明標待確認；狀態欄逐列區分五級 |
| 同名異義清楚區隔 | PASS（附條件） | 317 列有消歧註記，風格指南 §5 列核心群與 assessment／evaluation 約定；但溝通能力雙版本（INT-002 D-1）仍待裁決，雙詞條並存 |
| 所有異名可回到原概念 | PASS | 469 個異名條目程式化驗證碰撞 0 筆，各恰映射一個 `concept_id`；搜尋索引規則見風格指南 §8 |
| 未核實譯名不標成官方標準 | PASS | 無 official-standard 狀態；每列 `verification_basis` 明載未逐詞核對官方術語；英文待確認與疑似截斷者明標 |
| 以權威原文或官方用語核對，保留爭議及來源（執行步驟 4） | **NOT TESTED（逐詞）** | 僅查證國教院學術名詞來源存在與評量／evaluation 歷史對譯爭議；760 詞未逐詞比對國教院《教育學名詞》、法規條文或框架原名，核對路徑已寫入風格指南 §9 |
| 輸入、產出及來源 ID 可追溯，並已記錄版本、缺陷及未解假設 | PASS | 輸入指紋見上表；`source_ids` 共 2,409 筆引用全數存在於 INT-001 登錄表、HOLD 混入 0 筆（程式化驗證）；缺陷與假設見下節 |

程式化驗證（獨立重跑）：列數 760、`term_id` 唯一 760、`concept_id` 集合與 INT-002 Inventory 全等、中文首選詞無空值、英文無空值（待確認明標）、別名碰撞 0、來源 ID 缺失 0、HOLD 混入 0、官方標準宣稱 0——全數通過。

## 缺陷及責任方

- 英文待確認 397 個概念（52%）：來源未給英文，未編造。責任方：各學科維護者或詞彙核實工單依風格指南 §9 逐詞核實後回填。
- 英文標籤疑似縮寫／截斷／混中文 18 列（原 5 列 OEW-K-0043 SEL、OEW-K-0341 AUA、OEW-K-0449 sustaining、OEW-K-0555 SEL、OEW-K-0590 Guidelines 3.0；2026-12-12 agy 複驗 M-6 另降 13 列純縮寫／混中文，清單見風格指南 §2；OEW-T-0021 SES 亦僅縮寫、維持 needs-review 並註記）：已標 `needs-review-en`。責任方：各主責學科維護者確認英文全稱後回填。
- 定義待查 181 個概念、background-only 25 個概念：承 INT-002 缺陷，術語狀態同步降級。責任方：各學科維護者補定義、升級來源核驗。
- 中文標籤為短語／對照命題而非單一術語者 140 個（標籤逾 12 字）：已逐列註記，待詞彙審查改寫或拆分；改名不改 `concept_id`。責任方：INT-003 以後或詞彙表工單。
- 未逐詞核對權威術語來源：首選詞僅為專案暫定約定。責任方：後續詞彙核實工單（國教院學術名詞、法規條文、框架原名逐詞比對）。
- `context` 定義要旨取自 INT-002 定義前段截錄，定義本身多為脈絡句暫定版（承 INT-002），非正式詞彙表定義。
- 跨地區差異註記以規則式對照（資料／數據等）產生，未逐詞查證香港、中國大陸教育文本實際用法；僅作搜尋別名，不作同義宣稱。

## 未解假設與限制

- 假設 INT-002 正式標籤可作暫定首選詞；標籤品質（短語化、譯名選擇）未在本工單重新審定。
- 假設 Crosswalk 原始項目涵蓋主要異名；僅出現在學科 01 內文、未列入 02 核心清單的術語與異名不在範圍（承 INT-002 範圍限制）。
- `source_ids` 為模組層級歸屬（承 INT-002 精度限制），不代表每筆來源支撐該詞條譯名；譯名本身未逐詞溯源至來源原文。
- assessment／evaluation 約定為 OEW 專案內區分，與國教院舊辭書對譯不同；對外發布前須決定是否與官方用法對齊。
- 縮寫以規則萃取（大寫詞形），可能漏抽小寫或混合式縮寫；71 列為已登錄下限。

## 閘門判定與交接

**NEEDS REVIEW（可用，不得標 DONE）。** 760 個概念全數有首選詞或待確認狀態、異名映射無碰撞、HOLD 未混入、未核實譯名未冒稱官方；但英文待確認 397 列、定義待查 181 列、background-only 25 列，且權威術語逐詞核對未執行，故不達 DONE。

後續工單引用規則：以 `concept_id` 為鍵、`term_id` 為詞條編號，改名不改 ID；撰寫用首選詞、搜尋索引別名；`disambiguation_note` 有註記者引用必帶 `concept_id`；`preferred-zh-only-en-pending`／`needs-review-en` 不得自創英文；`needs-review`／`background-only` 引用須揭露狀態且不得支撐正式核心主張。升級 DONE 的條件：英文待確認與疑似截斷清零或經裁決保留、權威來源逐詞核對完成並回填 `verification_basis`、短語標籤完成詞彙審查。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW）

M-6：13 列異常英文首選詞（8 純縮寫＋5 混中文）`preferred-provisional`→`needs-review-en`，分布 302/5→289/18，同步 INT-006 `terminology_status`。詳見 `research/integration/INT-FIX-LOG-2026-12-12.md`。
