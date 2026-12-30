# GOV-001 — 創作者裁決紀錄（2026-12-12）

- 工單：GOV-001
- 裁決日期：2026-12-12（Asia/Taipei）
- 裁決者：創作者（小艾老師）
- 輸入：`research/DECISIONS-NEEDED.md`（2026-12-12，八類待裁決事項與誠實邊界）
- 性質：本文件是上述事項的正式裁決紀錄。裁決不等於驗收：所有研究
  Phase gate 維持 **NEEDS REVIEW（未 PASS）**，本文件不升級任何 gate、
  來源、能力、概念或單元狀態（唯一例外見 §1 的 backlog 狀態更名，
  且該更名不構成 gate PASS）。
- 執行邊界：本工單只落文件與狀態標籤修正；**不推送、不部署、
  不公開 `research/`**。

## 裁決總覽

| 編號 | 事項（對應 DECISIONS-NEEDED） | 裁決 |
|---|---|---|
| GOV-001.1 | §1 P0 草案試行與 hold-scaling | 核准 P0 COURSE-11 草案試行；32 項改 `approved-for-draft-pilot`；P1–P4 hold-scaling |
| GOV-001.2 | §2 能力架構權威 | 三層分工：OEW-D01–D05 分類、CD01–CD12 候選權威、D01–D15 網站相容層 |
| GOV-001.3 | §3 阻斷項目處置 | 分級保留紀錄，不刪除、不以裁決降級或升級 |
| GOV-001.4 | §4 研究產出推送 | agy 複驗 fix log 後，僅進私人 repo（先做敏感檢查）；不公開、不部署 |
| GOV-001.5 | §5 課程狀態矛盾 | 以可追溯核准紀錄為準；研究／內容／發布三狀態分離 |
| GOV-001.6 | §6 知識圖譜映射 | 立案 63 ↔ 1,995 映射；公開層維持 63 節點 |
| GOV-001.7 | §7 來源與術語 | 434 筆來源「接受」為研究語料，不等於逐筆「核准」 |
| GOV-001.8 | §8 既有待裁決 | Mission 保留、Open Educator OS 為生態系定位、授權原則、D15 定名、IA 雙視圖、Phase 雙命名空間 |

---

## GOV-001.1 P0 草案試行、hold-scaling 與 gate

1. **核准 P0 草案試行**：COURSE-11 課程設計（Backward Design
   reference implementation）在既有排除範圍內先行草案試行並立案。
   試行產物一律標示 draft / needs-review，不得宣稱為正式課程、
   已驗收內容或可正式推薦之完成品。
2. **新狀態 `approved-for-draft-pilot`**：backlog 中 P0 共 32 項
   （`research/curriculum/CURR-005/Content-Development-Backlog.csv`
   中原 `draft-pilot-candidate-pending-gate`）改為
   `approved-for-draft-pilot`。此狀態意為「創作者核准進行草案
   試行製作」，**與 `ready-for-writing` 嚴格區分**：
   `ready-for-writing` 目前不存在、不得使用；其啟用條件為相關
   Phase gate PASS 且經另行核准，兩者缺一不可。
3. **P1–P4 維持 hold-scaling**：572 項維持
   `hold-scaling-pending-gate`，不量產其餘課程；6 項
   `blocked-excluded-do-not-produce` 維持不製作（見 GOV-001.3）。
4. **Gate 不變**：Phase 2（INT-007）、Phase 3（COMP-005）、
   Phase 4（CURR-005）及各工單 gate 全數維持 NEEDS REVIEW，
   未 PASS。P0 試行是 gate 未 PASS 下的明示例外（非阻斷草案），
   不得被引用為 gate 已通過或 Phase 5 正式內容開發已啟動。

## GOV-001.2 能力架構分層（取代「單一權威」二選一）

三套編號不是競爭關係，而是三個層次；引用時必須寫全稱與層次，
不得裸用「D01」跨層指涉：

