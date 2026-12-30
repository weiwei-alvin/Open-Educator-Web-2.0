# OEW 新科目擴充標準作業手冊（SOP）與研究指令模板

- **版本**：v1.0（2026-12-30）
- **維護者**：`agy`
- **適用對象**：Open Educator Web（OEW）專案負責人、課程架構與研究代理、教材設計代理、獨立審查代理、工程實作代理
- **對齊基準**：
  - [SPEC.md](../SPEC.md) §4.2（三層學科架構，見分支 `feat/three-tier-academy-architecture` commit `4a18ab6`）、§5.1–§5.6（LMS 五段循環、課程格式與微課程）
  - [registry.ts](../lib/academy/registry.ts)（三層宣告式註冊表）
  - [content-authoring.md](./content-authoring.md)（JSON 分檔、lint 與六大教學原語）
  - [blueprint.md](./backward-design/blueprint.md)（UbD 三階段課程藍圖範例）
  - [mass-production-gate.md](./backward-design/mass-production-gate.md)（`FIX-33` 量產閘門）
  - 英文／華語雙軌 R01–R09 循證研究實戰教訓

> [!NOTE]
> 本手冊已收錄於 `docs/oew-new-subject-sop.md`；涉及 `SPEC.md` 正式條文修訂、公開軌道切換（`draft` → `public`）、PR 合併與正式部署，仍須由戴良維核准。

---

## 第一章：適用範圍與 8 條不可違反紅線

### 1.1 架構前提：三層學科架構（Three-Tier Curriculum Architecture）

OEW 2.0 已以 [registry.ts](../lib/academy/registry.ts) 建立三層學科架構作為單一真相來源。未來每新增一個科目（如歷史、數學、自然、公民等），**必須**在此前提下規劃，禁止把通用學科重造一遍，也禁止把單一學科群組的課混入全體共用層：

| 層級 | 程式碼 `layer` 值 | 定位與涵蓋內容 | 現行狀態 |
|---|---|---|---|
| **Layer 1｜全學科共同核心** | `universal` | 所有科目教師共用（15 科）：教育基礎（`01–04`）、通用課程與教學（`11–15`）、課室與教育實踐（`16–18`）、教師專業與教育治理（`19–21`）。 | 已啟用；**新科目直接沿用，不重複建課**。 |
| **Layer 2｜學科群組核心** | `cluster` | 相關科目群組按需共用，統一歸入領域 Ⅱ：`language`（`06` 第二語言習得）、`humanities`（`HUM-01` 文本、史料詮釋與探究）、`stem`（`STEM-01` 抽象概念表徵與實證推理）。 | `language` 啟用中；`humanities`、`stem` 為 `planned`（待首個該群組科目研究定案後核實啟用）。 |
| **Layer 3｜單科專精** | `subject` | 只放該科獨有的學科本體知識（Content Knowledge, CK）與學科教學知識（Pedagogical Content Knowledge, PCK）。既有英文（`05, 07–10`）與華語（`C01–C12`）維持舊碼不變；新科一律採 `<2–6 碼大寫縮寫>-<兩位數>`（如 `HIST-01`、`MATH-01`）。 | 符合 `DISCIPLINE_CODE_PATTERN`；**禁止用 `M01` 這類單字母碼**以免與課程模組 `m0–m8` 衝突。 |

> [!TIP]
> 未來新科目原則上**不**使用 `replacedUniversal` 取代通用 `13–17`（教材、評量、數位、班經、差異化），而是優先走「框架共用＋該科案例／工作表分流」；唯有經 `S02` 充分證明該科必須大幅改寫方法論時，才另提 `SPEC.md` 變更提案。

### 1.2 8 條不可違反紅線

> [!IMPORTANT]
> 任何研究報告、課程目錄、單課藍圖或工程 PR 只要觸犯以下任一條，即判定 **P0 阻擋**，不得進入下一階段。

1. **四套標準嚴格區分**：學生課綱（如十二年國教領綱：學生要學什麼）≠ 教師專業能力標準（老師要會教什麼）≠ 教師檢定／認證考科（考題範圍不等於完整教學能力）≠ 升學測驗規格（會考／學測／分科測驗題型）。研究報告不得將四者混為一談。
2. **獨立重建，避免定錨**：在完成外部實證與國際師培基準研究（`S01`）之前，不得先以單一版本教科書章節、坊間補習班講義或自行猜測的課程清單來定錨學科與課名。
3. **不固定課程數與模組數**：禁止規定「每科固定 3 模組 6 門課」或「每門課固定 9 模組 24 小時」。L3 模組與 L4 課程數量必須由知識規模、獨立可評量專業表現與練習負荷決定。
4. **證據四分法（來源可追溯）**：每筆研究來源必須分開標註四欄：
   - **書目真實性**（`BibliographicStatus`）
   - **內容存取深度**（`AccessDepth`：全文／摘要／僅課名／書目）
   - **原文是否支持引用主張**（`ClaimVerification`）
   - **台灣教學情境適用性與外推限制**（`Applicability` / `EvidenceLimitations`）
   網址有效或 DOI 存在**不等於**研究主張已驗證；不得把其他 AI 的輸出當成學術來源。
5. **能力與學習誠實邊界**：
   - 不得將完課、閱讀教材、通過選擇題測驗或提交 AI 生成教案等同教師能力等級提升。
   - 10–15 分鐘微課程**禁止宣稱行為遷移**，能力上限鎖定 L1 知識理解與啟動單次課堂小步。
   - L5（最高級）能力須仰賴長期真實實踐與專業影響力，**禁止由單門線上課程認證**。
   - 既有 78 項能力原表未涵蓋的該科獨有能力，一律另立 `<CODE_PREFIX>-EXT-xx` 擴充建議表，**禁止自行編造 `OEW-C-0079+`**。
6. **先驗首課，過閘門才量產**：每新增一個科目，必須先交付 **1 門旗艦課＋1 堂 15 分鐘代表性微課程＋1 份共同核心課程的該科工作表範例**，並通過 `FIX-33` 真人試學與專家簽核閘門，才准啟動該科其餘 L4 課程量產。
7. **無內容不公開空軌道**：新科目軌道寫入 `lib/academy/registry.ts` 時，預設一律為 `visibility: "draft"`。在研究定案、專家初審完成且至少有一堂可操作內容上架前，禁止改為 `"public"`。
8. **做的人不驗自己**：每一批研究產出、每一份課程藍圖與每一支工程分支，都必須由未參與實作的另一獨立代理複驗；涉及學科正確性、迷思概念與原典頁碼的部分，另須經過**該科真人專家審查**。未經專家審查的內容一律誠實標示 `draft-pilot`（試行草稿）。

---

## 第二章：新科目擴充六階段全流程

```mermaid
flowchart TD
    S0["S0 立項與變數凍結 (10 項科目設定)"] --> S01["S01 外部基準、現場困境與 BoK/PCK 研究"]
    S01 --> S02["S02 能力對齊、三軌分流與 L3-L4 課程架構"]
    S02 --> S03["S03 首門旗艦課逆向藍圖 + 15 分鐘微課程 + 共同核心範例"]
    S03 --> S04{"S04 獨立代理審查與該科專家初審"}
    S04 -->|"FAIL / MAJOR REVISION"| S02
    S04 -->|"P0 清零且通過"| S05A["S05A 工程 draft 上架與自動化驗證"]
    S05A --> S05B{"S05B FIX-33 真人試學量產閘門"}
    S05B -->|"未過 (回修教材或時間估計)"| S03
    S05B -->|"5 項硬門檻全過 + 戴良維核准"| S05C["S05C 切換 visibility 為 public 並分批開發其餘課程"]
```

### 六階段總覽表

