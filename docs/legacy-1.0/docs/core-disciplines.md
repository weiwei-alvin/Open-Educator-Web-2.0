# Open Educator Web 核心學科架構

狀態：21 門學科／五大知識領域架構由創作者於 2026-12-12 採用（取代 2026-12-11 核准的 16 門架構）。既有學科內容 2026-12-11 核准；新增學科大綱為 structure-adopted-content-pending-review。版本 0.2.0。

## 編號與穩定 ID

創作者顯示編號 01–21 存於每學科 `number` 欄位；穩定 ID 不因重新編號而改變，避免知識圖譜、課程與階層範例的引用失效。新增學科取得新 ID：09 教師語言能力與課堂語言 `DISC-17`、10 語言測驗與評量 `DISC-18`（自原教育評量與語言測驗拆分）、15 數位教育與人工智慧 `DISC-19`（自原教材設計與教育科技拆分）、20 教育政策、法規與學生權益 `DISC-20`、21 教師專業關係、職涯與福祉 `DISC-21`。原 `DISC-12` 更名為 14 教育評量，原 `DISC-11` 更名為 13 教材設計與資源發展。完整對照見 `core-disciplines.json` 的 `renumbering`。

課程缺口（如實標示於資料 `courseCoverage`）：新增學科尚無專屬課程；15 數位教育與人工智慧有兩門既有相關短課程。01 教育學基礎、04 教育哲學與倫理、13 教材設計與資源發展亦尚無專屬課程。

## 四個核心問題

本架構與 OEW 全部內容共同回答四個問題，並貫徹 OEW 理念：開放、平等、持續演化的教師專業成長生態系；教師自主、以證據為本、不排名，維護學習者尊嚴、公平與自主；AI 是學習夥伴而非教師替代者；核心成長支持免費或低成本。

1. **老師們該學什麼？** — L1–L6 六層階層、21 核心學科與 D01–D15 能力架構（本文件主要回答此問）。
2. **老師們怎麼學？** — 成長循環：真實問題、證據、假設、實踐、第二次證據與反思；各學科的可觀察成果即以此方式檢驗。
3. **我們怎麼教？** — 課程模組、課程與學習單元的設計，包括逆向設計 pilot 與原創微模組。
4. **我們怎麼幫助老師學？** — 診斷假設、AI 導師與 agents、同儕觀點、短板／進步視圖與核准資源，支持教師自主選擇下一步。

## 六層資料階層

| 層級 | 名稱 | ID 形式 | 範例 |
|---|---|---|---|
| L1 | 知識領域 Domain | `AREA-01..AREA-05` | 課程與教學 |
| L2 | 核心學科 Discipline | `DISC-01..DISC-21`（穩定 ID；顯示編號見 `number`） | 課程設計 |
| L3 | 課程模組 Module | `L3-<DISC>-<nn>` | 課程設計理論與架構 |
| L4 | 課程 Course | `MOD-* / micro-*` | Backward Design |
| L5 | 學習單元 Unit | `<course>-U<n>` | UbD Stage 1 |
| L6 | 知識節點 Knowledge Node | `KN-*` | Transfer Goals, Essential Questions, Understanding |

每個節點（L1 除外）只有一個上一層 `parentId`。微模組課程（L4）在所屬 L3 課程模組撰寫完成前，先記錄 `parentDisciplineId`（L2）。

**D01–D15 能力領域是橫向能力層**，對應到各學科，不屬於六層階層本身。

### 範例分支：課程設計 → 逆向設計

- L3 `L3-DISC09-01` 課程設計理論與架構，parent：`DISC-09`（顯示編號 11 課程設計）
- L4 `MOD-C01` 逆向設計（Backward Design for Language Teachers），parent：`L3-DISC09-01`
- L5 單元為 UbD Stage 1/2/3；L6 知識節點含 Transfer Goals、Essential Questions、Understanding 等。

## 五大知識領域與二十一核心學科總覽

