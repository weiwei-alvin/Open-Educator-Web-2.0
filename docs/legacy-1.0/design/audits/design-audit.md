# OEW Redesign Phase 1 — Design Audit（P0／P1／P2）

- 日期：2026-12-11（Asia/Taipei）
- 依據：`design/baseline-report.md`（現況證據）；本文件只做設計診斷與優先序，不改 production。
- **截圖狀態：pending parent headless。** 所有視覺判斷來自程式碼判讀；標「待截圖確認」者，須以 headless 截圖（桌機／手機、淺色／深色）複核後才定案。
- 設計約束（來自既有決策，redesign 不得違反）：公開頁是給教師用的產品／服務，不是藍圖展示牆——四個問題、四系統、SSOT、approval 狀態、MVP/P0 等內部語言不上公開頁；不排名教師、但要呈現能力短板與進步量；診斷是可推翻假設、教師確認才生效；AI 是支援層不是核心產品、無 AI 也能完成核心課程；hold-scaling——先把 Backward Design reference implementation 體驗做對，不量產 16 學科教材；公開閱讀、不強迫註冊、資料可攜、WCAG 2.2 AA 目標。

優先序定義：P0 = 阻擋教師完成核心任務或造成信任／理解損害，redesign 第一期必修；P1 = 明顯降低可用性與專業感，第一期應修；P2 = 打磨與擴展，可排後。

---

## P0 — 必修

### P0-1 八區 IA 名實不符：四區埋在範例案例裡，導覽順序與頁面順序不一致
- 證據：nav 順序 Academy→…→Community（`index.html:31-41`），DOM 卻是 Pathways→Example case→（Portfolio/Library/Assessment/Community 注入卡，`workspace-integration.js:208/244/366/404`）→Academy→Knowledge→Studio→Assistant。四區無 h2、巢狀在 h3 之下。
- 傷害：教師點 Library 跳進「範例案例」中段，會誤以為課程是範例的一部分；Portfolio（自己的紀錄）與 example data 混在一起，直接損害「這是我的資料」的信任；空間記憶無法建立。
- 方向：八區成為真實的一級結構（獨立頁面或至少同級 section＋正確標題階層），nav 順序＝呈現順序；範例案例回歸為 Pathways 內的一個入口，不再是其他區域的容器。此為 redesign 的 IA 地基，其餘視覺工作都依賴它。

### P0-2 核心任務雙入口分裂：範例 workspace 與 AI assistant 互不相連
- 證據：成長循環有兩套入口——免 key 的 example case workspace（頁面上段）與 BYOK assistant（頁面底部，720px chat）；兩者文案互相指路（「start with the assistant below」），但狀態、證據、診斷不互通；Assessment 驗證卡又要求教師手動把 assistant 的 JSON 貼回來。
- 傷害：產品核心承諾是「一個成長循環」，介面卻呈現兩個產品；教師做完範例後不知道如何把自己的案例接續下去，轉換斷點正落在最關鍵處。
- 方向：單一 workspace 概念——範例是 workspace 的示範資料狀態，自己的案例是同一 workspace 的真實狀態；AI 以支援層身分嵌入流程各步（診斷、路徑、反思），而非頁面底部的獨立 chat 島。貼 JSON 驗證降為進階／開發者功能，不佔 Assessment 一級位置。

### P0-3 Studio 與 Academy 是「有名字、沒服務」的空殼入口
- 證據：Studio 只有一段文字（`index.html:106-109`）；Academy 16 張學科卡全部連到同一個 `#library`（`index.html:67-91`），點任何學科結果相同；DISC-01/04 連模組都沒有。
- 傷害：八區中兩區點進去沒有對應服務，教師對整個平台的完整度產生懷疑；這正是「vision board 而非可用產品」的反模式。
- 方向：誠實收斂——在 UbD 工具建成前，Studio 應呈現「現在就能做的實踐任務」（彙整微模組 authentic tasks＋範例實驗）而非承諾未建工具；Academy 學科卡須帶學科脈絡進 Library（篩選後清單），無模組學科明示「籌備中＋可先讀的概念節點」，不假裝有課。

