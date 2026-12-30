# INT-004｜術語撰寫風格指南（Terminology Style Guide）

- 工單：INT-004 專業術語標準化（Phase 2 Knowledge Integration）
- 版本：v0.1，2026-12-12（Asia/Taipei）
- 狀態：**NEEDS REVIEW**（見 `Execution-Record.md` 閘門判定；本指南的首選詞為專案內暫定首選，**不是**官方標準譯名）
- 配套登錄表：`Terminology-Register.csv`（760 列，`term_id` OEW-T-0001–OEW-T-0760，一列綁定一個 INT-002 `concept_id` OEW-K-0001–OEW-K-0760）
- 輸入：INT-002 `Concept-Inventory.csv`／`Concept-Crosswalk.csv`／`Deduplication-Report.md`（NEEDS REVIEW）；INT-001 `Master-Source-Register.csv` 與證據過濾規則（NEEDS REVIEW，有條件可用）；21 門學科原始研究成果經 INT-002 映射引用，未覆寫原始檔。

## 1. 總原則

1. **ID 不隨改名而改。** 詞條以 `concept_id` 為唯一鍵，`term_id` 為本工單配置的詞條編號；首選詞修訂時只改 `preferred_zh`／`preferred_en`，舊名移入 `aliases` 保留映射，廢止詞條保留列並標狀態，不得刪除或重新配號。
2. **首選詞是專案約定，不是官方宣稱。** 本版首選詞沿用 INT-002 正式標籤，未逐詞核對國家教育研究院學術名詞或官方用語（見 §9 核實路徑）。任何文件不得把本登錄表的譯名稱為「官方標準」「教育部核定」或「國教院標準譯名」。
3. **待確認就明標待確認。** 英文來源未給者（397 個概念）`preferred_en` 寫「待確認（來源未給英文）」，撰寫時只用中文首選詞，**不得自創英文對譯**充當術語；需要英文時先走 §9 核實並回填登錄表。
4. **同名異義引用必帶 `concept_id`。** 登錄表 `disambiguation_note` 有註記者（317 列），內文、教材、搜尋結果與 Agent 引用時必須同時給出 `concept_id`，不得只寫中文標籤或英文標籤。
5. **別名只供搜尋，不供撰寫。** `aliases` 與 `regional_variants` 是檢索入口（舊名、譯名變體、跨地區寫法、原始項目全文）；正式撰寫一律用首選詞。例外：引用原文、法規名稱、來源標題時保留原名並註明。
6. **情境涵蓋不只學校。** 首選詞以台灣繁體中文為準，同時保留補習班、線上教學、成人教育情境的稱呼差異（如學生／學員、教師／老師為稱呼別名，非術語首選詞），登錄於 `regional_variants`。

## 2. 狀態定義（`status`）

| status | 列數 | 意義 | 使用規則 |
|---|---:|---|---|
| `preferred-provisional` | 289 | 中英首選詞俱備，有非 HOLD 模組來源 | 可撰寫使用；仍為暫定首選，不得稱官方標準 |
| `preferred-zh-only-en-pending` | 247 | 中文首選詞可用，英文待確認 | 只用中文；英文需求先核實回填 |
| `needs-review-en` | 18 | 英文標籤疑似縮寫／截斷／混中文（原 5 列 OEW-K-0043、OEW-K-0341、OEW-K-0449、OEW-K-0555、OEW-K-0590，＋2026-12-12 agy 複驗 M-6 降級 13 列：純縮寫 OEW-T-0244 TBLT、0270 ER、0280 ICC、0392 CIPP、0413 PS-I、0561 FBI、0585 CSP、0733 PLC；混中文 OEW-T-0303、0380、0384、0393、0612） | 中文可用；英文標籤不得作為完整首選詞引用 |
| `needs-review` | 181 | INT-002 定義待查 | 可引用但須揭露狀態；不得支撐正式核心主張，補定義後再升級 |
| `background-only` | 25 | 模組來源全為 HOLD 或無登錄，`source_ids` 依 INT-001 規則留空 | 僅作背景並揭露二手性；來源升級核驗前不得作正式主張 |