| 編號 | 學科（穩定 ID） | 知識領域 | 對應能力領域（主／輔） | 相關模組 | 先備學科 |
|---|---|---|---|---|---|
| 01 | 教育學基礎（`DISC-01`） | 教育基礎 | D15*、D03、D13 | —（尚無專屬課程） | — |
| 02 | 教育心理學（`DISC-02`） | 教育基礎 | D03*、D12 | micro-learner-context-cambridge-learning-and-learner | DISC-01 |
| 03 | 學習科學（`DISC-03`） | 教育基礎 | D03*、D02、D06 | micro-learner-context-cambridge-learning-and-learner, micro-assessment-evidence-feedback-that-works | DISC-02 |
| 04 | 教育哲學與倫理（`DISC-04`） | 教育基礎 | D15*、D13、D12 | —（尚無專屬課程） | DISC-01 |
| 05 | 英語語言學（`DISC-05`） | 語言教育專精 | D01*、D04 | micro-language-expertise-jazzing-up-grammar, micro-language-expertise-phonemic-chart-activities | — |
| 06 | 第二語言習得（`DISC-06`） | 語言教育專精 | D02*、D03、D08 | micro-learner-context-cambridge-learning-and-learner, micro-language-expertise-jazzing-up-grammar | DISC-03, DISC-05 |
| 07 | 語言教學法（`DISC-07`） | 語言教育專精 | D07*、D08、D06 | micro-classroom-interaction-asking-questions, micro-classroom-interaction-collaborative-classroom, micro-language-expertise-jazzing-up-grammar | DISC-06 |
| 08 | 英語學科教學專業（`DISC-08`） | 語言教育專精 | D08*、D04、D07、D01 | micro-language-expertise-phonemic-chart-activities, micro-language-expertise-jazzing-up-grammar, micro-classroom-interaction-asking-questions | DISC-05, DISC-07 |
| 09 | 教師語言能力與課堂語言（`DISC-17`） | 語言教育專精 | D04*、D01、D08 | —（尚無專屬課程） | DISC-05 |
| 10 | 語言測驗與評量（`DISC-18`） | 語言教育專精 | D10*、D01、D02 | —（尚無專屬課程） | DISC-05, DISC-06 |
| 11 | 課程設計（`DISC-09`） | 課程與教學 | D05*、D06、D10 | MOD-C01, micro-instructional-design-ucsd-course-design | DISC-01, DISC-03 |
| 12 | 教學設計（`DISC-10`） | 課程與教學 | D06*、D05、D03 | MOD-C01, micro-instructional-design-ucsd-course-design, micro-instructional-design-cast-udl-guidelines | DISC-03, DISC-09 |
| 13 | 教材設計與資源發展（`DISC-11`） | 課程與教學 | D09*、D06、D12 | —（尚無專屬課程） | DISC-10 |
| 14 | 教育評量（`DISC-12`） | 課程與教學 | D10*、D05 | micro-assessment-evidence-cambridge-formative-assessment-kit, micro-assessment-evidence-feedback-that-works, MOD-C01 | DISC-09, DISC-10 |
| 15 | 數位教育與人工智慧（`DISC-19`） | 課程與教學 | D14*、D09、D15 | micro-technology-ai-unesco-teacher-framework, micro-technology-ai-digcompedu-framework | DISC-10 |
| 16 | 班級經營與課室互動（`DISC-13`） | 課室與教育實踐 | D11*、D07、D12 | micro-classroom-interaction-collaborative-classroom, micro-classroom-interaction-asking-questions | DISC-02, DISC-07 |
| 17 | 差異化與融合教育（`DISC-14`） | 課室與教育實踐 | D12*、D03、D09 | micro-learner-context-mixed-ability-needs-analysis, micro-instructional-design-cast-udl-guidelines | DISC-02, DISC-10 |
| 18 | 教學實習與反思實踐（`DISC-16`） | 課室與教育實踐 | D15*、D11、D10、D07 | micro-ethics-reflection-taking-responsibility-pd, micro-ethics-reflection-classroom-action-research | DISC-07, DISC-13, DISC-15 |
| 19 | 教育研究方法（`DISC-15`） | 教師專業與教育治理 | D15*、D10、D03 | micro-ethics-reflection-classroom-action-research | DISC-03, DISC-12 |
| 20 | 教育政策、法規與學生權益（`DISC-20`） | 教師專業與教育治理 | D15*、D13、D12 | —（尚無專屬課程） | DISC-01, DISC-04 |
| 21 | 教師專業關係、職涯與福祉（`DISC-21`） | 教師專業與教育治理 | D15*、D11、D13 | —（尚無專屬課程） | DISC-16 |

（* 為主要對應領域。）

## L1 I. 教育基礎（Foundations of Education）

理解教育目的、學習者發展與學習如何發生的基礎知識。

### 01 教育學基礎（Foundations of Education）`DISC-01`

探討教育的目的、學校與社會的關係、教師角色與教育制度如何影響學習機會，作為所有教學判斷的起點。

**核心問題**

