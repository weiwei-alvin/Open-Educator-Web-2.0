# Teacher Education Curriculum Blueprint（21 門教師培育課程總藍圖）

- 版本：v0.2-needs-review（2026-12-12，Asia/Taipei）；工單 CURR-001
- 狀態：**NEEDS REVIEW — 前置 gate 未 PASS，本藍圖僅在排除範圍內先行規劃，不得宣稱 Phase 2／3 已驗收、課程已核准上架或具官方認證效力。**
- 輸入（上游版本 v0.2-needs-review）：INT-007（Knowledge-Nodes.csv `5f44bae32859`、Knowledge-Edges.csv `1183ebdf8867`、Knowledge-Release-Manifest.md `9598dcffee47`）、COMP-005（Master-Teacher-Competency-Framework.md `646a00835d3e`）、COMP-001 Competency-Register.csv `191f68824e72`、21 門 `disciplines/OEW-R-01..21/04-learning-path.md`、既有 `docs/curriculum-map.md` `49708af8362a`、`micro-modules.json` `0620dc5e9a6d`、`backward-design-module.json` `d3dd0615d5b3`（sha256 前 12 碼）。
- ID 規則：course_id OEW-COURSE-01..21 與 subject_id OEW-R-01..21 一一對應；domain_id OEW-D01–D05；module_id、competency_id 沿前置配置，未重編。

## 1. 排除範圍（繼承，不得作正式主張）

1. INT-007 六項：background-only 概念 25、needs-review 概念 181、HOLD 主張 87（conditional 62 核心數字未複核不得正式引用）、gap-blocking 8 題（R-05 Q2/Q4/Q6、R-06 Q1/Q2、R-13 Q1/Q4/Q5）與 partial 20 題未覆蓋部分、provisional 關係 107 條不得作硬門檻、英文術語待確認 397 不得自創對譯。
2. COMP-005：4 項 needs-review 能力 OEW-C-0023（調整輸入輸出互動）、OEW-C-0045（評估選擇改作教材）、OEW-C-0049（界定評量構念）、OEW-C-0063（差異化彈性分組）**不列入 Course-Catalog.csv 的 competency_ids**；僅在 Course-Competency-Matrix.csv 以 `role=excluded-needs-review, target_level=none-excluded` 保留追溯（共 5 列，OEW-C-0049 同時涉 COURSE-10／14）。受影響課程（06、10、13、14、17，及 gap-blocking 的 05）在核心主張補證前不得宣稱完整覆蓋該能力。
3. 僅 74 項 provisional 能力作形成性課程規劃依據；不排名、不總分、不認證、不宣稱學分或官方資格等價；provisional 相依不設硬門檻。

## 2. 修習原則（設計假設）

- **不強制全修 21 門。** 分三型：共同核心 12 門（02、03、04、11、12、13、14、15、16、17、18、20）、語言專精核心 6 門（05–10，僅語言教師）、選修 3 門（01 基礎素養、19 進階探究、21 職涯福祉）。非語言教師不修 05–10；語言教師以共同核心＋語言專精為主軸，選修依診斷與職涯階段。
- **先備為建議序列、非硬門檻**（INT-007 provisional 關係不得作門檻；COMP 相依為設計假設）：prerequisite_ids 可由 COMP-004 診斷證據豁免或改序；教師逐項確認／拒絕診斷假設，未確認不產生短板結論。
- **目標等級**：課程出口以 COMP-002 L2（引導式應用）為設計目標（COURSE-01 為 L1 入門）；L3（獨立實踐）須真實場域證據與複核，**修畢課程不自動等同 L3**，更不等同任何外部級別。COURSE-18 無真實場域者以模擬達 L2。
- **時數為暫定設計假設**（estimated_hours，±30%）：依 INT-007 模組數（每門 6–8 模組、共 157）與各門 04-learning-path 已述時數校準（COURSE-07 依 28–36 小時取 32；COURSE-14 依 12–18 小時加實踐取 18）。21 門合計 496 小時（29,760 分鐘）僅為總規劃規模估算，其中 6 個 blocked 單元佔 525 分鐘（8.75 小時，COURSE-10 75 分、COURSE-13 270 分、COURSE-16 105 分、COURSE-17 75 分）屬補證後規劃值；**現行可修習時數 487.25 小時（29,235 分鐘）**，對外宣稱須拆列，不得以 496 小時宣稱可修習量，**非學分、非認證時數、未經學習者實測**；實際節奏依場域（一對一／補習班／線上／成人）調適，實踐任務可嵌入日常教學。
- **場域調適**：每門保留學校、補習班、線上、成人教育情境（語言專精門另含雙語／CLIL 者依能力 contexts）；不保存可識別學生資料，證據去識別（承 COMP-003）。
- **共享能力不重複計證**：同一 competency_id 可由兩門課程共同發展（matrix role 皆 core），證據只計一次，由診斷決定主修路徑，避免重複修習。

