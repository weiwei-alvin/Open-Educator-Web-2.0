# INT-007｜全站教育知識地圖（Master Education Knowledge Map）

- 版本：v0.2-needs-review（2026-12-12 agy 複驗修復後，Asia/Taipei）
- 狀態：**NEEDS REVIEW**——圖譜結構完整且通過機讀驗證，但證據層未達 Phase 2 gate PASS（見 `Knowledge-Release-Manifest.md`）。不得宣稱知識完整或已驗證定版。
- 機讀檔：`Knowledge-Nodes.csv`（2,000 節點）、`Knowledge-Edges.csv`（6,173 邊，UTF-8、首列欄名）
- 輸入：INT-001 至 INT-006 全部成果（皆 NEEDS REVIEW）＋ Phase 1 研究（21 門 × 8 檔，經 INT-001 Input-Manifest 追溯）；原檔未覆寫。

## 1. 圖譜結構

節點八類：domain 5、subject 21、module 157、concept 760、source（canonical）393、claim 434、research_question 125、knowledge_gap 105。
欄位語意（agy m-7）：`owner_subject_id` 依節點類型承載不同格式——單一 `OEW-R-xx`（多數節點）、空值（domain）、分號多值（共享 source，如 `OEW-R-05;OEW-R-07`）、`ALL-21`（跨學科 knowledge_gap）；機讀解析不得一律作單一外鍵處理。
邊十三類：contains 1,063、supported_by_source 2,815、addresses_concept 904、evidenced_by_claim 573、affects_subject 325（ALL-21 跨學科缺口展開至 21 學科）、required_prerequisite 226、recommended_prerequisite 73、applied_in 65、cited_by_subject 76、related_to 24、broader_than 14、contested_with 2、contrasts_with 1。邊層級排除：`evidenced_by_claim`／`addresses_concept` 之 status 已對終點降級（excluded-hold／background-only／needs-review），單表篩選不漏防（agy M-1）。

證據鏈：`research_question → addresses_concept → concept → supported_by_source → source`，及 `research_question → evidenced_by_claim → claim → supported_by_source → source`；概念另有 module／subject／domain 主分類（contains）與 term_id（INT-004）。來源邊 note 保留 original_source_id，可回溯 INT-001 登錄；概念—來源為模組層級歸屬（INT-002 精度限制），不代表每筆來源逐概念支撐。

狀態即使用許可：`active` 概念（554）可作正式建議依據（仍受來源 decision 範圍限制）；`needs-review`（181，定義待查）與 `background-only`（25，來源全 HOLD 或無登錄）**排除於正式核心主張**，僅作背景並揭露；`excluded-hold` 主張 87 筆／來源節點 78 筆不得支撐正式主張（差額源於 6 組混合等級 canonical 來源取最高已核驗等級升格 active，主張可用性以 claim status 為準，見 Manifest）；`conditional` 主張 62 筆限摘錄範圍、核心數字須全文複核。程式化驗證：active 概念來源 HOLD 混入 0 筆。

## 2. 五領域、21 學科、模組與覆蓋