- 教育要培養什麼樣的人？
- 學校制度與社會脈絡如何塑造學習機會？
- 教師的專業責任邊界在哪裡？

**關鍵概念**：教育目的、教育公平、學校文化、教師專業、教育制度

**可觀察成果**

- 能說明自己的教育目的並連結到課堂決策
- 能辨識制度與脈絡因素對學習機會的影響
- 能區分教師可控制與不可控制的因素

**對應能力領域**：D15 教師專業發展（primary）、D03 教育心理與學習科學（supporting）、D13 跨文化與多語教育（supporting）

**相關模組**：尚無專屬課程；**先備學科**：無；**狀態**：approved。

### 02 教育心理學（Educational Psychology）`DISC-02`

研究學習者的發展、動機、情緒與個別差異如何影響學習，協助教師理解行為背後的學習需求。

**核心問題**

- 學習者目前的發展階段需要什麼支持？
- 動機與情緒如何影響參與和堅持？
- 個別差異應如何被看見而不被標籤化？

**關鍵概念**：發展階段、學習動機、自我效能、情緒與安全感、個別差異

**可觀察成果**

- 能依發展與動機證據調整任務難度與支持
- 能辨識焦慮、迴避等行為的可能學習成因
- 能以去標籤化語言描述學習者需求

**對應能力領域**：D03 教育心理與學習科學（primary）、D12 差異化與融合教育（supporting）

**相關模組**：micro-learner-context-cambridge-learning-and-learner；**先備學科**：DISC-01；**狀態**：approved。

### 03 學習科學（Learning Sciences）`DISC-03`

整合認知科學與教育研究，理解注意力、記憶、提取練習、回饋與遷移如何形成持久學習。

**核心問題**

- 什麼樣的練習能形成長期記憶與遷移？
- 認知負荷如何影響任務設計？
- 回饋在什麼條件下最能促進修正？

**關鍵概念**：認知負荷、提取練習、間隔與交錯練習、遷移、形成性回饋

**可觀察成果**

- 能設計低負荷、逐步撤除支架的練習序列
- 能安排提取與間隔練習而非只重複講解
- 能用證據判斷學習是辨識還是能獨立運用

**對應能力領域**：D03 教育心理與學習科學（primary）、D02 第二語言習得（supporting）、D06 教學設計（supporting）

**相關模組**：micro-learner-context-cambridge-learning-and-learner、micro-assessment-evidence-feedback-that-works；**先備學科**：DISC-02；**狀態**：approved。

### 04 教育哲學與倫理（Philosophy and Ethics of Education）`DISC-04`

反思知識、自由、公平與尊嚴等價值如何決定教學選擇，並建立教師面對兩難時的倫理判斷。

**核心問題**

- 什麼知識值得教，理由是什麼？
- 公平是相同對待還是依需求支持？
- 教師權力應如何被節制與檢驗？

**關鍵概念**：教育價值、公平與正義、學習者尊嚴、教師權力、倫理兩難

**可觀察成果**

- 能說明教學選擇背後的價值理由
- 能在效率與尊嚴衝突時提出可辯護的取捨
- 能辨識排名、標籤與懲罰的倫理風險

**對應能力領域**：D15 教師專業發展（primary）、D13 跨文化與多語教育（supporting）、D12 差異化與融合教育（supporting）

**相關模組**：尚無專屬課程；**先備學科**：DISC-01；**狀態**：approved。

## L1 II. 語言教育專精（Language Education Specialization）

語言教師的學科專精：語言本身、習得歷程、教學法、教師語言能力與語言測驗。

### 05 英語語言學（English Linguistics）`DISC-05`

系統理解英語的語音、詞彙、文法、語篇與語用，知道形式、意義與使用情境之間的關係。

**核心問題**

- 這個語言形式表達什麼意義、在何種情境使用？
- 學習者錯誤反映哪一層語言知識缺口？
- 如何用學習者能懂的語言解釋語言規律？

**關鍵概念**：語音與音韻、文法與意義、詞彙網絡、語篇結構、語用與語域

**可觀察成果**

- 能分析目標文法的形式、意義與使用條件
- 能預測並分類學習者的典型語言錯誤
- 能提供準確且分級適當的語言範例

**對應能力領域**：D01 語言學知識（primary）、D04 教師語言能力（supporting）

**相關模組**：micro-language-expertise-jazzing-up-grammar、micro-language-expertise-phonemic-chart-activities；**先備學科**：無；**狀態**：approved。

### 06 第二語言習得（Second Language Acquisition）`DISC-06`