## 3. 五領域與 21 門課程


### OEW-D01 教育基礎

#### OEW-COURSE-01 教育學基礎（OEW-R-01）
- 型態／受眾：選修・基礎素養；所有場域教師（尤其初任、轉場域者）。入門：無；具教學經驗者可診斷跳修。建議先備：無。暫定時數：24 小時（設計假設）。目標：L1。狀態：provisional-needs-review。
- 核心模組：OEW-M-0001 教育的目的與功能；OEW-M-0002 制度的形成：大眾教育與民族國家；OEW-M-0003 制度誘因：分流、考試與影子教育；OEW-M-0004 文化資本與社會再製；OEW-M-0005 機會不均的實證圖像；OEW-M-0006 學習場域光譜與終身學習；OEW-M-0007 文化回應與家庭知識；OEW-M-0008 教師的公平行動。
- 預期能力（provisional）：OEW-C-0001 辨識教育目的與制度脈絡（L1）；OEW-C-0002 明示隱含規則並設計公平參與（L1）；OEW-C-0003 運用學習者知識資金與文化資源（L1）；OEW-C-0004 判讀分布、不均機制與證據強度（L1）；OEW-C-0005 處理倫理兩難並辯護專業抉擇（L1）。
- 範圍分工：主責制度與公平脈絡判讀；倫理抉擇主責在 COURSE-04，法規主責在 COURSE-20。
#### OEW-COURSE-02 教育心理學（OEW-R-02）
- 型態／受眾：共同核心；所有場域教師。入門：無。建議先備：無。暫定時數：26 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0009 發展與個別差異；OEW-M-0010 學習理論透鏡；OEW-M-0011 自我決定與獎賞；OEW-M-0012 期望—價值與成本；OEW-M-0013 自我效能、歸因與心態；OEW-M-0014 自我調節與後設認知；OEW-M-0015 師生關係、歸屬感與成就情緒；OEW-M-0016 整合診斷與支持設計。
- 預期能力（provisional）：OEW-C-0007 判讀發展、個別差異與學習理論透鏡（L2）；OEW-C-0008 動機分診與自主支持（L2）；OEW-C-0009 設計精熟經驗、校準難度並維護心理安全（L2）；OEW-C-0010 教導自我調節策略（L2）；OEW-C-0015 辨識證據邊界、迷思宣稱與轉介時機（L2）；OEW-C-0057 設計關係、心理安全與公平互動（L2）。
- 範圍分工：主責發展、動機與個別差異；認知機制主責在 COURSE-03，課室關係實作主責在 COURSE-16。
#### OEW-COURSE-03 學習科學（OEW-R-03）
- 型態／受眾：共同核心；所有場域教師。入門：建議先修 COURSE-02（可診斷豁免）。建議先備：OEW-COURSE-02。暫定時數：24 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0017 注意與工作記憶；OEW-M-0018 長期記憶與認知負荷；OEW-M-0019 練習的科學；OEW-M-0020 遷移與專家—新手差異；OEW-M-0021 協作與情境學習；OEW-M-0022 神經迷思與證據判讀；OEW-M-0023 學習的測量：表現、保持與遷移。
- 預期能力（provisional）：OEW-C-0010 教導自我調節策略（L2）；OEW-C-0011 設計負荷管理教學序列（L2）；OEW-C-0012 安排提取、間隔與交錯練習（L2）；OEW-C-0013 設計共同建構協作活動（L2）；OEW-C-0014 界定遷移主張並測量保持與遷移（L2）；OEW-C-0015 辨識證據邊界、迷思宣稱與轉介時機（L2）。
- 範圍分工：主責注意、記憶、練習與遷移；語言習得機制主責在 COURSE-06。
#### OEW-COURSE-04 教育哲學與倫理（OEW-R-04）
- 型態／受眾：共同核心；所有場域教師。入門：建議先修 COURSE-01（可診斷豁免）。建議先備：OEW-COURSE-01。暫定時數：22 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0024 教育目的與哲學傳統；OEW-M-0025 知識、權威、自由與民主；OEW-M-0026 教育正義與平等；OEW-M-0027 教師權力與責任；OEW-M-0028 倫理兩難、隱私與公平；OEW-M-0029 教師自主與問責；OEW-M-0030 整合：可辯護的倫理判斷。
- 預期能力（provisional）：OEW-C-0001 辨識教育目的與制度脈絡（L2）；OEW-C-0005 處理倫理兩難並辯護專業抉擇（L2）；OEW-C-0006 設計權威邊界與公平分配（L2）；OEW-C-0069 落實資料最低化、無障礙與誠信公平審查（L2）。
- 範圍分工：主責倫理判斷與權力邊界；具體法規查驗主責在 COURSE-20。

