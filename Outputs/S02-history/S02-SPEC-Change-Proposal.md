# HIST-02 SPEC / registry 變更提案（僅提案，本票未修改）

狀態：Proposed-Needs-Expert-Review。以下須 HIST-04 專家審查＋戴良維核准後，另票實作。

1. **新增軌道** `history`：`clusterId: "humanities"`、`visibility: "draft"`（HIST-06 閘門全過前不得 public），**不設 `replacedUniversal`**。
2. **新增專精學科** HIST-01～07（代碼符合 `^[A-Z]{2,6}-[0-9]{2}$`），HIST-04 `extends: ["14"]`、HIST-07 `extends: ["15"]`；中英名稱見 `S02-Discipline-Catalog.csv`，須同步 messages 學科名稱表。
3. **HUM-01 邊界明定**：保留「文本、史料詮釋與探究」名稱；SPEC §4.2 補一句範圍：跨科共用方法（來源批判、精讀、探究提問），學科深化歸各專精科（歷史因果／倫理、國文文學詮釋、公民公共論證）。`humanities` cluster 維持 `planned`，至首門課通過審查再議 `active`。
4. **確認 06 不入歷史軌**：registry 現況已正確（06 屬 language cluster），無需變更；新增 history 軌後以既有測試鎖定。
5. **課程登錄**：旗艦課 `hist-source-evidence` 通過 HIST-04/05 後才登錄 catalog，`reviewStatus: "draft-pilot"`、`tracks: ["history"]`、工作表範例 `examples[].track: "history"`。
6. **能力框架**：HIST-EXT-01～04 是否入正式框架，另行裁決；未裁決前不得使用 OEW-C-0079+。