## 3. 首選詞撰寫規則

- 首次出現：`中文首選詞（English preferred term, ABBR）`，例如「形成性評量（formative assessment）」「通用學習設計（Universal Design for Learning, UDL）」；其後用中文首選詞或已定義縮寫。
- 英文首選詞原則小寫（專有名詞、框架名、法規名除外，如 CEFR、Bloom、Rasch）；登錄表保留來源原拼寫，撰寫預設美式拼寫，英式拼寫（如 socialisation）登錄為搜尋別名，同一文件不得混用兩式。
- 中文標籤為短語或對照命題者（140 個概念標籤長度逾 12 字，如「分析（描述內容與要求）vs 評估（判斷對使用者的效果）」）不是單一術語：撰寫時照登錄表引用並帶 `concept_id`，待詞彙審查改寫或拆分前不得自行簡化成新術語。
- 複合概念（含「／」「與」「vs」）不得拆一半引用；成分概念另有 `concept_id` 者分別引用。
- 數字、級別與版本寫法照來源（如 CEFR A1–C2、WCAG 2.2 AA、UDL Guidelines 3.0），不得省略版本號冒充通稱。

## 4. 縮寫規則

- 登錄表 `abbreviation` 有值者 71 列；縮寫首次出現必須給全稱（中文首選詞＋英文全稱），其後才可單用縮寫。
- 同縮寫多義或與常識衝突者必須全稱並帶 `concept_id`，例如 FBI 在 OEW-K-0561 為 function-based intervention（功能本位介入），不得只寫 FBI；SEL（OEW-K-0043／OEW-K-0555）、AUA（OEW-K-0341）目前只有縮寫、英文全稱待核實，撰寫用中文首選詞。
- 不得自創縮寫；新縮寫須先回填登錄表並註明來源。
- 法規、框架與工具的官方縮寫（CEFR、UDL、IEP／ISP、DIF、PRISMA、RCT、IRB）保留原縮寫，中文首選詞在首次出現時並列。

## 5. 同名異義區隔（核心群）

下表為 INT-002 同名異構清單與本工單消歧的撰寫約定；完整逐列註記見登錄表 `disambiguation_note`。