### OEW-D02 語言教育專精

#### OEW-COURSE-05 英語語言學（OEW-R-05）
- 型態／受眾：語言專精核心；英語教師（學校／補習班／線上／成人）。入門：無硬門檻；入門診斷英語知識起點。建議先備：無。暫定時數：26 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply。
- 核心模組：OEW-M-0031 語音學與音韻學；OEW-M-0032 形態學與構詞；OEW-M-0033 句法；OEW-M-0034 語意與搭配；OEW-M-0035 語用與篇章；OEW-M-0036 語料庫與語域；OEW-M-0037 英語變體、世界英語與語言意識；OEW-M-0038 診斷整合：錯誤分析。
- 預期能力（provisional）：OEW-C-0016 說明聲音系統與可理解性判準（L2）；OEW-C-0017 說明構詞、句法、語意與語用分工（L2）；OEW-C-0018 依目標語域排序教學優先級並查證用法（L2）；OEW-C-0019 設計形式—意義—使用整合練習（L2）；OEW-C-0020 分析學習者錯誤並區分評判準（L2）。
- 範圍分工：主責語言系統知識；技能教學設計主責在 COURSE-08，課堂語言主責在 COURSE-09。gap-blocking Q2/Q4/Q6 未解，相關主張排除。
#### OEW-COURSE-06 第二語言習得（OEW-R-06）
- 型態／受眾：語言專精核心；語言教師。入門：建議先修 COURSE-03（可診斷豁免）。建議先備：OEW-COURSE-03。暫定時數：22 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply。
- 核心模組：OEW-M-0039 輸入、輸出與互動；OEW-M-0040 中介語與遷移；OEW-M-0041 注意、顯性與隱性學習；OEW-M-0042 習得順序與發展差異；OEW-M-0043 年齡、動機、情意與多語；OEW-M-0044 回饋、糾錯與教學介入。
- 預期能力（provisional）：OEW-C-0021 以中介語與發展證據解釋學習者語言（L2）；OEW-C-0022 區分顯性／隱性知識與測量落差（L2）；OEW-C-0024 以多語整體觀規劃語言庫支持（L2）；OEW-C-0027 選擇糾錯回饋類型、時機與語言（L2）。
- **排除（needs-review，不得作正式主張）**：OEW-C-0023 調整輸入、輸出、互動比例並促進注意。
- 範圍分工：主責習得機制解釋；教學法組合主責在 COURSE-07。OEW-C-0023 與 gap-blocking Q1/Q2 排除，不得作正式核心主張。
#### OEW-COURSE-07 語言教學法（OEW-R-07）
- 型態／受眾：語言專精核心；語言教師。入門：建議先修 COURSE-06（可診斷豁免）。建議先備：OEW-COURSE-06。暫定時數：32 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0045 語言教學法的歷史譜系與分析架構；OEW-M-0046 溝通能力與溝通式教學法（CLT 與行動導向）；OEW-M-0047 任務型（TBLT）與內容與語言整合教學（CLIL）；OEW-M-0048 形式聚焦（Focus on Form）與明示／隱示教學；OEW-M-0049 多模態（Multimodality）與教學性跨語資源；OEW-M-0050 課堂互動與口語糾錯回饋機制；OEW-M-0051 後方法與情境化方法選擇與組合原則。
- 預期能力（provisional）：OEW-C-0024 以多語整體觀規劃語言庫支持（L2）；OEW-C-0027 選擇糾錯回饋類型、時機與語言（L2）；OEW-C-0029 辨析教學法假設並依場域組合迭代（L2）；OEW-C-0030 設計真實溝通互動活動（L2）；OEW-C-0031 規劃任務型與內容整合教學流程（L2）；OEW-C-0032 在溝通脈絡嵌入形式聚焦（L2）；OEW-C-0033 運用多模態與跨語資源支持學習（L2）。
- 範圍分工：主責教學法假設與組合；技能別設計主責在 COURSE-08（時數依 04-learning-path 28–36 小時）。
#### OEW-COURSE-08 英語學科教學專業（OEW-R-08）
- 型態／受眾：語言專精核心；英語教師。入門：建議先修 COURSE-05、COURSE-07（可診斷豁免）。建議先備：OEW-COURSE-05;OEW-COURSE-07。暫定時數：26 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0052 程度分級與學習進程；OEW-M-0053 字彙、文法與發音；OEW-M-0054 聽力與閱讀；OEW-M-0055 口說與寫作；OEW-M-0056 語篇與跨文化溝通；OEW-M-0057 常見錯誤與鷹架；OEW-M-0058 整合技能與任務設計；OEW-M-0059 學科教學知識 PCK。
- 預期能力（provisional）：OEW-C-0020 分析學習者錯誤並區分評判準（L2）；OEW-C-0034 校準程度難度並累積學科教學知識（L2）；OEW-C-0035 設計接收技能教學（L2）；OEW-C-0036 設計產出技能教學（L2）；OEW-C-0037 設計整合與跨文化中介任務（L2）。
- 範圍分工：主責技能教學與 PCK；語言知識本身主責在 COURSE-05。
#### OEW-COURSE-09 教師語言能力與課堂語言（OEW-R-09）
- 型態／受眾：語言專精核心；英語教師（實體／線上）。入門：建議先修 COURSE-05（可診斷豁免）。建議先備：OEW-COURSE-05。暫定時數：20 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0060 教師一般語言能力與教學專用語言；OEW-M-0061 課堂言談與互動結構；OEW-M-0062 指令、提問與示範；OEW-M-0063 解釋和改述；OEW-M-0064 回饋與糾錯語言；OEW-M-0065 語音清晰度、語域與語用敏感度；OEW-M-0066 多語支援、語碼轉換與自我提升。
- 預期能力（provisional）：OEW-C-0025 下達指令、示範、解釋與改述（L2）；OEW-C-0026 提問、等待與追問（L2）；OEW-C-0027 選擇糾錯回饋類型、時機與語言（L2）；OEW-C-0028 調整語音清晰度、語域與多語使用並自我評估（L2）。
- 範圍分工：主責課堂語言產出與互動；一般課室經營主責在 COURSE-16。
#### OEW-COURSE-10 語言測驗與評量（OEW-R-10）
- 型態／受眾：語言專精核心；語言教師、需設計／判讀語言測驗者。入門：建議先修 COURSE-14（可診斷豁免）。建議先備：OEW-COURSE-14。暫定時數：26 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply。
- 核心模組：OEW-M-0067 語言能力與構念；OEW-M-0068 目標語言使用領域與任務特徵；OEW-M-0069 測驗目的與類型；OEW-M-0070 聽說讀寫題型與真實性；OEW-M-0071 效度論證；OEW-M-0072 信度、公平性與反撥效應；OEW-M-0073 量尺與評分者一致性；OEW-M-0074 CEFR 等架構與分數解讀。
- 預期能力（provisional）：OEW-C-0050 審查效度、信度、公平性與反撥（L2）；OEW-C-0051 設計評量藍圖、題項與表現任務（L2）；OEW-C-0052 建立並使用評分規準與量尺（L2）；OEW-C-0053 解讀溝通結果並作教學決策（L2）；OEW-C-0055 評估科技評分、評量後果與負荷並迭代系統（L2）。
- **排除（needs-review，不得作正式主張）**：OEW-C-0049 界定評量目的、構念與主張。
- 範圍分工：主責語言測驗構念與量尺；一般評量主責在 COURSE-14。OEW-C-0049 排除，構念群 background-only。