### P0-4 無視覺系統：兩套品牌色、四種按鈕、零層級
- 證據：頁面綠 `#14532d/#166534` vs assistant 藍 `#2563eb`＋硬編碼白底（`assistant.css:7-17`）；按鈕有 pill 連結、純文字連結、瀏覽器預設按鈕、runtime 藍色按鈕四種；h1–h6 全瀏覽器預設；卡片全是同一種灰邊框盒。
- 傷害：教師無法從視覺判斷「哪裡可點、哪個是主行動、哪段是任務哪段是閱讀」；專業信任感（本產品賣的是專業成長）被原型外觀抵銷。深色模式預期出現白色 chat 島（待截圖確認）。
- 方向：建立最小 design token 集（色彩、字級、間距、圓角、陰影）並讓 assistant runtime 變數對齊同一 palette；定義主／次／文字按鈕三級；卡片依功能分型（入口卡、任務卡、內容卡）。這是所有後續畫面的前提，應與 P0-1 同期完成。

### P0-5 長頁密度失控、無定位感
- 證據：單欄 960px 塞入 22 靜態 article＋約 11 張 workspace/工具卡＋28 項 Library 清單＋48 個 KG 按鈕＋720px chat；nav 非 sticky；無收合、無進度、無回到頂部。
- 傷害：教師（目標使用者多為時間碎片化的一線教師）無法快速回到上次位置，也無法判斷「我在哪、還剩多少」；行動裝置上尤甚（待截圖確認）。
- 方向：配合 P0-1 分區後，每區有自己的捲動長度與定位（sticky 區內導覽或 breadcrumb）；清單型內容（KG 48 節點、Library）預設收合／分組／搜尋優先，不全量攤開。

---

## P1 — 應修

### P1-1 Library 兩份清單語意混淆，閱讀體驗無目錄
- 證據：先列 14 筆 pending 外部資源（純文字不可讀），再列 14 微模組（`workspace-integration.js:261-290`）；微模組詳情在清單下方整段展開，h4–h6 堆疊，無錨點目錄、無閱讀進度、無「讀完接實踐任務」的下一步按鈕。
- 方向：公開頁只呈現可讀的微模組（外部資源回歸為每課末尾 further reading，pending 狀態是內部語言、不上公開頁）；課程閱讀頁給目錄、預估時間、完成後直達實踐任務。

### P1-2 Pathways 六模式只是連結，模式概念未落地
- 證據：6 張模式卡僅 anchor 跳轉，不記錄選擇、不影響後續內容呈現；路徑生成結果只回一句 status。
- 方向：模式選擇成為 workspace 的狀態（影響下一步建議與呈現順序），路徑要有視圖（節點→課程→實踐的序列與完成狀態），呼應 System 02「可隨時切換、證據與進度保留」。

### P1-3 Knowledge 圖譜是清單不是圖，節點到課程斷鏈
- 證據：48 按鈕清單＋文字詳情；8/48 節點無課程；有課程的節點詳情只寫「Taught in short courses you can open in the Library below」，無直達連結（`knowledge-graph-ui.js` showDetail）。
- 方向：詳情給可點的課程連結與相關節點導航；圖形化視覺可後置（P2），但「概念→課程→實踐」的鏈必須先通，這是知識圖譜存在的理由。

### P1-4 表單與狀態回饋對教師不友善
- 證據：Assessment 三 textarea 無可見 label、placeholder 是 JSON 範例；多處回饋只有頁面遠處的 status 文字（`#workspace-tools` 底部 status），操作與回饋距離遠；steps 進度 pills 不可點、完成狀態與目前狀態區分弱。
- 方向：可見 label＋範例說明；回饋就近呈現（卡片內 inline status）；步驟列呈現完成／目前／未達三態並可回跳已完成步。