| 階段 | 主責角色 | 獨立審查角色 | 核心產出 | 過關門檻 |
|---|---|---|---|---|
| **S0｜立項凍結** | 專案負責人（戴良維） | — | 科目設定單（10 項標準變數） | 確認 `TRACK_ID`、`CLUSTER_ID`、`CODE_PREFIX` 與 `FIRST_BOTTLENECK` 無衝突 |
| **S01｜外部研究** | Gemini Deep Research（或其他具檢索能力之研究代理） | 進入 `S02` 前抽查核心來源 | `S01-Report.md`、`S01-Sources.csv`、`S01-Programs.csv`、`S01-BoK-PCK.csv`、`S01-Misconceptions.csv`、`S01-Handoff.md` | 六類來源皆覆蓋、證據四分法齊全、缺大綱誠實標 `Title-only` |
| **S02｜架構整合** | 課程架構整合代理 | 併入 `S04` 全面審查 | 課程目錄（MD/CSV/JSON）、14 欄能力映射、擴充提案、先備 DAG、學習路徑、SPEC 變更提案 | 雙向無孤兒能力、DAG 0 循環 0 斷鏈 0 TBD、三軌分流明確 |
| **S03｜首課設計** | 教學設計代理 | 併入 `S04` 全面審查 | 首門旗艦課 UbD 藍圖、15 分鐘微課程劇本、共同核心該科範例、方法卡原典清單 | 五段循環完整、無 AI 遷移任務具體、無分數描述式規準 |
| **S04｜雙重審查** | 獨立審查代理（換模型／獨立對話）＋ 1–2 位該科真人專家 | 專案負責人裁決 `Decision-Brief` | `S04-Independent-Review.md`、`S04-Issue-Register.csv`、`S04-Decision-Brief.md`、專家初審紀錄 | **P0 = 0**；專家確認迷思清單、能力增補與方法卡出處正確 |
| **S05A｜draft 上架** | 工程實作代理 | 獨立審查代理（換分支驗收） | 註冊表、雙語字典、首課 JSON、測試全綠分支 | `check:content`、`npm test`、`lint`、`tsc`、`build:agent`、`build` 全過；`visibility: "draft"` |
| **S05B｜量產閘門** | 試學執行者＋專案負責人 | 該科專家簽核＋CI＋複評審 | `FIX-33` 證據包 JSON、`node scripts/check-gate.ts` 輸出 | 6–9 位該科真人教師試學、誤差 ≤±20%、無 AI ≥80%、兩模組專家簽核、CI 全綠且複評 ≥75 |
| **S05C｜公開量產** | 專案負責人核准後分批開發 | 每門課獨立審查 | 切 `visibility: "public"`＋按學習路徑優先順序逐門建置 | 每門新課維持相同品質標準，不複製貼上灌水 |

---

## 第三章：各階段標準作業程序（SOP）

### Stage 0｜立項與科目設定單

每次啟動新科目，先填寫以下 10 個標準變數。這些變數會直接代入第四章的四份指令模板，確保研究、設計與程式碼命名完全一致。

| 變數名稱 | 說明 | 格式與限制 | 示範：歷史科 | 示範：數學科 |
|---|---|---|---|---|
| `{{SUBJECT_ZH}}` | 科目中文名稱 | 台灣繁體中文 | 歷史 | 數學 |
| `{{SUBJECT_EN}}` | 科目英文名稱 | 首字母大寫 | History | Mathematics |
| `{{TRACK_ID}}` | 軌道識別碼（網址 `?track=` 用） | 小寫英文／連字號 `^[a-z][a-z0-9-]*$` | `history` | `math` |
| `{{CLUSTER_ID}}` | 所屬學科群組核心 | `language` / `humanities` / `stem`（若均不適用須先提案新群組） | `humanities` | `stem` |
| `{{CODE_PREFIX}}` | 新專精學科代碼前綴 | 2–6 碼大寫英文字母，不得與既有 `C`、`HUM`、`STEM` 撞碼 | `HIST`（產生 `HIST-01`…） | `MATH`（產生 `MATH-01`…） |
| `{{GRADE_BANDS}}` | 主要目標學段 | 明確列出範圍 | 國中、高中 | 國小高年級、國中、高中 |
| `{{TEACHER_PERSONAS}}` | 目標教師類型與場域 | 涵蓋非本科、補習班、家教、在職等 | 學校歷史教師、社會科合科教師、補教／升學教師、非本科兼課者 | 學校數學教師、補習班解題／升學教師、一對一家教、非本科代理教師 |
| `{{LOCAL_CURRICULUM}}` | 台灣官方學生課綱 | 註明最新版本 | 十二年國教社會領域（歷史）課綱 | 十二年國教數學領域課綱 |
| `{{HIGH_STAKES_EXAMS}}` | 台灣代表性測驗（僅作現實脈絡，不等同能力標準） | 列出測驗名稱 | 國中教育會考（社會）、學測（社會）、分科測驗（歷史） | 國中教育會考（數學）、學測（數 A／數 B）、分科測驗（數甲） |
| `{{FIRST_BOTTLENECK}}` | 第一個優先打穿的高頻課堂卡點 | 句型：「學生會…，卻無法…」 | 學生背熟朝代與事件，面對史料題與因果論證卻只會抄句子 | 學生背公式算對制式習題，換成情境應用題或反向問法就卡住 |

---

### Stage 1（`S01`）｜外部基準、現場困境與 BoK／PCK 研究

**目標**：完全獨立於 OEW 既有候選課表，從一級外部文獻重建「一位具備完整專業能力的 `{{SUBJECT_ZH}}` 教師應該學會什麼」。

#### 六類必查來源
1. **國際該科教師專業標準與經典 PCK 模型**：例如數學看 NCTM／AMTE 標準與 Ball 等人的 MKT（Mathematical Knowledge for Teaching）；歷史看 NCSS 標準、C3 Framework、Seixas 歷史思維六大概念、Wineburg 史料閱讀研究。
2. **國際大學師培與研究所學程（避免名校偏誤）**：同時納入研究型名校、區域型師培大學與實務導向學程。必須追查至 **Module Descriptor／Syllabus／評量方式／實習要求**；若僅有課名與學分，誠實標記 `Title-only`，嚴禁腦補教學內容。
3. **台灣師培大學專門科目表與認證制度**：查閱台灣代表性師培大學（如臺師大、彰師大、高師大、政大、中教大等，依該科實際設系情況查證）之專門課程與教學實習要求，並核對教師資格檢定與領綱定位。
4. **實證教學研究與反證檢索**：優先檢索 **Systematic Reviews、Meta-Analyses、RCT、權威學術專書與同儕審查論文**，同時蒐集「支持有效機制」與「推翻常見直覺／無效做法」的反證（附效果量適用範圍與外推限制）。
5. **真實教學現場高頻卡點與學生迷思**：盤點台灣教師（含體制內、補教、線上與一對一）至少 10 個高頻教學困境、學生典型錯誤類型與教師常見教學誤區。
6. **台灣法規、評量與科技倫理邊界**：只列出與該科強相關之特殊邊界（如史料／圖表著作權、爭議性歷史議題教師中立性與兒少保護、實驗室安全、AI 生成幻覺查核等），並區分現行法、已公布未生效修法與政策建議。

#### 知識拆解與五級分類
- 必須將知識拆開標記 **CK（教學導向的學科本體知識）** 與 **PCK（學科教學知識：學生迷思、多重表徵、錯誤診斷、提問與鷹架）**，並說明與通用能力的轉譯介面。
- 依教學重要性分為五級：`Essential`（必備）／`Core`（核心）／`Advanced`（進階）／`Specialized`（專精）／`Research`（研究）。

#### 必要交付檔案（`Outputs/S01-{{TRACK_ID}}/`）
- `S01-Report.md`：研究方法、偏誤揭露、跨國標準與課綱比較、BoK／PCK 架構、教學迷思與反證綜述、台灣場域適配分析、未解爭議清單。
- `S01-Sources.csv`：全部來源清單（**含證據四分法欄位**、直接 URL 或 DOI、零搜尋轉址、存取日期與授權狀態）。
- `S01-Programs.csv`：海內外大學師培與認證比較矩陣（標註 `Full-Syllabus` / `Partial` / `Title-only`）。
- `S01-BoK-PCK.csv`：該科知識體系明細（`NodeID`、`CK/PCK`、`Tier: Essential..Research`、`EvidenceType: E1..E7`、`SourceIDs`、`CounterEvidence`）。
- `S01-Misconceptions.csv`：學生常見迷思與教師無效直覺清單（≥10 項，附研究出處與對應診斷方式）。
- `S01-Handoff.md`：研究覆蓋率（誠實區分完整查核 vs 部分查核 vs 未查核）、關鍵裁決、證據缺口與給 `S02` 的交接問題。

