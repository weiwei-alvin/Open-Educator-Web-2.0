# INT-007｜執行紀錄（Execution Record）

- 工單：INT-007 建立全站教育知識圖譜
- 狀態：**NEEDS REVIEW**（圖譜交付且結構驗證全 PASS；Phase 2 gate 未 PASS，理由見 Knowledge-Release-Manifest.md）
- 執行日期：2026-12-12（Asia/Taipei）
- 產出目錄：`research/integration/INT-007/`

## 輸入版本

INT-001 至 INT-006 全部 24 檔（指紋見 Knowledge-Release-Manifest.md），狀態全數 NEEDS REVIEW；Phase 1 經 INT-001 Input-Manifest 追溯 168 檔齊全。Phase 1 與前置成果未覆寫、未修改；未重新配號。

## 完成項目

1. 合併分類（INT-006）、概念（INT-002／004）、關係（INT-005）、來源與主張（INT-001）、覆蓋與缺口（INT-003）為單一圖譜：`Knowledge-Nodes.csv` 2,000 節點（domain 5、subject 21、module 157、concept 760、source 393、claim 434、research_question 125、knowledge_gap 105）、`Knowledge-Edges.csv` 6,173 邊（13 類關係，含 broader_than）。欄位含工單最低欄位並加 label_en／term_id／locator／note 與邊 note（保留 original_source_id 與 locator）。
2. `Master-Education-Knowledge-Map.md`：五領域、21 學科逐門模組清單、概念狀態分布、覆蓋、連結規則、缺口與三個教師問題追溯示範（提取練習可用；語言評量構念 background-only 被排除；融合教育調整可用但四調整面向被排除）。
3. `Knowledge-Release-Manifest.md`：版本 v0.2-needs-review、輸入指紋、驗證結果、六項排除範圍、gate 判定與升級條件。
4. 程式化驗證：ID 唯一、外鍵、重複三元組合併、必要先備 DFS 無循環、21 門 Phase 1 追溯、HOLD 隔離、覆蓋率統計。

## 驗收逐條結果

| 工單驗收條件 | 結果 | 說明 |
|---|---|---|
| 所有正式節點／邊外鍵有效、必要先備無循環 | PASS | 2,000 唯一 ID、6,173 邊外鍵無效 0、226 條必要先備無循環、重複三元組 0 |
| 21 門均可追溯至 Phase 1 | PASS | 每門 8／8 檔（INT-001 manifest）；概念 locator 指向各門 02 |
| 未驗收研究不得成為正式建議證據 | PASS（以排除達成） | status 明標 background-only 25、needs-review 181、excluded-hold 87；active 概念 HOLD 混入 0；排除清單見 Manifest |
| Phase 2 gate 為 PASS 才移交 Phase 3 | **FAIL（gate 未 PASS）** | 核心阻斷 13 列 open、gap-blocking 8 題、前置六工單全 NEEDS REVIEW；依「重大阻斷不得放行」判定 NEEDS REVIEW，**Phase 2 gate 未 PASS 前，Phase 3 僅得建立非阻斷草案，不得宣稱 `COMP-005` 通過或啟動 Phase 4 正式移交**；草案引用遵守排除範圍，不得宣稱 Phase 2 驗收通過 |
| 輸入、產出及來源 ID 可追溯，記錄版本、缺陷、未解假設 | PASS | Manifest 輸入指紋、邊 note 保留 original_source_id、缺陷與假設見下 |

## 缺陷及責任方

- 證據層阻斷（gate 主因）：8 題 gap-blocking 與核心阻斷 13 列——R-05／R-06／R-13 維護者回補、INT-001 規則複驗。
- background-only 25、needs-review 181 概念：各學科維護者補定義、升級來源核驗（承 INT-002 backlog）。
- 概念類型暫定 435、8 暫定模組歸屬、39 KN 節點未映射、學科編號錯位：分類／網站維護者裁決（承 INT-006）。
- 英文術語待確認 397、權威逐詞核對未執行：詞彙核實工單（承 INT-004）。
- R-12 先備強度衝突、逐概念先備未建：R-12 維護者、CURR-002（承 INT-005）。

## 未解假設與限制

繼承 INT-001～006 全部未解假設（模組層級來源歸屬、未逐篇全文核對、未查撤回、覆蓋判準為操作型定義、必要先備未經學習者實證等）。本工單新增假設僅一：ALL-21 跨學科缺口以 affects_subject 邊展開至 21 學科表達，不另造偽節點；原 subject_id=ALL-21 保留於邊 note。

## 交接

Phase 3（COMP）引用規則：只以 active 概念＋非 HOLD 主張作正式依據並遵守 decision 範圍；排除清單六項逐項適用；引用概念帶 concept_id、學科帶 subject_id（必要時附 site_discipline_id 對照）；provisional 關係不作門檻。gate 升級條件見 Manifest，達成前本圖譜版本維持 v0.2-needs-review，Phase 3 僅限非阻斷草案。

## 2026-12-12 agy 複驗修復（狀態維持 NEEDS REVIEW，gate 未 PASS）

M-1：邊層級 status 對終點降級（excluded-hold／background-only／needs-review）；M-4：補 applied_in 4、broader_than 14、related_to 1 邊；M-5：alias 來源節點移除（source 393→391）並明示 canonical 聚合規則與 87 vs 78 差額；M-2／M-1 覆蓋重算同步 RQ 節點與 evidenced 邊（+12）；backlog 新增 INT003-G-105 節點。節點 1,996→1,995、邊 6,129→6,161。詳見 `research/integration/INT-FIX-LOG-2026-12-12.md`。