### P1-5 中英混排與語言策略未定
- 證據：`lang="en"`＋大量繁中無標記；模式卡中文在前、Academy 學科中文在前英文在後、workspace 全英文、範例挑戰中文——無一致規則；既定決策為 English primary＋繁中 toggle，但頁面現況是混排且無 toggle。
- 方向：定案語言策略並落實（主語言、toggle 行為、專有名詞雙語呈現規則、`lang` 標記），這同時是 a11y 問題。

### P1-6 無障礙基礎缺口
- 證據：無 skip link、無 `:focus-visible`、無 reduced-motion、表單無可見 label（同 P1-4）；WCAG 2.2 AA 完整稽核未做。
- 方向：redesign 模板層一次補齊（focus 樣式、skip link、對比驗證、鍵盤順序），並把 a11y 檢查納入驗收，而非事後補。

### P1-7 品牌與分享面為零
- 證據：無 logo、favicon、meta description、OG tags；hero 無視覺、CTA 無主次。
- 方向：最小品牌件（標誌／字標、favicon、meta/OG）＋hero 主 CTA（範例案例）與次 CTA（自己的案例）視覺分級；理念段保留短版（符合既有公開站原則）。

---

## P2 — 打磨與擴展

- **P2-1 深色模式完整支援**：token 化後（P0-4）順帶完成，含 assistant runtime 變數與 consent 卡；目前硬編碼淺色需全面清除。待截圖確認現況破損程度。
- **P2-2 知識圖譜視覺化**：節點關係圖（可縮放、鍵盤可達的替代清單保留）；在 P1-3 鏈路通了之後才有價值。
- **P2-3 進度與短板視覺化**：維度短板／baseline→revised→transfer 變化目前是純文字敘述；可用不排名的維度圖呈現（嚴守不排名、不給總分）。
- **P2-4 Portfolio 時間軸**：歷程紀錄、版本、成果檔案的視覺組織；配合 CSV／Obsidian 匯出（功能面 planned）。
- **P2-5 微互動與動效**：步驟轉換、卡片展開的過渡；須配合 reduced-motion。現況零動效，不急。
- **P2-6 文件與規格同步**：`product-architecture.json` gap、`docs/reference-implementation-and-architecture.md`、README Limits 已落後實作（核准狀態、部署狀態、bridge 讀取數）；`systems-ui.js` 孤兒檔案應刪除或接上。屬內部衛生，非公開頁問題，但會誤導後續設計決策。
- **P2-7 效能與載入**：`micro-modules.json` 233KB、`knowledge-graph.json` 139KB 全量載入；分區後可 lazy-load。現況可接受，擴展前處理。

---

## 建議的 Phase 2 切入順序（供 parent 決策）

1. IA 重構（P0-1）＋design tokens／元件分型（P0-4）——地基，先於任何單頁美化。
2. 單一 workspace 流程（P0-2）以 Backward Design reference implementation 為範本走通「範例→自己的案例」。
3. Academy/Studio 誠實收斂（P0-3）、Library 清理（P1-1）、Knowledge 鏈路（P1-3）。
4. 語言策略（P1-5）與 a11y 模板（P1-6）隨模板層一次到位。
5. P2 依 pilot 回饋排序；hold-scaling 不變，不因 redesign 量產教材。

## 待驗證清單（截圖／實測，pending parent headless）

- 桌機 1280／手機 390 寬：nav pills 換行、steps pills 纏繞、KG 48 按鈕牆、chat 720px 佔屏、Library 詳情展開後的捲動距離。
- 深色模式：白色 chat 島、卡片邊框、警示色對比。
- 鍵盤走查：focus 可見性、anchor 跳轉後焦點位置、dialog 焦點管理。
- 線上站與本機檔案是否一致（本次僅文字擷取，未比對 JS 注入內容）。
