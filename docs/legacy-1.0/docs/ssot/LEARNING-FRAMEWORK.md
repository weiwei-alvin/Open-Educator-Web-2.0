# LEARNING-FRAMEWORK — 教師如何進行自主專業學習

## 目的

回答 System 02「老師們怎麼學？」：不假設每位老師都從教育學導論開始，
也不要求所有老師依相同順序完成 21 門學科。同一套知識系統支援不同
學習模式，不必為每一種模式重新製作教材。

## 六種學習模式

| 模式 | 適合對象 | 入口 |
|---|---|---|
| 系統化研修 Structured Learning | 無師培背景、希望完整建立專業知識 | 先備診斷決定，不強制從教育學基礎開始 |
| 能力本位研修 Competency-based Learning | 依診斷補足特定專業能力 | 診斷假設與優先能力，只走短板相關圖譜分支 |
| 即時需求學習 Just-in-time Learning | 當前真實教學問題 | 問題與去識別化證據，先定位知識節點 |
| 專案導向學習 Project-based Learning | 設計課程、教材或評量整合多學科 | 從專案產出逆向盤點所需節點 |
| 自主探究學習 Self-directed Inquiry | 自選議題、閱讀文獻、建立知識 | 教師主導，系統協助定位與證據品質 |
| 協作學習 Collaborative Learning | 同儕討論、觀課、教案互評、共同備課 | 個人路徑與團體節奏並行 |

模式選擇以診斷與情境為據、系統建議、**教師最終選擇且可切換**；
協作學習可與其他模式並行。

## 教師專業學習循環

每一門課程設計成可反覆進行的八階段循環：

| 階段 | 教師的學習行為 |
|---|---|
| Diagnose | 診斷先備知識與能力缺口 |
| Explore | 探究問題、閱讀核心文獻 |
| Understand | 建立概念架構、解釋理論 |
| Practice | 進行案例分析與引導式練習 |
| Apply | 應用於自己的真實教學場域 |
| Assess | 提供能夠證明能力的學習證據 |
| Reflect | 分析成果、錯誤與改善方向 |
| Share | 分享經驗、教材與專業知識 |

六種模式走同一循環，差別在進入階段、速度與協作程度。
循環重點是教師身分轉變：**知識消費者 → 知識實踐者 → 知識貢獻者**；
這是參與深度，不是排名階級。

與既有成長循環的對應：Observe-Diagnose-Learn-Decide-Act-Evaluate
涵蓋 Diagnose 至 Reflect，Share 為社群延伸。

## 原則

1. 入口由證據與需求決定，不由目錄順序決定。
2. 每完成一門課程即回到能力架構檢視短板與進步，不以完成率為成功證據。
3. 學習證據只收去識別化彙總；第二次證據用相同方法與基線比較，
   列出干擾因素，由教師決定保留、調整或停止。
4. 核心學習免費或低成本、無付費 AI 也能完成（見 PHILOSOPHY 成功指標）。

## 目前狀態

- implemented：六模式與八階段循環已建模（learning-system.json）；
  成長循環工作區、guided demo、診斷假設確認、短板／進步視圖已實作。
- partial：模式選擇／切換介面未完整整合；協作學習僅有 peer 觀點
  （逐次同意、去識別化摘要），真人社群未建；Share 出口待補。
- planned：觀課、教案互評、共同備課等完整協作機制。

## 待確認決策

- 模式建議邏輯的驗證方式（教師 pilot）。
- Share 內容的品質與授權治理（見 OPEN-KNOWLEDGE-POLICY）。

## 相關文件與資料

- 細節：`../system-02-learning-system.md`
- 資料：`../../learning-system.json`、`../../demo-growth-cycle.json`
- 下一份：[INSTRUCTIONAL-FRAMEWORK.md](INSTRUCTIONAL-FRAMEWORK.md)