| 群 | 約定 |
|---|---|
| **assessment／evaluation／measurement／test** | OEW 內部約定：**評量 = assessment**（蒐集學習者證據並詮釋，如形成性評量 formative assessment）；**評估 = evaluation／appraisal**（對課程、教材、方案或實施作價值判斷，如教材評估、實施評估）；**評鑑 = evaluation**（制度或方案層級的正式評鑑）；**測量 = measurement**（依規則賦予數值）；**測驗 = test／testing**（工具／事件／施測歷程）。不得互譯。**爭議保留**：國家教育研究院舊辭書以「教學評量」對譯 Instructional Evaluation（見 §9），顯示台灣歷史用法中評量／evaluation 曾對應；本約定是 OEW 專案內區分，引用舊文獻時保留原文對譯並註明，不回改來源。 |
| 一致性 | 多媒體設計 coherence（OEW-K-0443）≠ 評分者一致性 rater agreement／consistency（OEW-K-0352 群） |
| 提示 | 糾錯提示 prompt（OEW-R-06）≠ AI 提示規格（OEW-R-15）≠ 教材分層提示 hint（OEW-R-13） |
| 授權 | 法規授權 authorization（OEW-R-20）≠ 著作權授權 licensing（OEW-R-13） |
| 迴避 | 學習者迴避 avoidance ≠ 程序／利益衝突迴避 recusal |
| 重述／改述 | 糾錯重述 recast ≠ 教師改述 revoicing |
| 抽樣 | 研究抽樣 ≠ 觀課抽樣 ≠ 任務抽樣，須註明對象 |
| 覺察 | 課室覺察 withitness ≠ 教師覺察 teacher noticing |
| 範例 | 完整範例 worked example ≠ 評分範例 exemplar／錨定範例 anchor script |
| 能力 | 溝通能力（教學取向 OEW-K-0239／測驗構念 OEW-K-0326，雙版本待裁決）≠ 能力取向 capabilities ≠ 素養 competency ≠ 能力測驗 proficiency |
| 自主／能動性 | autonomy ≠ agency，不得無條件互譯 |
| 調整／調適 | 合理調整 reasonable accommodation（權利）≠ 評量調整 accommodation（評量脈絡）≠ 差異化調整 ≠ 即時調適 |
| 公平／平等 | fairness ≠ equity（實質公平）≠ equality（形式平等），須分列 |
| 效度／信度／公平／真實性／構念 | 一般評量版（OEW-R-14）與語言測驗版（OEW-R-10）分列保留，引用帶 `concept_id` |
| 通用設計 | 通用學習設計 UDL ≠ 法規通用設計 ≠ 數位無障礙與通用設計 |
| 無障礙／可及性 | 數位無障礙 accessibility（WCAG）≠ 法規無障礙 ≠ 語言測驗可及性 |
| 作品集／檔案 | 學習檔案（學習者 portfolio）≠ 教學作品集（教師 portfolio） |
| 回饋 | 評量回饋 ≠ 糾錯回饋 ≠ 書面糾正回饋 ≠ 同儕回饋，須註明層級 |
| 社群 | 探究社群 CoI ≠ 專業學習社群 PLC |
| 認同 | 專業認同 identity ≠ 認同調節 identified regulation |
| 負荷 | 認知負荷 cognitive load ≠ 工作負荷 workload |
| 邊界 | 權力／關係／專業／轉介／容量邊界須註明脈絡 |
| 安全 | 心理安全 psychological safety ≠ 兒少保護 ≠ 保密安全 |
| 偏誤／偏見 | bias（演算法／發表等）≠ prejudice |
| 需求 | 課程需求 ≠ 教材需求 ≠ 心理需求 |

## 6. 禁用誤譯（摘要）

逐列禁用註記見登錄表 `forbidden_mistranslations`（496 列有值）。高頻禁例：

- 構念 ≠ concept（應 construct）；效度 ≠ effectiveness（應 validity）；信度 ≠ credibility（應 reliability）。
- 形成性 ≠ forming（formative）；總結性 ≠ concluding（summative）。
- 知識資金 ≠ knowledge fund（funds of knowledge）；「知識基金」僅搜尋別名。
- 授課研究 ≠ teaching research 泛稱（lesson study）；「授業研究」僅搜尋別名。
- 跨語實踐 ≠ cross-language practice（translanguaging）；「跨語言實踐」僅搜尋別名。
- 實施忠實度 ≠ loyalty（implementation fidelity）；「實施忠誠度」僅搜尋別名。
- 引導淡出 ≠ guidance disappearance（guidance fading）；「支架淡出」僅搜尋別名，鷹架 scaffolding 不得只寫 scaffold。
- 資料最小化：「數據最小化／資料最低化」僅搜尋別名；台灣正式撰寫用「資料」不用「數據」。
- 人類最終責任：「人類終判」僅搜尋別名。
- 可理解度 intelligibility、易懂度 comprehensibility、口音程度 accentedness 三者不得混譯。
- 英文待確認或疑似截斷者，不得自創或補完英文並標為標準譯名。

## 7. 台灣用語與跨地區差異

登錄表 `regional_variants` 有值者 88 列。原則：台灣繁體首選詞撰寫，跨地區寫法只作搜尋別名並註明地區，不自動視為同義。