---

### Stage 2（`S02`）｜能力增補、三軌分流與課程目錄整合

**目標**：把 `S01` 的知識體系收斂為「能無縫掛進 OEW 三層架構與 78 項能力模型」的課程藍圖。

#### 必讀輸入檔案
- `Outputs/S01-{{TRACK_ID}}/` 全套 6 份檔案
- OEW 正式教師能力框架（GitHub `Open-Educator-Web`）：
  - `research/competency/COMP-001/Teacher-Competency-Framework.md`
  - `research/competency/COMP-001/Competency-Register.csv`
  - `research/competency/COMP-002/Competency-Level-Descriptors.csv`
- OEW 2.0 現行架構與規格：`SPEC.md`、`lib/academy/registry.ts`

#### 四項核心裁決
1. **能力沿用 vs 擴充**：
   - 能對應既有 78 項能力者，直接沿用原 `OEW-C-xxxx` 代碼，補充「該科可觀察教師行為與課堂證據例」。
   - 既有 78 項確實缺漏的該科獨有能力（如「史料來源批判引導」或「數學多重表徵轉換」），獨立列出 `<CODE_PREFIX>-EXT-01`…建議表，附上增補理由、L1–L5 描述草案與來源依據；**禁止自行修改既有 78 項或編造 `OEW-C-0079+`**。
2. **三軌分流裁決**（避免重複建課）：
   - **完全共用（Layer 1 `universal`）**：例如學習科學、逆向設計原理、班級經營通論 → 不開新課，僅記錄該科未來可掛載的案例建議。
   - **框架共用＋該科分流（`universal` 掛範例／案例）**：例如形成性評量規準、教材著作權、AI 幻覺查核 → 優先設計為共同核心課程的 `examples[].track` 或案例模組，不重複建置整門理論課。
   - **群組核實（Layer 2 `cluster`）**：檢查既有規劃的 `HUM-01`／`STEM-01` 名稱、邊界與範圍是否準確，是否應拆為多科或調整命名；任何更動寫入 `S02-SPEC-Change-Proposal.md`。
   - **單科獨立建置（Layer 3 `subject`）**：只為該科獨有且符合粒度判準的 CK／PCK 開設 `<CODE_PREFIX>-01`…專精學科與 L4 課程。
3. **四條課程粒度判準與三層發展光譜**：
   - 每門 L4 課程必須同時滿足：① 具獨立可觀察的專業教學任務（非單一技巧或一篇文章）；② 知識與實作負荷合理（過小降為 L5 單元／L6 知識節點／微課程；過大拆課）；③ 能產出具體作品與**無 AI 協助的新情境獨立遷移任務**；④ 明確標示所屬發展層級：**專業基礎（Foundations）／專業實踐（Practice）／進階專精（Advanced Specialization）／整合實作（Capstone/Practicum）**，避免過度短課化而掏空學術基礎。
4. **先備 DAG 與問題導向路徑**：
   - 區分 `Hard`（必要先備）、`Soft`（建議先修）、`Co-requisite`（併修）、`Diagnostic-Bypass`（可透過實作診斷跳修，禁以紙本學歷抵免實作）。
   - 全院聯集驗證（含 `universal`＋`cluster`＋新 `subject`）：**0 循環、0 斷鏈、0 `TBD`**。
   - 至少設計 **3–5 條問題導向學習路徑**（依台灣教師真實困境串課，標示去重總時數與最小可行起步組）。

#### 必要交付檔案（`Outputs/S02-{{TRACK_ID}}/`）
- `S02-Executive-Summary.md`
- `S02-Discipline-Catalog.csv`（建議新增之 `<CODE_PREFIX>-xx` 學科與群組調整建議）
- `S02-Course-Catalog.csv` 與 `S02-Course-Catalog.json`（含 L1–L6、發展層級、時數拆分［學習＋實作］、先備關係、狀態一律標 `Proposed-Needs-Expert-Review`）
- `S02-Competency-Mapping.csv`（14 欄多對多映射：`CourseID`, `CompetencyID`, `CompetencyDomain`, `MappingRole`, `EntryLevel`, `TargetLevel`, `LearningOutcome`, `LevelDescriptorReference`, `AssessmentMethod`, `RequiredEvidence`, `TransferTask`, `EvidenceSource`, `MappingRationale`, `VerificationStatus`）
- `S02-Competency-Extensions.csv`（`<CODE_PREFIX>-EXT-xx` 擴充建議表，若無則附說明）
- `S02-Prerequisite-Graph.json`（含 DAG 檢查結果）
- `S02-Learning-Pathways.md`（3–5 條問題導向路徑）
- `S02-SPEC-Change-Proposal.md`（若需新增群組、修改群組名或新增例外規則）
- `S02-Unresolved-Issues.md`（待核缺口、證據不足項與風險）

---

### Stage 3（`S03`）｜首門旗艦課逆向藍圖＋15 分鐘微課程＋共同核心範例

**目標**：選定 `S02` 學習路徑中最關鍵、最能代表 `{{FIRST_BOTTLENECK}}` 的 **1 門首推 L4 課程**，用逆向設計（UbD）做出可交付給工程與專家審查的完整藍圖與體驗切片。

#### 三件同步產出
1. **首門旗艦課 UbD 三階段藍圖**（對齊 [blueprint.md](./backward-design/blueprint.md) 與 [SPEC.md](../SPEC.md) §5.1–§5.5）：
   - **Stage 1｜預期學習成果**：長期遷移目標（完課 3 個月無 AI 無模板仍能做什麼）、核心理解（EU）、核心問題（EQ）、可觀察學習成果（CLOs）、該科迷思清單。
   - **Stage 2｜可接受的學習證據**：課前原始教案／學生作品診斷、貫穿全課的期末作品（Capstone，拆成各模組逐步組裝）、**描述式無分數規準**（只寫「做到／還沒做到」，不打總分、不排名）、真實課堂試教回報欄位、**無 AI 新情境獨立遷移任務**。
   - **Stage 3｜學習經驗與五段循環**：依該課負荷決定模組數與時數（不強制 9 模組 24 小時），講授與示範約占 1/3、判斷／練習／設計／遷移約占 2/3。每個模組依五段循環編排：**先體驗 → 學概念（附方法卡：名稱／有效原因／原典出處與頁碼／適用時機／不適用情況）→ 動手設計 → 進教室試 → 回來反思與遷移**。
2. **1 堂 10–15 分鐘代表性微課程**（對齊 `SPEC.md §5.6`）：
   - 只打 `{{FIRST_BOTTLENECK}}` **一個卡點**、教 **一個有出處的方法**、產出 **下一堂課的一小步＋一句可對照預測**。
   - 流程涵蓋：困難與證據 → 2–3 個可驗證假設 → 鏡子案例（先判斷再揭曉盲點）→ 方法卡 → 換成老師自己單元的工作表 → 一小步與預測 → 下一步導向該科旗艦課。
   - **誠實標註**：上限 L1 理解／啟動單次實踐，不宣稱已完成行為遷移。
3. **1 份共同核心課程的該科工作表範例**：
   - 為既有逆向設計單元三工作表（`teaching-present-perfect` 單元三或旗艦課對應工作表）撰寫 1 份 `track: "{{TRACK_ID}}"` 的示範範例，讓老師從該軌進入共同核心時能直接看到自己科目的情境，而無需複製整門課。

#### 落地至 OEW 2.0 元件規格（對齊 [content-authoring.md](./content-authoring.md)）
- 每個內容區塊明確標註對應的 **六大教學原語**之一：`RichProse`、`GatedReveal`、`AnnotatedPair`、`AlignmentMatrix`、`RubricBuilder`、`ArtifactField`（或既有 JSON 區塊型別 `case` / `choice` / `sort` / `scale` / `multi` / `glossary` / `method-card` / `worksheet`）。
- 規劃單一模組 JSON 檔案小於 **100 KB**；所有中文文案稱呼老師一律用 **「您」**（禁「你」），中英頁面各自獨立不並列對照（術語對照集中於 `glossary`）。
- 禁止佔位字（`TODO`、`TBD`、`XXX`、見英文版）與跨選項重複回饋（同語系最多重複 3 次，受 `validate.ts` 與 `content-lint.ts` 攔截）。

