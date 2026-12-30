# System 01｜老師們該學什麼？

## Curriculum System — 課程知識系統

狀態：結構與原則由創作者於 2026-12-11 定義；21 門學科／五大領域架構由創作者於 2026-12-12 採用。既有知識節點內容 2026-12-11 核准；新增學科大綱與節點內容待審查。顯示編號與穩定 ID 對照見 `docs/core-disciplines.md`。

DISC-17–DISC-21 已逐門完成結構、能力、先備、課程覆蓋及知識節點一致性檢視；新增內容仍待人工／專家審查，修訂證據與待審清單見 [`docs/core-disciplines.md`](core-disciplines.md#disc-17disc-21-個別審查紀錄2026-12-13)。

## 1. 二十一門核心學科是知識骨架，不是固定修課順序

| 知識領域 | 核心學科 |
|---|---|
| I. 教育基礎 Foundations of Education | 01 教育學基礎、02 教育心理學、03 學習科學、04 教育哲學與倫理 |
| II. 語言教育專精 Language Education Specialization | 05 英語語言學、06 第二語言習得、07 語言教學法、08 英語學科教學專業、09 教師語言能力與課堂語言、10 語言測驗與評量 |
| III. 課程與教學 Curriculum and Instruction | 11 課程設計、12 教學設計、13 教材設計與資源發展、14 教育評量、15 數位教育與人工智慧 |
| IV. 課室與教育實踐 Classroom and Educational Practice | 16 班級經營與課室互動、17 差異化與融合教育、18 教學實習與反思實踐 |
| V. 教師專業與教育治理 Teacher Professionalism and Educational Governance | 19 教育研究方法、20 教育政策、法規與學生權益、21 教師專業關係、職涯與福祉 |

骨架的作用是讓任何學習路徑都能定位「這屬於哪個知識領域、與什麼相連、對應哪項能力」，
而不是要求每位教師依 01→21 依序修完。路徑由教師的課堂證據、能力短板與脈絡生成；
建議順序只是先備關係的參考。

## 2. 六層資料架構

| 層級 | 名稱 | 範例 |
|---|---|---|
| L1 | Domain｜知識領域 | 課程與教學 |
| L2 | Discipline｜核心學科 | 課程設計 |
| L3 | Module｜課程模組 | 課程設計理論與架構 |
| L4 | Course｜課程 | Backward Design |
| L5 | Unit｜學習單元 | UbD Stage 1 |
| L6 | Knowledge Node｜知識節點 | Transfer Goals、Essential Questions、Understanding |

## 3. 知識圖譜，而不只是課程目錄

教育知識具有高度交互關聯性。例如「學習遷移」並不只屬於學習科學，
也涉及課程設計、評量及語言習得。因此：

- 同一 L6 知識節點只建置一次，以 `id` 被不同學科、課程及學習路徑引用，不重複建置。
- 每個節點記錄主要學科（`primaryDisciplineId`）、引用學科（`referencedByDisciplineIds`）、
  對應能力領域（`competencyDomainCodes`，D01–D15）與教授它的課程（`courseIds`）。
- 節點之間以 typed edges 連結：`prerequisite`、`part-of`、`applies-to`、
  `assessed-by`、`supports`、`contrasts`，每條邊附理由。
- 範例：`KN-TRANSFER`（學習遷移）由 DISC-03 學習科學、DISC-09 課程設計、
  DISC-12 教育評量、DISC-06 第二語言習得共同引用。

資料：`knowledge-graph.json`（節點與邊）、`core-disciplines.json`（每學科以
`knowledgeNodeIds` 引用節點，不複製節點內容）。

## 4. 五個組成部分，能力架構為核心

Open Educator Web 同時具備：

1. **Curriculum Map** 課程地圖 — `curriculum-map.json`
2. **Knowledge Graph** 知識圖譜 — `knowledge-graph.json`
3. **Competency Framework** 專業能力架構 — `competency-framework.json`
4. **Resource Library** 開放教育資源庫 — `resources.json`（外部連結僅作參考）
5. **Learning Pathways** 個人化學習路徑 — 由診斷與圖譜遍歷生成，課程來自核准微模組

**專業能力架構應成為整個系統的核心，而非課程目錄。** 學科、節點與課程都對應回
D01–D15 能力領域；診斷先定位能力短板，再沿圖譜找節點與課程，而不是先翻課程目錄。

## 5. 學習路徑遍歷（Learning Pathways hook）

路徑生成沿以下鏈遍歷（`knowledge-graph.js` 提供 `nodesForCompetency` 與
`courseIdsForCompetency`，site action `get_knowledge_graph` 可依能力代碼查詢）：

診斷優先能力（D01–D15）→ 引用該能力的知識節點 → 節點的 `courseIds`（L4 課程）
→ 只推薦已核准課程。微模組核准門檻不變：`pending-human-approval` 課程僅供審查，
不得進入正式學習路徑。

## 6. 與 OEW 理念的關係

本系統回答四個核心問題的第一問「老師們該學什麼？」，並堅守 OEW 理念：
開放、平等、持續演化；教師自主、以證據為本、不排名；維護學習者尊嚴、公平與自主；
AI 是學習夥伴而非替代者；核心成長支持免費或低成本。知識骨架開放給所有教師定位自己，
不把任何固定順序或單一框架強加於人。
