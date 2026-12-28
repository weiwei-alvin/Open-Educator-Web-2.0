# 10 改善待辦（Improvement Backlog）

共 37 項：P0 2 項、P1 16 項、P2 15 項、P3 4 項。依優先級排序，同級依影響排序。Effort：XS < 半天、S 1–3 天、M 1–2 週、L 3–6 週、XL > 6 週（判斷）。

優先級定義：P0 阻礙學習、造成成果遺失、嚴重內容錯誤或安全風險；P1 明顯影響學習成效或核心體驗；P2 影響效率、一致性或品質；P3 精修。

---

## P0

### SEC-01
| 欄位 | 內容 |
|---|---|
| ID | SEC-01 |
| Category | 安全／機密 |
| Location | repo 根目錄 `.feedback-export-token`、`.ip-hash-secret`；commit `6cf2e20`（「小卡：favicon 換新 logo」） |
| Evidence | `git show --stat 6cf2e20` 列出兩檔；`gh api repos/weiwei-alvin/open-educator-web-2.0` → `visibility: public`；兩檔各 43 字元。本報告不重現其值。 |
| Finding | 回饋匯出用的 Bearer token 與 IP 雜湊密鑰被提交進公開 repo，`.gitignore` 沒有涵蓋。 |
| Impact | 任何人可能用 token 匯出全部回饋（`workers/feedback` 的 GET /export）；IP 雜湊密鑰外洩使「只存每天更換的加密雜湊」的隱私承諾失效。 |
| Root Cause | 【推論】在本機產生密鑰後與圖示檔一起 `git add`；沒有密鑰掃描。 |
| Recommendation | ① 立刻在 Cloudflare 重新產生兩個值（`wrangler secret put EXPORT_TOKEN`、`IP_HASH_SECRET`）並更新 Vercel；② 從 repo 移除兩檔、`.gitignore` 加 `.*-token`、`.*-secret`；③ 評估是否清除歷史（公開 repo 已可能被抓取，輪替比清史更重要）；④ CI 加 gitleaks。 |
| 審查後狀態（2026-12-29 補記） | 【已驗證】審查基準 `9000da3` 之後，`main` 新增 `3fb05d6`（兩檔加入 `.gitignore`）與 `bd65917`／`aa46b11`（移除兩檔）。建議②已完成。但兩個值仍在公開歷史 `6cf2e20` 中可讀，**①輪替仍必須做**；③④未見處理。是否已輪替【待驗證】（本審查無法查 Cloudflare）。 |
| Priority | P0 |
| Effort | S |
| Acceptance Criteria | 舊 token 呼叫 /export 回 401；兩檔不在 `main`；`git ls-files | grep -E 'token|secret'` 無結果；CI 有密鑰掃描步驟且通過。 |

### CNT-01
| 欄位 | 內容 |
|---|---|
| ID | CNT-01 |
| Category | 教材正確性 |
| Location | `content/courses/backward-design.json` M3–M7，39 個欄位（全表：`evidence/test-results/content-garbled-placeholders.txt`） |
| Evidence | 72 處「（英文例句見英文版）／（英文詞見英文版）」；線上 `d1440-m5-lesson-top-garbled.jpg`；M5 5.7 校準樣本、M5 5.3 GRASPS、M3 3.1「甲背出（…）＋過去分詞」。 |
| Finding | 中文頁的英文例句與術語被替換成佔位字，部分練習（作品校準）無法進行。 |
| Impact | 英語教學課程失去英文例句等於失去教材本體；老師在 M5 無法完成校準練習；嚴重損及可信度。 |
| Root Cause | 為通過「中文頁不得混入英文」測試而批次替換（PROGRESS 12/29 記載）；該規則與 SPEC §5.4「英文例句因是教學內容可保留在中文頁」衝突。 |
| Recommendation | ① 從英文版或教材包原檔還原英文例句；② 修改語言測試：課程內容區塊允許英文例句（以 `<span lang="en">` 或欄位標記豁免），只檢查 UI 字串；③ 內容 lint 禁止「見英文版」字樣。 |
| Priority | P0 |
| Effort | M |
| Acceptance Criteria | `grep -c '見英文版' backward-design.json` = 0；M5 5.7 兩份樣本在中文頁可讀；語言測試仍通過；新增 lint 測試能攔下佔位字。 |

