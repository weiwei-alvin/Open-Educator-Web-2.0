# FIX-14 鍵盤操作走查紀錄（課程播放器）

小卡：2026-12-29 依程式碼走查。**未真機驗證**：本次未在瀏覽器實際按鍵走完
（子代理無瀏覽器操作權），下表「預期」來自原生 HTML 元素行為與下列程式碼
依據；真機（Chrome + 鍵盤、螢幕閱讀器）驗證仍待辦，驗完請在本檔補日期與結果。

範圍：`components/course/UnitPlayer.tsx`、`BlockView.tsx`、`Check.tsx`、
`SurveyChoice.tsx`、`primitives.tsx`、`Restart.tsx`、`StepTimer.tsx`。

## 原則

播放器不自製鍵盤邏輯（唯一例外：步驟抽屜的 Escape，見下）。所有可操作
元素都是原生 `<button>`、`<input type="radio|checkbox">`、`<textarea>`、
`<details>/<summary>` 或 `<a>`，所以 Tab 順序 = DOM 順序，
Enter／Space 啟動、方向鍵在 radio 群組內移動，皆為瀏覽器原生行為。

## 逐項預期

| 操作 | 預期 | 程式碼依據 |
| --- | --- | --- |
| Tab / Shift+Tab | 依序經過：步驟抽屜開關 → 各節按鈕 → 本節區塊（選項、文字框、展開按鈕）→ 上一步／下一步 → 專注模式、計時器、重新開始。無 tabindex > 0，不跳序。 | `UnitPlayer.tsx` nav 與 actions；區塊 `tabIndex={-1}` 只供程式聚焦（`BlockView.tsx`、`Check.tsx`），不進 Tab 序 |
| Enter / Space（按鈕） | 啟動聚焦中的按鈕：換節、上下一步、完成、展開／收合參考解析、確認答案、看解析、計時、專注模式。 | 全部為 `<button type="button" onClick>`；參考解析 `primitives.tsx` GatedReveal，含 `aria-expanded`／`aria-controls` |
| Space / 方向鍵（radio、checkbox） | 一般選擇、量表、分類、規準對照（做到／還沒做到）以方向鍵移動、Space 選定，選定即存檔。 | `BlockView.tsx` Choice／Scale／Sort／Multi／reflection 規準 radio，皆原生 input + onChange 存 progress |
| 檢核題選項 | 方向鍵只「挑選」不交卷；Tab 到「確認答案」按 Enter 才送出，避免方向鍵移動誤計作答次數。 | `Check.tsx` picked 狀態與 submit 按鈕；選項由 SurveyJS radiogroup 渲染（`SurveyChoice.tsx`），其鍵盤行為為 SurveyJS 原生，**未真機驗證** |
| 文字框 | Tab 進入反思 textarea 直接打字，自動存檔；Enter 換行，不送出。 | `primitives.tsx` ArtifactField 原生 textarea，`aria-describedby` 連 hint |
| 詞彙卡 | Tab 到 summary，Enter／Space 展開／收合。 | `BlockView.tsx` Glossary 原生 `<details>/<summary>` |
| 換節後焦點 | 按下一步／點節次後，焦點移到新節標題（h2），螢幕閱讀器從標題讀起；首次載入不搶焦點。 | `UnitPlayer.tsx` moved ref + heading.focus()，h2 `tabIndex={-1}` |
| 被擋下時焦點 | 非開放模式未作答按下一步：顯示原因（role="status"）並把焦點移到待答區塊。開放模式不擋。 | `UnitPlayer.tsx` forward() + blockingBlock；區塊容器 `id=block-…` `tabIndex={-1}` |
| 看解析後焦點 | 「看答案和解析」按鈕消失，焦點移回該題 fieldset，不掉回頁首。 | `UnitPlayer.tsx` onReveal 後 focus `block-${id}` |
| 重新開始 | 按「重新開始」後焦點自動落在「保留進度」（安全選項），Enter 即取消；清除需 Tab 到確認鈕再按。 | `Restart.tsx` autoFocus 在 restartCancel |
| Escape（步驟抽屜） | 抽屜開啟時在 nav 內按 Escape：關閉抽屜，焦點回到抽屜開關按鈕。 | `UnitPlayer.tsx` nav onKeyDown（FIX-14 新增） |
| Escape（其他） | **目前無作用**：參考解析展開、重新開始確認、詞彙卡皆不以 Escape 收合，需 Tab 回原按鈕／summary 再按 Enter。此為已知缺口，非預期行為。 | 全域無其他 Escape handler（grep 查證 2026-12-29） |
| 回饋播報 | 作答回饋、存檔狀態、擋下原因以 role="status" 出現，供螢幕閱讀器播報，不移動焦點。 | `BlockView.tsx`／`Check.tsx` feedback、`UnitPlayer.tsx` 狀態列 |

## 未驗證清單

- 真機 Tab 序與可見焦點框（focus outline 是否被 CSS 蓋掉）。
- SurveyJS radiogroup 的方向鍵／Space 行為與螢幕閱讀器標籤。
- Escape 關抽屜後焦點確實回到開關（程式碼已寫，未實測）。
- NVDA／VoiceOver 播報 role="status" 回饋的實際情形。