---

### Stage 4（`S04`）｜跨代理獨立審查與該科真人專家初審

**目標**：在動手寫網站程式碼與量產教材前，先把研究錯誤、過度推論、灌水映射與教學盲點擋在門外。

1. **跨代理唯讀獨立審查**（使用第四章模板 D）：
   - 必須由**未參與 `S01–S03`** 的另一個 AI 代理或獨立對話執行。
   - 覆蓋 8 大工作（`A01–A08`），採 100 分加權評分＋**P0 強制閘門**（即使總分達標，有任一未解 P0 即不得通過）。
   - 產出給專案負責人的 `S04-Decision-Brief.md`（清楚列出需要戴良維拍板的選項、利弊與影響）。
2. **該科真人專家初審**（1–2 位該科教育研究者或資深實務教師）：
   - 必審清單：① 該科專精學科切分是否遺漏核心領域或過度碎片化；② `<CODE_PREFIX>-EXT-xx` 能力增補是否確有必要；③ 迷思清單與案例數據是否貼近台灣真實教室；④ 方法卡引用之原典書目與**實際頁碼**是否準確（不得留待日後補核）；⑤ 無 AI 遷移任務的規準是否真的能分辨懂與不懂。
   - 在專家尚未簽核前，所有內容狀態一律維持 `draft-pilot`。

---

### Stage 5｜OEW 2.0 工程上架與量產閘門

#### 5.1 內部 `draft` 上架清單（工程實作步驟）

當 `S04` P0 清零且專案負責人核准該科設計後，依以下精準清單開立獨立工作分支（例如 `feat/subject-{{TRACK_ID}}`）：

1. **更新 [SPEC.md](../SPEC.md)**：於 §4.2 記錄新軌道、群組狀態與專精學科代碼（須經戴良維核准）。
2. **更新 [registry.ts](../lib/academy/registry.ts)**：
   - 若為該群組第一個啟用軌道，將 `CLUSTERS` 內對應群組由 `"planned"` 改為 `"active"`。
   - 於 `DISCIPLINES` 加入新科 `DisciplineDef`（`layer: "subject"`, `trackId: "{{TRACK_ID}}"`, `domain: "specialization"`，或按需掛 `curriculum`/`practice`）。
   - 於 `TRACKS` 加入 `{ id: "{{TRACK_ID}}", clusterId: "{{CLUSTER_ID}}", visibility: "draft" }`（**務必先設 `draft`**）。
3. **更新雙語字典 [zh/academy.ts](../messages/zh/academy.ts) 與 [en/academy.ts](../messages/en/academy.ts)**：
   - 補齊 `disciplines["{{CODE_PREFIX}}-01"]`…與 `tracks.byId["{{TRACK_ID}}"]`（含 `label`, `intro`, `status`, `specializationDomain`）。
   - 嚴守 `tests/languages.test.ts`：中文值**不得出現白名單外的 2 字母以上英文**（不可寫 `CK`、`PCK`、`STEM` 等），中文全用「您」，中英鍵 100% 同步。
4. **檢查 [academy.module.css](../app/%5Blocale%5D/academy/academy.module.css) 編號欄寬**：
   - 目前 `.heading, .row` 編號欄固定 `2.25rem`，僅夠放 `01–21` 與 `C01–C12`。公開 `HUM-01`、`STEM-01`、`HIST-01` 等 6–7 碼代碼前，**必須**先調整欄寬（例：加寬或改彈性並驗證手機 `390×844` 不重疊、不爆版），且維持僅用 `var(--radius)` 與無陰影規範（受 `tests/reading-page.test.ts` 保護）。
5. **上架首門旗艦課與微課程內容**：
   - 建立 `content/courses/<course-id>/course.json` 與 `units/*.json`（單檔 `<100 KB`，`reviewStatus: "draft-pilot"`，`discipline` 為已註冊代碼，可填 `tracks: ["{{TRACK_ID}}"]`）。
   - 於 [catalog.ts](../lib/course/catalog.ts) import 並加入 `courses` 陣列，路由、大綱、學院列課與麵包屑會自動產生。
   - 若要讓共同核心工作表自動切換該科範例，先確認對應的 UI 讀取邏輯已支援 `examples[].track`（目前 Schema 與驗證器已支援，UI 切換邏輯列為後續擴充工單）。
6. **補齊自動化測試**：
   - 於 [academy-track.test.ts](../tests/academy-track.test.ts) 加入新軌道解析、不外洩 `06`（若非語言軌）、`draft` 不公開等斷言。
   - 於 [course-content.test.ts](../tests/course-content.test.ts) 確認新課通過結構與註冊表驗證。
7. **執行本機全套驗證**：

```bash
npm run check:content && npm test && npm run lint && npx next typegen && npx tsc --noEmit && npm run build:agent && npm run build
```

8. **畫面走查**：實際啟動預覽，檢視 `1440×900`、`1366×768`、`768×1024`、`390×844` 四種寬度的學院頁、軌道切換、課程閱讀與手機鍵盤操作。

#### 5.2 真人試學量產閘門（對照 `FIX-33`）

對照 [mass-production-gate.md](./backward-design/mass-production-gate.md)，以下 5 個條件**全部通過**才准開啟該科其餘課程量產（任一未過即退回 `S03` 修訂）：

1. **試學樣本**：6–9 位該科真人教師（依學段／場域涵蓋具代表性對象，只記匿名代號）走完核心模組並實際回課堂試一小步，留下紀錄。
2. **時間準確度**：單節實際耗時與標示規劃分鐘數誤差在 **±20%** 以內（逐節實測，非估計）。
3. **無 AI 獨立遷移**：**≥80%** 試學教師在無 AI 協助下改寫或完成對齊成果（依描述式規準逐項判定）。
4. **專家簽核**：專家抽查兩個核心模組並簽核（含**方法卡原典頁碼核對**，不得留待核）。
5. **工程與複評**：`lint`／遷移測試／E2E（含 `390px`、Safari）CI 全綠，且獨立複評 **≥75 分**。

整理匿名彙總 JSON 後可執行自動門檻檢查（僅驗數字門檻，不替代證據真偽核對）：

```bash
node scripts/check-gate.ts path/to/{{TRACK_ID}}-evidence.json
```

#### 5.3 核准公開與分批開發

5 項閘門全過、獨立審查通過，並經戴良維正式核准後：
1. 將 `lib/academy/registry.ts` 內該軌 `visibility` 由 `"draft"` 改為 `"public"`；
2. 依 `S02` 學習路徑優先順序，逐門開發該科其餘 L4 課程（每門課維持相同 Schema、五段循環與獨立審查流程，不批量複製灌水）。

---

## 第四章：四份可直接複製貼上的研究與審查指令模板

使用方式：將下方任一模板中的 `{{變數}}` 全部替換為 Stage 0 設定單的實際值後，直接貼給對應角色執行。

---

### 模板 A（`S01`）：外部基準、現場困境與 BoK／PCK 獨立研究指令

> 建議對象：**Gemini Deep Research**（或其他具即時聯網與長篇文獻檢索能力的研究代理）。
> 建議附件：**無**（刻意不附既有候選課表，避免定錨效應）。

````markdown
# OEW S01｜{{SUBJECT_ZH}}（{{SUBJECT_EN}}）教師專業能力基準、現場困境與知識體系研究

## 一、角色與任務定位

你是一位專精於比較教育、教師教育、課程研究、學科教學知識（PCK）、教育評量與系統性文獻回顧的資深研究員。

Open Educator Web（OEW）是一個協助教師持續提升專業能力、解決真實教學困境、進行課堂小實驗並累積教學證據的開放專業成長空間（不授予正式學位或法定教師資格）。

本次任務為 **{{SUBJECT_ZH}}（{{SUBJECT_EN}}）新科目擴充的 S01 獨立研究**：請完全依據外部一級標準、正式大學課綱、實證研究與台灣真實教學現場，獨立回答三個問題：
1. 一位具備完整專業能力的 {{SUBJECT_ZH}} 教師，究竟需要具備哪些知識（CK）、學科教學知識（PCK）與教學能力？
2. 國際與台灣是如何培養與檢核這些能力的？哪些做法有實證支持，哪些屬於常見迷思或無效直覺？
3. 台灣 {{SUBJECT_ZH}} 教師最痛的高頻課堂卡點與學生迷思是什麼？

