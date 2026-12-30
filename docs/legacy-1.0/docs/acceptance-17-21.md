# #17–21 教學規格與閱讀器複驗

本次以 `e6983bea423c9fff0c71faf4511dffcefb9501d9` 為修正基準。技術檢查只涵蓋下列契約及介面。教育內容、發布權限及 hold-scaling 維持原裁決。

| 工單 | 規格與資料（相對於專案根目錄） | 檢驗範圍 |
|---|---|---|
| #17 | [System 02](system-02-learning-system.md) · [learning-system.json](../learning-system.json) 的 `pathwayContract` | 教學問題與能力／課程雙入口、六種模式、先備替代、同法追蹤、四個情境。跨模式長期成效 NOT_VERIFIED |
| #18 | [System 03](system-03-instructional-system.md) · [instructional-system.json](../instructional-system.json) 的 `referenceCourseContract` | 目標、證據、鷹架淡出、獨立應用、維度回饋與遷移。教育規準 PENDING_HUMAN_APPROVAL |
| #19 | [System 04](system-04-learning-support-system.md) · [learning-support-system.json](../learning-support-system.json) 的 `navigationAndEvidenceContract` | 手動導航、推論限制、逐次同意、拒絕與保留草稿。送出後若逾時，無法據此推斷未送達 |
| #20 | [L3 索引](../curriculum-module-index.json) · [索引結構](../schemas/curriculum-module-index.schema.json) · [L4–L6 結構](templates/l4-l6-course-template.schema.json) · [草稿示例](templates/l4-l6-course-template.example.json) | 21 筆提案檢查學科、能力領域、知識節點、先備及課程引用。提案不可推薦。範例結構驗證不授予內容核准 |
| #21 | [原課程](../backward-design-module.json) · [閱讀器](../course-reader.js) · [瀏覽器驗證](../checks/mod-c01.py) · [真人協定](pilot-protocol-qa005.md) | 閱讀器 PASS。真人獨立設計、修訂與遷移 BLOCKED，須按 #10 取得試行證據 |

## MOD-C01 逐階段比對

初測 FAIL。閱讀器查詢了不存在的 `diagnosticEntry.prompts`，使用先備清單替代，遺漏起點問題與分流方式。修正後也呈現原課程的修訂機會與獨立遷移證據。未變更課程原文。

Chromium 158.0.8127.0。390px 由 `#course=MOD-C01` 進入，1280px 由 `#course=backward-design-for-language-teachers` 進入。兩者都逐一核對每個標題的唯一性、順序和對應段落內的可見文字，並比對版本、授權及引用。

| 順序 | 比對原始欄位 | 390px | 1280px |
|---|---|---|---|
| 1 起點 | diagnosticEntry、prerequisiteKnowledge、priorKnowledgeCheck | PASS | PASS |
| 2 理論 | theory | PASS | PASS |
| 3 案例 | teachingCase 的情境、基線、缺口與設計 | PASS | PASS |
| 4 引導練習 | guidedPractice | PASS | PASS |
| 5 獨立練習 | independentPractice | PASS | PASS |
| 6 規準 | assessmentRubric 四維度、各等級與使用聲明 | PASS | PASS |
| 7 修訂 | improvementPlan、feedbackLoop | PASS | PASS |
| 8 遷移 | stage1DesiredResults.transferGoals、transferTask | PASS | PASS |
| 9 反思 | reflectionQuestions | PASS | PASS |

## 重跑命令

從專案根目錄以 Bash 執行。瀏覽器檢查使用本機 HTTP，阻止外部連線。環境需 Python Playwright、jsonschema 與 Chromium。

```bash
node --test tests/{learning-system,instructional-system,learning-support-system,systems-integration,curriculum-module-index,l4-l6-template,ux-regressions,priority-build}.test.mjs
python3 checks/schemas.py
node scripts/validate-curriculum-module-index.mjs
CHROMIUM=/tmp/chromium python3 checks/mod-c01.py
```

本輪結果依序為 PASS 39/39、PASS 2/2、PASS 21/21、PASS 9/9 × 2。課程勾選紀錄與範例數據均不計入真人試行。