### OEW-D03 課程與教學

#### OEW-COURSE-11 課程設計（OEW-R-11）
- 型態／受眾：共同核心；所有場域教師、課程規劃者。入門：建議先修 COURSE-03（可診斷豁免）。建議先備：OEW-COURSE-03。暫定時數：26 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0075 需求分析與情境分析；OEW-M-0076 課程目標與能力架構；OEW-M-0077 課程設計模式；OEW-M-0078 內容選擇與範圍；OEW-M-0079 序列與學習進程；OEW-M-0080 對齊與銜接；OEW-M-0081 課程實施與調適；OEW-M-0082 課程評估與迭代。
- 預期能力（provisional）：OEW-C-0038 執行需求情境分析並辨課程層級模式（L2）；OEW-C-0039 以逆向設計規劃目標、證據與學習經驗（L2）；OEW-C-0040 決定範圍序列並製作對齊銜接圖（L2）；OEW-C-0044 形成性檢核、即時調適與證據迭代（L2）。
- 範圍分工：主責課程層級範圍序列與對齊；單元／課堂層級設計主責在 COURSE-12。
#### OEW-COURSE-12 教學設計（OEW-R-12）
- 型態／受眾：共同核心；所有場域教師。入門：建議先修 COURSE-11（可診斷豁免）。建議先備：OEW-COURSE-11。暫定時數：24 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0083 學習任務分析與起點診斷；OEW-M-0084 可觀察學習目標與對齊基準；OEW-M-0085 教學設計模式與脈絡選用；OEW-M-0086 活動順序與認知需求設計；OEW-M-0087 示範、範例漸隱與權變鷹架；OEW-M-0088 引導練習、回饋迴圈與獨立遷移；OEW-M-0089 形成性檢核、即時調適與課後迭代。
- 預期能力（provisional）：OEW-C-0011 設計負荷管理教學序列（L2）；OEW-C-0038 執行需求情境分析並辨課程層級模式（L2）；OEW-C-0039 以逆向設計規劃目標、證據與學習經驗（L2）；OEW-C-0041 分析學習任務與起點瓶頸（L2）；OEW-C-0042 設計示範、鷹架與漸隱（L2）；OEW-C-0043 選用教學模式並守護活動順序與認知需求（L2）；OEW-C-0044 形成性檢核、即時調適與證據迭代（L2）。
- 範圍分工：主責任務分析、鷹架與形成性調適；教材本身主責在 COURSE-13。
#### OEW-COURSE-13 教材設計與資源發展（OEW-R-13）
- 型態／受眾：共同核心；所有場域教師、教材選用／改作者。入門：建議先修 COURSE-12（可診斷豁免）。建議先備：OEW-COURSE-12。暫定時數：24 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply。
- 核心模組：OEW-M-0090 需求與適配判斷；OEW-M-0091 教材評估與分析；OEW-M-0092 內容正確性查核；OEW-M-0093 難度與分級；OEW-M-0094 文字與多媒體設計；OEW-M-0095 鷹架、練習與回饋設計；OEW-M-0096 無障礙與文化適切性；OEW-M-0097 OER、授權與品質驗收。
- 預期能力（provisional）：OEW-C-0046 設計教材難度、多媒體與練習回饋結構（L2）；OEW-C-0047 執行無障礙、文化適切與授權修訂（L2）；OEW-C-0048 以試用證據評估修訂教材並反思偏見（L2）。
- **排除（needs-review，不得作正式主張）**：OEW-C-0045 評估、選擇與改作教材。
- 範圍分工：主責教材評估改作與授權；OEW-C-0045 與 gap-blocking Q1/Q4/Q5 排除，需求／正確性群 background-only。
#### OEW-COURSE-14 教育評量（OEW-R-14）
- 型態／受眾：共同核心；所有場域教師。入門：建議先修 COURSE-03（可診斷豁免）。建議先備：OEW-COURSE-03。暫定時數：18 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply。
- 核心模組：OEW-M-0098 評量目的與構念；OEW-M-0099 三種評量功能；OEW-M-0100 題項設計；OEW-M-0101 表現與歷程證據；OEW-M-0102 規準與評分；OEW-M-0103 回饋與能動性；OEW-M-0104 品質檢查；OEW-M-0105 解讀與決策。
- 預期能力（provisional）：OEW-C-0050 審查效度、信度、公平性與反撥（L2）；OEW-C-0051 設計評量藍圖、題項與表現任務（L2）；OEW-C-0052 建立並使用評分規準與量尺（L2）；OEW-C-0053 解讀溝通結果並作教學決策（L2）；OEW-C-0054 提供可行動回饋並安排修訂（L2）；OEW-C-0055 評估科技評分、評量後果與負荷並迭代系統（L2）。
- **排除（needs-review，不得作正式主張）**：OEW-C-0049 界定評量目的、構念與主張。
- 範圍分工：主責一般評量與回饋；語言測驗專門主責在 COURSE-10。OEW-C-0049 排除（時數依 04-learning-path 12–18 小時加實踐）。
#### OEW-COURSE-15 數位教育與人工智慧（OEW-R-15）
- 型態／受眾：共同核心（進階選修延伸）；所有場域教師（線上／混成優先）。入門：建議先修 COURSE-12（可診斷豁免）。建議先備：OEW-COURSE-12。暫定時數：20 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0106 數位與媒體資訊素養；OEW-M-0107 技術整合框架；OEW-M-0108 混成與線上學習設計；OEW-M-0109 AI 原理與限制；OEW-M-0110 提示設計與輸出查核；OEW-M-0111 誠信、偏誤、資料治理與無障礙；OEW-M-0112 教師主導的人機協作；OEW-M-0113 實施評估與改進。
- 預期能力（provisional）：OEW-C-0065 判讀數位媒體、整合框架與證據性質（L2）；OEW-C-0066 理解 LLM 限制並執行輸出查核（L2）；OEW-C-0067 設計混成與線上活動（L2）；OEW-C-0068 設計護欄式 AI 任務並評估續用停用（L2）；OEW-C-0069 落實資料最低化、無障礙與誠信公平審查（L2）。
- 範圍分工：主責數位／AI 判讀與護欄；教材授權主責在 COURSE-13，資料法規主責在 COURSE-20。