## P1

### CNT-02
| 欄位 | 內容 |
|---|---|
| ID | CNT-02 |
| Category | 教材正確性（案例數據） |
| Location | M4 4.1、4.3；M5 2 處；M6 3 處；M8 8.1 等 10 處（`content-repetition-and-data-definitions.txt`） |
| Evidence | 單元一：「28 位學生中，只有 9 位嘗試使用超過一次」「學生嘗試使用的現在完成式，只有 32% 用對」；M 模組：「僅 9/28 嘗試寫作」「自由寫作正確使用只有 32%」。 |
| Finding | 數字沒改，定義被改：9/28 從「用超過一次」變成「有寫作」，32% 從「嘗試句的正確率」變成「全班正確率」。 |
| Impact | 老師會學到錯誤的資料解讀，而本課正是在教「證據判讀」。 |
| Root Cause | 範本生成時摘要化引用，沒有對照原定義。 |
| Recommendation | 定義寫進 `content/cases/present-perfect.json`，課程引用時以 id 插入同一段標準文字；lint 檢查「9/28」「32%」周邊文字。 |
| Priority | P1 |
| Effort | S |
| Acceptance Criteria | 全部 9/28、32% 出處與單元一定義一致；lint 測試覆蓋。 |

### PED-02
| 欄位 | 內容 |
|---|---|
| ID | PED-02 |
| Category | 評量與遷移 |
| Location | 全課；`/courses/teaching-present-perfect/practice` 狀態機「換一個新情境，自己再做一次（規劃中）」；M8 期末任務自評 |
| Evidence | `d1440-practice-blocked.jpg`；02 §4 |
| Finding | 沒有對老師作品的規準對照、沒有合格／尚未合格範例、沒有無提示的遷移任務。 |
| Impact | 無法判斷老師是否真的會做；「讀完了但不會做」無法被發現。 |
| Root Cause | 評量設計以選擇題與自評為主；作品評閱需要新元件。 |
| Recommendation | 每模組一個 Produce＋RubricReview＋ExemplarPair（09 號示範）；M8 後加 45 分鐘無提示遷移任務。 |
| Priority | P1 |
| Effort | L |
| Acceptance Criteria | 9 個模組各有 1 組規準與 2 份範例；遷移任務可在站上完成並進作品匣；不經 AI。 |

### PED-01
| 欄位 | 內容 |
|---|---|
| ID | PED-01 |
| Category | 教學設計（回饋時機） |
| Location | M3–M7 共 28 處「參考解析（先完成上方判斷再讀）」 |
| Evidence | `d1440-m5-lesson-top-garbled.jpg`：解析段落緊接在作答框下方、預設展開。 |
| Finding | 標示「先作答再讀」，實際沒有遮蔽。 |
| Impact | 生成效果消失，老師可直接讀答案。 |
| Root Cause | 教材包以 text 區塊匯入，沒有 gated 型別。 |
| Recommendation | 新增 `reveal` 區塊型別，`after` 指向作答區塊 id，作答前顯示為 disabled 按鈕。 |
| Priority | P1 |
| Effort | S |
| Acceptance Criteria | 未作答時解析不可見且報讀器不可讀；作答後可展開；28 處全部轉換。 |

### PED-03
| 欄位 | 內容 |
|---|---|
| ID | PED-03 |
| Category | 完課條件 |
| Location | `lib/course/access.ts`（`9000da3`） |
| Evidence | `openAccess` 預設 `true`，需設 `NEXT_PUBLIC_OEW_OPEN_ACCESS=0` 才恢復。 |
| Finding | 開發期旗標預設開啟，未作答也能完成單元與模組。 |
| Impact | 正式站若忘了設變數，完課不代表任何學習；我的學習與成長檔案的「完成」失真。 |
| Root Cause | 為方便驗收走查而設，預設值方向選錯。 |
| Recommendation | 預設改關；驗收走查用 `NEXT_PUBLIC_OEW_OPEN_ACCESS=1` 的 Preview 部署；頁面在開放模式顯示「驗收模式」標記。 |
| Priority | P1 |
| Effort | XS |
| Acceptance Criteria | 未設變數時 gating 生效（測試）；開放模式頁面有可見標記。 |