| 台灣首選 | 跨地區／別名（僅搜尋） | 備註 |
|---|---|---|
| 資料 | 數據（中國大陸常見） | 「數據」在台灣多指數值資料，義域較窄 |
| 軟體 | 軟件 | |
| 網路 | 網絡 | |
| 影片 | 視頻 | |
| 品質 | 質量 | 「質量」另有物理量義，慎用 |
| 計畫 | 計劃 | 規劃 planning 為不同概念 |
| 回饋 | 反饋 | |
| 資訊 | 信息 | |
| 評量 | 評價／評估（中國大陸教育文本） | 義域須核對，不自動等同 |
| 學生 | 學員（成人／補習班情境稱呼） | 情境別名，非同義首選 |
| 教師 | 老師（稱呼） | 非正式術語 |
| 課綱 | — | 台灣指課程綱要，勿泛譯 syllabus |

英式／美式拼寫差異（-isation／-ization、behaviour／behavior 等）登錄為搜尋別名；撰寫預設美式，專有名詞與來源原名保留原拼寫。

## 8. 搜尋別名與索引規則

1. 索引鍵：`concept_id`、`term_id`、中文首選詞、英文首選詞（待確認者不索引假英文）、`aliases`、`abbreviation`、`regional_variants` 中的別名詞形。
2. `aliases` 來自 INT-002 Crosswalk 原始項目（469 個異名條目，412 列有異名）；同名異名已加學科標記消歧（如「構念 construct [OEW-R-10]」），程式化驗證別名碰撞 0 筆——每個異名恰回到一個 `concept_id`。
3. 搜尋命中別名時，結果必須顯示首選詞與 `concept_id`，並在同名異義群顯示消歧註記；不得把別名當首選詞呈現。
4. 改名、廢止或合併概念時，舊首選詞與舊異名全部保留為別名映射至現行 `concept_id`；`concept_id` 不回收、不重配。
5. 新增別名須註明來源（原始項目、地區用法、舊版名稱）；無來源的猜測別名不得入表。

## 9. 權威核對路徑與爭議保留

本版**未**逐詞核對下列權威來源；升級為「官方／權威核實」狀態前必須逐詞查證並在 `verification_basis` 回填來源與日期：

- 國家教育研究院「雙語詞彙、學術名詞暨辭書資訊網」（terms.naer.edu.tw）及《教育學名詞》（2015 年版，國家教育研究院主編）——教育學術名詞的主要台灣權威來源。本工單僅確認該來源存在與性質（學術名詞審譯、2015 年電子書），未逐詞比對 760 個概念。
- 法規用語：全國法規資料庫現行條文（OEW-R-20 相關詞條，如合理調整、個別化教育計畫），使用前查現行條文，本指南不作法律判斷。
- 框架原名：CEFR（Council of Europe）、UDL Guidelines（CAST）、WCAG 2.2（W3C）等以原發布者用語為準。
- 已知爭議：(1) 評量／evaluation 歷史對譯（國教院辭書「教學評量 = Instructional Evaluation」）與本指南 §5 專案約定不同，保留雙軌並註明；(2) 溝通能力雙版本（INT-002 D-1）未裁決，雙詞條並存；(3) 譯名變體（INT-002 D-5）已定首選詞，變體降為搜尋別名，各學科原文修訂時再統一。

外部查證紀錄（2026-12-12 檢索，僅支撐上述來源存在與爭議敘述，不支撐逐詞譯名）：

- 國家教育研究院《教育學名詞》電子書序文（學術名詞審譯沿革、雙語詞彙暨學術名詞資訊網）：https://teric.naer.edu.tw/wSite/PDFReader?xmlId&fileName=1444895425463&format=pdf
- 國家教育研究院辭書「教學評量」（英文 Instructional Evaluation，教育大辭書，2000）：https://pedia.cloud.edu.tw/Entry/Detail/?title=教學評量&search=鄰通知

## 10. 例外

- 引用原文、法規名稱、書名與來源標題：保留原名與原拼寫，不套首選詞。
- 人名、機構名、測驗專名（如 Rasch、Bloom）：保留原文，中文首選詞並列說明。
- 使用者自述、學生作品與訪談逐字稿：不改寫為術語首選詞。
- 本指南與登錄表衝突時，以登錄表逐列 `status` 與 `disambiguation_note` 為準，並回報修訂指南。
