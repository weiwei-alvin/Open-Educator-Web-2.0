# COMP-004｜成長紀錄資料規格（Growth Record Schema）

- 版本：v0.2-needs-review（2026-12-12，Asia/Taipei）（2026-12-12 依 agy 跨 AI 審查 `research/reviews/COMP-001-005-review-by-agy.md` 修訂，見 `research/competency/COMP-FIX-LOG-2026-12-12.md`；狀態維持 NEEDS REVIEW、gate 未 PASS）
- 狀態：**NEEDS REVIEW**（設計規格，未在真實系統實施；前置 gate 未 PASS，見 `Competency-Diagnostic-Spec.md` 狀態欄）
- 用途：定義教師能力診斷與成長歷程的紀錄結構，使每項結論可追溯至能力 ID、證據引用、時間與使用者選擇；支援 Markdown／JSON 匯出與刪除、無 API Key 操作。本文件不開發 Agent、不修改既有網站資料格式；與既有 `demo-growth-cycle.json` 的對照見 §5。

## 1. 設計原則

1. **逐項剖面、無總分**：schema 不存在總分、平均級別、名次、百分位、認證結論欄位；實作不得自行新增（新增即違反 SSOT 原則 1–2）。
2. **版本固定引用**：每筆紀錄固定引用當時架構版本與規準版本，不被靜默改寫（SSOT 原則 4）；舊四階段紀錄以 `OLD-L1`…`OLD-L4` 標示，不回溯換算五級。
3. **教師選擇是一級資料**：假設的確認／修改／拒絕／擱置與理由必須入紀錄；未經教師處置的假設不得衍生建議。
4. **證據引用而非證據複製**：紀錄存證據 ID 與去識別摘要，不存可識別學生資料；隱私退回的證據不留存副本（COMP-003 隱私協議 §6）。
5. **本地優先、可攜**：紀錄可完整匯出（Markdown／JSON）與刪除；不要求帳號或 API 金鑰即可建立與檢視。

## 2. 實體與欄位

### 2.1 GrowthRecord（成長紀錄主體，一位教師一份）

| 欄位 | 型別 | 必填 | 說明 |
|---|---|---|---|
| `record_id` | string | 是 | 本地產生之不透明 ID，不含個資 |
| `framework_version` | string | 是 | 如 `COMP-002 v0.2-needs-review`；舊紀錄如 `competency-framework v0.2.0 (OLD four-stage)` |
| `rubric_version` | string | 是 | 如 `COMP-003 v0.2-needs-review` |
| `teacher_contexts` | string[] | 否 | 場域類型（學校／補習班／線上／成人教育），不含機構名稱 |
| `goals` | Goal[] | 否 | 教師自選目標（§2.2） |
| `competency_states` | CompetencyState[] | 是 | 逐項能力狀態（§2.3）；未評能力可省略，省略即 `no-evidence`，不得以 0 或最低級填充 |
| `hypotheses` | Hypothesis[] | 是 | 診斷假設與教師處置（§2.4） |
| `evidence_refs` | EvidenceRef[] | 是 | 證據引用（§2.5） |
| `progress_snapshots` | ProgressSnapshot[] | 否 | baseline／revised／transfer 時點（§2.6） |
| `created_at` / `updated_at` | ISO 8601（含時區） | 是 | 紀錄建立／更新時間 |

### 2.2 Goal（教師自選目標）

| 欄位 | 型別 | 必填 | 說明 |
|---|---|---|---|
| `competency_id` | string（`OEW-C-xxxx`） | 是 | 沿用 COMP-001 登錄，不重編 |
| `target_level` | enum `L1`–`L5`／`L5-compliance-alt` | 是 | 教師自選；L5 不適用 5 項（`OEW-C-0015／0060／0069／0075／0076`）不得選 `L5`，改選合規替代目標 `L5-compliance-alt`；其他能力不得選 `L5-compliance-alt` |
| `context` | string | 是 | 目標情境（場域＋年齡層區間等概化描述） |
| `chosen_by` | enum `teacher` | 是 | 目標只能由教師設定，系統建議不得寫入為目標 |
| `chosen_at` | ISO 8601 | 是 | 設定時間 |