### ARC-01
| 欄位 | 內容 |
|---|---|
| ID | ARC-01 |
| Category | 架構（課程系統分裂） |
| Location | `lib/course/catalog.ts`、`lib/course/modules.ts`、`lib/learning/engine.ts`、`app/[locale]/academy/backward-design/[moduleId]` |
| Evidence | catalog 只含 `teaching-present-perfect`；M5 作答後 `/zh/pathway`（`d1440-pathway.jpg`）與 `/zh/portfolio`（`d1440-portfolio.jpg`）看不到 M0–M8。 |
| Finding | 兩門課兩套系統，我的學習、成長檔案、課堂實踐只服務一門。 |
| Impact | 24 小時課的學習者沒有總覽、沒有續學入口、試教無法回報；每加一門長課要再寫一套。 |
| Root Cause | 逆向設計以專用路由快速上線。 |
| Recommendation | catalog 登錄所有課；engine 改為多課；通用路由 `/courses/[courseId]/[moduleId]/[lessonId]`；舊網址 301。 |
| Priority | P1 |
| Effort | L |
| Acceptance Criteria | 我的學習列出兩門課；M0–M8 作品出現在成長檔案；M8 試教可走 practice 狀態機；舊網址可導向。 |

### ARC-02
| 欄位 | 內容 |
|---|---|
| ID | ARC-02 |
| Category | 架構（進度版本） |
| Location | `lib/course/progress.ts`（`step`、`reached` 索引） |
| Evidence | M2–M8 已從九段改成 7–8 節（coverage.md），進度 key 無版本。 |
| Finding | 進度以步驟索引保存、沒有內容版本與遷移。 |
| Impact | 課程改版後舊學習者的位置與完成狀態可能錯位，造成成果「看起來遺失」。 |
| Root Cause | 單課時期的簡化設計。 |
| Recommendation | 進度以 activity id 記錄，加 `contentVersion`，提供 `migrate()` 與測試。 |
| Priority | P1 |
| Effort | M |
| Acceptance Criteria | 舊版進度 fixture 載入新版不報錯、位置正確；版本升級有測試。 |

### CNT-03
| 欄位 | 內容 |
|---|---|
| ID | CNT-03 |
| Category | 教材結構（負荷與重複） |
| Location | M2–M8 62 節；M3/M4/M5/M7 各 86 區塊 |
| Evidence | `content-structure-backward-design.txt`；09 號 §1 |
| Finding | 舊九段、教材包四區塊、目標／概念／示範／檢核／實作／自評三層疊加，同一節三段說同一件事；建議時間與標示時間不符。 |
| Impact | 外在認知負荷高；15–25 分鐘的老師無法在一節內完成。 |
| Root Cause | 每次補正都「保留舊區塊＋加新區塊」。 |
| Recommendation | 依 09 號範本重編：學／試／做／對照，單節 ≤ 15 分鐘、≤ 8 區塊。 |
| Priority | P1 |
| Effort | L |
| Acceptance Criteria | 每節區塊數 ≤ 8；同一節沒有重複任務說明；一位非開發者教師實測單節時間 ≤ 標示 + 20%。 |

### CNT-04
| 欄位 | 內容 |
|---|---|
| ID | CNT-04 |
| Category | 回饋品質 |
| Location | M0 六題情境判斷；M1–M8 51 組自評勾選 |
| Evidence | 「再想一想：這題問的是哪一種證據最直接。」18 次；三格自評各 51 次（`content-repetition-and-data-definitions.txt`） |
| Finding | 錯誤回饋共用同一句、正確回饋只有「正是如此」；自評勾選與各節內容無關。 |
| Impact | 診斷模組沒有診斷力；自評淪為點擊。 |
| Root Cause | 範本預設文字未替換。 |
| Recommendation | M0 逐選項回饋（參照單元二寫法）；刪除三格自評，改為 RubricReview。 |
| Priority | P1 |
| Effort | M |
| Acceptance Criteria | 同一題內錯誤回饋互不相同；lint：同一課內完全相同的回饋句 ≤ 3 次。 |

