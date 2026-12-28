# 03 課程模組建置審查（Course Architecture & Module Engineering）

結論：**內容與播放器分離、Schema 驗證這兩個基礎是對的；但目前是「一門課一套系統」：現在完成式走 catalog＋我的學習＋成長檔案，逆向設計 24 小時走另一條專用路由，兩邊的進度與作品不互通。進度用步驟索引保存、沒有內容版本，課節一重排就可能錯位。以現況直接量產 21 門課，每門課都要改前端與路由。**

---

## 1. 課程結構層級（教學面）

SPEC §4 定義 L1 Domain → L2 Discipline → L3 Module → L4 Course → L5 Unit → L6 Knowledge Node。實作對照：

| 層級 | SPEC 名稱 | 實作 | 判定【事實＋判斷】 |
|---|---|---|---|
| Learning Path | Pathway | `/pathway` 只服務一門課，規則在 `lib/learning/engine.ts`（`Learning.course` 是單數） | 名不副實：不是路徑，是單課儀表板。 |
| Domain／Discipline | 五大領域、21 科 | `/academy` 靜態列表 | 有。 |
| Course | Course | `teaching-present-perfect`（3 單元）、`backward-design`（9 模組） | 兩門課的「單元」語意不同：前者單元≈30 分鐘，後者模組≈1–4 小時。 |
| Module | L3 | 逆向設計把 M0–M8 存成 `units[]` | 層級錯置：Module 被當 Unit 存。 |
| Lesson | L5 Unit | 逆向設計的 62 節存成 `steps[]` | 同上：Lesson 被當 Step 存，步驟層消失。 |
| Learning Activity | Block | `text`、`case`、`choice`、`compare`、`reflection`、`method-card`、`multi`、`scale`、`sort`、`glossary`、`worksheet` | 型別夠用；缺「需要產出才能完成」的 Activity 型別。 |
| Assessment | choice＋answer、worksheet checks | 只有選擇題能判對錯；作品沒有規準評閱型別 | 缺。 |
| Learning Artifact | worksheet、reflection | 作品散在 reflection 文字框，靠 id 組裝（`lib/course/capstone.ts`） | 可用，但沒有正式資料模型。 |
| Competency | 78 項／15 領域（SPEC §4） | 未實作 | 符合 SPEC 的誠實原則（不宣稱）；但課程無法對應能力。 |

## 2. 模組切分與順序

- **順序合理**【判斷】：M0 診斷 → M1 為什麼 → M2–M3 Stage 1 → M4–M5 Stage 2 → M6 Stage 3 → M7 對齊 → M8 實踐。與 UbD 一致。
- **負荷不均**：M0 60 分 40 區塊；M6 180 分 96 區塊；M7 120 分卻有 86 區塊（每分鐘區塊數最高）。M3、M4、M5、M7 區塊結構完全相同，表示切分依範本而不是依內容難度。
- **斷層**：M0 選定的改造單元，到 M2 之後沒有被自動帶入（實作題只說「您的單元」），老師得自己記得。
- **重複**：同一節內有「本節目標」「本節任務」「交件前核對」三段在說同一件事；M2–M8 舊九段區塊被保留並分置各節（coverage.md 記載），與新教材包內容重疊。
- **不同程度教師**：沒有依 M0 診斷分流；三種入口（完整課程、專題工作坊、問題導向微學習）只有文字說明，沒有對應的路徑資料。
- **中斷、續學、重來**：【事實】單元與模組都能回訪續學（`d1440-pathway.jpg`「接著上次」）；有「重新開始」。檢核題可重答；M0–M8 參考解析不需作答就顯示。
- **目前位置與下一步**：單元內清楚（第 N 步，共 M 步）；課程層看不到 M0–M8 的整體進度（大綱頁 9 張卡都只寫「現在可以上」，不顯示完成與否）。

## 3. 模組內部結構（以 11 要素檢查）

✓＝有且有效　△＝有但薄弱或公式化　✗＝沒有