| 層次 | 編號 | 內容 | 地位 |
|---|---|---|---|
| 知識分類層（taxonomy） | OEW-D01–D05 | 五大知識領域、21 門學科、760 概念主分類 | 研究分類權威；回答「知識如何組織」 |
| 能力候選權威層 | CD01–CD12 | 12 領域、78 項能力（OEW-C-0001–0078）、五級 L1–L5 | **候選**權威（candidate authority）：研究架構的目標權威，尚未取代網站層 |
| 網站相容層（site compatibility） | D01–D15 | 15 領域、45 項能力、四階段 Foundation/Application/Integration/Innovation | 現行公開網站與產品資料的相容層，繼續運作 |

規則：

1. **Crosswalk 先行**：CD 層取代 D 層（或任一層的 ID、名稱、
   等級語意變更）之前，必須先完成並審查逐項 crosswalk
   （D01–D15 ↔ CD01–CD12、45 ↔ 78 能力、OEW-D 分類對照），
   未完成 crosswalk 前不得靜默改名、重編或宣稱等同。
2. **四階段 → 五級僅為候選映射**：四階段與 L1–L5 之間只允許
   候選對照（candidate mapping）供研究與遷移規劃，**不得直接
   換算**（no direct conversion）：不得以公式、加減或一一對應
   把舊階段紀錄轉成五級等級。既有成長紀錄固定引用當時架構
   版本；新等級判斷須以新證據重新判讀。
3. **`teacherProgress` 呈現規格**：以「證據／狀態／目標／下一步」
   （evidence / state / goal / next）為單位呈現——目前證據為何、
   證據狀態為何、教師確認的目標、下一步學習焦點；變化以狀態
   敘述（由何種證據狀態到何種證據狀態，附情境與時間限定）
   表達，不做等級減法、不輸出 `+1` 式變化量。
   - **無證據 ≠ 未達標**（no-evidence ≠ not-met）：證據不足是
     獨立狀態（insufficient evidence），不得顯示為短板、不合格
     或低等級；短板僅指有證據顯示的落差。
   - **不排名、不總分**：不得輸出教師排名、單一總分、認證或
     績效判斷；短板與進步只對教師本人以維度方式呈現。
   - 現行網站示範資料的數字變化量屬舊四階段示範，遷移至本
     規格屬後續實作工單，本裁決不回溯改寫既有紀錄。

## GOV-001.3 阻斷項目：分級保留

阻斷與待審項目**全數保留紀錄**，不刪除、不以本次裁決一律
剔除或降級；處置依等級分流，升級一律需要新證據加審查，
不得以裁決本身升級：

| 等級 | 項目 | 處置 |
|---|---|---|
| blocked（不製作） | 6 個 blocked 單元 U-0067、U-0090、U-0091、U-0092、U-0120、U-0124 | 不得製作、不得排入正式路徑；規格與排除理由保留 |
| needs-review（能力） | 4 項能力 OEW-C-0023、0045、0049、0063 | 排除於正式主張與診斷目標外，待逐項審查後才可啟用 |
| HOLD（來源） | 87 筆 HOLD 來源 | 僅背景揭露，不得支撐正式主張 |
| gap-blocking | 8 題 gap-blocking、13 項核心阻斷 | 維持 gate 阻斷效力，補證後逐項解除 |
| needs-review（概念） | 181 個 needs-review 概念 | 不作正式主張，待定義補齊與審查 |
| background-only | 25 個 background-only 概念 | 僅作背景脈絡，不進正式路徑與評量 |

## GOV-001.4 研究產出：複驗、私人 repo、不公開

1. 推送前先由 **agy 定點複驗三份 fix log**：
   `research/integration/INT-FIX-LOG-2026-12-12.md`、
   `research/competency/COMP-FIX-LOG-2026-12-12.md`、
   `research/curriculum/CURR-FIX-LOG-2026-12-12.md`
   （作者≠審查者原則不變）。複驗未完成前不推送。
2. 複驗通過後，`research/` **僅推送至私人 repo**，且推送前須做
   敏感內容檢查（個資、憑證、未授權第三方文本、內部路徑等）。
3. **不公開、不部署**：研究產出不進公開網站、不進公開 JSON／
   agent instructions／投稿材料；未確認授權的框架 descriptor
   排除規則（RS-001）持續適用。
