# INSTRUCTIONAL-FRAMEWORK — 我們如何設計及教授課程

## 目的

回答 System 03「我們怎麼教？」。這是 OEW 最需要以身作則的地方：
不能一邊教授逆向課程設計、主動學習、認知負荷及形成性評量，
一邊只提供大量文章、影片及選擇題。平台本身的教學設計，
就是教育理念的實踐案例。

## 統一課程設計標準：逆向課程設計

所有 L4 課程原則上採用逆向課程設計。設計順序不可倒置：
**先定義專業能力，再設計評量，最後選擇教材及學習活動。**
不是先蒐集教材，再決定老師要學什麼。

### Stage 1 — Desired Results 預期成果

教師完成課程後，應能獨立做到什麼？必填：獨立表現（可觀察、含條件與判準）、
專業能力（competency IDs）、遷移目標、持久理解、核心問題、
必要知識與技能（引用 L6 知識節點 ID）。

### Stage 2 — Assessment Evidence 評量證據

什麼證據能證明教師真正具備該能力？必填：表現任務、真實教學成果
（一堂課、準備 ≤15 分鐘、單一變因、去識別化彙總）、評量規準
（維度化、形成性、不排名不認證）、案例分析、獨立應用
（無鷹架平行任務，預定 keep/adjust/stop）。

### Stage 3 — Learning Plan 學習計畫

如何安排學習經驗使教師達成目標？必填：診斷入口、文獻研讀
（外部連結僅作參考）、示範、鷹架（可移除、有淡出計畫）、練習
（引導→獨立）、回饋（可行動、附修訂機會）、反思、遷移活動（含分享）。

品質門檻 G1–G8 與反模式（content-first、quiz-only、video-dump、
scaffold-forever、evidence-theatre）見 instructional-system.json。

## 標準化學習單元

每個完整學習單元具備以下 16 個教學元件，允許依內容性質調整順序與比重：

Learning Outcomes（預期成果）、Essential Questions（核心問題）、
Prior Knowledge Check（先備診斷）、Conceptual Overview（概念架構）、
Core Readings（權威文獻）、Explicit Explanation（系統解說）、
Worked Examples（應用示範）、Case Studies（案例分析）、
Guided Practice（鷹架練習）、Independent Practice（移除鷹架）、
Retrieval Practice（提取練習）、Performance Task（真實能力驗證）、
Feedback（可執行回饋）、Reflection（後設認知）、
Transfer Task（陌生情境應用）、References（可追溯來源）。

## 多層次知識呈現

不是每位教師第一次接觸理論就要讀完整學術論文。四層彼此連結：
快速理解不能取代完整學習，學術探究不應成為初學者的入門門檻。

| 層次 | 內容 |
|---|---|
| Level 1 Quick Understanding 快速理解 | 核心概念、簡明解說、知識卡片 |
| Level 2 Conceptual Learning 概念學習 | 完整理論、概念關係、案例與比較 |
| Level 3 Professional Application 專業應用 | 教學工具、實作、設計決策與評量 |
| Level 4 Academic Inquiry 學術探究 | 原始文獻、研究證據、理論爭議與限制 |

## Backward Design 參考實作

Backward Design 課程（MOD-C01，DISC-09 課程設計）是 Reference
Implementation，用來驗證整套平台教育架構。最終專業能力：獨立運用
逆向課程設計，完成目標、評量證據與學習計畫一致的課程並說明決策。
學習旅程：起點診斷 → 建立理論基礎 → 案例分析 → 分階段實作
（UbD Stage 1/2/3）→ 整合設計 → 獨立遷移任務（陌生主題、無 AI 代作）
→ 教學實踐與反思。支援：核心文獻庫、AI 個人導師、UbD 設計工具、
案例與示範庫、評量規準、同儕教案互評、專業歷程檔案、可匯出學習筆記。

只有當這門課的知識架構、學習流程、教學設計及支援工具都能有效運作，
才將相同架構擴展到其他課程，避免教育設計未成熟前大量製作 21 學科教材。
擴展門檻 G-REF-1～7 見 reference-implementation.json。

## 目前狀態

- implemented：設計標準 schema、品質門檻、反模式、15 門課稽核；
  pilot 模組含維度 rubric 與實踐任務；微模組皆有真實一堂課任務與反思。
  15 門課內容經創作者核准（2026-12-11，v0.1.0），核准正式發布與
  推薦，部署未驗證；三狀態見 course-approval-register。
  COURSE-11 草案試行已核准（GOV-001.1，32 項
  `approved-for-draft-pilot`，非 `ready-for-writing`），
  P1–P4 hold-scaling，研究 gate 維持 NEEDS REVIEW。
- partial：稽核共同缺口修補中（transferGoals、enduringUnderstandings、
  維度 rubric、診斷入口、Share 出口、知識節點引用、單元元件覆蓋）；
  UbD 設計工具與同儕互評未建；參考實作七道門檻無一全數 met。
- planned：案例與示範庫、核心文獻庫完整版。

## 待確認決策

- 參考實作驗證方式（教師 pilot 人數與通過標準）。
- P0 草案試行產物的審查與是否擴大（gate PASS 前不擴大）。

## 相關文件與資料

- 細節：`../system-03-instructional-system.md`、`../reference-implementation-and-architecture.md`
- 資料：`../../instructional-system.json`、`../../reference-implementation.json`、
  `../../backward-design-module.json`、`../../micro-modules.json`
- 下一份：[LEARNING-SUPPORT-FRAMEWORK.md](LEARNING-SUPPORT-FRAMEWORK.md)