### OEW-D04 課室與教育實踐

#### OEW-COURSE-16 班級經營與課室互動（OEW-R-16）
- 型態／受眾：共同核心；所有場域教師（一對一／線上含調適）。入門：建議先修 COURSE-02（可診斷豁免）。建議先備：OEW-COURSE-02。暫定時數：22 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply（含 blocked 單元 OEW-U-0120，僅部分完成）。
- 核心模組：OEW-M-0114 規範與程序；OEW-M-0115 關係、心理安全與正向支持；OEW-M-0116 行為功能與分層預防；OEW-M-0117 提問、討論與互動公平；OEW-M-0118 衝突修復與去升級；OEW-M-0119 線上與多元場域經營；OEW-M-0120 以證據反思與調整。
- 預期能力（provisional）：OEW-C-0056 教會並維持規範、程序與關鍵流程（L2）；OEW-C-0057 設計關係、心理安全與公平互動（L2）；OEW-C-0058 以行為功能描述事件並去升級修復（L2）；OEW-C-0059 遷移經營設計並以低負擔指標評估（L2）；OEW-C-0060 辨識經營邊界、轉介與通報時機（L2）。
- 範圍分工：主責規範、參與與修復；差異化設計主責在 COURSE-17。
#### OEW-COURSE-17 差異化與融合教育（OEW-R-17）
- 型態／受眾：共同核心；所有場域教師。入門：建議先修 COURSE-02、COURSE-16（可診斷豁免）。建議先備：OEW-COURSE-02;OEW-COURSE-16。暫定時數：22 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review-exclusions-apply。
- 核心模組：OEW-M-0121 融合的價值、權利與邊界；OEW-M-0122 看見差異：準備度、語言文化與資源；OEW-M-0123 通用學習設計 UDL：事前移除障礙；OEW-M-0124 差異化教學：依證據持續調整；OEW-M-0125 身心差異、合理調整與個別化支持；OEW-M-0126 多層次支持、協作與轉介；OEW-M-0127 避免標籤與公平評量。
- 預期能力（provisional）：OEW-C-0060 辨識經營邊界、轉介與通報時機（L2）；OEW-C-0061 區分融合、UDL、差異化與合理調整（L2）；OEW-C-0062 以 UDL 設計共同目標多路徑學習（L2）；OEW-C-0064 在層級支持中協作、監測、轉介並檢驗公平（L2）。
- **排除（needs-review，不得作正式主張）**：OEW-C-0063 依形成性證據實施差異化與彈性分組。
- 範圍分工：主責 UDL 與融合邊界；OEW-C-0063 排除，差異化調整群 background-only，不得作正式核心主張。
#### OEW-COURSE-18 教學實習與反思實踐（OEW-R-18）
- 型態／受眾：共同核心・實踐型；具真實教學場域者；無場域者以模擬達 L2。入門：建議先修 COURSE-12、COURSE-16。建議先備：OEW-COURSE-12;OEW-COURSE-16。暫定時數：26 小時（設計假設）。目標：L2（L3 延伸須真實證據）。狀態：provisional-needs-review。
- 核心模組：OEW-M-0128 教學證據與教師覺察；OEW-M-0129 觀課與教學實習模式；OEW-M-0130 微型教學與演練；OEW-M-0131 回饋與同儕觀察；OEW-M-0132 反思模型；OEW-M-0133 批判反思與假設檢驗；OEW-M-0134 教學作品集與證據主張；OEW-M-0135 改進循環、指標與倫理。
- 預期能力（provisional）：OEW-C-0070 設計觀課、演練與再教循環（L2）；OEW-C-0071 給出描述性回饋並完成批判反思（L2）；OEW-C-0072 建構作品集條目並完成改進循環（L2）。
- 範圍分工：主責觀課、演練、反思與作品集；研究設計主責在 COURSE-19。L3 須真實場域證據，課程完成不自動等同 L3。