| 領域 | 學科 | 模組數 | 概念 | active | needs-review | background-only | 研究問題覆蓋（INT-003） |
|---|---|---:|---:|---:|---:|---:|---|
| OEW-D01 教育基礎 | OEW-R-01 教育學基礎 | 8 | 40 | 31 | 9 | 0 | covered 2, covered-with-limits 3 |
| | 模組：OEW-M-0001 教育的目的與功能；OEW-M-0002 制度的形成：大眾教育與民族國家；OEW-M-0003 制度誘因：分流、考試與影子教育；OEW-M-0004 文化資本與社會再製；OEW-M-0005 機會不均的實證圖像；OEW-M-0006 學習場域光譜與終身學習；OEW-M-0007 文化回應與家庭知識；OEW-M-0008 教師的公平行動 | | | | | | |
| OEW-D01 教育基礎 | OEW-R-02 教育心理學 | 8 | 39 | 31 | 8 | 0 | covered 4, covered-with-limits 1 |
| | 模組：OEW-M-0009 發展與個別差異；OEW-M-0010 學習理論透鏡；OEW-M-0011 自我決定與獎賞；OEW-M-0012 期望—價值與成本；OEW-M-0013 自我效能、歸因與心態；OEW-M-0014 自我調節與後設認知；OEW-M-0015 師生關係、歸屬感與成就情緒；OEW-M-0016 整合診斷與支持設計 | | | | | | |
| OEW-D01 教育基礎 | OEW-R-03 學習科學 | 7 | 38 | 38 | 0 | 0 | covered 4, partial 2 |
| | 模組：OEW-M-0017 注意與工作記憶；OEW-M-0018 長期記憶與認知負荷；OEW-M-0019 練習的科學；OEW-M-0020 遷移與專家—新手差異；OEW-M-0021 協作與情境學習；OEW-M-0022 神經迷思與證據判讀；OEW-M-0023 學習的測量：表現、保持與遷移 | | | | | | |
| OEW-D01 教育基礎 | OEW-R-04 教育哲學與倫理 | 7 | 37 | 26 | 11 | 0 | covered 5, covered-with-limits 1 |
| | 模組：OEW-M-0024 教育目的與哲學傳統；OEW-M-0025 知識、權威、自由與民主；OEW-M-0026 教育正義與平等；OEW-M-0027 教師權力與責任；OEW-M-0028 倫理兩難、隱私與公平；OEW-M-0029 教師自主與問責；OEW-M-0030 整合：可辯護的倫理判斷 | | | | | | |
| OEW-D02 語言教育專精 | OEW-R-05 英語語言學 | 8 | 44 | 27 | 17 | 0 | covered 1, covered-with-limits 2, gap-blocking 3, partial 1 |
| | 模組：OEW-M-0031 語音學與音韻學；OEW-M-0032 形態學與構詞；OEW-M-0033 句法；OEW-M-0034 語意與搭配；OEW-M-0035 語用與篇章；OEW-M-0036 語料庫與語域；OEW-M-0037 英語變體、世界英語與語言意識；OEW-M-0038 診斷整合：錯誤分析 | | | | | | |
| OEW-D02 語言教育專精 | OEW-R-06 第二語言習得 | 6 | 35 | 24 | 6 | 5 | covered 2, covered-with-limits 2, gap-blocking 2 |
| | 模組：OEW-M-0039 輸入、輸出與互動；OEW-M-0040 中介語與遷移；OEW-M-0041 注意、顯性與隱性學習；OEW-M-0042 習得順序與發展差異；OEW-M-0043 年齡、動機、情意與多語；OEW-M-0044 回饋、糾錯與教學介入 | | | | | | |
| OEW-D02 語言教育專精 | OEW-R-07 語言教學法 | 7 | 30 | 30 | 0 | 0 | covered 6 |
| | 模組：OEW-M-0045 語言教學法的歷史譜系與分析架構；OEW-M-0046 溝通能力與溝通式教學法（CLT 與行動導向）；OEW-M-0047 任務型（TBLT）與內容與語言整合教學（CLIL）；OEW-M-0048 形式聚焦（Focus on Form）與明示／隱示教學；OEW-M-0049 多模態（Multimodality）與教學性跨語資源；OEW-M-0050 課堂互動與口語糾錯回饋機制；OEW-M-0051 後方法與情境化方法選擇與組合原則 | | | | | | |
| OEW-D02 語言教育專精 | OEW-R-08 英語學科教學專業 | 8 | 30 | 22 | 8 | 0 | covered 3, covered-with-limits 2, partial 1 |
| | 模組：OEW-M-0052 程度分級與學習進程；OEW-M-0053 字彙、文法與發音；OEW-M-0054 聽力與閱讀；OEW-M-0055 口說與寫作；OEW-M-0056 語篇與跨文化溝通；OEW-M-0057 常見錯誤與鷹架；OEW-M-0058 整合技能與任務設計；OEW-M-0059 學科教學知識 PCK | | | | | | |
| OEW-D02 語言教育專精 | OEW-R-09 教師語言能力與課堂語言 | 7 | 30 | 30 | 0 | 0 | covered 5, covered-with-limits 1 |
| | 模組：OEW-M-0060 教師一般語言能力與教學專用語言；OEW-M-0061 課堂言談與互動結構；OEW-M-0062 指令、提問與示範；OEW-M-0063 解釋和改述；OEW-M-0064 回饋與糾錯語言；OEW-M-0065 語音清晰度、語域與語用敏感度；OEW-M-0066 多語支援、語碼轉換與自我提升 | | | | | | |
| OEW-D02 語言教育專精 | OEW-R-10 語言測驗與評量 | 8 | 34 | 25 | 5 | 4 | covered 3, covered-with-limits 2, partial 1 |
| | 模組：OEW-M-0067 語言能力與構念；OEW-M-0068 目標語言使用領域與任務特徵；OEW-M-0069 測驗目的與類型；OEW-M-0070 聽說讀寫題型與真實性；OEW-M-0071 效度論證；OEW-M-0072 信度、公平性與反撥效應；OEW-M-0073 量尺與評分者一致性；OEW-M-0074 CEFR 等架構與分數解讀 | | | | | | |
| OEW-D03 課程與教學 | OEW-R-11 課程設計 | 8 | 38 | 30 | 8 | 0 | covered-with-limits 4, partial 2 |
| | 模組：OEW-M-0075 需求分析與情境分析；OEW-M-0076 課程目標與能力架構；OEW-M-0077 課程設計模式；OEW-M-0078 內容選擇與範圍；OEW-M-0079 序列與學習進程；OEW-M-0080 對齊與銜接；OEW-M-0081 課程實施與調適；OEW-M-0082 課程評估與迭代 | | | | | | |
| OEW-D03 課程與教學 | OEW-R-12 教學設計 | 7 | 31 | 31 | 0 | 0 | covered 1, covered-with-limits 5 |
| | 模組：OEW-M-0083 學習任務分析與起點診斷；OEW-M-0084 可觀察學習目標與對齊基準；OEW-M-0085 教學設計模式與脈絡選用；OEW-M-0086 活動順序與認知需求設計；OEW-M-0087 示範、範例漸隱與權變鷹架；OEW-M-0088 引導練習、回饋迴圈與獨立遷移；OEW-M-0089 形成性檢核、即時調適與課後迭代 | | | | | | |
| OEW-D03 課程與教學 | OEW-R-13 教材設計與資源發展 | 8 | 29 | 17 | 0 | 12 | covered-with-limits 2, partial 1, gap-blocking 3 |
| | 模組：OEW-M-0090 需求與適配判斷；OEW-M-0091 教材評估與分析；OEW-M-0092 內容正確性查核；OEW-M-0093 難度與分級；OEW-M-0094 文字與多媒體設計；OEW-M-0095 鷹架、練習與回饋設計；OEW-M-0096 無障礙與文化適切性；OEW-M-0097 OER、授權與品質驗收 | | | | | | |
| OEW-D03 課程與教學 | OEW-R-14 教育評量 | 8 | 47 | 40 | 7 | 0 | covered 5, covered-with-limits 1 |
| | 模組：OEW-M-0098 評量目的與構念；OEW-M-0099 三種評量功能；OEW-M-0100 題項設計；OEW-M-0101 表現與歷程證據；OEW-M-0102 規準與評分；OEW-M-0103 回饋與能動性；OEW-M-0104 品質檢查；OEW-M-0105 解讀與決策 | | | | | | |
| OEW-D03 課程與教學 | OEW-R-15 數位教育與人工智慧 | 8 | 44 | 19 | 25 | 0 | covered 3, covered-with-limits 3 |
| | 模組：OEW-M-0106 數位與媒體資訊素養；OEW-M-0107 技術整合框架；OEW-M-0108 混成與線上學習設計；OEW-M-0109 AI 原理與限制；OEW-M-0110 提示設計與輸出查核；OEW-M-0111 誠信、偏誤、資料治理與無障礙；OEW-M-0112 教師主導的人機協作；OEW-M-0113 實施評估與改進 | | | | | | |
| OEW-D04 課室與教育實踐 | OEW-R-16 班級經營與課室互動 | 7 | 30 | 10 | 20 | 0 | covered 1, covered-with-limits 3, partial 2 |
| | 模組：OEW-M-0114 規範與程序；OEW-M-0115 關係、心理安全與正向支持；OEW-M-0116 行為功能與分層預防；OEW-M-0117 提問、討論與互動公平；OEW-M-0118 衝突修復與去升級；OEW-M-0119 線上與多元場域經營；OEW-M-0120 以證據反思與調整 | | | | | | |
| OEW-D04 課室與教育實踐 | OEW-R-17 差異化與融合教育 | 7 | 32 | 23 | 5 | 4 | covered 2, covered-with-limits 1, partial 3 |
| | 模組：OEW-M-0121 融合的價值、權利與邊界；OEW-M-0122 看見差異：準備度、語言文化與資源；OEW-M-0123 通用學習設計 UDL：事前移除障礙；OEW-M-0124 差異化教學：依證據持續調整；OEW-M-0125 身心差異、合理調整與個別化支持；OEW-M-0126 多層次支持、協作與轉介；OEW-M-0127 避免標籤與公平評量 | | | | | | |
| OEW-D04 課室與教育實踐 | OEW-R-18 教學實習與反思實踐 | 8 | 39 | 22 | 17 | 0 | covered 1, covered-with-limits 1, partial 4 |
| | 模組：OEW-M-0128 教學證據與教師覺察；OEW-M-0129 觀課與教學實習模式；OEW-M-0130 微型教學與演練；OEW-M-0131 回饋與同儕觀察；OEW-M-0132 反思模型；OEW-M-0133 批判反思與假設檢驗；OEW-M-0134 教學作品集與證據主張；OEW-M-0135 改進循環、指標與倫理 | | | | | | |
| OEW-D05 教師專業與教育治理 | OEW-R-19 教育研究方法 | 8 | 38 | 24 | 14 | 0 | covered 3, covered-with-limits 2, partial 1 |
| | 模組：OEW-M-0136 研究問題與文獻回顧；OEW-M-0137 量化、質性與混合方法；OEW-M-0138 抽樣與研究設計；OEW-M-0139 因果推論與效度威脅；OEW-M-0140 測量與構念；OEW-M-0141 資料分析與結果解讀；OEW-M-0142 行動研究與設計研究；OEW-M-0143 研究倫理、開放科學與可重現性 | | | | | | |
| OEW-D05 教師專業與教育治理 | OEW-R-20 教育政策、法規與學生權益 | 8 | 43 | 31 | 12 | 0 | covered 4, covered-with-limits 1, partial 1 |
| | 模組：OEW-M-0144 規範位階與場域定性（Norm Hierarchy & Setting Classification）；OEW-M-0145 教育權、公平與反歧視；OEW-M-0146 兒少保護與責任通報；OEW-M-0147 合理調整、通用設計與融合；OEW-M-0148 隱私、個資與數位權利；OEW-M-0149 程序正義、申訴與救濟；OEW-M-0150 教師權責與專業自主；OEW-M-0151 政策形成、執行與國際比較 | | | | | | |
| OEW-D05 教師專業與教育治理 | OEW-R-21 教師專業關係、職涯與福祉 | 6 | 32 | 23 | 9 | 0 | covered 3, covered-with-limits 2, partial 1 |
| | 模組：OEW-M-0152 專業認同與職涯階段；OEW-M-0153 同儕社群、導師與合作；OEW-M-0154 教師與家長溝通；OEW-M-0155 專業邊界及衝突；OEW-M-0156 工作負荷、職業倦怠與組織支持；OEW-M-0157 持續專業發展、作品集與職涯規劃 | | | | | | |