## 二、本次科目設定（Stage 0 變數）

- 科目名稱：{{SUBJECT_ZH}}（{{SUBJECT_EN}}）
- 軌道識別碼：`{{TRACK_ID}}`
- 暫定所屬學科群組：`{{CLUSTER_ID}}`（OEW 既有全學科共同核心已涵蓋教育學、心理學、學習科學、哲學倫理、通用課程／教學／教材／評量／數位／班經／差異化／實習／研究／法規與職涯，共 15 科；本次請專注於本科目獨有內容，以及本群組應共用的方法論）
- 專精學科代碼前綴：`{{CODE_PREFIX}}`（例：`{{CODE_PREFIX}}-01`）
- 目標學段：{{GRADE_BANDS}}
- 目標教師類型：{{TEACHER_PERSONAS}}
- 台灣官方學生課綱：{{LOCAL_CURRICULUM}}
- 台灣代表性測驗（僅作教學脈絡參考）：{{HIGH_STAKES_EXAMS}}
- 優先探討的代表性卡點：{{FIRST_BOTTLENECK}}

## 三、研究紅線與原則

1. **四套標準嚴格區分**：學生課綱 ≠ 教師專業能力標準 ≠ 教師資格檢定考科 ≠ 升學測驗規格，不得混為一談。
2. **禁止定錨與猜測**：不得預設本科目應該開設幾門課、幾個模組或固定幾小時；不得以單一教科書目錄當成教師教育知識體系。
3. **主動尋找反證**：不得只搜尋支持主流教學法的文獻；必須主動檢索效果量有限、條件失效或具學術爭議的方法。
4. **誠實揭露證據深度**：僅有大學課名而無大綱者必須標記 `Title-only`；僅讀摘要者必須標記 `Abstract-only`；付費牆無法取得全文者必須明說，禁止虛構文獻、DOI、學分、法條生效日或頁碼。
5. **不宣稱等同學位**：OEW 不授予學位或教師證照，不得在研究建議中暗示修畢等同法定資格。
6. **避免名校偏誤**：大學課程比較須兼顧國際研究型名校、區域型師培機構與實務導向學程。

## 四、六類必查來源

1. **國際 {{SUBJECT_ZH}} 教師專業標準與經典 PCK 模型**（官方最新版本）。
2. **國際大學 {{SUBJECT_ZH}} 師資培育／教育學程**（至少 6–8 所，含名校與區域師培，實際追查 Programme Handbook / Module Descriptor / Syllabus / Assessment / Practicum）。
3. **台灣師培大學 {{SUBJECT_ZH}} 專門科目表與認證制度**（至少 4–6 所實際設系／學程之大學，並核對教育部最新適用規範）。
4. **實證教學研究與反證**（優先查 Systematic Reviews、Meta-Analyses、RCT、權威學術專書與同儕審查研究）。
5. **真實教學現場困境與學生迷思**（台灣學校、補習班、一對一與非本科教師之常見卡點，至少整理 10 項）。
6. **本科目特有之法規、倫理與科技邊界**（如著作權、爭議議題中立性、安全規範、AI 查核風險等；區分現行法、已公布未生效修法與政策建議）。

## 五、證據四分法紀錄規格（`S01-Sources.csv` 必填欄位）

每筆來源均須獨立給定 `SourceID`（`S01-{{CODE_PREFIX}}-001` 起），並分開記錄：
- `SourceID`, `AuthorOrInstitution`, `Title`, `Year`, `VersionOrEdition`, `URL_or_DOI`（直接網址，禁搜尋轉址）, `AccessDate`
- `EvidenceType`（E1 官方標準與法規／E2 正式大學課綱／E3 系統性回顧與後設分析／E4 同儕審查研究／E5 權威專書教材／E6 專業機構實務資料／E7 研究推論）
- `BibliographicStatus`（Confirmed / Unverified）
- `AccessDepth`（Full-Text / Syllabus / Abstract-Only / Title-Only / Metadata-Only）
- `ClaimVerification`（Verified / Partially-Supported / Needs-Full-Text / Disputed）
- `Applicability`（Direct-TW / Adaptable / Limited-Transfer）
- `SupportedClaim`, `CounterEvidenceOrLimit`, `LicenseOrReuseStatus`

## 六、研究必須回答的核心問題

### A. 學科知識體系（`S01-BoK-PCK.csv`）
針對本科目每一個主要知識面向回答：
1. 範圍與核心教育問題是什麼？
2. 必備陳述性知識、程序性知識、條件性知識（何時用／何時不用）各有哪些？
3. 明確區分 **CK（教學導向學科知識）** 與 **PCK（學科教學知識）**。
4. 哪些內容屬 `Essential`（必備）、`Core`（核心）、`Advanced`（進階）、`Specialized`（專精）、`Research`（研究）？
5. 新手／非本科教師與資深專科教師最大的能力斷層在哪裡？
6. 哪些知識已有穩定實證支持？哪些仍存學術爭議或條件限制？
7. 哪些內容應屬於 **學科群組核心（`{{CLUSTER_ID}}`）** 而非僅限本科目？哪些與通用教育學（教育心理／學習科學／課程評量／班經）交界，應由通用科教原理、本科只教轉譯應用？

### B. 學生迷思與教學誤區（`S01-Misconceptions.csv`）
整理至少 10 項台灣 {{GRADE_BANDS}} 常見迷思與教師無效直覺，每項含：`ID`, `Category`（學生迷思／教師誤區／評量盲點）, `ObservableSymptom`, `RootCause`, `IneffectiveHabit`, `EvidenceBasedIntervention`, `DiagnosticPrompt`, `SourceIDs`, `Confidence`。

## 七、交付成果（保存至 `Outputs/S01-{{TRACK_ID}}/`）

1. `S01-Report.md`：完整中文研究報告（專有名詞附英文對照），含方法、搜尋日期與關鍵字、偏誤揭露、跨國比較、台灣適配、群組核心邊界判斷、未解爭議。
2. `S01-Sources.csv`：符合第五節四分法欄位之全部來源。
3. `S01-Programs.csv`：海內外大學師培與標準比較表（含機構、國家、學程、課名、學分、評量、實習、可得深度標記、URL）。
4. `S01-BoK-PCK.csv`：完整 CK／PCK 知識體系明細。
5. `S01-Misconceptions.csv`：≥10 項迷思與無效直覺清單。
6. `S01-Handoff.md`：Research Checkpoint——覆蓋率統計（**誠實區分完整查核／部分查核／未查核，不可將「全部納入」寫成「100% 查核」**）、主要證據缺口、未能取得的檔案、與交給 `S02` 的待裁決問題。

若受輸出長度或執行時間限制，請分批持久化保存並附續接位置，**不得壓縮成表面摘要或省略後半部**。
````

---

### 模板 B（`S02`）：能力對齊、三軌分流與課程目錄整合指令

> 建議對象：課程架構整合代理（可讀取本地資料夾與執行 Python 驗證腳本者尤佳）。
> 必要附件：`Outputs/S01-{{TRACK_ID}}/` 全套 6 檔 ＋ 官方能力框架 3 檔（`Teacher-Competency-Framework.md`、`Competency-Register.csv`、`Competency-Level-Descriptors.csv`）＋ `SPEC.md` ＋ `lib/academy/registry.ts`。

````markdown
# OEW S02｜{{SUBJECT_ZH}}（{{SUBJECT_EN}}）能力對齊、三軌分流與課程目錄整合

## 一、角色與任務

你是 OEW 的首席課程架構師與教師能力發展顧問。請根據 `S01` 的獨立研究成果、OEW 正式教師能力框架（78 項能力與五級描述）與現行三層學科架構（`lib/academy/registry.ts`），完成 **{{SUBJECT_ZH}}（`{{TRACK_ID}}`）** 的能力映射、三軌分流、專精學科與 L3–L4 課程目錄、先備關係 DAG 與學習路徑整合。

本階段僅做規劃、整合與驗證提案，**禁止修改 GitHub Repository、`SPEC.md` 或任何產品程式碼**。

## 二、必要輸入清單與版本盤點