研究第二語言如何從理解、辨識逐步發展為自動化產出，以及輸入、互動與輸出在其中的角色。

**核心問題**

- 為什麼懂規則卻無法在真實使用中正確產出？
- 輸入、互動與輸出各扮演什麼角色？
- 錯誤在習得過程中代表什麼訊號？

**關鍵概念**：陳述性與程序性知識、可理解輸入、互動與協商、輸出與自動化、中介語發展

**可觀察成果**

- 能區分辨識成功與獨立產出之間的落差
- 能設計從理解到產出的漸進任務
- 能把錯誤解讀為發展證據而非單純失敗

**對應能力領域**：D02 第二語言習得（primary）、D03 教育心理與學習科學（supporting）、D08 語言技能教學（supporting）

**相關模組**：micro-learner-context-cambridge-learning-and-learner、micro-language-expertise-jazzing-up-grammar；**先備學科**：DISC-03、DISC-05；**狀態**：approved。

### 07 語言教學法（Language Teaching Methodology）`DISC-07`

比較不同語言教學取向的假設與適用條件，依學習問題選擇方法，而非套用單一流派。

**核心問題**

- 這個學習問題適合哪種教學取向？
- 方法背後的學習假設是什麼？
- 何時應混合或調整方法？

**關鍵概念**：教學取向、任務型教學、支架與漸進釋放、提問與互動、方法適配

**可觀察成果**

- 能依證據選擇並說明教學方法
- 能設計提問與互動促進思考與產出
- 能依課堂證據調整方法而非固守教案

**對應能力領域**：D07 語言教學法（primary）、D08 語言技能教學（supporting）、D06 教學設計（supporting）

**相關模組**：micro-classroom-interaction-asking-questions、micro-classroom-interaction-collaborative-classroom、micro-language-expertise-jazzing-up-grammar；**先備學科**：DISC-06；**狀態**：approved。

### 08 英語學科教學專業（English Subject Pedagogy）`DISC-08`

整合英語知識與教學判斷：知道英語各技能如何教、常見困難在哪裡，以及教師自身語言如何成為學習資源。

**核心問題**

- 聽說讀寫各技能的教學重點有何不同？
- 教師課室語言如何同時是輸入與支架？
- 如何示範正確、自然且分級適當的英語？

**關鍵概念**：技能教學、學科教學知識、教師課室語言、語言示範、錯誤處理

**可觀察成果**

- 能為不同技能設計適當的支架與練習
- 能使用準確、分級適當的課室英語
- 能即時判斷錯誤應立即糾正或延後處理

**對應能力領域**：D08 語言技能教學（primary）、D04 教師語言能力（supporting）、D07 語言教學法（supporting）、D01 語言學知識（supporting）

**相關模組**：micro-language-expertise-phonemic-chart-activities、micro-language-expertise-jazzing-up-grammar、micro-classroom-interaction-asking-questions；**先備學科**：DISC-05、DISC-07；**狀態**：approved。

### 09 教師語言能力與課堂語言（Teacher Language Proficiency and Classroom Language）`DISC-17`

教師自身的目標語言能力與課堂語言運用：講解、提問、回饋、鷹架與互動管理所需的語言，是語言教師的核心專業工具。

**核心問題**

- 教師需要多高、多廣的目標語言能力才能有效教學？
- 課堂語言如何同時做到可理解與真實溝通？
- 教師如何持續維持與提升自己的語言能力？

**關鍵概念**：教師語言能力、課堂語言、講解與提問語言、回饋語言、語言維持與發展

**可觀察成果**

- 能以清楚、適齡的目標語言進行講解、提問與回饋
- 能依學習者程度調整課堂語言的複雜度與支架
- 能訂定並執行自己的語言能力維持計畫

**對應能力領域**：D04 教師語言能力（primary）、D01 語言學知識（supporting）、D08 語言技能教學（supporting）

**相關模組**：尚無專屬課程；**先備學科**：DISC-05；**狀態**：structure-adopted-content-pending-review。

### 10 語言測驗與評量（Language Testing and Assessment）`DISC-18`

語言能力的測量與判讀：測驗設計、效度、信度、評分規準與測驗對教學的反撥效應，銜接課堂評量與外部檢定。

**核心問題**

- 一份語言測驗測到的真的是想測的能力嗎？
- 評分如何兼顧一致性與對學習的回饋價值？
- 測驗結果應如何回饋到教學決策？

**關鍵概念**：構念效度、信度與評分一致性、評分規準、反撥效應、能力量尺

**可觀察成果**

