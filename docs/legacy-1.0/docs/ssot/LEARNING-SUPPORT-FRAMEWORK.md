# LEARNING-SUPPORT-FRAMEWORK — 平台如何支援教師學習

## 目的

回答 System 04「我們怎麼幫助老師學？」。只提供高品質教材，仍無法解決
自主學習者最常遇到的問題：不知道從哪裡開始、不知道自己是否理解、
不知道如何應用、不知道成果是否達到專業標準。
**學習支援是平台的核心功能，而不是附加功能。**

## 八大學習支援機制

| 機制 | 功能 | 狀態 |
|---|---|---|
| 專業能力診斷 Diagnostic System | 辨識先備知識、現有能力與研修缺口 | implemented |
| 學習導航 Learning Navigator | 依背景、需求及能力提供建議路徑 | partial |
| 資源導航 Resource Navigator | 整合核心文獻、開放課程、研究與延伸閱讀 | partial |
| AI 個人導師 AI Learning Tutor | 蘇格拉底式提問、概念解說、練習與理解診斷 | partial |
| 教學設計工作室 Teaching Design Studio | 課程設計、教案、教材與評量實作工具 | partial |
| 評量與回饋中心 Assessment and Feedback | 依規準回饋、修正建議及再次驗收 | partial |
| 專業歷程檔案 Professional Portfolio | 保存成果、教案、評量、反思及能力證據 | partial |
| 教師專業學習社群 PLC | 共同備課、同儕互評、教學研究與資源共享 | partial |

狀態為 2026-12-11 誠實盤點，缺口明細見 system-04 文件狀態矩陣：
真實 BYOK 未驗證、微模組內容已核准（2026-12-11，三狀態見 register）、文獻層與教案編輯工具未建、
專家校準未完成、真人社群未建。

## AI 的角色定位

AI Chatbot 不是 OEW 的核心產品；AI 是貫穿學習歷程的支援層。

| AI 角色 | 功能 | 狀態 |
|---|---|---|
| AI Researcher | 文獻探索、理論比較、來源整理 | planned |
| AI Tutor | 循序教學、提問、理解診斷 | partial |
| AI Learning Coach | 學習規劃、自我調節、進度反思 | partial |
| AI Teaching Coach | 教案分析、教學決策討論 | partial |
| AI Practice Partner | 案例模擬、情境練習 | planned |
| AI Assessor | 依據評量規準提供初步評估 | partial |
| AI Knowledge Assistant | 知識連結、概念整理與檢索 | partial |

現有四個 agents（growth_companion、challenge_diagnoser、
learning_path_designer、reflection_partner）加 peer 觀點是上述角色的
部分實作，不是角色本身的完整定義。

## 原則

1. AI 可以提供解說、練習及回饋，但**AI 給高分不等於具備專業能力**；
   重要實務能力需要真實教學證據、同儕或具專業資格者的觀察與評估。
2. **依賴遞減**：隨著教師專業能力提升，對 AI 的依賴逐步降低；
   鷹架有淡出計畫，獨立遷移（Case B）是驗證指標。
3. 教師自主：診斷假設逐項接受／修改／拒絕；重要建議附來源與不確定性。
4. 隱私最小化：只收去識別化彙總證據；API key 只存瀏覽器工作階段，
   不進紀錄、匯出、URL、log 或跨站請求；peer 逐次同意、只傳去識別化摘要。
5. 不捏造能力 ID、資源或研究；結構化輸出經驗證，無效輸出拒絕顯示。
6. 失敗降級：無 key、key 無效、CORS 不支援、peer 斷線時保留草稿並說明下一步；
   guided demo、能力架構、已保存循環與匯出在外部服務失效時仍可用。

## 目前狀態

- implemented：診斷流程與結構驗證、guided demo／BYOK 分離、本機保存與
  Markdown/JSON 匯出刪除、peer 逐次同意與公開互通、短板／進步視圖。
- partial：真實 LLM provider 行為未驗證；free-text chat 回覆不經診斷驗證器；
  學習導航介面、資源核准、教案工具、歷程策展未完整。
- planned：AI Researcher、AI Practice Partner、真人 PLC。

## 待確認決策

- AI 評估的校準標準與人工複核門檻（AI 為跨區支援層已定案，
  GOV-001.8 雙視圖）。
- 社群治理與同儕互評品質機制。

## 相關文件與資料

- 細節：`../system-04-learning-support-system.md`、`../interoperability.md`
- 資料：`../../learning-support-system.json`
- 下一份：[OPEN-KNOWLEDGE-POLICY.md](OPEN-KNOWLEDGE-POLICY.md)