4. 本工單（GOV-001）不執行推送；上述為後續工單的前置條件。

## GOV-001.5 課程核准：可追溯紀錄與三狀態分離

1. 課程是否核准，以**可追溯核准紀錄**為準，不以單一文件的
   狀態字串為準。核准紀錄至少含：課程 ID 與標題、版本、核准者、
   核准日期、核准範圍（內容／推薦／發布）、依據來源。
2. 每門課程分開記錄三種狀態，不得互相推論：
   - **研究狀態**（research）：底層研究與來源是否通過研究 gate；
   - **內容狀態**（content）：教材文本是否經創作者核准；
   - **發布狀態**（publication）：是否核准正式發布／推薦，
     以及是否已實際部署（核准發布 ≠ 已部署）。
3. 15 門既有課程（14 微模組 + MOD-C01）的核准查核結果見
   `research/governance/course-approval-register.md`。結論：
   內容核准成立（創作者 2026-12-11 於對話中核准，canonical
   JSON 與模組文件均有對應欄位）；`docs/system-03` 與
   `docs/system-02` 的 `pending-human-approval` 為修復當下
   未同步的舊標籤，已依本裁決修正。研究狀態與發布部署狀態
   依 register 分列，不因內容核准而升級。
4. 未來核准一律先建 register 紀錄，再同步 SSOT 與資料檔；
   無紀錄者視同未核准。

## GOV-001.6 知識圖譜：63 ↔ 1,995 映射

1. 網站現行圖譜（63 節點／57 邊，KN- 與 DISC- ID 系）是
   **公開呈現層**，繼續使用；研究圖譜 INT-007
   （1,995 節點／6,161 邊，OEW-K／OEW-M ID 系）是研究層，
   兩者粒度與 ID 系不同，互不宣稱涵蓋或取代。
2. **立案映射工單**：KN- ↔ OEW-K／OEW-M、DISC- ↔ OEW-R、
   D01–D15 ↔ CD01–CD12／OEW-D01–D05 逐項對照（含 R／DISC
   錯位對照表），映射經審查後才可討論公開層擴充。
3. 映射完成前，公開網站只呈現 63 節點層；研究圖譜不部署、
   不公開（依 GOV-001.4）。

## GOV-001.7 來源與術語：接受 ≠ 核准

1. **434 筆來源接受為研究語料**：多門學科來源數超過工單建議
   上限 12–20，總量接受，不回頭刪減至上限；但「接受」僅指
   語料規模與收錄，**不等於逐筆核准**——每筆來源的驗證狀態、
   HOLD 標記與可支撐主張範圍維持原判（全文核對約 4.9% 的
   誠實邊界不變）。
2. 181 個概念定義、13+1 列術語英文全稱、397 個概念英文名
   維持待補／待確認狀態，逐批補齊；**不得自創**英文術語或
   定義冒充已確認。

## GOV-001.8 定位、授權、命名與雙視圖

1. **Mission 保留**：Learn to Teach / Teach to Learn /
   Learn to Share / Share to Empower 四句與 tagline
   “Empowering every educator to become a better educator.”
   定案保留，不再列為 Proposed。
2. **Open Educator OS 為生態系定位**：OEW 網站是產品入口，
   Open Educator OS 是長期生態系（課程、圖譜、社群、agent
   網路的整合）的定位名稱；不得把尚未建成的生態系功能
   宣稱為現行產品功能。
3. **授權原則**：程式碼 MIT；OEW 原創架構與示範／教材資料
   CC BY 4.0 為原則。第三方內容維持各自授權（UNESCO AI
   CC BY-SA 3.0 IGO 等相容處理須逐項標明，未確認授權者
   不進公開層）；原則定案不等於逐項授權查核完成。
4. **營運模式：開放核心（open-core）**：核心知識、課程與
   基本診斷開放／免費或低成本；具有額外成本的服務與開放
   核心劃分，劃分細節與永續收入為後續營運決策，不得以
   付費牆鎖住核心學習。