- 能檢視一份語言測驗的構念、效度證據與適用範圍
- 能設計含評分規準的語言表現任務
- 能把測驗結果轉化為下一步教學決策

**對應能力領域**：D10 評量與回饋（primary）、D01 語言學知識（supporting）、D02 第二語言習得（supporting）

**相關模組**：尚無專屬課程；**先備學科**：DISC-05、DISC-06；**狀態**：structure-adopted-content-pending-review。

## L1 III. 課程與教學（Curriculum and Instruction）

把教育目的轉化為課程、教學設計、教材、評量與數位學習經驗。

### 11 課程設計（Curriculum Design）`DISC-09`

決定一段學習歷程要達成什麼、證據是什麼、內容如何排序，使目標、評量與活動彼此對齊。

**核心問題**

- 這門課最終要學習者能做什麼？
- 什麼證據能證明目標達成？
- 內容順序如何支持累積與遷移？

**關鍵概念**：逆向設計、課程對齊、學習進程、遷移目標、課程排序

**可觀察成果**

- 能把目標寫成可觀察的學習表現
- 能在選活動前定義可接受的學習證據
- 能排出支持累積與遷移的學習順序

**對應能力領域**：D05 課程設計（primary）、D06 教學設計（supporting）、D10 評量與回饋（supporting）

**相關模組**：MOD-C01、micro-instructional-design-ucsd-course-design；**先備學科**：DISC-01、DISC-03；**狀態**：approved。

### 12 教學設計（Instructional Design）`DISC-10`

把課程目標轉化為單堂課與任務層次的學習路徑，設計支架、練習與檢查點。

**核心問題**

- 一堂課的學習路徑如何逐步推進？
- 支架何時提供、何時撤除？
- 檢查點如何即時揭露理解落差？

**關鍵概念**：任務設計、支架設計、課堂結構、檢查點、認知負荷管理

**可觀察成果**

- 能設計目標、任務與檢查點對齊的課堂流程
- 能提供可撤除的支架支持獨立產出
- 能依檢查點證據即時調整教學

**對應能力領域**：D06 教學設計（primary）、D05 課程設計（supporting）、D03 教育心理與學習科學（supporting）

**相關模組**：MOD-C01、micro-instructional-design-ucsd-course-design、micro-instructional-design-cast-udl-guidelines；**先備學科**：DISC-03、DISC-09；**狀態**：approved。

### 13 教材設計與資源發展（Materials Design and Resource Development）`DISC-11`

選擇、改編與發展教材與學習資源，使其對齊學習目標、學習者需求與課室脈絡，並能被檢視與再利用。

**核心問題**

- 這份教材或工具服務哪個學習目標？
- 內容是否正確、適級且可近？
- 科技增加了學習機會還是只增加負荷？

**關鍵概念**：教材改編、數位資源評估、AI 輸出審核、授權與引用、可近性設計

**可觀察成果**

- 能依目標與學習者需求改編教材
- 能在採用 AI 或數位工具前完成品質與風險審核
- 能標示來源、授權狀態與使用邊界

**對應能力領域**：D09 教材設計與資源運用（primary）、D06 教學設計（supporting）、D12 差異化與融合教育（supporting）

**相關模組**：尚無專屬課程；**先備學科**：DISC-10；**狀態**：approved。

### 14 教育評量（Educational Assessment）`DISC-12`

設計與判讀學習證據：形成性評量、回饋、評量規準與效度，使評量服務學習而非只做排名。語言測驗的專門知識見語言測驗與評量。

**核心問題**

- 這個任務測到的是目標能力還是作答技巧？
- 證據足以支持什麼結論？
- 回饋如何讓學習者下一步能修正？

**關鍵概念**：效度、形成性評量、評分規準、回饋設計、測驗公平

**可觀察成果**

- 能設計與目標對齊的評量任務與規準
- 能區分證據能與不能支持的結論
- 能給出具體、可立即行動的回饋

**對應能力領域**：D10 評量與回饋（primary）、D05 課程設計（supporting）

**相關模組**：micro-assessment-evidence-cambridge-formative-assessment-kit、micro-assessment-evidence-feedback-that-works、MOD-C01；**先備學科**：DISC-09、DISC-10；**狀態**：approved。

### 15 數位教育與人工智慧（Digital Education and Artificial Intelligence）`DISC-19`

數位工具與 AI 在教育中的判斷與運用：先有教學目的，再選工具；審查 AI 產出、保護隱私，並確保科技服務學習而非取代教師判斷。

