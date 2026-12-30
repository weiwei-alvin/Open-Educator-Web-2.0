# Open Educator Web — 待創作者裁決事項

日期：2026-12-12
背景：21 門學科研究、Phase 2 知識整合、Phase 3 能力架構、Phase 4 課程架構已完成並經跨 AI 驗收（作者≠審查者），Major 問題全數處置。所有 Phase gate 維持 NEEDS REVIEW，未 PASS。以下事項需創作者裁決後才能繼續。

## 1. P0 草案試行與 hold-scaling

- 是否核准在排除範圍內先行 P0（COURSE-11 課程設計，Backward Design reference implementation）草案試行並立案？
- P1–P4 是否維持 hold-scaling（不量產其餘課程）？
- backlog 目前無 ready-for-writing 狀態：P0 共 32 項 draft-pilot-candidate，其餘 hold-scaling。

選項：核准 P0 試行／暫緩／擴大試行範圍。

## 2. 能力架構權威

三套編號並存且無 crosswalk：

- 網站現行：D01–D15（15 領域、45 項能力、四階段 Foundation/Application/Integration/Innovation）
- 研究 COMP：CD01–CD12（12 領域、78 能力、五級 L1–L5）
- 課程領域：OEW-D01–D05

需裁決：

- 以哪一套為權威？另一套如何遷移或對照？
- 四階段改五級的遷移方式。
- `teacherProgress` 變化量呈現方式（短板與進步如何顯示、不排名原則不變）。

## 3. 阻斷項目處置

以下項目需逐類裁決：補證、剔除或降級。

- 6 個 blocked 單元：U-0067、U-0090、U-0091、U-0092、U-0120、U-0124（不得製作或排入正式路徑）
- 4 項 needs-review 能力：OEW-C-0023（輸入互動）、0045（教材）、0049（評量構念）、0063（差異化）
- HOLD 來源 87 筆（僅背景揭露，不得支撐正式主張）
- gap-blocking 8 題、核心阻斷 13 項
- needs-review 概念 181 個、background-only 概念 25 個

## 4. 研究產出推送

- `research/` 全目錄是否推送 GitHub？
- 是否部署到公開網站（或僅 repo 內部）？
- agy 對三份 fix log 的定點複驗已完成（QA-001，Verified-with-minor-discrepancies）；推送前仍須敏感檢查。

## 5. 課程狀態矛盾

- 15 門課程狀態不一致：system-03 標 pending-human-approval，SSOT 標已核准。
- 需裁決何者為準，並修正 SSOT。

## 6. 知識圖譜映射

- 網站現行 63 節點圖譜 vs 研究 INT-007 的 2,000 節點／6,173 邊圖譜（QA-003 攝入後）。
- 是否立案映射工單？公開網站呈現哪一層？
- R／DISC 編號錯位對照表已備。

## 7. 來源與術語

- 多門學科來源數超過工單建議上限 12–20（總計 434 筆）：是否接受？
- 181 個概念定義待補齊：補齊或接受現況？
- 13+1 列術語英文全稱待回填（397 個概念英文名待確認，未自創）。

## 8. 既有待裁決（延續）

- Mission／Open Educator OS 定位定案（Learn to Teach / Teach to Learn / Learn to Share / Share to Empower）
- 授權最終選擇與相容性（程式碼 MIT、架構／示範資料 CC BY 4.0、UNESCO AI CC BY-SA 3.0 IGO 相容處理）
- 營運模式（開放核心與成本服務劃分）
- D15 名稱（教師專業發展 vs 教師專業發展與倫理）
- IA 雙軌（Master Plan 七子系統 vs 八大功能區）與 Phase 粒度（Phase 00–10 vs Phase 0–4）

## 誠實邊界（裁決時請一併知悉）

- 全文核對來源約 5.3%（23/434，QA-003 攝入後）；台灣本土實證（補習／線上／成人場域）薄弱。
- 專家逐項改寫（去模板骨架）未做；真人試評效度／信度／判讀負荷 NOT TESTED。
- 隱私協議未經法規審查；撤回查核 NOT TESTED。
- R-12 新增 3 來源已於 QA-003 增量攝入 Phase 2（Barbieri 與 R-03 重複合併）；gate 仍 NEEDS REVIEW。