### PED-04
| 欄位 | 內容 |
|---|---|
| ID | PED-04 |
| Category | 工具正確性 |
| Location | 單元三工作表 `lib/portfolio/checks.ts`、AI 草稿預填 |
| Evidence | `d1440-worksheet-check-falsepass.jpg`（活動順序空白仍「沒有找到對不上的地方」）；`d1440-worksheet-top.jpg`（「用什麼任務看出來」被填入「學生對關係代名詞使用場景和語境的理解程度」） |
| Finding | 對準檢查不檢查必填；AI 假設的「還缺什麼」被當成任務預填。 |
| Impact | 給老師錯誤的「沒問題」訊號；預填誤導欄位語意。 |
| Root Cause | 檢查與儲存用不同規則；預填欄位對應錯。 |
| Recommendation | 檢查先跑 `missingFields`；「還缺什麼」改填到「什麼時候、看什麼來對照」或顯示為提示。 |
| Priority | P1 |
| Effort | S |
| Acceptance Criteria | 任一必填空白時檢查列出缺漏；任務欄不預填非任務文字（測試）。 |

### IA-01
| 欄位 | 內容 |
|---|---|
| ID | IA-01 |
| Category | 資訊架構 |
| Location | 首頁「第一堂課」、`/academy`、`/academy/backward-design`、`/courses/teaching-present-perfect` |
| Evidence | `d1440-academy.jpg`、`d1440-bd-syllabus-top.jpg`、`d1440-course-overview-pp.jpg` |
| Finding | 同一內容有「如何教現在完成式」「逆向設計——以現在完成式為例」「微學習入口」三個名字；大綱主按鈕導向另一門課；11 科只列微學習。 |
| Impact | 老師不知道該上哪一個、兩者關係為何。 |
| Root Cause | 先有微學習、後有 24 小時課，命名未整併。 |
| Recommendation | 一門課「逆向設計」，微學習改稱「15 分鐘體驗：為什麼教了卻不會用？」作為課程入口之一；大綱主按鈕「從 M0 開始」；11 科列 24 小時課。 |
| Priority | P1 |
| Effort | S |
| Acceptance Criteria | 全站對這門課只用一個課名；大綱頁主按鈕進 M0；學院 11 科顯示這門課。 |

### UX-01
| 欄位 | 內容 |
|---|---|
| ID | UX-01 |
| Category | 閱讀介面 |
| Location | `/academy/backward-design/[moduleId]`、`/courses/*/unit-*` |
| Evidence | `l1366-m8-firstview-no-content.jpg`、`m500-m4-firstview.jpg` |
| Finding | 1366×768 與 500×844 首屏沒有任何課程內容。 |
| Impact | 每次進節都要先捲動；忙碌教師的時間被吃掉。 |
| Root Cause | 模組 H1、說明、全部節按鈕、控制鈕都放在內容前。 |
| Recommendation | 節目錄側欄（手機收成下拉）、H1 降到 1.75rem、控制鈕移到節末或選單。 |
| Priority | P1 |
| Effort | M |
| Acceptance Criteria | 1366×768 與 390×844 首屏可見本節標題與至少第一段內容。 |

### A11Y-01
| 欄位 | 內容 |
|---|---|
| ID | A11Y-01 |
| Category | 無障礙 |
| Location | `components/course/SurveyChoice.tsx`（SurveyJS）；M5 5.1 等 |
| Evidence | 無障礙樹：第二題 radiogroup 名稱為「哪一個是表現任務？」，選項名稱為第一題的選項（M5 5.1 實測）；`d1440-m5-surveyjs-quiz.jpg` |
| Finding | 同頁多個 SurveyJS 實例的 aria 關聯指錯；題目標題重複兩次。 |
| Impact | 螢幕報讀器使用者聽到錯誤選項（WCAG 1.3.1、4.1.2）。 |
| Root Cause | 【推論】各實例產生相同的元素 id，aria-labelledby 指向第一個實例。 |
| Recommendation | 移除 SurveyJS，統一使用原生 `Check.tsx`；或為每實例設唯一 id 前綴。 |
| Priority | P1 |
| Effort | M |
| Acceptance Criteria | axe 無 aria 名稱錯誤；每個 radio 的名稱等於畫面文字。 |

