# MAP-003｜知識圖譜映射（網站 63 導航節點 ↔ 研究 INT-007 2,000 節點）

- 日期：2026-12-12（Asia/Taipei）；狀態：**NEEDS REVIEW**（映射未經專家審查；公開層不擴充）
- 機讀檔：`MAP-003-graph-mapping.csv`（210 列關係）、`MAP-003-research-unmatched.csv`（1,799 列未對應研究節點）
- 輸入：`knowledge-graph.json` v0.2.0（63 KN 節點、57 邊；approved 48、
  structure-adopted-content-pending-review 15）、`research/integration/INT-007/Knowledge-Nodes.csv`
  （QA-003 攝入後 2,000 節點／6,173 邊）、INT-006 taxonomy（760 概念狀態）
- 裁決依據（GOV-001.6 + 本次決策）：公開層維持 63 節點；研究圖 many-to-many 映射；
  未驗證節點不得作正式教學或 agent 建議；研究圖不部署、不公開。

## 1. 兩圖的性質差異（映射不是合併）

| | 網站圖（公開呈現層） | 研究圖 INT-007（研究層） |
|---|---|---|
| 節點 | 63 KN 導航節點（L6 知識節點） | 2,000：概念 760、主張 434、來源 393、模組 157、研究問題 125、知識缺口 105、學科 21、領域 5 |
| 邊 | 57（supports/applies-to/prerequisite/part-of/assessed-by/contrasts） | 6,173（supported_by_source 2,824、contains 1,063、addresses_concept 904 等證據/治理邊為主） |
| ID 系 | KN-、DISC-（stable）、D01–D15 | OEW-K/OEW-M/OEW-R/OEW-D、OEW-SRC、INT001-C、INT003-G |
| 狀態 | approved 48／pending-review 15 | active 993、needs-review 181、background-only 25、excluded-hold 165、conditional 121 等 |

因此映射對象僅為研究圖的**概念節點（760）**；其餘 1,240 個證據/治理/分類節點
（主張、來源、模組、研究問題、缺口、學科、領域）依性質不與 KN 對應，
學科/領域改由 OEW-R↔DISC、OEW-D↔AREA 對照承載（見 MAP-001 §5）。
邊不做逐邊映射：兩圖邊語意不同（教學導航 vs 證據追溯），強行對齊會製造假等同；
公開層擴充時須另立邊映射工單並逐邊審查。

## 2. 映射結果

- 關係列 210，63/63 KN 皆有對應（每 KN 2–5 個概念，many-to-many）；
  關係分布：PARTIAL 100、RELATED 66、UNCERTAIN 26、EQ 14、BROAD 4（NARROW/NONE 0：
  KN 為導航粒度，普遍寬於或部分重疊研究概念）。
- 觸及研究概念 201/760（26.4%）；未被 KN 承載概念 559 個，保留研究層（細粒度概念、
  專門議題、needs-review/background-only 概念多在此列）。
- 17 個 KN 含 UNCERTAIN 列（最接近概念本身為 needs-review）；4 個 KN 僅有
  RELATED/UNCERTAIN、無直接承載：KN-DISCOURSE-STRUCTURE（銜接/指稱鏈概念 needs-review）、
  KN-PARTICIPATION-STRUCTURES（發言分布/地面規則 needs-review）、
  KN-PEER-FEEDBACK（同儕觀察/描述性回饋/同儕回饋概念全 needs-review）、
  KN-LANGUAGE-TEST-CONSTRUCT（測驗構念概念 needs-review）。
  這 4 個 KN 的研究證據基礎最弱，公開文案不得宣稱研究支持。
- 殘餘缺口（KN 有、研究概念無直接對應）：相關與因果（無直接概念，僅反事實/準實驗）、
  教師語言能力發展（無發展軌跡概念）、課堂結構（無直接概念）、成長計畫（目標—證據—反思鏈 needs-review）。

## 3. 未對應清單（雙向）

- 網站側未對應：0（63 全數有列）；但上列 4 個弱承載 KN 視同實質未對應，補證前維持現行
  公開文案的誠實邊界，不得引用研究圖背書。
- 研究側未對應：1,799/2,000 節點，逐列見 `MAP-003-research-unmatched.csv`：
  概念 559、主張 434、來源 393、模組 157、研究問題 125、知識缺口 105、學科 21、領域 5，
  每列含未對應理由與公開層資格（全數 not-eligible）。

## 4. 公開層資格判準（eligibility）

現行裁決：**公開層維持 63 節點，研究圖不部署**；下列判準決定未來擴充候選資格，
通過判準也只是 candidate，仍須專家審查＋授權查核＋創作者核准才可公開。

一列映射成為 candidate-after-review 須同時滿足：
1. 網站 KN 狀態 approved（pending-review 的 15 個 KN——DISC-17/18/19/20/21 相關——先完成內容審查）；
2. 研究概念狀態 active（needs-review 181、background-only 25 概念一律 hold，
   不得作正式教學內容或 agent 建議依據）；
3. 關係為 EQ/BROAD/NARROW/PARTIAL（RELATED 僅作研究連結，不作公開等同呈現；
   UNCERTAIN 一律 hold）；
4. 概念定義與英文名已確認（181 定義待補、397 英文名待確認者不得自創補齊後公開）；
5. 支撐來源非 HOLD 且授權已查核（HOLD 87、未確認授權 descriptor 不進公開 JSON/agent 指令）；
6. 公開文案經創作者核准且標示證據邊界（全文核對約 5.3%、台灣本土實證薄弱）。

本次 210 列資格分布：candidate-after-review 86、research-link-only 57、
hold-site-pending-review 49、hold-concept-needs-review 16、hold-concept-background-only 2。
即現階段可進入「擴充候選審查」者僅 86 列（涉及 KN 須再以 KN 為單位彙總審查，
不得逐列挑選拼湊公開節點）。

## 5. 使用規則

1. Agent/教學建議引用研究概念時，僅得引用 active 概念且須標示 provisional/needs-review 邊界；
   needs-review/background-only/HOLD 支撐者不得作正式建議（與 GOV-001.3 分級保留一致）。
2. KN ↔ 概念映射不得反向宣稱「研究圖涵蓋/取代網站圖」或「63 節點已獲研究驗證」。
3. R/DISC 錯位（09/10/15/16/18/19/20）引用寫全稱；CSV 每列並列 OEW-R、DISC stable ID、display number。
4. 後續工單：4 個弱承載 KN 補證或文案降級、15 個 pending KN 內容審查、
   candidate 86 列的專家審查與授權查核、邊映射（若決定擴充公開層）。