| 要素 | 單元一 | M0 | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 學習情境與問題 | ✓ | ✓ | ✓ | △ | △ | △ | △ | △ | △ | ✓ |
| 2 學習目標 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 3 先備知識檢核 | ✗ | ✓ | △ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 4 核心概念 | ✓ | △ | ✓ | ✓ | △（殘字） | △（殘字） | △（殘字） | △（殘字） | △（殘字） | ✓ |
| 5 示範案例 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | △（校準樣本失效） | ✓ | ✓ | ✓ |
| 6 引導練習 | ✓ | △ | ✓ | △ | △ | △ | △ | △ | △ | △ |
| 7 獨立實作 | △ | △ | △ | △ | △ | △ | △ | △ | △ | △ |
| 8 回饋與修正 | ✓ | ✗（同一句） | △ | △ | △（解析未遮蔽） | △ | △ | △ | △ | △ |
| 9 學習成果 | △ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 10 真實課堂遷移 | ✓ | ✗ | ✗ | ✗ | △ | ✗ | ✗ | ✗ | ✗ | ✓ |
| 11 反思與後續任務 | ✓ | ✓ | △ | △ | △ | △ | △ | △ | △ | ✓ |

「獨立實作」全部是 △：有文字框，但沒有作品要達到什麼標準、沒有範例可對照、寫什麼都能過。

## 4. 課程工程與可擴充性

| 檢查點 | 現況【事實】 | 判定 |
|---|---|---|
| 內容與呈現分離 | 是：JSON 內容、`UnitPlayer`＋`BlockView` 呈現。 | 好。 |
| 內容資料模型 | `content/course.schema.json`＋`lib/course/types.ts`＋`validate.ts`。 | 好，但 Module／Lesson 層級缺。 |
| 硬編碼 | `catalog.ts` 只登錄一門課；`modules.ts` 寫死 `backward-design`；`/academy/backward-design/[moduleId]` 是這門課專用路由；`lib/portfolio/record.ts` 工作表欄位寫死；`capstone.ts` 用固定 reflection id 組期末任務。 | 新增第二門 24 小時課要複製路由與模組程式。 |
| 元件重用 | `UnitPlayer` 兩門課共用；SurveyJS 只用在部分 choice，造成兩種題型外觀與無障礙行為（A11Y-01）。 | 中等。 |
| 新增課程是否要改前端 | 要：至少改 catalog 或新增專用路由、訊息字典、我的學習規則。 | 不符合量產需求。 |
| 非工程人員能否維護 | 單一 957 KB JSON，雙語並存，2,771 個雙語欄位；沒有編輯器（SPEC 列 P1）。 | 很難。M3–M7 的殘字就是在批次處理 JSON 時產生的。 |
| 版本管理 | 只有 git；課程與進度都沒有版本欄位。 | 缺。 |
| 內容完整性檢查 | Schema 擋格式錯誤、id 重複、選項連結錯誤、提示洩答（README）。 | 擋不住語意錯誤：72 處殘字、數據定義漂移、回饋重複都通過了 `check:content` 與 134 項測試。 |
| 自動化品質驗證 | 單元測試多，E2E 需要 Chrome（本環境無法跑）；沒有內容 lint。 | 測試偏程式邏輯，缺內容品質閘門。 |
| 進度與成果保存 | IndexedDB（Dexie），從 localStorage 遷移；只在本機。 | 合乎 local-first 承諾；有清除即遺失風險（頁面有提醒）。 |
| 課程更新是否破壞紀錄 | 進度用 `step`、`reached`（步驟索引）保存；M2–M8 已從九段改為 7–8 節，coverage.md 說舊作答「以區塊編號讀回」，但**位置索引沒有遷移規則**。 | 高風險（ARC-02）。 |
| 效能 | 每個模組頁的 HTML 與 RSC 都內含整門課九個模組的內文（`m0.html` 369 KB＋`m0.rsc` 333 KB，含 M8 的內文）。 | 手機與慢網路負擔大（PERF-01）。 |
| 開發期旗標 | `openAccess` 預設開，需在 Vercel 設 `NEXT_PUBLIC_OEW_OPEN_ACCESS=0` 才恢復 gating。 | 預設值方向錯：忘了設就等於正式上線沒有完成條件（PED-03）。 |
| 機密 | `.feedback-export-token`、`.ip-hash-secret` 兩個 43 字元的密鑰檔在 commit `6cf2e20`（「favicon 換新 logo」）提交進**公開** repo。 | P0（SEC-01）。本報告不重現其值。 |

