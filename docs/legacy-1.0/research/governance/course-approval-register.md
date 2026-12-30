# Course Approval Register — 課程核准登記冊

建立：2026-12-12（GOV-001.5）。本登記冊是課程核准的可追溯紀錄：
核准以本冊條目為準，文件或資料檔中的狀態字串與本冊衝突時，
以本冊為準並回頭修正該文件。

## 三狀態定義（分開記錄，不得互相推論）

| 狀態 | 意義 | 取值例 |
|---|---|---|
| 研究狀態 research | 底層研究／來源是否通過研究 gate | `needs-review`、`reference-only-sources`、`gate-passed` |
| 內容狀態 content | 教材文本是否經創作者核准（含版本與範圍） | `creator-approved`、`pending-human-approval`、`draft` |
| 發布狀態 publication | 是否核准正式發布／推薦；是否已實際部署 | `approved-for-publication`、`approved-for-recommendation`、`deployed-verified`、`deployment-unverified` |

核准發布 ≠ 已部署；內容核准 ≠ 研究 gate 通過；研究通過 ≠
內容已核准。未來每筆核准須含：課程 ID 與標題、版本、核准者、
核准日期、核准範圍、依據來源，並先登錄本冊再同步其他文件。

## 15 門既有課程查核（2026-12-12）

### 核准依據（誠實記錄）

- **原始核准行為**：創作者於 **2026-12-11 在對話中核准**
  15 門課程（14 個原創微模組 + MOD-C01 Backward Design
  pilot），此為專案歷史紀錄；repo 內無當時對話逐字稿或簽核
  文件，本冊不偽造 contemporaneous 憑證。
- **repo 內對應欄位（查核時實查）**：
  - `micro-modules.json`：`status: approved`、
    `approvalStatus: approved`、`approvedAt: 2026-12-11`、
    `approvedBy: creator`，集合版本 0.2.0；14 模組各
    `status: approved`、`version: 0.1.0`、
    `approvedAt: 2026-12-11`、`approvedBy: creator`；
    `approvalPolicy` 明示 eligible for recommendation and
    learning paths，外部來源 reference-only 不在核准範圍。
  - `backward-design-module.json`（MOD-C01）：同上欄位，
    版本 0.1.0；`licensing` 明示 creator-approved 2026-12-11
    for formal publication，第三方引用 reference-only。
  - `docs/modules/micro-modules-batch-a/b/c.md`、
    `docs/modules/backward-design-for-language-teachers.md`：
    均標示 creator-approved 2026-12-11（batch 檔為來源快照，
    `micro-modules.json` 為 canonical）。
  - `curriculum-map.json`：`status: approved`、
    `approvedAt: 2026-12-11`（課程地圖本身，非逐課核准）。
- **矛盾來源**：`docs/system-03-instructional-system.md` 與
  `docs/system-02-learning-system.md` 標示 15 門課
  `pending-human-approval`，係 2026-12-11 修復至逆向設計
  標準當下、核准前寫入且核准後未同步的舊標籤。依 GOV-001.5
  以核准紀錄為準，兩文件已修正；SSOT 的「已核准」標示正確。
- **核准範圍**：OEW 原創教材文本（v0.1.0）之正式發布與
  推薦資格。**不在範圍內**：外部參考資源的再利用（14 項
  外部資源維持 `pending-human-approval` / reference-only）、
  專家內容效度、教師 pilot、研究 gate。

### 逐課登記

三狀態共同值（15 門皆同，差異見備註）：
研究 `reference-only-sources; expert-review-pending`（底層外部
來源僅供參考、未經專家審查、未通過 EDU Phase 2–4 研究 gate）；
內容 `creator-approved`（2026-12-11，v0.1.0）；
發布 `approved-for-publication + approved-for-recommendation;
deployment-unverified`（核准發布與推薦；依 Status-Matrix
2026-12-11，新架構版本尚待推送部署，公開站部署狀態未在本
工單驗證，不得宣稱已上線）。