### PRIV-01
| 欄位 | 內容 |
|---|---|
| ID | PRIV-01 |
| Category | 同意與誠實標示 |
| Location | `messages/zh/micro-course.ts:105,139`；`workers/default-mode/src/policy.js:18` |
| Evidence | 同意文字：「經本站的 Cloudflare Worker 送到 Ollama Cloud 的 AI 模型」；實作：Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast`，回應 model 欄位照客戶端要求名稱回傳。 |
| Finding | 同意卡揭露的資料去向與實際不符；回應自報的模型名稱與實際不同。 |
| Impact | 違反 AGENTS.md「誠實標示」與同意的前提；評審或老師據此判斷隱私會被誤導。 |
| Root Cause | 9752ec4 改模型時未同步文案與 SPEC。 |
| Recommendation | 同意文字改為實際供應商與資料處理說明；回應 model 欄位回報實際模型；SPEC §10.1 改版。 |
| Priority | P1 |
| Effort | XS |
| Acceptance Criteria | 中英同意文字與實作一致；回應 model 欄位＝實際模型（測試）。 |

### AI-01
| 欄位 | 內容 |
|---|---|
| ID | AI-01 |
| Category | AI 輔助品質 |
| Location | 站內微課程 `/micro-course`（卡點診斷員、成長夥伴） |
| Evidence | `d1440-microcourse-ai-hypotheses.jpg`、`d1440-microcourse-after-confirm.jpg` |
| Finding | 不追問證據就給假設；「反證」寫成既成事實；以第三人稱稱呼老師並貼網址文字；選定後以老師名義自動發言；任何主題都導向同一單元一。 |
| Impact | 偏離 SPEC §5.6 第 2 步；老師可能把假設當結論；「推薦」名實不符。 |
| Root Cause | 提示詞未約束；流程固定只有一門微課程。 |
| Recommendation | 先問 1–2 題證據（學生錯什麼、有無無提示產出）；反證格式「若看到…就不支持」；用「您」；不代發言；明說「目前只有一個鏡子案例」。 |
| Priority | P1 |
| Effort | M |
| Acceptance Criteria | 10 組測試輸入中，AI 都先提問；無第三人稱稱呼；反證皆為條件句（人工抽查紀錄）。 |

### UX-02
| 欄位 | 內容 |
|---|---|
| ID | UX-02 |
| Category | 導覽 |
| Location | 課程、單元、課堂實踐頁麵包屑「課程」→ `/zh/courses` |
| Evidence | `d1440-breadcrumb-courses-404.jpg` |
| Finding | 麵包屑連到不存在的頁面（404）。 |
| Impact | 導覽死路。 |
| Root Cause | 沒有 `/courses` 索引頁。 |
| Recommendation | 麵包屑改指 `/academy`，或建立課程列表頁。 |
| Priority | P1 |
| Effort | XS |
| Acceptance Criteria | 全站麵包屑連結無 404（測試爬過所有麵包屑）。 |

### CNT-05
| 欄位 | 內容 |
|---|---|
| ID | CNT-05 |
| Category | 學術可信度 |
| Location | M3、M6 等方法卡出處；全部 method-card sources |
| Evidence | 「本課程未讀全文核對，屬書目層級引用」4 處以上；UbD 三種引用格式。 |
| Finding | 理論說明未經原典核對；引用格式不一。 |
| Impact | 專業教師與評審會質疑內容可信度。 |
| Root Cause | 生成內容後補書目。 |
| Recommendation | 一位領域專家逐模組核對核心概念與原典頁碼；統一 APA 7。 |
| Priority | P1 |
| Effort | M |
| Acceptance Criteria | 每張方法卡至少一筆有頁碼的核對紀錄；引用格式一致；移除「未讀全文」字樣或改為具體核對範圍。 |

## P2

### UX-03
| 欄位 | 內容 |
|---|---|
| ID | UX-03 |
| Category | 首頁與引導 |
| Location | `/zh` 首頁、聚光式導覽 |
| Evidence | `d1440-home-tour-step1.png`、`t768-home-tour-overlay.jpg`、`l1366-home.jpg` |
| Finding | 「今天先做一件就好」卻有 5 張等權入口卡與 3 個區塊；tour 自動彈出且文案指向不存在的左右版面。 |
| Impact | 第一印象混亂；tour 誤導。 |
| Root Cause | 多次改版疊加。 |
| Recommendation | 首頁一個主行動（「說出一個卡住的課堂時刻」）＋「接著上次」；tour 改為使用者主動開啟並更新文案。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | 首屏只有一個主按鈕；tour 不自動彈出；tour 每步都指向存在的元素。 |

### UX-04
| 欄位 | 內容 |
|---|---|
| ID | UX-04 |
| Category | 排版 |
| Location | M2–M8 text 區塊（`\n\n` 分段） |
| Evidence | M5 5.1「5.1 真實評量…本節任務…建議 20 分鐘…概念…」顯示為單一段落 |
| Finding | 段落換行未渲染。 |
| Impact | 掃讀困難。 |
| Root Cause | `BlockView` 以單一 `<p>` 輸出 body。 |
| Recommendation | 依空行切段。 |
| Priority | P2 |
| Effort | XS |
| Acceptance Criteria | 含 `\n\n` 的 body 輸出多個 `<p>`（測試）。 |

### UX-05
| 欄位 | 內容 |
|---|---|
| ID | UX-05 |
| Category | 載入狀態 |
| Location | `/micro-course` |
| Evidence | `d1440-microcourse-entry.jpg`（約 4 秒只有按鈕與分隔線） |
| Finding | 輸入表單延遲出現且無載入提示。 |
| Impact | 使用者以為壞掉。 |
| Root Cause | 【推論】表單在用戶端載入 agent runtime 後才渲染。 |
| Recommendation | 先渲染表單，AI 就緒前送出鈕顯示「準備中」。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | 首次繪製即見輸入框。 |

### UX-06
| 欄位 | 內容 |
|---|---|
| ID | UX-06 |
| Category | 導覽脈絡 |
| Location | 微課程「打開單元一」；單元播放器 |
| Evidence | 點擊後開新視窗（實測）；按「下一步」出現「接著上次：您停在第 2 步」 |
| Finding | 新視窗中斷脈絡；非回訪時顯示回訪訊息。 |
| Impact | 手機與易分心使用者迷路。 |
| Root Cause | 連結 `target=_blank`；續學訊息判斷條件過寬。 |
| Recommendation | 同頁開啟並提供「回到您的微課程」；續學訊息只在頁面載入時顯示。 |
| Priority | P2 |
| Effort | XS |
| Acceptance Criteria | 不開新視窗；按下一步不出現續學訊息。 |

### UX-07
| 欄位 | 內容 |
|---|---|
| ID | UX-07 |
| Category | 流程一致性 |
| Location | 工作表「接下來」→ `/practice` |
| Evidence | `d1440-practice-blocked.jpg` |
| Finding | 工作表存好後被引導去選日期，卻被擋在「先上完單元一」，狀態仍是「學習中」。 |
| Impact | 流程自相矛盾。 |
| Root Cause | 微課程路徑與狀態機前置條件不一致。 |
| Recommendation | 「接下來」只在條件滿足時顯示選日期，否則顯示「先完成單元一第 3–6 步」。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | 不再出現被引導到被擋頁面的情況。 |

### VIS-01
| 欄位 | 內容 |
|---|---|
| ID | VIS-01 |
| Category | 視覺一致性 |
| Location | 課程頁、大綱頁、首頁 |
| Evidence | `d1440-m5-content-mid.jpg`、`d1440-bd-syllabus-top.jpg`、`d1440-m5-surveyjs-quiz.jpg` |
| Finding | 1440 寬右半空白；四種按鈕外觀；兩種題卡；卡片陰影與裝飾性紅頂線。 |
| Impact | 顯得模板化、不精緻。 |
| Root Cause | 元件來源混雜，token 未涵蓋圓角與陰影。 |
| Recommendation | 依 04 號 token 建議；課程頁三欄；統一按鈕圓角 6px、移除陰影。 |
| Priority | P2 |
| Effort | M |
| Acceptance Criteria | 全站按鈕只有主／次兩種；課程頁無陰影卡片；1440 寬右側有本節產出欄。 |

### VIS-02
| 欄位 | 內容 |
|---|---|
| ID | VIS-02 |
| Category | 動態效果 |
| Location | `components/Motion.tsx`、`.reveal` |
| Evidence | `d1440-bd-syllabus-fullpage-reveal-blank.jpg` |
| Finding | 捲動淡入的內容在全頁截圖與列印時空白。 |
| Impact | 列印大綱、存 PDF 會缺內容。 |
| Root Cause | 初始 opacity 0 只在進入視窗才顯示。 |
| Recommendation | `@media print { .reveal { opacity:1; transform:none } }`；大綱頁不使用 reveal。 |
| Priority | P2 |
| Effort | XS |
| Acceptance Criteria | 列印預覽完整顯示模組列表。 |

### PERF-01
| 欄位 | 內容 |
|---|---|
| ID | PERF-01 |
| Category | 效能 |
| Location | `app/[locale]/academy/backward-design/[moduleId]/page.tsx`（`units={units}` 傳入全部模組） |
| Evidence | 本機 build：`m0.html` 369 KB、`m0.rsc` 333 KB，且含 M8 8.1 內文。 |
| Finding | 每個模組頁都送出整門課的內容。 |
| Impact | 手機與慢網路載入慢、耗流量。 |
| Root Cause | 導覽需要模組清單，卻傳了完整 units。 |
| Recommendation | 只傳本模組內容與其他模組的標題摘要。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | 單一模組頁 HTML＋RSC < 150 KB；不含其他模組內文。 |

### A11Y-02
| 欄位 | 內容 |
|---|---|
| ID | A11Y-02 |
| Category | 無障礙／響應式 |
| Location | 工作表 Tiptap 編輯器；500 px 主選單 |
| Evidence | 無障礙樹「textbox」無名稱；`m500-home.jpg`（選單截斷「開放書…」） |
| Finding | 編輯器無可及名稱；手機主選單水平捲動並截斷。 |
| Impact | 報讀器無法辨識欄位；手機導覽難用。 |
| Root Cause | 編輯器未綁 label；主選單 9 項未收合。 |
| Recommendation | `aria-labelledby` 指向欄位標題；≤ 760 px 改為選單按鈕＋抽屜，主選單減為 5 項。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | 編輯器有名稱；390 px 下主選單無水平捲動。 |

### DOC-01
| 欄位 | 內容 |
|---|---|
| ID | DOC-01 |
| Category | 文件一致性 |
| Location | `PROGRESS.md`、`README.md`、`SPEC.md` §10.1 |
| Evidence | 01 號 §6 D1–D7 |
| Finding | 「未推送」紀錄已在 main；README 寫 localStorage；SPEC 模型過時；藍圖文件不在 repo。 |
| Impact | 下一位代理或協作者依錯誤文件做決策。 |
| Root Cause | 推送後未回填狀態；決策變更未先寫 SPEC（違反 AGENTS.md）。 |
| Recommendation | PROGRESS 每筆加「目前狀態」欄並回填；README、SPEC 同步；藍圖檔入 repo。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | D1–D7 全部修正。 |

### CNT-06
| 欄位 | 內容 |
|---|---|
| ID | CNT-06 |
| Category | 案例一致性 |
| Location | M0 0.1 開場案例 vs 單元一 |
| Evidence | M0：30 人、92%、4 人；單元一：28 人、24/28、9/28、32% |
| Finding | 同一門課兩個現在完成式班級。 |
| Impact | 老師以為是同一班，數字互相矛盾。 |
| Root Cause | M0 另寫案例。 |
| Recommendation | M0 改用單元一的班，或明確標示「另一個班」。 |
| Priority | P2 |
| Effort | XS |
| Acceptance Criteria | 全課只有一個現在完成式班級，或兩班有清楚區分的名稱。 |

### CNT-07
| 欄位 | 內容 |
|---|---|
| ID | CNT-07 |
| Category | 術語與代號 |
| Location | M4–M5（T1、U1、E1–E4 共 37 次） |
| Evidence | 09 號 §1 #3 |
| Finding | 貫穿案例代號未定義。 |
| Impact | 老師看不懂示範。 |
| Root Cause | 教材包內部代號直接上線。 |
| Recommendation | 改為完整名稱（「校刊訪談任務」「第三堂的個別訪談」）。 |
| Priority | P2 |
| Effort | S |
| Acceptance Criteria | 頁面上不出現未定義代號（lint）。 |

### CNT-08
| 欄位 | 內容 |
|---|---|
| ID | CNT-08 |
| Category | 專業正確性 |
| Location | M2 2.4 檢核題 `m2-check-2-4` |
| Evidence | 正解定為「分析×後設認知」；題幹為「檢視自己的造句策略，找出最常出錯的步驟並調整」 |
| Finding | 依修訂版布魯姆，檢查與監控屬「評鑑」，答案有爭議。 |
| Impact | 專業教師會質疑；錯誤概念被強化。 |
| Root Cause | 【判斷】題幹包含多個動詞。 |
| Recommendation | 題幹只保留一個動作，或接受「評鑑×後設認知」並在解析說明。 |
| Priority | P2 |
| Effort | XS |
| Acceptance Criteria | 專家確認題目只有一個合理答案。 |

### ARC-03
| 欄位 | 內容 |
|---|---|
| ID | ARC-03 |
| Category | 內容工程 |
| Location | `content/courses/backward-design.json`（957 KB）、`scripts/check-content.ts` |
| Evidence | 72 處殘字與定義漂移通過 `check:content` 與 134 項測試 |
| Finding | 單一巨大檔案；驗證只到格式層。 |
| Impact | 編修衝突、批次錯誤上線。 |
| Root Cause | 一門課一個檔的初期設計。 |
| Recommendation | 每 Lesson 一檔＋build 組裝；新增內容 lint（03 號 §6.3）。 |
| Priority | P2 |
| Effort | M |
| Acceptance Criteria | 單檔 < 100 KB；lint 攔下佔位字、重複回饋、未定義代號、數據定義偏差。 |

### UX-09
| 欄位 | 內容 |
|---|---|
| ID | UX-09 |
| Category | 介面雜訊 |
| Location | M 模組每節節末 |
| Evidence | 「回饋是事先寫好的…不是 AI 產生的。」與「教學導師的提示和解析是事先寫好的…不是 AI 產生的。」連續出現 |
| Finding | 同義聲明重複；「試行草稿」標籤到處同權重出現。 |
| Impact | 雜訊。 |
| Root Cause | 兩個元件各自加聲明。 |
| Recommendation | 每頁一處，放頁尾 meta。 |
| Priority | P2 |
| Effort | XS |
| Acceptance Criteria | 每頁同類聲明只出現一次。 |

## P3

### VIS-03
| 欄位 | 內容 |
|---|---|
| ID | VIS-03 |
| Category | 英文排版 |
| Location | 英文頁標題與「目前位置」標記 |
| Evidence | `m500-en-m5-fullwidth-colon.jpg`：「Module M5：」「（Current page）」 |
| Finding | 英文頁使用全形標點。 |
| Impact | 英文讀者觀感不專業。 |
| Root Cause | 中英共用格式字串。 |
| Recommendation | locale 化分隔符。 |
| Priority | P3 |
| Effort | XS |
| Acceptance Criteria | 英文頁無全形冒號與括號。 |

### UX-08
| 欄位 | 內容 |
|---|---|
| ID | UX-08 |
| Category | 麵包屑 |
| Location | 模組頁麵包屑「▸ m5」 |
| Evidence | `d1440-m5-lesson-top-garbled.jpg` |
| Finding | 顯示內部 id 而非模組名。 |
| Impact | 小幅困惑。 |
| Root Cause | 以 moduleId 當標籤。 |
| Recommendation | 改「M5 設計有意義的表現任務」。 |
| Priority | P3 |
| Effort | XS |
| Acceptance Criteria | 麵包屑顯示模組名稱。 |

### VIS-04
| 欄位 | 內容 |
|---|---|
| ID | VIS-04 |
| Category | 長文閱讀 |
| Location | 課程內文區背景格線 |
| Evidence | `d1440-m5-content-mid.jpg` |
| Finding | 格線延伸到內文區。 |
| Impact | 長時間閱讀的背景干擾（判斷）。 |
| Root Cause | 全頁背景。 |
| Recommendation | 內文欄改純紙色，格線只留頁首與側欄。 |
| Priority | P3 |
| Effort | XS |
| Acceptance Criteria | 課程內文區無格線。 |

### UX-10
| 欄位 | 內容 |
|---|---|
| ID | UX-10 |
| Category | 時間標示 |
| Location | 節標頭「這一步起約 180 分鐘，做完就可以停 · 這一步約 25 分鐘」 |
| Evidence | `l1366-m8-firstview-no-content.jpg` |
| Finding | 「這一步起約 180 分鐘」語意不清（實為剩餘時間）；節內教材包又寫「建議 20 分鐘」。 |
| Impact | 時間預期混亂。 |
| Root Cause | 兩套時間來源。 |
| Recommendation | 只顯示「本節約 15 分鐘・本模組還剩約 2 小時」。 |
| Priority | P3 |
| Effort | XS |
| Acceptance Criteria | 每節只有一個時間數字來源。 |