### OEW-D05 教師專業與教育治理

#### OEW-COURSE-19 教育研究方法（OEW-R-19）
- 型態／受眾：選修・進階；欲做課堂探究／行動研究者。入門：建議先修 COURSE-14（可診斷豁免）。建議先備：OEW-COURSE-14。暫定時數：26 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0136 研究問題與文獻回顧；OEW-M-0137 量化、質性與混合方法；OEW-M-0138 抽樣與研究設計；OEW-M-0139 因果推論與效度威脅；OEW-M-0140 測量與構念；OEW-M-0141 資料分析與結果解讀；OEW-M-0142 行動研究與設計研究；OEW-M-0143 研究倫理、開放科學與可重現性。
- 預期能力（provisional）：OEW-C-0073 辨識研究問題、證據宣稱並批判閱讀（L2）；OEW-C-0074 設計小規模探究並治理資料、限定結論（L2）。
- 範圍分工：主責研究問題、設計與結論限定；反思實踐主責在 COURSE-18。
#### OEW-COURSE-20 教育政策、法規與學生權益（OEW-R-20）
- 型態／受眾：共同核心；台灣場域所有教師。入門：建議先修 COURSE-04（可診斷豁免）。建議先備：OEW-COURSE-04。暫定時數：22 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0144 規範位階與場域定性（Norm Hierarchy & Setting Classification）；OEW-M-0145 教育權、公平與反歧視；OEW-M-0146 兒少保護與責任通報；OEW-M-0147 合理調整、通用設計與融合；OEW-M-0148 隱私、個資與數位權利；OEW-M-0149 程序正義、申訴與救濟；OEW-M-0150 教師權責與專業自主；OEW-M-0151 政策形成、執行與國際比較。
- 預期能力（provisional）：OEW-C-0075 辨別法規層級、權利原則並查驗法源（L2）；OEW-C-0076 維護資料最小化、啟動適當程序並避免越權（L2）。
- 範圍分工：主責法規層級、權利與程序查驗（台灣脈絡）；不提供法律意見，個案須查驗現行法源／專業諮詢。
#### OEW-COURSE-21 教師專業關係、職涯與福祉（OEW-R-21）
- 型態／受眾：選修；所有場域教師（職涯轉換期優先）。入門：建議先修 COURSE-04、COURSE-18（可診斷豁免）。建議先備：OEW-COURSE-04;OEW-COURSE-18。暫定時數：18 小時（設計假設）。目標：L1-L2。狀態：provisional-needs-review。
- 核心模組：OEW-M-0152 專業認同與職涯階段；OEW-M-0153 同儕社群、導師與合作；OEW-M-0154 教師與家長溝通；OEW-M-0155 專業邊界及衝突；OEW-M-0156 工作負荷、職業倦怠與組織支持；OEW-M-0157 持續專業發展、作品集與職涯規劃。
- 預期能力（provisional）：OEW-C-0077 設計家長溝通、邊界與同儕支持（L2）；OEW-C-0078 定位認同職涯、分析負荷並規劃持續發展（L2）。
- 範圍分工：主責認同、關係、邊界與負荷；倫理判斷主責在 COURSE-04。