**核心問題**

- 什麼教學問題值得用數位工具或 AI 解決？
- 如何審查 AI 產出的正確性、偏誤與適用性？
- 科技使用如何兼顧公平、隱私與學習者自主？

**關鍵概念**：目的先於工具、AI 產出審查、數位公平與無障礙、學習資料隱私、人機協作邊界

**可觀察成果**

- 能依教學目的評估並選擇數位或 AI 工具
- 能審查 AI 生成教材的正確性與適用性後再使用
- 能說明科技使用中的隱私與公平風險及因應方式

**對應能力領域**：D14 數位科技與 AI 教學（primary）、D09 教材設計與資源運用（supporting）、D15 教師專業發展（supporting）

**相關模組**：micro-technology-ai-unesco-teacher-framework、micro-technology-ai-digcompedu-framework；**先備學科**：DISC-10；**狀態**：structure-adopted-content-pending-review。

## L1 IV. 課室與教育實踐（Classroom and Educational Practice）

在真實課室中經營互動、回應差異，並透過實習與反思累積實踐知識。

### 16 班級經營與課室互動（Classroom Management and Interaction）`DISC-13`

建立常規、參與結構與互動規範，讓課室時間用於學習，並保護每位學習者的參與尊嚴。

**核心問題**

- 常規如何減少管理成本並增加學習時間？
- 誰在參與、誰被排除，證據是什麼？
- 衝突與干擾如何以維護尊嚴的方式處理？

**關鍵概念**：課室常規、參與結構、互動規範、行為支持、課室氛圍

**可觀察成果**

- 能建立清楚、可預測的課室常規
- 能設計讓多數學習者參與的互動結構
- 能以維護尊嚴的方式處理干擾與衝突

**對應能力領域**：D11 課堂管理（primary）、D07 語言教學法（supporting）、D12 差異化與融合教育（supporting）

**相關模組**：micro-classroom-interaction-collaborative-classroom、micro-classroom-interaction-asking-questions；**先備學科**：DISC-02、DISC-07；**狀態**：approved。

### 17 差異化與融合教育（Differentiation and Inclusive Education）`DISC-14`

依學習者差異提供多重進入路徑與支持，使不同起點的學習者都能參與同一有價值的學習目標。

**核心問題**

- 同一目標可以有哪些進入路徑？
- 支持如何提供而不降低期望？
- 哪些障礙來自任務設計而非學習者本身？

**關鍵概念**：學習者差異、通用學習設計、分層支持、融合參與、無障礙

**可觀察成果**

- 能為同一目標設計多重進入路徑
- 能在不降低期望下調整支持強度
- 能辨識並移除任務中的不必要障礙

**對應能力領域**：D12 差異化與融合教育（primary）、D03 教育心理與學習科學（supporting）、D09 教材設計與資源運用（supporting）

**相關模組**：micro-learner-context-mixed-ability-needs-analysis、micro-instructional-design-cast-udl-guidelines；**先備學科**：DISC-02、DISC-10；**狀態**：approved。

### 18 教學實習與反思實踐（Teaching Practicum and Reflective Practice）`DISC-16`

在真實教學中整合所有學科知識，透過觀察、回饋與反思循環，把經驗轉化為專業成長。

**核心問題**

- 這次教學的證據告訴我什麼？
- 我的假設哪裡被支持、哪裡被推翻？
- 下一輪只改一件事，會改什麼？

**關鍵概念**：教學觀察、反思循環、同儕回饋、專業成長計畫、證據導向改進

**可觀察成果**

- 能以證據而非印象反思一堂課
- 能設定單一變因的小型改進實驗
- 能追蹤自己的短板與進步而不自我標籤

**對應能力領域**：D15 教師專業發展（primary）、D11 課堂管理（supporting）、D10 評量與回饋（supporting）、D07 語言教學法（supporting）

**相關模組**：micro-ethics-reflection-taking-responsibility-pd、micro-ethics-reflection-classroom-action-research；**先備學科**：DISC-07、DISC-13、DISC-15；**狀態**：approved。

## L1 V. 教師專業與教育治理（Teacher Professionalism and Educational Governance）

以研究、法規權益與專業關係支持教師的自主成長與職業永續。

### 19 教育研究方法（Educational Research Methods）`DISC-15`

以系統方法提出問題、收集與判讀證據，區分相關與因果，評估研究結論的適用條件。

**核心問題**

- 這個問題能用什麼證據回答？
- 結論的適用條件與限制是什麼？
- 單次前後比較能證明什麼、不能證明什麼？