### 2.3 CompetencyState（逐項能力狀態）

| 欄位 | 型別 | 必填 | 說明 |
|---|---|---|---|
| `competency_id` | string | 是 | `OEW-C-xxxx` |
| `status` | enum | 是 | `no-evidence`／`insufficient`／`not-yet`／`supported-L1`…`supported-L5`／`supported-L5-compliance-alt`（僅 L5 不適用 5 項）／`conflict-unresolved`／`hypothesis-proposed`／`needs-review-blocked`／`returned-privacy`／`stale-needs-update`／`risk-blocked`（定義見 Spec §3；系統拒答碼 `request-refused-ranking` 非能力狀態，不得寫入本欄） |
| `context_scope` | string | `supported-*` 時必填 | 結論限定情境；無情境限定的等級結論不成立 |
| `evidence_ids` | string[] | `supported-*` 時必填 | 支持結論的證據引用，須達最低組合（兩類可對照） |
| `counter_evidence_ids` | string[] | 否 | 反對證據；衝突狀態必填 |
| `missing_information` | string[] | 否 | 缺口清單（如「缺調整紀錄」） |
| `confidence` | enum `low`／`medium`／`high` | 否 | 類別置信，禁止百分比（Spec §4.3）；`needs-review-blocked` 不輸出 |
| `self_assessment` | object | 否 | `{level, assessed_at}`，標示為自評假設，永遠不作狀態依據單獨呈現 |
| `shortfall` | string | 否 | 教師已確認假設的短板描述；未確認假設不得寫入 |
| `judge_sources` | enum[] | 否 | `self`／`AI`／`peer`／`expert`；含 `AI` 時須另有人工判讀才可為 `supported-*` |
| `assessed_at` | ISO 8601 | 是 | 本狀態判定時間 |
| `supersedes` | string | 否 | 被取代的先前狀態紀錄 ID；歷史不刪除 |

### 2.4 Hypothesis（診斷假設與教師處置）

| 欄位 | 型別 | 必填 | 說明 |
|---|---|---|---|
| `hypothesis_id` | string | 是 | 不透明 ID |
| `competency_id` | string | 是 | 對應能力 |
| `statement` | string | 是 | 假設全文（可推翻的陳述，非定論） |
| `proposed_status` | enum | 是 | 主張狀態（同 §2.3 `status`） |
| `supporting_evidence_ids` / `counter_evidence_ids` | string[] | 是／否 | 支持／反對證據引用 |
| `missing_information` | string[] | 否 | 缺少資訊 |
| `rubric_refs` | string[] | 是 | 規準引用（如 `COMP-003:OEW-C-0026:L3`）；無引用不得呈現 |
| `generated_by` | enum `rule-based`／`AI-assisted`／`peer`／`expert`／`teacher` | 是 | AI 參與必須標示 |
| `teacher_disposition` | enum `pending`／`confirmed`／`modified`／`rejected`／`deferred` | 是 | 教師逐項處置；`pending` 不得衍生建議 |
| `teacher_modification` | string | `modified` 時必填 | 修改後版本（以教師版本為準，原版保留） |
| `disposition_reason` | string | `rejected` 時必填 | 拒絕理由（選項或自由填寫） |
| `disposed_at` | ISO 8601 | 處置後必填 | 處置時間 |
| `recommendations` | Recommendation[] | 否 | 僅 `confirmed`／`modified` 可有；每項含 `category`（`elective`／`prerequisite`／`risk`）、`text`、`rubric_refs`、`teacher_choice`（`accepted`／`declined`／`pending`） |

### 2.5 EvidenceRef（證據引用）