## 4. 課程—模組—能力對齊摘要

- 21 門 ↔ 157 個 INT-007 module 節點全數歸屬（每門 6–8 個，見 Course-Catalog.csv module_ids）；模組粒度一致性未評估（繼承 INT-007 缺陷），CURR-002／003 須再驗。
- 74 項 provisional 能力全數至少對應一門課程（matrix core 94 列，含共享能力跨門重複）；4 項 needs-review 僅以 excluded 列追溯。能力—概念錨定沿 COMP-001／005（313 引用、active 概念），本工單未新增能力或概念。
- 跨學科分工以各門「範圍分工」為準：知識主責門與實作主責門分離（如 05 知識／08 技能設計、11 課程層級／12 課堂層級、14 一般評量／10 語言測驗、04 倫理判斷／20 法規查驗），避免同主題多門重複宣稱主責。

## 5. 與既有 15 門課程／curriculum-map 的對照（reconcile）

既有資產與本藍圖是**不同粒度、並存不互斥**：既有 15 門＝14 個微模組（micro-modules.json，status/approvalStatus=approved）＋ MOD-C01 Backward Design for Language Teachers（backward-design-module.json，approved，pilot）；本藍圖 21 門為學科課程架構，微模組定位為課程內的入門／試行單元，不取代學科課程，亦不因本藍圖自動升級為學科課程完成證據。