學科編號注意：subject_id（OEW-R-xx）與網站 site_discipline_id（DISC-xx）於 09–19 號錯位（INT-006 §7），跨系統引用必帶兩者對照，禁止只寫數字。概念類型（INT-006）435 列為預設構念類暫定、8 個概念模組歸屬暫定，引用須揭露；網站知識圖譜 39／63 個 KN 節點無單一正式概念對應，未納入本圖譜正式節點，不得當正式概念引用。

## 3. 連結規則（繼承 INT-005）

- 必要先備僅 226 條模組→模組邊（active）可作硬性門檻，DFS 驗證無循環；建議先備 73（provisional）、相關／應用／對照／爭議不得作門檻。
- 逐概念必要先備未建（模組粒度）；R-12 先備強度衝突 13 條已降級 provisional，待 R-12 維護者裁決。
- 跨學科引用（cited_by_subject 76）不改主責學科；同名異義概念引用必帶 concept_id（INT-004 消歧）。

## 4. 缺口（不得以圖譜完整掩蓋證據缺口）

- 研究問題：covered 58、covered-with-limits 39、partial 20、**gap-blocking 8**（OEW-R-05-Q2／Q4／Q6 形態學、語意、語料庫與語域；OEW-R-06-Q1 輸入輸出互動、Q2 中介語與遷移；OEW-R-13-Q1 教材需求與適讀性、Q4 鷹架練習回饋、Q5 無障礙與文化適切性）。
- 缺口 backlog 105 列全 open：核心阻斷 13、重要缺漏 68、延伸 24（`knowledge_gap` 節點含 owner 與 acceptance）。
- 英文術語待確認 397／760、權威術語逐詞核對未執行（INT-004）；授權補登、撤回查核、法規定期重查未完成（INT-001）。

