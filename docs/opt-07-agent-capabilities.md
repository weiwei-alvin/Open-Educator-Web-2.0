# OPT-07 代理抽象化（霸丸，2027-01-02）

原則：只宣告做得出來的、未建不宣告；抽象能力要有可跑實作與測試；
唯一保留的對外呼叫是 Open Docent 的 `suggest_exhibition`，本批不新增任何對外呼叫，
也不在本 repo 假裝已接上它（無可驗證的 peer 宣告就不宣告）。

## 已建十項（優先三項＋反思引導＋正式五項＋OPT-04 check_alignment，確定性規則，不是 AI 生成）

實作單一來源：`agent/oew/capabilities.js`；經 `agent/oew/site-actions.js` 註冊為
OEW 頁面 site actions，`agent/build.mjs` 在 manifest `agentTools` 宣告，
`agent/oew/oew_micro_course.hocon` 的成長夥伴以 `website_*` 工具呼叫。
被別的 AI 邀請時沒有這些工具，成長夥伴須明說要在 OEW 頁面上才能用。

| 能力 | action | 做什麼 | 不做什麼 |
| --- | --- | --- | --- |
| 評量品質審查 | `assessment_quality_review` | 檢查目標、任務、規準對齊（模糊動詞、只認得的任務、不可數規準等），回提醒清單，中英同步 | 不打分數、不保證品質 |
| 素材轉任務 | `material_to_task` | 把老師貼上的素材整理成任務草稿（題目、步驟、規準），只用素材原文 | 不捏造素材外內容、不生成依內容的題目；來源與授權由老師檢查 |
| 作答診斷 | `answer_diagnosis` | 描述一份作答看得到的現象（空白、無理由、缺預期要點）與下一步查證 | 不替學生下診斷結論；不收姓名等識別資訊 |
| 反思引導 | `reflection_guide` | 把課前預測、課堂觀察與證據並排，回缺漏提醒與三個對照問題，中英同步 | 不判定成敗、不歸因；結論由老師依證據判斷 |
| 內容調整 | `adapt_content` | 依原文與目標讀者給改寫檢查清單與缺漏提醒（長句、術語未解釋），中英同步 | 不生成改寫稿冒充完成；來源與授權由老師檢查 |
| 情境練習 | `scenario_practice` | 依情境、角色與目標句型組示範→輪替→獨立的固定流程與觀察點，中英同步 | 不生成對話、不判定學生表現 |
| 路徑規劃 | `plan_path` | 依起點、目標與可用時間排固定三階段與每階段證據點，中英同步 | 不保證成效；時間分配由老師調整 |
| 對話預演 | `rehearse_conversation` | 依對話對象與重點給開場／追問／收尾固定句框，中英同步 | 不代寫整段對話；不收姓名等識別資訊 |
| 成果分析 | `analyze_outcomes` | 彙整成果證據清單、計數與單一來源／無數字提醒並排呈現，中英同步 | 不下因果結論、不排名 |
| 目標與證據對齊檢查 | `check_alignment` | OPT-04：輸入 `{goal, evidence_task, lang}`，包工作表 checkSheet 規則，回提醒清單與觸發文字，中英同步 | 不打分數；只宣稱已宣告＋自測，跨站真呼叫未驗 |

## 未建（不宣告）

其餘名冊角色與能力維持「規劃中」，不進公開 network、不進 manifest。
新增能力時先有可跑實作與測試，再同步宣告三處（capabilities 清單、build.mjs、hocon），
`agent/tests/capabilities.test.mjs` 鎖定宣告與實作一致。

## 驗證

- `agent/tests/capabilities.test.mjs`：十項行為、英文無中文、空素材拒絕、反思缺漏提醒、宣告一致。
- 未驗證：部署後線上頁面實際呼叫、真模型是否正確選用工具。
