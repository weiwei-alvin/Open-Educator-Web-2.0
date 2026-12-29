# 小卡：方法卡頁碼核對表（FIX-32）

狀態：**全部待核**。本課程目前沒有專家逐模組核對原典頁碼的紀錄；方法卡的
`supports` 已誠實標示「書目層級引用，未讀全文核對」。在專家核對完成前，
不得宣稱已核、不得把頁碼寫進頁面。

核對方式（專家執行）：逐張方法卡打開原典，確認卡片主張在該書的哪一章／
哪幾頁，填入頁碼、核對者、日期；主張與原典不符時，改卡片或刪主張，
並在下表註明。核對完成後才可把狀態改為「已核」並同步頁面 `supports`。

| 模組／節 | 方法卡 | 來源（APA 7） | 卡片主張 | 原典頁碼 | 核對者 | 核對日期 | 狀態 |
|---|---|---|---|---|---|---|---|
| M1 1.3 | 從終點往回設計 | Wiggins, G., & McTighe, J. (2005). *Understanding by design* (expanded 2nd ed.). ASCD. | 三階段架構；教材覆蓋與活動導向兩個陷阱的區分 | 待核 | 待定 | — | 待核 |
| M1 1.3 | 從終點往回設計 | Biggs, J. (1996). Enhancing teaching through constructive alignment. *Higher Education, 32*(3), 347–364. | 教學對齊的理論延伸 | 待核 | 待定 | — | 待核 |
| M2 2.2 | 可驗證成果四要素 | Wiggins, G., & McTighe, J. (2005). *Understanding by design* (expanded 2nd ed.). ASCD. | 第一階段預期成果；理解與遷移的區分 | 待核 | 待定 | — | 待核 |
| M8 8.2 | 試教與修正循環 | Wiggins, G., & McTighe, J. (2005). *Understanding by design* (expanded 2nd ed.). ASCD. | 依學習證據修正設計的架構 | 待核 | 待定 | — | 待核 |
| M8 8.2 | 試教與修正循環 | Wiliam, D. (2011). *Embedded formative assessment*. Solution Tree Press. | 形成性回饋嵌入學習歷程 | 待核 | 待定 | — | 待核 |

## APA 7 統一檢查（小卡，2026-12-29）

- 兩門課（逆向設計、現在完成式）全部 `citation` 已統一 APA 7：書名／
  期刊名斜體（以 `*…*` 標記，頁面原樣顯示）、書名句首大寫、版次小寫
  `(expanded 2nd ed.)`、期刊卷號斜體、期號不斜體、頁碼 en dash。
- 同一來源跨課寫法一致（Wiggins & McTighe、Biggs 兩門課逐字相同）。
- 未附 DOI：未逐筆查證 DOI 前不臆造；專家核對時一併補。
- 檢查方式：`grep '"citation"' content/courses/*.json` 人工逐筆對照，
  並由 `tests/fix30-32-33.test.ts` 鎖定格式（斜體標記、無舊版次寫法）。

## 其他 FIX-32 項目

- 未定義代號：頁面（兩門課 content）`T1`／`U1` 已改全名
  （長期遷移目標／核心理解；英文 long-term transfer goal /
  enduring understanding），grep = 0，測試鎖定。
- 布魯姆爭議題（M2 2.4）：題幹補明「不使用新工具、只檢視自己的策略」，
  排除「應用程序知識」的合理爭議；概念文補修訂版順序與「爭議時寫定位
  理由」的提醒。
- 兩班案例區分：M0 陳老師班為案例甲（30 位，4/30），M2–M8 貫穿案例為
  案例乙（28 位，24/28、9/28 位嘗試使用超過一次、嘗試使用的 32% 用對），
  M0 案例註記明寫兩班不同、數字不可混算；案例數據本身未更動。