開始前請逐一讀取並建立 `S02-Input-Manifest.csv`（記錄路徑、版本／SHA、可讀性與列數）：
1. `Outputs/S01-{{TRACK_ID}}/` 全部 6 份檔案（`Report`, `Sources`, `Programs`, `BoK-PCK`, `Misconceptions`, `Handoff`）。
2. OEW 正式教師能力框架原始文件（來自 `Open-Educator-Web` repo）：
   - `research/competency/COMP-001/Teacher-Competency-Framework.md`
   - `research/competency/COMP-001/Competency-Register.csv`
   - `research/competency/COMP-002/Competency-Level-Descriptors.csv`
3. OEW 2.0 現行架構：`SPEC.md`（含 §4.2 三層學科架構）與 `lib/academy/registry.ts`。

以實際讀到的能力代碼與總數為準，不得憑記憶或沿用暫定代碼取代正式代碼。若某份輸入無法取得，明確標記受阻項目，其餘不受影響項目照常完成。

## 三、四項核心架構規則

### 3.1 嚴格執行三軌分流（避免重複建課）
逐項檢視 `S01-BoK-PCK.csv`，分成四類去向：
- **A. 完全共用通用核心（Layer 1 `universal`：`01–04, 11–21`）**：不開新課；僅標記未來可掛載的 {{SUBJECT_ZH}} 案例建議。
- **B. 框架共用＋{{SUBJECT_ZH}} 分流**：理論主幹保留在 `universal`，僅建議補製 {{SUBJECT_ZH}} 工作表範例（`examples[].track: "{{TRACK_ID}}"`）或案例分支，不重複開設另一門通用理論課。
- **C. 學科群組核心（Layer 2 `cluster`：`{{CLUSTER_ID}}`）**：檢核既有規劃（如 `HUM-01` 或 `STEM-01`）的名稱、範圍與邊界是否足夠；若建議調整名稱、拆分或新增群組科，寫入 `S02-SPEC-Change-Proposal.md`。
- **D. 單科專精獨立建置（Layer 3 `subject`：`{{CODE_PREFIX}}-01`…）**：只放 {{SUBJECT_ZH}} 獨有的 CK／PCK，代碼嚴格符合 `^[A-Z]{2,6}-[0-9]{2}$`。

### 3.2 課程粒度判準與發展層級
每門建議的 L4 課程必須同時回答「為什麼值得獨立成課，而非只當某課的一個單元？」並通過：
1. 對應一件獨立可觀察的教學任務；
2. 負荷合理（過小降級為 L5 單元／L6 知識節點／10–15 分鐘微課程；過大拆課）；
3. 具有具體學習作品與**無 AI 協助的新情境獨立遷移任務**；
4. 標明發展層級：`Foundations`（專業基礎）／`Practice`（專業實踐）／`Advanced`（進階專精）／`Capstone`（整合實作），**避免把學術基礎過度壓縮為純技巧短課**。

不預設每科幾門課、每門課幾模組或固定 24 小時；時數拆分 `StudyHours`（學習）＋ `PracticeHours`（實作）。所有新課狀態一律標為 `Proposed-Needs-Expert-Review`。

### 3.3 正式能力映射與誠實紅線
- 以 `Competency-Register.csv` 正式代碼建立多對多映射（14 欄）：
  `CourseID`, `CompetencyID`, `CompetencyDomain`, `MappingRole`（Primary/Secondary）, `EntryLevel`, `TargetLevel`, `LearningOutcome`, `LevelDescriptorReference`（錨定 `COMP-002` 列號）, `AssessmentMethod`, `RequiredEvidence`, `TransferTask`, `EvidenceSource`, `MappingRationale`, `VerificationStatus`。
- 區分四件事：提供學習機會 ≠ 可直接評量表現 ≠ 須真實課堂驗證 ≠ 須長期實踐證明。
- 微課程一律鎖定 `claims_classroom_transfer=false` 與 L1 上限；**嚴禁單課認證 L5**；**嚴禁把完課或 AI 產出當能力升級**；**禁止為了衝高 100% 覆蓋率硬湊無實質依據的映射**。
- 既有 78 項確實未涵蓋的 {{SUBJECT_ZH}} 獨有能力，另列 `S02-Competency-Extensions.csv`（代碼 `{{CODE_PREFIX}}-EXT-01`…，狀態標 `Proposed`），**禁止自創 `OEW-C-0079+`**。

### 3.4 全院先備 DAG 與問題導向學習路徑
- 將 `universal`（15 科）＋ `{{CLUSTER_ID}}` 群組核心 ＋ `{{CODE_PREFIX}}-xx` 專精課接成單一先備圖，區分 `Hard`、`Soft`、`Co-requisite`、`Diagnostic-Bypass`（禁以紙本學歷抵免實作）。
- 用程式驗證：**0 循環、0 失效 ID、0 TBD、0 孤立課程**，且不含無教育意義的線性限制或跨軌洩漏（確認 `06 第二語言習得` 未混入非語言軌）。
- 設計 **3–5 條問題導向學習路徑**（第一條必須對應 `{{FIRST_BOTTLENECK}}`），計算去重總時數與先備閉包。

## 四、必要交付物與驗證包裝（`Outputs/S02-{{TRACK_ID}}/`）

1. `S02-Input-Manifest.csv`
2. `S02-Executive-Summary.md`（先交結論：學科數、模組數、課程數、時數、推薦首門旗艦課與首堂微課程）
3. `S02-Discipline-Catalog.csv`（含群組核心與專精科、`extends` 關係）
4. `S02-Course-Catalog.csv` 與 `S02-Course-Catalog.json`（與 `content/course.schema.json` 相容之欄位規劃）
5. `S02-Cross-Tier-Allocation.csv`（追蹤 `S01-BoK-PCK.csv` 每筆知識被分流至 A/B/C/D 何處，零遺漏）
6. `S02-Competency-Mapping.csv`（14 欄）與 `S02-Competency-Gap-Analysis.md`（雙向檢查孤兒能力與空殼能力）
7. `S02-Competency-Extensions.csv`（`{{CODE_PREFIX}}-EXT-xx` 增補建議）
8. `S02-Prerequisite-Graph.json`（含驗證結果）
9. `S02-Learning-Pathways.md`（3–5 條問題導向路徑）
10. `S02-SPEC-Change-Proposal.md`（所有與現行 `SPEC.md` 或 `registry.ts` 之差異提案）
11. `S02-Unresolved-Issues.md` 與 `S02-QA-Report.md`（清楚區分自動化驗證通過 vs 學術／專家審查未完成）

若執行環境支援建立檔案與壓縮包，請將 `Outputs/S02-{{TRACK_ID}}/` 連同驗證腳本、`MANIFEST.csv`、`SHA256SUMS.txt` 打包為 `OEW-S02-{{TRACK_ID}}-Deliverables.zip` 並實跑 `zipfile.testzip()` 與 `sha256sum -c`；若環境不支援，誠實說明限制，不得虛構連結。
````

---

### 模板 C（`S03`）：首門旗艦課逆向藍圖＋15 分鐘微課程＋共同核心範例設計指令

> 建議對象：教學設計與課程撰寫代理。
> 必要附件：`S02` 交付物（`Executive-Summary`, `Course-Catalog`, `Competency-Mapping`, `S01-Misconceptions.csv`, `S01-Sources.csv`）＋ `docs/backward-design/blueprint.md` ＋ `docs/content-authoring.md` ＋ `SPEC.md` §5。

````markdown
# OEW S03｜{{SUBJECT_ZH}} 首門旗艦課逆向藍圖、15 分鐘微課程與共同核心範例設計

## 一、角色與任務

你是 OEW 的資深教學設計師與 {{SUBJECT_ZH}} 課程主筆。請針對 `S02` 所選出的首門旗艦課 **`{{FLAGSHIP_COURSE_ID}}`（`{{FLAGSHIP_COURSE_TITLE}}`）**，採用逆向設計（Understanding by Design, UbD）交付三件同步設計成果：
1. 首門旗艦課完整 UbD 三階段藍圖（可直接轉寫為 OEW `course.json` 與 `units/*.json`）；
2. 1 堂 10–15 分鐘代表性微課程（對應代表卡點「{{FIRST_BOTTLENECK}}」，供首頁門二與外部 AI 邀請使用）；
3. 1 份供既有共同核心課程（如逆向設計單元三工作表）掛載的 {{SUBJECT_ZH}} 範例（`track: "{{TRACK_ID}}"`）。