**關鍵概念**：研究問題、證據品質、相關與因果、行動研究、研究倫理

**可觀察成果**

- 能把教學困惑寫成可檢驗的研究問題
- 能評估證據品質與結論限制
- 能設計小型、合倫理的課堂探究

**對應能力領域**：D15 教師專業發展（primary）、D10 評量與回饋（supporting）、D03 教育心理與學習科學（supporting）

**相關模組**：micro-ethics-reflection-classroom-action-research；**先備學科**：DISC-03、DISC-12；**狀態**：approved。

### 20 教育政策、法規與學生權益（Educational Policy, Law, and Student Rights）`DISC-20`

教師工作所處的政策與法規框架：教師權利義務、學生權益、個資與校園安全、申訴與救濟程序，使專業判斷有制度依據。

**核心問題**

- 教師的權利、義務與責任邊界在哪裡？
- 學生權益與個資在課堂中如何被保護？
- 遇到爭議或申訴時，正式程序是什麼？

**關鍵概念**：教師權利義務、學生權益、個人資料保護、校園安全、申訴與救濟

**可觀察成果**

- 能說明與自己教學直接相關的法規義務與權益保障
- 能在課堂實務中保護學生個資與權益
- 能辨識需要依正式程序處理的情境並知道管道

**對應能力領域**：D15 教師專業發展（primary）、D13 跨文化與多語教育（supporting）、D12 差異化與融合教育（supporting）

**相關模組**：尚無專屬課程；**先備學科**：DISC-01、DISC-04；**狀態**：structure-adopted-content-pending-review。

### 21 教師專業關係、職涯與福祉（Professional Relationships, Career, and Teacher Wellbeing）`DISC-21`

教師與家長、同事、學校與社群的專業關係，以及職涯發展與身心福祉的長期經營，使專業成長可以持續。

**核心問題**

- 如何與家長建立以學習證據為基礎的溝通？
- 同儕協作如何真正提升教學而非增加負擔？
- 教師如何規劃職涯並維持身心福祉？

**關鍵概念**：親師溝通、同儕協作、專業學習社群、職涯發展、教師福祉

**可觀察成果**

- 能以學習證據與家長溝通並共同支持學習者
- 能參與或建立有效的同儕協作與專業學習社群
- 能訂定兼顧職涯發展與福祉的個人成長計畫

**對應能力領域**：D15 教師專業發展（primary）、D11 課堂管理（supporting）、D13 跨文化與多語教育（supporting）

**相關模組**：尚無專屬課程；**先備學科**：DISC-16；**狀態**：structure-adopted-content-pending-review。

## 既有資產分類（L4 課程）

14 個原創微模組分類為 L4 課程，parent 為其主要學科（L2）；已核准（approved，2026-12-11）。兩門數位／AI 微模組於 2026-12-12 改掛 15 數位教育與人工智慧（`DISC-19`），屬相關課程，非該學科專屬課程。

| 資產 | 層級 | Parent 學科 |
|---|---|---|
| `micro-learner-context-mixed-ability-needs-analysis` | L4 Course | DISC-14 |
| `micro-learner-context-cambridge-learning-and-learner` | L4 Course | DISC-06 |
| `micro-language-expertise-jazzing-up-grammar` | L4 Course | DISC-05 |
| `micro-language-expertise-phonemic-chart-activities` | L4 Course | DISC-08 |
| `micro-instructional-design-ucsd-course-design` | L4 Course | DISC-09 |
| `micro-instructional-design-cast-udl-guidelines` | L4 Course | DISC-14 |
| `micro-classroom-interaction-asking-questions` | L4 Course | DISC-07 |
| `micro-classroom-interaction-collaborative-classroom` | L4 Course | DISC-13 |
| `micro-assessment-evidence-cambridge-formative-assessment-kit` | L4 Course | DISC-12 |
| `micro-assessment-evidence-feedback-that-works` | L4 Course | DISC-12 |
| `micro-technology-ai-unesco-teacher-framework` | L4 Course | DISC-19 |
| `micro-technology-ai-digcompedu-framework` | L4 Course | DISC-19 |
| `micro-ethics-reflection-taking-responsibility-pd` | L4 Course | DISC-16 |
| `micro-ethics-reflection-classroom-action-research` | L4 Course | DISC-15 |

## 授權

OEW-authored structure and summaries. No third-party framework descriptors copied.

## DISC-17–DISC-21 個別審查紀錄（2026-12-13）