5. **D15 定名**：網站相容層 D15 名稱為
   **「教師專業發展與倫理」**（Professional Development and
   Ethics）。資料檔（`competency-framework.json` 等）中的舊名
   「教師專業發展」屬待同步項，同步時保留 stable ID
   `d15-professional-development` 不變；本工單只修 SSOT 文件，
   資料檔同步另立工單並跑測試。
6. **IA 雙軌以雙視圖解決**，不再二選一：
   - **七大子系統＝架構視圖**（architecture view）：Academy、
     Knowledge Commons、Practice Lab、Portfolio、Community、
     AI Mentor、Agent Network，描述長期系統分工與治理邊界；
   - **八大功能區＝UI 視圖**（UI view）：Academy、Knowledge、
     Library、Pathways、Studio、Assessment、Portfolio、
     Community（+ AI Learning Support 跨區支援層），描述
     使用者介面組織。兩視圖共享同一資料模型，對照關係見
     PRODUCT-ARCHITECTURE。
7. **Phase 雙命名空間**，引用時必須加前綴，不得裸用 Phase N：
   - **ENG Phase 00–10**（工程／專案排程，Master Project Plan）：
     00 Governance、01 Research、02 Competency、03 Curriculum
     and Pilot、04 Website/Agentic MVP、05 Validation and
     Submission、06 Academy Expansion、07 Professional Growth、
     08 Community、09 Agent Network、10 Cross-Disciplinary。
   - **EDU Phase 1–7**（教育內容生命週期）：1 學科研究、
     2 知識整合、3 能力架構、4 課程架構、5 內容開發、
     6 驗證與試行、7 發布與生態運作。現行研究 gate 對應
     EDU Phase 2–4（NEEDS REVIEW）；EDU Phase 5 僅 P0 草案
     試行（GOV-001.1），正式啟動待 gate PASS。
   - SSOT 產品路線圖原 Phase 0–4（Foundation→Ecosystem）
     為產品演進敘事，歸入 EDU 生命週期的對應階段描述，
     不再作為獨立編號系使用（見 PRODUCT-ARCHITECTURE 修訂）。

## 誠實邊界（裁決不改變之事實）

- 全文核對來源約 4.9%；台灣本土實證（補習／線上／成人場域）薄弱。
- 專家逐項改寫（去模板骨架）未做；真人試評效度／信度／判讀
  負荷 NOT TESTED。
- 隱私協議未經法規審查；撤回查核 NOT TESTED。
- R-12 新增 3 來源未攝入 Phase 2 快照，待 INT-001 起重跑攝入。
- 15 門課程內容核准不等於專家審查通過、教師 pilot 完成或
  已部署上線（見 course-approval-register）。

## 後續工單（本裁決產生，非本工單執行）

1. agy 複驗三份 fix log → 敏感檢查 → `research/` 推私人 repo。
2. 圖譜映射工單（63 ↔ 1,995、DISC ↔ R、D ↔ CD／OEW-D）。
3. D ↔ CD crosswalk 與 `teacherProgress` 新規格實作工單。
4. D15 新名同步至資料檔與網站文案（含測試）。
5. P0 COURSE-11 草案試行立案（32 項 `approved-for-draft-pilot`）。
6. 181 概念定義與術語英文名分批補齊。

## 同步修正清單（本工單已執行）

- 新增：本文件、`research/governance/course-approval-register.md`
- 資料：`Content-Development-Backlog.csv` 32 項狀態更名為
  `approved-for-draft-pilot`（P1–P4、blocked 不變）
- SSOT：`docs/ssot/*`（框架分層、D15 定名、15 課程狀態、
  Mission/OS 定案、授權與 open-core、IA 雙視圖、Phase
  命名空間、圖譜層次）
- 治理：`docs/governance/Decision-Log.md`（GOV-001 條目）、
  `docs/governance/Status-Matrix.md`（三狀態、gate、雙視圖）
- 細節文件：`docs/system-02-learning-system.md`、
  `docs/system-03-instructional-system.md`（15 課程舊標籤修正）
- 未動：網站程式與 JSON 資料檔、Master Project Plan 正文
  （其 Phase 00–10 即 ENG 命名空間，定義不變）、`research/`
  研究產出正文；未推送、未部署。
