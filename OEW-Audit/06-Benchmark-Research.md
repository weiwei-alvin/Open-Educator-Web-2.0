# 06 國際標竿研究（Benchmark Analysis）

研究方法：只使用可公開查閱的官方頁面（說明中心、官方部落格、設計規範），每一點附來源網址。沒有取得付費課程內容，也沒有截取標竿網站畫面（工具限制），所以下列描述都以來源文字為準，**不包含對其介面外觀的推測**。不複製任何品牌素材。

選擇的五個標竿與對應面向：

| 標竿 | 主要對照面向 |
|---|---|
| Khan Academy | 學習進度、精熟度（mastery）定義、評量回饋 |
| Brilliant | 互動學習、問題先行、鷹架撤除 |
| Coursera（官方課程設計建議） | 模組組織、練習密度、重試與回饋 |
| Stripe Documentation（Markdoc） | 內容與呈現分離、內容驗證、可維護性 |
| Apple Human Interface Guidelines | 字級、層級與可讀性 |

---

## 1. Khan Academy：把「進度」定義成可驗證的能力等級

**來源**
- How do Khan Academy's Mastery levels work? https://support.khanacademy.org/hc/tr/articles/5548760867853 （頁面為英文內容）
- Khan Academy Mastery System 說明：https://support.khanacademy.org/hc/en-us/articles/115002552631

1. **採用什麼設計**：每個技能有 Not started → Attempted → Familiar → Proficient → Mastered 五級。練習得分低於 70% 為 Attempted，70–99% 為 Familiar，100% 為 Proficient；在混合題評量中答對才能從 Proficient 升 Mastered，答錯會降級。課程精熟度百分比只計 Proficient 與 Mastered。
2. **解決什麼問題**：「做過」不等於「會」。等級會因後續表現上升或下降，進度反映的是目前能力，不是累積時數。
3. **為什麼有效**：把升級綁在混合題（interleaved）的再次答對，等於內建提取練習與遷移檢查。
4. **OEW 目前怎麼做**：單元二的 `conceptMarks()`「自己答對才算，看了解析不算」方向一致；但 M0–M8 以「走到哪一步」計進度，自評勾選可代替作品，`openAccess` 讓未作答也能完成。
5. **值得借鏡**：進度要分「做過」與「證據支持」兩層；後續模組的題目回頭檢查前面概念。
6. **不適合 OEW**：百分比與分數。OEW 的原則是不總分、不排名，教師專業成長也不適合用 100% 正確率定義。
7. **轉化為 OEW 的設計**：每個模組作品有三態——「已寫」「已對照規準修訂」「已在新情境再做一次」。只顯示狀態與證據連結，不顯示分數。M3 之後每節開頭放一題回想 M2 的題目（不計分，答錯導回原節）。

## 2. Brilliant：問題先行、即時回饋、鷹架隨熟練撤除

**來源**：How Brilliant teaches math，https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/

1. **採用什麼設計**：「Brilliant teaches math by putting learners inside the problem」——先問問題、再給程序；每節聚焦一個可處理的概念，從最簡單有用的情況開始逐步增加複雜度；互動題在學習者推理仍新鮮時回應，「giving them a chance to revise rather than simply marking the attempt wrong」；導師「offers more support while an idea is new and steps back when it is time for independent practice」；練習階段「Scaffolding, visual aids, and tutoring support fall away」。
2. **解決什麼問題**：被動閱讀造成的「看懂了但不會做」。
3. **為什麼有效**：先嘗試再解說（productive failure／generation effect）、即時修正、撤除鷹架後的獨立提取。
4. **OEW 目前怎麼做**：單元一「先判斷再看證據」與 Brilliant 的問題先行一致，是 OEW 最好的部分。M3–M7 則是先給概念與示範，再請老師判斷，而且參考解析與作答框同時出現——沒有給老師先產出的機會。
5. **值得借鏡**：每節以一個要老師下判斷的情境開場；解析在產出後才打開；同一技能在節末不給提示再做一次。
6. **不適合 OEW**：數學題可自動判對錯；教案設計大多不能。OEW 不應為了即時判分把開放題改成選擇題。
7. **轉化**：開放題的「即時回饋」改成「規準對照回饋」：老師寫完後，逐項勾選規準並貼出自己作品中的證據句；系統只檢查是否引用了自己的句子，不判對錯。

## 3. Coursera：練習穿插、可重試、選項層級回饋、首週設計

**來源**
- How to integrate mastery learning into course design，https://blog.coursera.org/how-to-integrate-mastery-learning-into-course-design
- From start to finish: how early course design can drive online learner completion，https://blog.coursera.org/from-start-to-finish-how-early-course-design-can-drive-online-learner-completion