本階段只產出設計藍圖與內容草稿，標示為 **`draft-pilot`（試行草稿，未經專家審查）**；不得直接修改正式網站程式碼。

## 二、產品與教學紅線

1. **這門課本身就是逆向設計的示範**：先定遷移目標與核心理解（Stage 1），再定可接受證據與規準（Stage 2），最後才排模組與活動（Stage 3）。
2. **「講授／示範 ≤ 1/3，判斷／練習／設計／遷移 ≥ 2/3」**：杜絕「讀完了但仍然不會教」。
3. **不打總分、不排名、不用「結業」字眼**：評量規準一律為描述式行為句（「做到／還沒做到」）；成長檔案預設私人。
4. **中文頁與英文頁各自獨立**（術語對照集中於內部術語表 `glossary`）；**中文稱呼老師一律用「您」**（禁止「你」）；禁止佔位字（`TODO`、`TBD`、`見英文版`）；不得在多個選項複製相同回饋。
5. **方法卡必須有真實出處與頁碼**：每張方法卡必填「方法名稱、怎麼做、為什麼有效、原始研究出處（含可查核之具體頁碼，待專家複核者須明標 `PAGE-TO-VERIFY`）、適用時機、不適用情況／反例」。沒有出處的方法不進微課程。
6. **真實案例數據誠實標示**：若使用教學示範數據，明確標示「示範用彙總資料」或真實匿名來源（不得編造真人老師見證故事）。
7. **無 AI 獨立遷移必填**：旗艦課必須包含至少 1 項「換全新教學單元／學生作品、無 AI 協助、無現成模板」的遷移任務。

## 三、交付物一：首門旗艦課 UbD 藍圖（`S03-Flagship-Blueprint.md`）

1. **課程基本資料**：編號、中英課名、所屬 L2 學科與發展層級、目標對象、預估模組數與總時數（**標註為「規劃值」**，依實際複雜度規劃，不強套 9 模組 24 小時）、先備要求。
2. **Stage 1｜預期學習成果**：
   - 長期遷移目標（結課三個月後，無講師無 AI 仍能獨立完成的任務）
   - 核心理解（EU，3–6 條）與核心問題（EQ，3–6 條）
   - 可觀察學習成果（CLOs，逐項對齊正式能力代碼與目標等級，不浮誇）
   - 該科核心迷思清單（引自 `S01-Misconceptions.csv`）
3. **Stage 2｜可接受的學習證據**：
   - 課前診斷（一份 {{SUBJECT_ZH}} 真實／示範學生作品或原始教案分析）
   - 貫穿全課的期末作品（Capstone，拆解為每個模組的一塊拼圖，不做一次性作業）
   - 描述式評量規準（分析式「做到／還沒做到」具體描述）
   - 真實課堂試教回報欄位＋無 AI 新情境獨立遷移任務設計
4. **Stage 3｜模組規劃與五段學習循環**：
   - 總覽表（模組編號、時數規劃值、核心問題、本模組產出、對應 CLO）
   - 每個模組展開五段結構：**① 先體驗（先當學生或先判斷，再揭曉）→ ② 學概念（短講解＋附出處方法卡）→ ③ 動手設計（引導工作表，導師不代寫）→ ④ 進教室試（一小步＋預測）→ ⑤ 回來反思與遷移**。
   - **對齊 OEW 六大教學原語與區塊型別**：逐節標註對應 `RichProse`、`GatedReveal`、`AnnotatedPair`、`AlignmentMatrix`、`RubricBuilder`、`ArtifactField`（或 `case`/`choice`/`sort`/`scale`/`multi`/`glossary`/`method-card`/`worksheet`）。
   - 確保未來拆檔為 `units/*.json` 時每檔 `< 100 KB`。

## 四、交付物二：15 分鐘代表性微課程腳本（`S03-Micro-Course.md`）

設計 1 堂 10–15 分鐘微課程，完整包含：
1. **卡點與證據追問欄位**：老師原話＋學生證據＋有無無提示獨立產出；
2. **3 組可驗證假設**（各附支持證據、反證、還缺的證據；語氣為假設而非武斷診斷）；
3. **鏡子案例**（`GatedReveal`：老師先選判斷並拿到專屬差異化回饋，才揭曉盲點與錯位分析）；
4. **1 張方法卡**（含出處、適用與不適用條件）；
5. **引導式工作表草稿**（讓老師換成自己明天要教的單元）＋下一堂一小步＋預測與日後對照點；
6. **下一步導流**：指向首門旗艦課的具體模組；
7. **誠實標示**：`claims_classroom_transfer=false`、能力上限 L1 理解／啟動單次實踐、`draft-pilot`。

## 五、交付物三：共同核心工作表範例（`S03-Core-Worksheet-Example.json`）

產出一筆可掛載於逆向設計單元三工作表的 `examples[]` JSON 物件草稿（中英獨立，標註 `"track": "{{TRACK_ID}}"`），欄位對齊 OEW 現行工作表：
- 示範主題為台灣 {{GRADE_BANDS}} 常見單元；
- `outcome`、`evidence`、`activities`、`scaffolding_removal`、`parallel_check` 等皆須彼此對齊且為可觀察學生表現；
- **一小步、預測與日後對照欄位留白或標明為範例參考**，不替老師代寫。

## 六、自我檢查（交付前附上 `S03-Author-Checklist.md`）

逐項檢查並誠實標註尚未完成項：
- [ ] 所有方法卡皆有真實出處，待翻原典確認頁碼者已標 `PAGE-TO-VERIFY`；
- [ ] 每個選擇題選項回饋皆具體且不重複（同語系 ≤3 次），不洩漏正解；
- [ ] 所有「規劃值」分鐘數已明確標註，待真人試學量測；
- [ ] 無 AI 獨立遷移任務換了新單元且不依賴模板提示；
- [ ] 中文全「您」、中英各自獨立、無佔位字、未宣稱能力自動升級或等同學位；
- [ ] 明確附上建議給 `S04` 該科專家重點核查的 5 個問題。
````

---

### 模板 D（`S04`）：跨代理唯讀獨立審查指令

> 建議對象：與 `S01`、`S02`、`S03` **不同**的獨立審查代理或新開對話（高推理模式尤佳）。
> 必要附件：`S01`、`S02`、`S03` 全部產出＋官方 `COMP-001/002`＋`SPEC.md`＋`lib/academy/registry.ts`。

````markdown
# OEW S04｜{{SUBJECT_ZH}}（{{SUBJECT_EN}}）新科目擴充唯讀獨立審查

## 一、角色與獨立原則

你是獨立於原研究與設計團隊的資深教育研究與課程品質審查委員。你的任務是對 **{{SUBJECT_ZH}}（`{{TRACK_ID}}`）** 的 `S01`、`S02`、`S03` 全部交付物進行嚴格、可追溯的實質審查，判斷是否具備「進入工程 `draft` 上架並安排真人專家初審／試學」的條件。

原則：
1. **維持唯讀**：禁止修改 GitHub Repository、禁止覆寫 `S01–S03` 原始檔、禁止自行定版課程目錄或核准 `SPEC.md` 變更。
2. **不信任完成聲明**：所有數量、先備 DAG、來源狀態與引用主張須獨立重新核對，不得直接抄錄原報告宣稱的 PASS。
3. **區分驗證層級**：文件存在 ≠ 結構正確 ≠ 學術可信 ≠ 專家核准 ≠ 真人課堂有效。AI 審查不得取代真人專家與真班試學。
4. **所有問題必附精準定位**：指出具體檔名、列號、課程 ID、能力 ID 或來源 ID。

## 二、八大審查工作（`A01`–`A08`）

