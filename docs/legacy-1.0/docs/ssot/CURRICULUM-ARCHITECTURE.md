# CURRICULUM-ARCHITECTURE — 21 門核心學科與知識架構

## 目的

回答 System 01「老師們該學什麼？」：建立完整的專業知識領域與知識圖譜。
21 門核心學科是 OEW 的**知識骨架，而不是固定修課順序**。
本架構由創作者於 2026-12-12 採用，取代 2026-12-11 的 16 門架構。

## 五個知識領域、21 門核心學科

| 知識領域 | 核心學科 |
|---|---|
| I. 教育基礎 Foundations of Education | 01 教育學基礎、02 教育心理學、03 學習科學、04 教育哲學與倫理 |
| II. 語言教育專精 Language Education Specialization | 05 英語語言學、06 第二語言習得、07 語言教學法、08 英語學科教學專業、09 教師語言能力與課堂語言、10 語言測驗與評量 |
| III. 課程與教學 Curriculum and Instruction | 11 課程設計、12 教學設計、13 教材設計與資源發展、14 教育評量、15 數位教育與人工智慧 |
| IV. 課室與教育實踐 Classroom and Educational Practice | 16 班級經營與課室互動、17 差異化與融合教育、18 教學實習與反思實踐 |
| V. 教師專業與教育治理 Teacher Professionalism and Educational Governance | 19 教育研究方法、20 教育政策、法規與學生權益、21 教師專業關係、職涯與福祉 |

每學科含中英標題、定義、核心問題、關鍵概念、可觀察成果、先備關係與建議順序；
建議順序只是先備參考，不要求 01→21 依序修完。

### 編號與穩定 ID

創作者顯示編號 01–21 存於 `number` 欄位；穩定 ID 不因重新編號改變。
新增學科取得新 ID：09 教師語言能力與課堂語言 `DISC-17`、
10 語言測驗與評量 `DISC-18`（自原教育評量與語言測驗拆分；原 `DISC-12` 更名
14 教育評量）、15 數位教育與人工智慧 `DISC-19`（自原教材設計與教育科技拆分；
原 `DISC-11` 更名 13 教材設計與資源發展）、20 教育政策、法規與學生權益 `DISC-20`、
21 教師專業關係、職涯與福祉 `DISC-21`。完整對照見 `core-disciplines.json` 的
`renumbering` 與 `docs/core-disciplines.md`。

能力對應重點（網站相容層 D01–D15）：09→D04、10→D10、15→D14、20→D15／D13、21→D15。五大知識領域即分類層 OEW-D01–D05；能力候選權威層為 CD01–CD12（GOV-001.2），crosswalk 完成前不取代 D 層。

### 課程缺口（如實標示）

新增學科尚無專屬課程（資料 `courseCoverage: no-dedicated-course-yet`）；
15 數位教育與人工智慧有兩門既有相關短課程。01 教育學基礎、
04 教育哲學與倫理、13 教材設計與資源發展亦尚無專屬課程。
公開網站只呈現學科名稱與相關概念入口，不顯示內部狀態語言。

## 六層資料架構

| 層級 | 名稱 | 範例 |
|---|---|---|
| L1 | Domain｜知識領域 | 課程與教學 |
| L2 | Discipline｜核心學科 | 課程設計 |
| L3 | Module｜課程模組 | 課程設計理論與架構 |
| L4 | Course｜課程 | Backward Design |
| L5 | Unit｜學習單元 | UbD Stage 1 |
| L6 | Knowledge Node｜知識節點 | Transfer Goals、Essential Questions、Understanding |

每節點（L1 除外）只有一個上一層 parentId。D01–D15 能力領域是**橫向能力層**，
對應到各學科，不是階層層級（見 COMPETENCY-FRAMEWORK）。

## 知識圖譜，而不只是課程目錄

教育知識高度交互關聯：例如「學習遷移」不只屬於學習科學，也涉及課程設計、
評量及語言習得。因此同一 L6 知識節點只建置一次，以 id 被不同學科、課程及
學習路徑引用，不重複建置；節點間以 typed edges 連結
（prerequisite／part-of／applies-to／assessed-by／supports／contrasts）並附理由。
2026-12-12 新增學科各新增 3 個知識節點（09／15／20／21，另 10 語言測驗與評量 3 個），
圖譜共 63 節點／57 邊；新節點內容待審查。此 63 節點圖譜是公開
呈現層；研究圖譜 INT-007（1,995 節點／6,161 邊）是研究層，
兩者 ID 系不同、互不涵蓋，63 ↔ 1,995 映射已立案（GOV-001.6），
映射審查前公開層維持 63 節點、研究圖譜不公開。

系統同時具備五個組成部分，**專業能力架構為核心**：

- Curriculum Map 課程地圖
- Knowledge Graph 知識圖譜
- Competency Framework 專業能力架構（核心）
- Resource Library 開放教育資源庫
- Learning Pathways 個人化學習路徑

## 原則

1. 路徑由教師的課堂證據、能力短板與脈絡生成，不由目錄順序決定。
2. 知識節點單一建置、多處引用；課程引用節點 ID，不複製內容。
3. 外部資源改寫為 OEW 原創微學習模組，外部連結只作參考來源；
   15 門課程內容已於 2026-12-11 經創作者核准、核准正式發布與
   推薦（部署狀態未驗證）；研究／內容／發布三狀態見
   `../../research/governance/course-approval-register.md`。
   未來未核准模組可讀但不得正式推薦。外部資源仍為 reference-only。
4. 先驗證教育設計，再擴張：Backward Design 參考實作通過擴展門檻前，
   不大量製作 21 學科教材（見 PRODUCT-ARCHITECTURE）。

## 目前狀態

- implemented：5 領域 × 21 學科大綱與能力對應（D01–D15 全覆蓋）、
  知識圖譜 63 節點／57 邊、網站圖譜檢視與 `get_knowledge_graph` site action、
  14 個原創微模組（L4）與 Backward Design pilot（L4，DISC-09）。
- partial：L3 課程模組與 L5 單元除 Backward Design 範例分支外未逐學科建置；
  微模組 parent 暫掛 L2；新增學科（09／10／15／20／21）與 01／04／13 無專屬課程；
  新增學科大綱與知識節點內容待審查。
- planned：21 學科完整課程、專業分流、文獻層。

## 待確認決策

- 新增學科大綱與知識節點的人工／專家審查。
- L3 模組逐學科建置順序（受參考實作擴展門檻約束）。

## 相關文件與資料

- 細節：`../system-01-curriculum-system.md`、`../core-disciplines.md`、`../curriculum-map.md`
- 資料：`../../core-disciplines.json`、`../../knowledge-graph.json`、
  `../../curriculum-map.json`、`../../micro-modules.json`、`../../resources.json`
- 下一份：[LEARNING-FRAMEWORK.md](LEARNING-FRAMEWORK.md)
