# 課程內容怎麼寫（FIX-29）

## 檔案怎麼放

一門課一個資料夾，一個模組一個檔案，每個檔案小於 100 KB：

```text
content/courses/<course-id>/course.json        課程資料＋unitFiles 順序
content/courses/<course-id>/units/<unit>.json  一個模組（單元）全文
```

模組太大時拆成同 id 的兩檔（例如 `m1.json`＋`m1.part2.json`），後檔只放
`id` 與剩下的 `steps`，載入時依 `unitFiles` 順序接回。組裝在
`lib/course/assemble.ts`，網站走 `lib/course/catalog.ts` 的靜態 import，
腳本與測試走 `lib/course/load.ts`，agent 建置走 `agent/load-course.mjs`。
改內容時不要改既有的 unit、step、block id：老師存好的作答靠 id 對回去。

## 內容 lint

`npm run check:content`（每次 build 前自動跑）會擋下：

- 佔位字：TODO、TBD、XXX、佔位、待填寫、見英文版、Lorem ipsum、`{{...}}`。
- 重複回饋：同一句中文回饋用在兩個選項上。刻意共用的通用句（例如
  「已記錄。這沒有對錯……」）列在 `lib/course/content-lint.ts` 的
  `GENERIC_FEEDBACK`，新增通用句要在 commit 說明理由。
- 未定義代號：`A1` 這類短代號必須先在內容裡定義，並登記在同檔的
  `DEFINED_CODES`（附中文意思）。
- 案例數據偏差：數字定版為選擇題 24/28 答對、9/28 位嘗試使用超過一次、
  嘗試使用的 32% 用對。把 32% 寫成學生比例、把 9/28 寫成答對人數、
  或改動數字，都會被擋下。

lint 規則本身有測試證明會攔：`tests/content-lint.test.ts`。

## 新節只用教學原語組裝

新的一節不要手寫版面，用 `components/course/primitives.tsx` 的六個原語：

| 原語 | 用途 |
|---|---|
| `RichProse` | 內文段落，可依先前選擇顯示不同回應 |
| `GatedReveal` | 先做完才打開的參考解析；未解鎖時內容不渲染 |
| `AnnotatedPair` | 兩版並排對照，對不上的地方標記出來 |
| `AlignmentMatrix` | 目標、證據、活動逐列對照 |
| `RubricBuilder` | 規準自評，選描述句，不打分數、不排名 |
| `ArtifactField` | 老師自己的作品欄位，隨節保存 |

完整組裝範例：`components/course/NewSectionExample.tsx`（作者範例，不是
公開頁面）。既有區塊型別也走同一批原語渲染（`BlockView.tsx` 的 text、
reflection、compare 與參考解析），所以新節和舊節行為一致。

中文稱呼老師一律用「您」。

## MDX 管線評估（結論：不採用）

評估過把內容改成 MDX：好處是寫作接近 Markdown；代價是中英雙語欄位、
作答 id、schema 驗證與 lint 都要重做一層對應，現有 JSON＋原語已能組裝
新節，且雙語與 id 是硬需求。結論維持 JSON 分檔＋原語，不引入 MDX。