核心阻斷缺口清單：

| gap_id | 學科 | 理由（節錄） | 責任方 |
|---|---|---|---|
| INT003-G-001 | OEW-R-05 | OEW-R-05-Q2 形態學與構詞：非HOLD主張僅1筆，低於跨研究概括所需；HOLD占2/3。非HOLD主張1筆、HOLD 2筆，依INT-001規則不得支撐正式核心主張。 | OEW-R-05 研究工單維護者回補；INT-001 複驗 |
| INT003-G-002 | OEW-R-05 | OEW-R-05-Q4 語意：非HOLD主張僅1筆，低於跨研究概括所需；HOLD占2/3。非HOLD主張1筆、HOLD 2筆，依INT-001規則不得支撐正式核心主張。 | OEW-R-05 研究工單維護者回補；INT-001 複驗 |
| INT003-G-003 | OEW-R-05 | OEW-R-05-Q6 語料庫與語域：非HOLD主張僅1筆，低於跨研究概括所需；HOLD占2/3。非HOLD主張1筆、HOLD 2筆，依INT-001規則不得支撐正式核心主張。 | OEW-R-05 研究工單維護者回補；INT-001 複驗 |
| INT003-G-004 | OEW-R-06 | OEW-R-06-Q1 輸入、輸出與互動：01本題引用來源全為HOLD或無可用主張；HOLD占5/5；background-only概念5個；active概念僅1/6。非HOLD主 | OEW-R-06 研究工單維護者回補；INT-001 複驗 |
| INT003-G-005 | OEW-R-06 | OEW-R-06-Q2 中介語與遷移：非HOLD主張僅1筆，低於跨研究概括所需；HOLD占2/3。非HOLD主張1筆、HOLD 2筆，依INT-001規則不得支撐正式核心主張。 | OEW-R-06 研究工單維護者回補；INT-001 複驗 |
| INT003-G-006 | OEW-R-13 | OEW-R-13-Q1 教材需求與適讀性：01本題引用來源全為HOLD或無可用主張；HOLD占2/2；background-only概念8個；active概念僅0/8；05未檢得與 | OEW-R-13 研究工單維護者回補；INT-001 複驗 |
| INT003-G-007 | OEW-R-13 | OEW-R-13-Q4 鷹架、練習和回饋：非HOLD主張僅1筆，低於跨研究概括所需；HOLD占2/3。非HOLD主張1筆、HOLD 2筆，依INT-001規則不得支撐正式核心主張。 | OEW-R-13 研究工單維護者回補；INT-001 複驗 |
| INT003-G-008 | OEW-R-13 | OEW-R-13-Q5 無障礙與文化適切性：非HOLD主張僅1筆，低於跨研究概括所需；HOLD占3/4。非HOLD主張1筆、HOLD 3筆，依INT-001規則不得支撐正式核心主張 | OEW-R-13 研究工單維護者回補；INT-001 複驗 |
| INT003-G-054 | OEW-R-06 | 概念狀態：background-only 5個、needs-review（定義待查）6個／主責概念35個（INT-002）。background-only不得支撐正式主張；need | INT-002 交接之各學科維護者 |
| INT003-G-056 | OEW-R-10 | 概念狀態：background-only 4個、needs-review（定義待查）5個／主責概念34個（INT-002）。background-only不得支撐正式主張；need | INT-002 交接之各學科維護者 |
| INT003-G-058 | OEW-R-13 | 概念狀態：background-only 12個、needs-review（定義待查）0個／主責概念29個（INT-002）。background-only不得支撐正式主張；nee | INT-002 交接之各學科維護者 |
| INT003-G-061 | OEW-R-17 | 概念狀態：background-only 4個、needs-review（定義待查）5個／主責概念32個（INT-002）。background-only不得支撐正式主張；need | INT-002 交接之各學科維護者 |
| INT003-G-066 | ALL-21 | INT-001 M-1：HOLD主張87/434（20.0%），集中OEW-R-05（18/29）、OEW-R-13（10/20）、OEW-R-06與OEW-R-11（各9/20） | 各學科維護者／後續研究工單；INT-001複驗 |