## 5. 能否支撐 5 大領域、21 門課

**不能，以目前架構會在第 2～3 門課時失控。**【判斷】理由：

1. 每門課要一套路由與彙整程式（逆向設計已經是先例）。
2. 我的學習與成長檔案只認一門課，課程增加不會出現在學習者的總覽。
3. 內容品質閘門只看格式，批次生成與批次替換的錯誤會原樣上線。
4. 進度沒有版本，課程改版會讓舊學習者錯位。
5. 單檔 JSON 隨課程變大，編修衝突與載入成本都上升。

## 6. 建議的課程模組架構

### 6.1 資料模型（最小必要）

```text
Program（學程，如「逆向設計」）
 └─ Course（課，如 COURSE-11-BD；version: semver）
     └─ Module（M0–M8；outcomes[], prerequisites[], artifact: ArtifactSpec）
         └─ Lesson（4.3；minutes, objective, type: concept|practice|studio|transfer）
             └─ Activity（穩定 id，不靠索引）
                 ├─ Explain（text｜case｜compare｜method-card）
                 ├─ Check（choice＋answer＋逐選項回饋＋hint＋explanation）
                 ├─ Produce（寫作｜表格｜上傳；必填，對應 ArtifactField）
                 ├─ Reveal（參考解析；gate: after=Produce.id）
                 └─ Review（rubric 對照：criteria[] → 每項 yes/partly/no＋證據位置）
ArtifactSpec（期末十件之一；fields[], rubric, exemplars: {pass, notYet}）
Progress（key 用 activityId；記 contentVersion；有 migrate(fromVersion)）
Catalog（所有課程的登錄表；我的學習與成長檔案從這裡讀）
```

### 6.2 必要元件清單

| 元件 | 用途 | 現有可改造 |
|---|---|---|
| `LessonShell` | 首屏就是內容；精簡節導覽（目前節＋進度條＋展開清單） | `UnitPlayer` |
| `ProduceField` | 必填產出；字數或欄位完整度檢查；自動存 | reflection |
| `GatedReveal` | 參考解析與範例在產出後才打開 | 新增 |
| `RubricReview` | 依規準逐項自評，要求貼出作品中的證據句 | `multi` 改造 |
| `ExemplarPair` | 合格／尚未合格作品並排，標註差異 | `compare` 改造 |
| `ArtifactTray` | 本模組已累積的作品，一鍵帶到下一模組 | `capstone.ts` 抽象化 |
| `CourseProgressMap` | 課程層的進度（九模組完成度、待交作品） | 新增 |
| `ChoiceCheck`（原生） | 取代 SurveyJS，統一外觀與無障礙 | `Check.tsx` |

### 6.3 建置品質標準（每門課上線前必須通過）

1. `check:content` 加內容 lint：禁止「見英文版」「TODO」等佔位字；同一課內重複句超過 5 次即報警；案例數字附定義，引用時比對定義字串；逐選項回饋不得全部相同。
2. 每個 Module 至少一個 Produce＋Review，且有一組合格／尚未合格範例。
3. 每門課至少一個無提示、換情境的 Transfer 任務。
4. 一位學科專家抽查、一位非開發者教師走完一個 Module 並記錄時間。
5. 進度遷移測試：舊版本進度載入新版本不報錯、不錯位。
6. 頁面負載：單一 Lesson 頁 HTML＋RSC 合計 < 150 KB。
