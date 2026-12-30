# OEW Phase 3 — Sitemap

- 日期：2026-12-11（Asia/Taipei）｜狀態：設計規格，未實作
- 依據：`information-architecture.md`（三組導覽、深度上限 3、實體的家）
- URL 為**語意契約**：路徑命名先定，實作形式（多頁靜態檔／單頁路由／hash fallback）由 Phase 4 決定；若採 hash 路由，路徑段落不變（`#/academy/...`）。

## 1. 完整地圖

```
 /                                    首頁（patterns/homepage.md）
 │
 ├─ EXPLORE 探索
 │   ├─ /academy/                     Academy 區首頁：5 領域 × 21 學科地圖
 │   │   └─ /academy/{discipline}/    學科頁 ×21（有課／籌備中／待審）
 │   ├─ /knowledge/                   Knowledge 區首頁：搜尋／篩選／節點清單
 │   │   └─ /knowledge/{node}/        節點詳情 ×63（定義、關係、直達課程）
 │   └─ /library/                     Library 區首頁：可讀課程清單（學科分組＋篩選）
 │       └─ /library/{course}/        課程閱讀頁 ×15（14 微模組＋Backward Design pilot）
 │
 ├─ DEVELOP 發展
 │   ├─ /pathways/                    Pathways 區首頁＝成長循環 workspace 入口
 │   │   ├─ /pathways/example/        範例案例 workspace（示範資料狀態）
 │   │   └─ /pathways/mine/           自己的案例 workspace（真實資料狀態）
 │   │       （步驟為頁內狀態：evidence→diagnosis→path→learn→practice→reflect→progress；
 │   │         可深連結 /pathways/mine/#step=diagnosis，步驟非獨立頁面）
 │   ├─ /studio/                      Studio 區首頁：現在能做的實踐任務＋工具籌備說明
 │   │   └─ /studio/{task}/           實踐任務頁（彙整自微模組 authentic tasks＋範例實驗）
 │   └─ /assessment/                  Assessment 區首頁：短板／進步維度視圖
 │       └─ /assessment/advanced/     進階：診斷 JSON 驗證（開發者接縫，降級至此）
 │
 ├─ CONNECT & REFLECT 連結與反思
 │   ├─ /community/                   Community 區首頁：另一觀點 preview＋真人社群籌備說明
 │   └─ /portfolio/                   Portfolio 區首頁：我的紀錄、匯出、刪除
 │       └─ /portfolio/{record}/      單筆紀錄詳情（成長循環／任務成果／反思）
 │
 ├─ AI 學習支援（支援層，無獨立目的地頁）
 │   └─ 全站 drawer／脈絡面板（頁首入口＋各步嵌入）；設定（BYOK key、模型）
 │      為 drawer 內分頁，不佔 sitemap 層級。深連結僅 /#ai-support 開啟 drawer。
 │
 └─ /about/                           理念短頁（mission、好教師定義、開放原則、無排名）
                                      ——自首頁理念段獨立，footer 連結，不進主導覽
```

## 2. 頁面清單（模板歸屬）

| URL | 頁面 | Pattern | 資料來源 | 狀態 |
|---|---|---|---|---|
| `/` | 首頁 | homepage | 進行中循環（本機）、範例入口、八區入口 | 目標新版（現為長捲動單頁） |
| `/academy/` | 學科地圖 | academy | `core-disciplines.json`（21） | partial：總覽已實作，獨立頁未建 |
| `/academy/{discipline}/` | 學科頁 | academy | 學科＋對應課程/節點 | planned（DISC-01/04 無模組，籌備態） |
| `/knowledge/` | 節點索引 | knowledge | `knowledge-graph.json`（63/57） | partial：搜尋/篩選已實作 |
| `/knowledge/{node}/` | 節點詳情 | knowledge | 節點＋typed relations＋課程連結 | partial：詳情已實作，課程直達未建（P1-3） |
| `/library/` | 課程清單 | library | `micro-modules.json`（14，approved）＋pilot | partial：閱讀已實作，清單清理未建（P1-1） |
| `/library/{course}/` | 課程閱讀 | library | 微模組全文 | partial：全文已實作，目錄/出口未建 |
| `/pathways/` | workspace 入口 | pathways | 本機循環狀態 | partial：模式卡已實作，狀態未建（P1-2） |
| `/pathways/example/` | 範例 workspace | pathways | `demo-growth-cycle.json` | implemented（功能）；遷移位置 |
| `/pathways/mine/` | 自己的 workspace | pathways | `persistence.js` 本機保存 | partial：循環可走，路徑視圖未建 |
| `/studio/` | 實踐任務彙整 | studio | 微模組 tasks＋範例實驗 | planned（現僅文案，P0-3） |
| `/studio/{task}/` | 任務頁 | studio | 任務定義＋回寫證據 | planned |
| `/assessment/` | 短板／進步 | assessment | 循環證據、D01–D15 | partial：維度視圖已實作 |
| `/assessment/advanced/` | JSON 驗證 | assessment | `diagnosis-validation.js` | implemented（功能）；降級位置 |
| `/community/` | 另一觀點 | community | peer consent 流程 | partial（preview，本機模擬） |
| `/portfolio/` | 我的紀錄 | portfolio | `persistence.js` | partial：保存/匯出/刪除已實作 |
| `/portfolio/{record}/` | 紀錄詳情 | portfolio | 單筆紀錄 | planned |
| `/about/` | 理念 | homepage（簡版） | 既有理念段 | implemented（內容）；獨立頁未建 |