## 5. 教師問題追溯示範

### 5.1 提取練習（可用）
教師問：「學生背了就忘，怎麼安排練習？」→ OEW-R-03-Q3「提取練習、間隔、交錯與精緻化」（covered）→ OEW-K-0092 提取練習 retrieval practice（active，OEW-M-0019 練習的科學，locator `OEW-R-03/02-knowledge-map.md:L44`）→ 來源 OEW-SRC-0049（Dunlosky et al. 有效學習技巧）、OEW-SRC-0050（練習測驗後設分析）等 6 筆非 HOLD 來源。結論可作正式建議，範圍限來源 decision（多為摘要核對 PASS-WITH-SCOPE，不得擴大至未讀全文細節）。

### 5.2 語言評量（部分可用、核心構念被排除）
教師問：「我的英語測驗到底測到什麼？」→ OEW-R-10-Q1「語言能力與構念」（partial）→ OEW-K-0325 語言測驗構念為 **background-only**（模組來源全 HOLD），依規則**不得支撐正式核心主張**，須揭露並待來源升級；相對地 OEW-K-0335 語言測驗真實性（active，OEW-M-0070）有 OEW-SRC-0188／0189 支撐，Q3 為 covered-with-limits，可在限制內使用。一般評量構念（OEW-K-0464，R-14）與語言測驗構念為近義不同構念（INT-002 保留未合併），引用必帶 concept_id。

### 5.3 融合教育（可用但調整面向被排除）
教師問：「班上有特殊需求學生，作業要怎麼調整？」→ OEW-R-17-Q4「身心差異與合理調整」（covered）→ OEW-K-0596 調整 accommodation vs. 修改（active，OEW-M-0125）→ OEW-SRC-0316、OEW-SRC-0308《特殊教育法》及 OEW-SRC-0307（CRPD 一般性意見，conditional 限摘錄）；但 OEW-K-0592 內容／過程／成果／環境四調整面向、OEW-K-0593 分層任務、OEW-K-0594 彈性分組皆 background-only，**排除於正式建議**，僅作背景。法規主張須定期重查版本（INT-001）。

## 6. 使用限制

本圖譜是整合與追溯工具，不是證據升級：分類、連結與節點存在不提高任何概念／主張的證據等級。**Phase 2 gate 未 PASS 前，Phase 3 僅得建立非阻斷草案，不得宣稱 `COMP-005` 通過或啟動 Phase 4 正式移交**；使用範圍與排除清單見 `Knowledge-Release-Manifest.md`。