| 既有課程（id） | 對應本藍圖課程 | 定位 |
|---|---|---|
| MOD-C01 Backward Design for Language Teachers | COURSE-11／12（延伸 14） | pilot 入門單元；逆向設計主責在 11／12 |
| micro-learner-context-mixed-ability-needs-analysis | COURSE-17（延伸 16） | 混齡／混程度入門；OEW-C-0063 排除範圍仍適用 |
| micro-learner-context-cambridge-learning-and-learner | COURSE-02／03（延伸 06） | 學習者理解入門 |
| micro-language-expertise-jazzing-up-grammar | COURSE-05／08 | 文法形式—意義—使用入門 |
| micro-language-expertise-phonemic-chart-activities | COURSE-05／08 | 發音入門 |
| micro-instructional-design-ucsd-course-design | COURSE-11／12 | 目標—評量—活動對齊入門 |
| micro-instructional-design-cast-udl-guidelines | COURSE-17（延伸 13） | UDL 入門 |
| micro-classroom-interaction-asking-questions | COURSE-09／16 | 提問入門 |
| micro-classroom-interaction-collaborative-classroom | COURSE-16／07 | 合作學習結構入門 |
| micro-assessment-evidence-cambridge-formative-assessment-kit | COURSE-14（延伸 10） | 形成性評量入門 |
| micro-assessment-evidence-feedback-that-works | COURSE-14（延伸 10） | 回饋入門 |
| micro-technology-ai-unesco-teacher-framework | COURSE-15 | AI 輸出查核入門 |
| micro-technology-ai-digcompedu-framework | COURSE-15（延伸 13） | 數位資源決策入門 |
| micro-ethics-reflection-taking-responsibility-pd | COURSE-21／18 | 專業成長計畫入門 |
| micro-ethics-reflection-classroom-action-research | COURSE-19／18 | 微型探究入門 |

- `docs/curriculum-map.md` 的 D01–D15 為舊十五領域（creator-approved 2026-12-11），與本藍圖 OEW-D01–D05 五領域、COMP 的 CD01–CD12 能力領域為**三套不同分類，代碼不可互換**（尤其 D01–D05 字面碰撞，引用必須帶全稱）。curriculum-map 的五層（foundation／core／applied／specialization／advanced）與 P0 路徑（MOD-F01→MOD-C01→MOD-C02→MOD-C03）保留為路徑視角，與本藍圖三型修習並行；MOD-F01／F02／C02／C03／A01–A03／S01／S02／AD01／AD02 仍為 planned，未因本藍圖視為已建。
- 狀態不一致（須產品裁決，本工單不自行裁定）：`docs/system-03-instructional-system.md` 稱 15 門維持 pending-human-approval，`docs/ssot/CURRICULUM-ARCHITECTURE.md` 稱已於 2026-12-11 核准可正式推薦，JSON 檔標 approved。本藍圖僅記錄此矛盾，推薦資格以產品裁決與 SSOT 修訂為準。
- 既有課程的外部資源仍為 reference-only、授權未核實者不得作正式證據（承既有規則與 INT-007 排除）。

## 6. 設計假設與未解事項

1. 三型分類、先備序列、L2 出口目標、時數均為設計假設，未經教師試用、專家審查或學習成效驗證（繼承 COMP-005 D-03）。
2. 模組粒度與呈現深度（L1–L4）未指派；逐概念先備未建（承 INT-005／007），課程內序列屬 CURR-002。
3. 受排除能力影響的 06／10／13／14／17 與 gap-blocking 的 05，核心內容完整性待補證後再評；在此之前相關單元僅作背景／待驗證假設呈現。
4. 英文課程名未定（397 術語待確認），本藍圖不自創對譯；網站呈現與上架不在本工單範圍。
5. COURSE-20 為台灣法規脈絡，跨地區使用須另行查驗；不構成法律意見。

## 7. 交接

CURR-002（先備與序列）／CURR-003 以本藍圖三型分類與建議先備為輸入，但不得把建議先備硬化為門檻；引用能力帶 competency_id 與 v0.2-needs-review 版本；排除清單逐項適用。升級條件：INT-007 與 COMP-005 gate 升級、4 項 needs-review 能力補證或正式廢止、時數與分類經試行校準、15 門狀態矛盾經產品裁決。