## 3. 命名與 slug 規則

- 區 slug 用英文小寫單字（`academy`…`community`），與 `product-architecture.json` area id 一致，不另造名。
- 詳情 slug 用既有資料 id 的小寫形式（學科 `disc-01`、節點 `kn-transfer`、課程 `mod-c01`），不以標題造 slug——標題會改、id 不會；頁面標題顯示雙語名稱，URL 只承載 id。
- 步驟、篩選、搜尋是 query/hash 狀態，不是頁面：`/knowledge/?discipline=disc-05`、`/library/?discipline=disc-05`（Academy 帶脈絡跳轉用）、`/pathways/mine/#step=practice`。分享連結須還原該狀態。
- 語言不進 URL（toggle 為偏好狀態，存本機）；若 Phase 4 決定全站雙語內容，再評估 `/zh/` 前綴——本規格不預設。

## 4. 現況遷移對照（單頁 anchor → 目標 URL）

現況證據見 baseline §2.1。遷移時舊 anchor 應 redirect／對應到新位置，避免已分享連結失效：

| 現況位置 | 目標 | 備註 |
|---|---|---|
| `#pathways`（模式卡） | `/pathways/` | 模式成為 workspace 狀態，非連結（P1-2） |
| `#example-case`（巢狀於 Pathways） | `/pathways/example/` | 脫離容器角色（P0-1） |
| Portfolio 注入卡（`#workspace-tools` 內） | `/portfolio/` | 自範例中移出，回復「我的資料」信任 |
| Library 注入卡 | `/library/`＋`/library/{course}/` | 外部 pending 清單不上公開頁（P1-1） |
| Assessment 注入卡（貼 JSON） | `/assessment/advanced/` | 降為進階（P0-2） |
| Community 注入卡 | `/community/` | consent 流程不變 |
| `#academy`（16 卡全連 `#library`） | `/academy/`＋學科頁 | 帶學科脈絡跳轉（P0-3） |
| `#knowledge` | `/knowledge/`＋節點詳情 | 加課程直達（P1-3） |
| `#studio`（一段文案） | `/studio/` | 誠實收斂：任務彙整＋籌備說明（P0-3） |
| AI assistant（頁尾 chat 島） | 全站 drawer＋脈絡面板 | 不再是目的地（P0-2） |
| Why this exists 理念段 | `/about/`＋首頁短版 | 符合公開站原則 |

## 5. 不在地圖上的東西（刻意排除）

- **三組首頁**（/explore/ 等）：組是導覽輔助，做成頁面即多一層空殼。
- **AI 目的地頁**（/assistant/）：支援層不做目的地；設定在 drawer 內。
- **能力框架獨立頁**：D01–D15 的家是 Assessment 維度視圖；框架說明併入 `/assessment/` 上段與 `/about/`，不另開「框架展示牆」。
- **外部資源總表頁**：未核准資源不上公開頁；已核准者只作課程末尾 further reading（P1-1）。
- **帳號／登入頁**：不強迫註冊；無帳號系統即無此頁。
- **搜尋結果頁**：站內搜尋若做，為 Knowledge/Library 頁內篩選，不另開全域搜尋頁（Phase 4 再議）。