- **`A01` 資料與結構完整性**：核對 manifest、CSV/JSON 可解析性、ID 唯一性、零斷鏈、零佔位字、`S01-BoK-PCK` 每一項是否皆在 `S02-Cross-Tier-Allocation.csv` 有明確去向。
- **`A02` 證據四分法與高風險主張獨立查核**：檢查 `S01-Sources.csv` 是否混淆「網址存在」與「主張驗證」；優先抽查高風險主張（效果量、因果推論、台灣課綱版本、法規生效日、認證要求、方法卡引用與頁碼）。付費牆未讀全文者誠實標註限制。
- **`A03` 學科知識體系（CK／PCK）廣度與深度**：檢查是否遺漏重要研究傳統或核心 PCK、是否把學科過度縮減為解題／應試技巧、是否混淆四套標準（學生課綱／教師標準／檢定考科／升學測驗）。
- **`A04` 三軌分流、群組邊界與逐課粒度審查**：逐門審查所有建議專精課程（ACCEPT／REVISE／MERGE／SPLIT／MOVE／DOWNGRADE／REMOVE／RESEARCH）；確認無重複開設 `universal` 已有理論課；確認 `06 第二語言習得` 未誤入非語言軌；確認 `{{CLUSTER_ID}}` 群組核心界線合理。
- **`A05` 能力映射與防灌水審查**：逐筆審查 `S02-Competency-Mapping.csv` 與 `{{CODE_PREFIX}}-EXT-xx`；檢查是否有硬湊映射、微課程違規宣稱遷移、單課宣稱認證 L5、或將完課等同能力升級。
- **`A06` 先備 DAG 與學習路徑合理性**：獨立重建全院聯集 DAG 驗證 0 循環 0 孤立；進一步從教育合理性檢視是否設有無意義線性門檻，並檢查 3–5 條學習路徑是否真的貼合台灣 {{TEACHER_PERSONAS}} 的時間與情境。
- **`A07` 首門旗艦課與微課程逆向品質審查**：核對 Stage 1–3 是否真正對齊、講授 vs 實作比例是否合理、規準是否無分數描述式、回饋是否具體不重複、無 AI 遷移任務是否真能測出獨立能力、工作表範例是否未替老師代寫、中文是否全用「您」且中英獨立。
- **`A08` 法規、倫理、規格相容與上架準備度**：核對本科目特有法規與倫理邊界（如中立性、著作權、安全、AI 幻覺查核）；逐項審查 `S02-SPEC-Change-Proposal.md`；核實是否符合 `registry.ts` 與 `course.schema.json` 規則及 `FIX-33` 閘門準備。

## 三、評分權重與強制閘門

| 審查維度 | 權重 |
|---|---:|
| 資料與結構完整性（A01） | 5% |
| 研究證據可信度（A02） | 20% |
| CK/PCK 知識完整性（A03） | 15% |
| 三軌分流與課程架構（A04） | 15% |
| 教師能力映射防灌水（A05） | 15% |
| 先備關係與學習路徑（A06） | 5% |
| 首課與微課程設計品質（A07） | 15% |
| 法規、倫理與規格相容（A08） | 10% |

每項 0–100 分並附具體理由。問題分級：`P0`（阻擋進入下一階段）／`P1`（定版或公開前須修正）／`P2`（一般品質改善）／`P3`（非必要優化）。

**強制閘門**：總分不得凌駕 P0。只要仍有任一未解 P0，不得裁決 PASS 進入公開或量產。分別對「`S01` 研究證據」「`S02` 課程與能力目錄」「`S03` 首課與微課程」「工程 `draft` 上架準備度」給出獨立裁決（`PASS` / `CONDITIONAL PASS` / `MAJOR REVISION` / `FAIL`）。

## 四、必要交付物（`Outputs/S04-{{TRACK_ID}}/`）

1. `S04-Independent-Review.md`（含 8 維度評分、四大獨立裁決、保留項目與必刪項目）
2. `S04-Issue-Register.csv`（欄位：`IssueID`, `Severity`, `AffectedFile`, `AffectedEntityID`, `Evidence`, `Finding`, `Impact`, `RecommendedFix`, `AcceptanceCriteria`, `BlockingStage`, `VerificationStatus`）
3. `S04-Evidence-Spotcheck.csv`（獨立重查來源清單與查核結果）
4. `S04-Course-Review.csv`（逐門審查裁決）
5. `S04-Decision-Brief.md`（**專寫給戴良維閱讀**：需人工拍板的選項、各案利弊、建議選項與決策影響，含是否需要聘請特定專長之真人專家審查）
6. `S04-Expert-Review-Packet.md`（整理給該科真人專家在 60–90 分鐘內高效審查的聚焦問題與核對表）

完成後將報告保存至獨立分支（如 `review/subject-{{TRACK_ID}}-s04`）或打包為 `OEW-S04-{{TRACK_ID}}-Independent-Review.zip`（附 `MANIFEST.csv`、`SHA256SUMS.txt`），回報總表、P0–P3 統計、需人工裁決事項與未完成之查核限制。
````

---

## 第五章：附錄——歷史科與數學科快速啟動變數包

以下預填變數可直接複製套進模板 A（`S01`）啟動研究；正式開工前可依實際目標學段再微調。

| 欄位 | 歷史科快速啟動包 | 數學科快速啟動包 |
|---|---|---|
| `TRACK_ID` / `CODE_PREFIX` / `CLUSTER_ID` | `history` / `HIST` / `humanities`（對應規劃中之 `HUM-01`） | `math` / `MATH` / `stem`（對應規劃中之 `STEM-01`） |
| 優先研究之國際標準與經典模型 | NCSS Social Studies Standards、C3 Framework、Peter Seixas Historical Thinking Concepts、Sam Wineburg / SHEG Sourcing・Contextualization・Corroboration、Historical Argumentation Writing | NCTM / AMTE Standards for Preparing Teachers of Mathematics、Deborah Ball 等人 MKT 模型、CRA（Concrete–Representational–Abstract）、Worked Examples 與 Cognitive Load 研究 |
| 台灣代表性參考機構（研究時須實際查核最新學程與課表） | 臺師大、政大、清大、彰師大、高師大等歷史系／師培中心與教育學程 | 臺師大、彰師大、高師大、清大、成大、臺中教育大學等數學／數學教育系所與師培中心 |
| 代表性 PCK 核心能力方向 | 適齡史料挑選與改寫、區分史實／觀點／推論、歷史因果與變遷敘事、爭議性議題之多重視角課室引導、歷史論證寫作規準 | 概念性錯誤 vs 程序性失誤診斷、多重表徵（情境／圖形／表格／符號）連結、防範關鍵字猜算式之題型設計、幾何推理與證明鷹架、數學課室討論引導（如 5 Practices） |
| 代表性高頻卡點（`FIRST_BOTTLENECK`） | 學生背熟朝代與事件，面對史料題與因果論證卻只會抄句子 | 學生背公式算對制式習題，換成情境應用題或反向問法就卡住 |
| 15 分鐘微課程候選題 | 「學生讀史料只會抄句子？用一個三問框架帶出史料證據判斷」 | 「學生只會套公式，換個問法就不會？用一道對照題抓出概念缺口」 |
| 該科特有風險與倫理邊界 | 史料與影像著作權、政治／族群／轉型正義等爭議議題之教師立場中立性與尊重學生安全 | 算術焦慮與性別／能力刻板印象、題庫版權、AI 生成數學推導「過程看似合理但步驟錯誤」之查核 |
| 無 AI 獨立遷移任務方向 | 給兩份觀點衝突的新主題史料，無 AI 設計 15 分鐘對讀提問與論證規準 | 給一份新單元（如比例／函數）學生錯誤作答卷，無 AI 寫出概念診斷與補救任務 |

---

> [!CAUTION]
> **常見失敗模式提醒（取自 OEW 英／華雙軌實戰經驗）**
> 1. **在 `S01` 階段把「納入清單」講成「100% 完整查核」**：一律拆開寫完整查核、部分查核與未查核比例。
> 2. **把「大學開這門課」直接等同「實證證明有效」**：大學課綱屬 E2，教學成效仍須 E3／E4 實證與反證支持。
> 3. **微課程與一般課程混用能力主張**：15 分鐘微課程只啟動覺察與一次課堂小步，絕不宣稱已完成能力升級。
> 4. **忘記先改編號欄寬就公開長代碼軌道**：公開 `HUM-01`／`HIST-01` 前務必處理 [academy.module.css](../app/%5Blocale%5D/academy/academy.module.css#L22-L28) 的固定 `2.25rem` 欄寬並用手機 `390×844` 實測。