| # | 課程 ID | 標題 | 版本 | 研究 | 內容 | 發布 |
|---|---|---|---|---|---|---|
| 1 | MOD-C01 | Backward Design for Language Teachers | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-publication; deployment-unverified |
| 2 | micro-learner-context-mixed-ability-needs-analysis | One Lesson, Many Entry Points: Planning for Mixed-Ability Language Classes | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 3 | micro-learner-context-cambridge-learning-and-learner | Seeing the Learner Behind the Silence: How Language Learning Actually Progresses | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 4 | micro-language-expertise-jazzing-up-grammar | Grammar as a Choice, Not a Rule List: Teaching Form, Meaning, and Use Together | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 5 | micro-language-expertise-phonemic-chart-activities | Hearing the Difference First: Pronunciation Teaching Built on Sound Contrasts | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 6 | micro-instructional-design-ucsd-course-design | Start from the Evidence: Aligning Goals, Assessment, and Activities | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 7 | micro-instructional-design-cast-udl-guidelines | Designing More Than One Door into a Language Task | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 8 | micro-classroom-interaction-asking-questions | Questions That Give Thinking Room to Happen | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 9 | micro-classroom-interaction-collaborative-classroom | Structuring Pair and Group Work So Everyone Speaks | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 10 | micro-assessment-evidence-cambridge-formative-assessment-kit | Small Evidence, Timely Decisions: Formative Assessment in Language Lessons | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 11 | micro-assessment-evidence-feedback-that-works | Feedback Learners Can Act On | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 12 | micro-technology-ai-unesco-teacher-framework | Decide Before You Delegate: Auditing AI Output in the Language Classroom | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 13 | micro-technology-ai-digcompedu-framework | Choose the Tool After the Purpose: A Digital Resource Decision Routine | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 14 | micro-ethics-reflection-taking-responsibility-pd | Own One Small Step: A Four-Week Professional Growth Plan | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |
| 15 | micro-ethics-reflection-classroom-action-research | One Puzzle, One Lesson, One Decision: Micro-Inquiry for Language Teachers | 0.1.0 | reference-only-sources | creator-approved 2026-12-11 | approved-for-recommendation; deployment-unverified |

備註：

- MOD-C01 另為 Backward Design reference implementation；
  其後續擴充（COURSE-11 草案試行，GOV-001.1）是新草案，
  不改變本條 v0.1.0 的核准範圍，試行產物須另行登記。
- 授權標示：模組內容 proposed CC BY 4.0（依 GOV-001.8
  原則，逐項標示同步屬後續工單）；外部連結保留各自授權。
- Core Readings 為 reference-only、標示 partial，不在內容
  核准範圍內。

## 非本冊核准範圍（防誤讀）

- 14 項外部資源：`pending-human-approval`，reference-only，
  再利用未核准。
- COURSE-01–21 研究課程藍圖與 610 項 backlog：研究
  `needs-review`；內容未製作（P0 32 項
  `approved-for-draft-pilot` 僅核准草案試行製作，非內容
  核准）；發布未核准。`ready-for-writing` 不存在。
- 21 學科大綱與 63 節點圖譜新節點：內容待人工／專家審查，
  不因本冊而升級。

## 登記規則（往後適用）

1. 新核准先在本冊新增條目（ID、標題、版本、核准者、日期、
   範圍、依據），再同步 SSOT／資料檔／網站。
2. 版本變更（內容實質修訂）須新條目或修訂紀錄，舊版核准
   不自動涵蓋新版。
3. 部署完成後將發布狀態更新為 `deployed-verified` 並附
   驗證日期與證據；未驗證前維持 `deployment-unverified`。
4. 研究 gate 通過時更新研究狀態並引用 gate 紀錄；不得以
   內容或發布狀態推論研究狀態。
