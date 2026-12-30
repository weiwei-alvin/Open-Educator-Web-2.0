# research/mapping — MAP-001/002/003（2026-12-12）

三層框架與圖譜映射。決策：OEW-D01–D05 分類層、CD01–CD12/78 候選權威層、
D01–D15/45 網站相容層保留、crosswalk 先行於取代；四階段→五級僅候選映射
（Foundation≈L1、Application≈L2、Integration≈L3/L4、Innovation≈L5 上限錨點），
不得直接換算教師評級；63 導航節點 ↔ 2,000 研究節點 many-to-many，
未驗證節點不得作正式教學/agent 建議。全部 NEEDS REVIEW，未改網站程式、未推送。

| 工單 | 產出 | 計數 |
|---|---|---|
| MAP-001 | `MAP-001-competency-crosswalk.csv` + `.md` | 120 列；網站 45/45、CD 78/78 出現；直接承載 CD 56、僅 UNCERTAIN 4（needs-review）、僅 RELATED/NONE 18；EQ 僅 3 |
| MAP-002 | `MAP-002-stage-level-migration-spec.md` + `MAP-002-per-competency-migration.csv` | 78 列逐能力證據要求；teacherProgress 四欄規格；additive 資料遷移 |
| MAP-003 | `MAP-003-graph-mapping.csv` + `.md` + `MAP-003-research-unmatched.csv` | 210 列；KN 63/63；概念觸及 201/760；研究未對應 1,799/2,000；candidate-after-review 86 列 |

`build_mappings.py`：策展關係的產生器（標籤/狀態全讀來源檔，含完整性斷言），
`mapping-summary.json` 為其計數輸出。重跑：`python3 research/mapping/build_mappings.py`。