| 欄位 | 型別 | 必填 | 說明 |
|---|---|---|---|
| `evidence_id` | string | 是 | 不透明 ID |
| `competency_ids` | string[] | 是 | 對應能力（可多項） |
| `evidence_type` | enum | 是 | `self-assessment`／`scenario-item`／`guided-artifact`／`authentic-artifact`／`observation`／`learner-evidence-deidentified`／`reflection`／`decision-record`／`inquiry`／`peer-feedback`／`expert-review`（對應 COMP-003 §1） |
| `summary` | string | 是 | 去識別摘要；不得含可識別學生／第三方資料 |
| `context` | string | 是 | 發生情境（概化） |
| `support_declaration` | string | 產出類必填 | 範本／他人／AI 協助範圍逐項標明 |
| `deidentified` | boolean | 是 | 學習者證據必須為 `true`，否則走 `returned-privacy` 且不入紀錄 |
| `occurred_at` | ISO 8601 或月份 | 是 | 證據發生時間（可概化至月份，隱私協議 §2） |
| `submitted_at` | ISO 8601 | 是 | 提交時間；時效判定以 `occurred_at` 為準 |

### 2.6 ProgressSnapshot（進步時點）

| 欄位 | 型別 | 必填 | 說明 |
|---|---|---|---|
| `competency_id` | string | 是 | 對應能力 |
| `phase` | enum `baseline`／`revised`／`transfer` | 是 | 沿用既有短板／進步視圖三時點 |
| `status` | enum | 是 | 該時點狀態（同 §2.3） |
| `context_scope` | string | 是 | 情境限定；transfer 必須明示新情境 |
| `evidence_ids` | string[] | 是 | 該時點證據引用 |
| `change_narrative` | string | `revised`／`transfer` 必填 | 證據狀態變化敘述；**禁止等級減法與百分比成長率**；平行任務未校準時明示未校準、不宣稱因果 |
| `recorded_at` | ISO 8601 | 是 | 記錄時間 |

## 3. 合成範例（synthetic，非真人資料）

```json
{
  "record_id": "gr-synthetic-001",
  "framework_version": "COMP-002 v0.2-needs-review",
  "rubric_version": "COMP-003 v0.2-needs-review",
  "teacher_contexts": ["補習班", "線上"],
  "goals": [{
    "competency_id": "OEW-C-0044", "target_level": "L3",
    "context": "補習班一對一，國中英語", "chosen_by": "teacher",
    "chosen_at": "2026-12-12T09:00:00+08:00"
  }],
  "competency_states": [{
    "competency_id": "OEW-C-0044", "status": "supported-L3",
    "context_scope": "補習班一對一，國中英語",
    "evidence_ids": ["ev-syn-01", "ev-syn-02"], "counter_evidence_ids": [],
    "missing_information": [], "confidence": "medium",
    "self_assessment": {"level": "L2", "assessed_at": "2026-12-01T09:00:00+08:00"},
    "shortfall": "平行任務難度檢查尚未建立",
    "judge_sources": ["self", "peer"],
    "assessed_at": "2026-12-12T10:00:00+08:00"
  }],
  "hypotheses": [{
    "hypothesis_id": "hyp-syn-01", "competency_id": "OEW-C-0044",
    "statement": "證據支持 L3（補習班一對一情境）：形成性檢核後有調整紀錄與去識別學習者證據對照。",
    "proposed_status": "supported-L3",
    "supporting_evidence_ids": ["ev-syn-01", "ev-syn-02"],
    "counter_evidence_ids": [], "missing_information": ["平行任務難度校準"],
    "rubric_refs": ["COMP-003:OEW-C-0044:L3"],
    "generated_by": "rule-based", "teacher_disposition": "confirmed",
    "disposed_at": "2026-12-12T10:05:00+08:00",
    "recommendations": [{
      "category": "elective", "text": "建立平行任務難度檢查後再評遷移情境",
      "rubric_refs": ["COMP-003:OEW-C-0044:L4"], "teacher_choice": "pending"
    }]
  }],
  "evidence_refs": [
    {"evidence_id": "ev-syn-01", "competency_ids": ["OEW-C-0044"],
     "evidence_type": "authentic-artifact", "summary": "形成性檢核設計與實施紀錄（合成）",
     "context": "補習班一對一", "support_declaration": "無範本、無 AI 協助",
     "deidentified": true, "occurred_at": "2026-11", "submitted_at": "2026-12-10T09:00:00+08:00"},
    {"evidence_id": "ev-syn-02", "competency_ids": ["OEW-C-0044"],
     "evidence_type": "learner-evidence-deidentified",
     "summary": "去識別彙總：調整前後正確使用率分布（合成，未校準）",
     "context": "補習班一對一", "deidentified": true,
     "occurred_at": "2026-11", "submitted_at": "2026-12-10T09:00:00+08:00"}
  ],
  "progress_snapshots": [
    {"competency_id": "OEW-C-0044", "phase": "baseline", "status": "insufficient",
     "context_scope": "補習班一對一，國中英語", "evidence_ids": ["ev-syn-01"],
     "recorded_at": "2026-09-12T09:00:00+08:00"},
    {"competency_id": "OEW-C-0044", "phase": "revised", "status": "supported-L3",
     "context_scope": "補習班一對一，國中英語", "evidence_ids": ["ev-syn-01", "ev-syn-02"],
     "change_narrative": "由證據不足（缺調整後學習者證據對照）變為證據支持 L3；平行任務未校準，不宣稱因果效果。",
     "recorded_at": "2026-12-12T10:00:00+08:00"}
  ],
  "created_at": "2026-09-12T09:00:00+08:00",
  "updated_at": "2026-12-12T10:05:00+08:00"
}
```