1. **採用什麼設計**：建議「at least one practice question for each instructional item」；練習題寫選項層級回饋，錯誤選項以常見迷思設計；總結評量的回饋指向要複習的內容而不直接給答案；允許多次嘗試，「mastery is the constant while time is the variable」。首週研究：練習項目以 8–10 分鐘為宜；首週至少一個計分作業「significantly increases the likelihood of completion」。
2. **解決什麼問題**：大型線上課程的中途流失與假性完成。
3. **為什麼有效**：早期就讓學習者看到「我做得到」的證據，並校準課程所需投入。
4. **OEW 目前怎麼做**：單元二的逐選項回饋符合；M0 六題共用同一句錯誤回饋，不符合。M0 是 60 分鐘的「必須完成、不計成績」模組，但第一個有實質產出的作品要到 M2。
5. **值得借鏡**：每個說明區塊後一題練習；M0 結束時就產出一件老師能帶走的東西（例如改寫一句學習目標並對照規準）。
6. **不適合 OEW**：計分與證書導向的完課動機。
7. **轉化**：M0 改為「45 分鐘內完成一次縮小版逆向設計（一個目標、一項證據、一個活動）」，作為首週的「計分作業」替代——不計分，但有規準對照與合格範例。

## 4. Stripe Documentation（Markdoc）：內容與呈現分離＋內容驗證

**來源**：How Stripe builds interactive docs with Markdoc，https://stripe.dev/blog/markdoc （由 stripe.com/blog/markdoc 轉址）

1. **採用什麼設計**：舊平台把 HTML、Markdown、Ruby、ERB 混在一起，「posed serious challenges to quality and maintainability when the body of content grew to hundreds of pages」。Markdoc 讓內容與程式脫鉤，自訂標籤對應 React 元件；每個標籤有 schema 定義屬性與允許的子元素；可加自訂檢查（例如內部連結必須指向存在的路由）；驗證在 CI 與編輯器中即時執行；刻意不提供迴圈與變數以保持內容無狀態。
2. **解決什麼問題**：數百頁內容規模下的品質與維護成本。
3. **為什麼有效**：作者寫的是受約束的內容語言，錯誤在建置前就被攔下；呈現層可替換。
4. **OEW 目前怎麼做**：已有 JSON Schema 與 build 前驗證（方向一致），但驗證只到格式；72 處殘字、數據定義漂移、重複回饋全部通過。內容是單一 957 KB JSON，非工程人員難以編修。
5. **值得借鏡**：語意層驗證（禁用佔位字、案例數字定義一致、逐選項回饋不可相同）；作者在編輯時就看到錯誤；以 Lesson 為單位的檔案。
6. **不適合 OEW**：自建一套標記語言的成本。
7. **轉化**：每個 Lesson 一個 Markdown＋frontmatter 檔（或每個 Module 一個 JSON），build 時組裝；`check:content` 擴充為內容 lint（見 03 號 §6.3）。

## 5. Apple Human Interface Guidelines：可讀性與層級

**來源**：Typography，https://developer.apple.com/design/human-interface-guidelines/typography.md

1. **採用什麼設計**：「Use font sizes that most people can read easily」，各平台有預設與最小字級（例：iOS 預設 17 pt、最小 11 pt；macOS 13 pt／10 pt）；字重影響可讀性，細字重要放大；要在不同情境測試可讀性。
2. **解決什麼問題**：在各種裝置與閱讀距離下的長時間閱讀。
3. **為什麼有效**：以內容可讀為先，層級靠字級與字重的有限組合建立。
4. **OEW 目前怎麼做**：內文 17 px、輔助 15 px，符合；問題在層級過多過大（課程頁 H1 約 52 px）與首屏被導覽佔滿。
5. **值得借鏡**：課程閱讀頁只用 3～4 個字級；標題服務內容而非裝飾。
6. **不適合 OEW**：系統字型（San Francisco）與平台控制元件慣例。
7. **轉化**：課程頁 H1 1.75rem、H2 1.375rem、內文 1.0625rem、輔助 0.9375rem 四級即可（見 04 號 token 建議）。

---

## 綜合：OEW 應該採用的五條原則

1. **先做再看**（Brilliant）：每節以老師的判斷或產出開場，解析在產出後打開。
2. **進度＝證據**（Khan）：進度顯示作品狀態與證據，不顯示「走到第幾步」。
3. **練習穿插、回饋到選項**（Coursera）：每個說明後一題，錯誤選項回饋各不相同。
4. **內容可驗證**（Stripe）：語意層 lint 在建置前攔下內容錯誤。
5. **閱讀優先**（Apple HIG）：首屏見內容，層級四級以內。

OEW 自己的差異化（標竿沒有、應該保留）：
- 課堂實驗循環（一小步→預測→回報→對照），把線上學習接回真實教室。
- 方法卡的「不適用情況」與出處誠實說明。
- 不排名、不總分、成長檔案預設私人。