本次以學科大綱、`core-disciplines.json`、`knowledge-graph.json`、課程地圖及對應研究工單逐項核對。五門學科均維持 `structure-adopted-content-pending-review`：創作者已採用架構，但學科內容仍待人工／專家審查；本次資料一致性修正不代表內容審查通過。

| ID／顯示編號 | 大綱與節點核對 | 對應能力／先備 | 課程與成果狀態 | 修訂證據／人工待辦 |
|---|---|---|---|---|
| DISC-17／09 教師語言能力與課堂語言 | 定義聚焦教師目標語言與課堂溝通；節點含教師語言、課堂語言、語言發展、語言量尺。前三節點對應核心問題，量尺節點與 DISC-18 共用。 | D04 主、D01／D08 輔；先備 DISC-05。 | 無專屬課程；三項成果可觀察，語言維持計畫具體。 | 4 個節點中 3 個待審，`KN-TEACHER-LANGUAGE` 為既有核准節點；由語言教師培育／應用語言學專家確認可觀察標準、量尺是否適用教師、跨場域例子及 4 個節點的依賴關係。 |
| DISC-18／10 語言測驗與評量 | 大綱涵蓋構念、效度、評分一致性與反撥；節點包含既有通用效度節點及三個新節點，與 DISC-12 的一般評量範圍有清楚分工。 | D10 主、D01／D02 輔；先備 DISC-05／06。 | 無專屬課程；成果含檢視效度、設計表現任務及轉化教學決策。 | 新節點皆待審；補上 `KN-VALIDITY` 對 DISC-18 的引用後，知識圖譜參照已一致。由語言測驗／心理計量專家確認效度論證用語、量尺邊界與題項／規準實例。 |
| DISC-19／15 數位教育與人工智慧 | 大綱以教學目的、工具判斷、輸出審查、隱私與公平為核心；既有 AI 輸出審核節點及 2 個新節點作概念支援。 | D14 主、D09／D15 輔；先備 DISC-10。 | 2 門相關微課程，明確標示非專屬課程；成果要求工具評估、人工審核與風險說明。 | 新節點待審；補上既有 `KN-AI-OUTPUT-AUDIT` 對 DISC-19 的引用後，圖譜與學科引用一致。由數位教育／AI 素養專家檢視證據強弱、工具中立性、資料最低化及適用場域。 |
| DISC-20／20 教育政策、法規與學生權益 | 大綱涵蓋教師權義、學生權益、個資、安全及救濟；3 節點分別涵蓋權益、教師權義、正當程序。政策、法規及機構規範須分開處理。 | D15 主、D13／D12 輔；先備 DISC-01／04。 | 無專屬課程；成果聚焦辨識相關規範、保護權益及找到正式處理管道。 | 3 節點皆待審。由臺灣教育法規／學生權益專家依場域檢核正式法源、生效日、主管機關、適用限制；跨國內容不得直接泛化為臺灣法律建議。 |
| DISC-21／21 教師專業關係、職涯與福祉 | 大綱涵蓋親師溝通、協作、職涯與福祉；3 節點與核心問題相符，並連到 DISC-16 的實踐脈絡。 | D15 主、D11／D13 輔；先備 DISC-16。 | 無專屬課程；成果含證據溝通、協作及個人成長／福祉計畫。 | 3 節點皆待審。由教師專業發展／組織支持專家檢視結構性工作壓力、組織支持選項與個人行動的區分，避免把責任歸咎個人或作心理診斷。 |

本次只修復兩處知識圖譜引用：`KN-VALIDITY` 新增 DISC-18；`KN-AI-OUTPUT-AUDIT` 新增 DISC-19，並同步節點的呈現卡片與 L2 引用欄位。沒有升級節點或學科審查狀態。MOD-C01 位於 DISC-09 課程設計分支；本次檢視確認其相鄰 DISC-18 評量及 DISC-19 AI 應用界線，不將 MOD-C01 視為新增學科的專屬課程或內容審查證據。

## System 01：骨架、圖譜與能力核心

21 門核心學科是知識骨架，不是固定修課順序。同一 L6 知識節點只建置一次，以 id 被多個學科、課程與學習路徑引用（見 `knowledge-graph.json`；每學科的 `knowledgeNodeIds` 即其引用清單）。系統由 Curriculum Map、Knowledge Graph、Competency Framework、Resource Library、Learning Pathways 五部分組成，其中專業能力架構（D01–D15）是系統核心，而非課程目錄。完整 doctrine 見 `docs/system-01-curriculum-system.md`。