## 4. 驗證規則（實作工單須逐項驗收）

1. `status` 為 `supported-*`（含 `supported-L5-compliance-alt`）時，`context_scope`、`evidence_ids`（≥2 類可對照）、`assessed_at` 必填；`judge_sources` 僅 `AI` 或僅 `self` 時不得為任何 `supported-*`（含 L1／L2）——AI 永不最終定級、self 不單獨定級，含 AI 時須另有 peer／expert 人工判讀。
2. `teacher_disposition` 為 `pending`／`rejected`／`deferred` 的假設，`recommendations` 必須為空；`rejected` 必須有 `disposition_reason`。
3. `deidentified` 為 `false` 的學習者證據不得寫入 `evidence_refs`（走隱私退回）。
4. needs-review 4 項的 `status` 只能為 `needs-review-blocked` 或 `no-evidence`；L5 不適用 5 項不得出現 `supported-L5` 或 `L5` 目標，其合規替代目標只能為 `L5-compliance-alt`、達標狀態只能為 `supported-L5-compliance-alt`；其他能力不得出現 `L5-compliance-alt` 目標或 `supported-L5-compliance-alt` 狀態。
5. 任何欄位不得出現總分、名次、百分位、認證結論或百分比信心；`change_narrative` 不得含等級差數字。
6. 匯出（Markdown／JSON）須含版本欄位與「非認證、非排名」聲明；刪除須連同證據引用與假設一併刪除（法規留存除外並告知，隱私協議 §4）。

## 5. 與既有資料格式的對照

| 既有（`demo-growth-cycle.json`） | 本 schema | 差異與裁決 |
|---|---|---|
| `diagnosis.hypotheses[]`（statement、supportingEvidenceIds、counterEvidenceIds、missingInformation、confidence 類別值） | §2.4 Hypothesis | 欄位概念沿用；新增 `teacher_disposition` 等處置欄位與 `rubric_refs`、`generated_by`；既有假設對象為學習者證據，本 schema 對象為教師能力，兩者以 `competency_id` 連結但不混同 |
| `teacherProgress.dimensions[]`（baselineLevel／revisedLevel／transferLevel 數字、revisedChange／transferChange、shortfall） | §2.6 ProgressSnapshot＋§2.3 `shortfall` | 保留三時點與 shortfall；數字等級與變化量改為狀態＋`change_narrative`（不做等級減法）；既有示範屬舊四階段維度，遷移待產品裁決，不回溯改寫 |
| `teacherProfile.goals[]`（自由文字） | §2.2 Goal | 結構化為能力 ID＋目標等級＋情境＋教師自選標記 |
| `evidence[]`（deidentified、metrics、summary） | §2.5 EvidenceRef | 沿用去識別與摘要概念；新增證據類型、協助申報、發生／提交時間分離 |
| `frameworkVersion: 0.2.0` | `framework_version`＋`rubric_version` | 沿用版本固定引用；新增規準版本 |
