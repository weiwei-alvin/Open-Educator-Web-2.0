# Pattern — AI Learning Support（支援層，無獨立目的地頁）

- 定位：橫跨八區的支援層，不是第九區、不是目的地（IA §3）。Primary task：**在目前這一步取得幫忙，且產出由教師確認才生效**。
- 入口：頁首常駐「AI 支援」按鈕（全站）、各步/各頁脈絡面板按鈕。出口：產出回填目前步（待確認）、關閉回原脈絡。
- 依據：audit P0-2（chat 島拆解）、P0-4（assistant 雙品牌色/深色白島）、`product-architecture.json` 七角色與 guardrails、F9。

## 兩種呈現面

| 面 | 何時用 | 形式 |
|---|---|---|
| 脈絡面板 Contextual panel | 在 workspace 步驟、課程頁、任務頁內求助 | 步內展開區或右側欄；角色已依脈絡選好，帶目前步證據/維度 |
| 全站 Drawer | 頁首按鈕、一般問題、設定（BYOK） | 桌機右側 drawer（約 400px）、行動全屏；頂部顯示目前脈絡標籤（「你在：Pathways · 診斷步」） |

兩面共用同一對話狀態與設定；從面板開 drawer 不遺失對話。Chat 不再固定 720px 高、不再是頁尾區塊。

## Wireframe — Drawer（桌機右側）

```
                              ┌────────────────────────────┐
   （原頁面內容，仍可見）      │ AI 學習支援        [✕ 關閉] │
                              │ 脈絡：Pathways · 診斷步     │
                              │ 角色：Challenge Diagnoser ▾ │
                              ├────────────────────────────┤
                              │ 對話區（訊息、產出草稿）    │
                              │ 產出若可回填：              │
                              │ [把這組假設帶回診斷步確認]  │
                              ├────────────────────────────┤
                              │ [輸入…            ] [送出]  │
                              │ 設定：BYOK key（本次瀏覽）  │
                              │ 模型：〈目前模型〉 [更換]   │
                              │ 不用 AI 也能完成這一步 →    │
                              └────────────────────────────┘
```

## 七角色 × 脈絡對照（公開呈現 vs 現況）

| 角色 | 出現脈絡 | 現況（內部） | 公開呈現 |
|---|---|---|---|
| AI Tutor | 課程閱讀頁 | partial（4 agents 兼任） | 角色名可見，說明一句 |
| AI Learning Coach | Pathways 路徑/反思步 | partial | 同上 |
| AI Teaching Coach | Studio 任務頁 | partial | 同上 |
| AI Assessor | Assessment（初步評估） | partial | 明示初步、不認定能力 |
| AI Researcher | Library/Knowledge | partial | 同上 |
| AI Knowledge Assistant | Knowledge 節點頁 | partial | 同上 |
| AI Practice Partner | （案例模擬） | planned | **不呈現**，建成前不放角色選項 |

角色切換在 drawer 內可選；脈絡面板預選正確角色，教師不需先懂角色分類才能求助。現有 4 agents（growth_companion／challenge_diagnoser／learning_path_designer／reflection_partner）對外以角色語言呈現，agent 名稱是內部語言不上公開頁。

## Guardrails 的介面落實

- **教師確認才生效**：AI 產出回填一律以「待確認」態進入該步（假設卡、路徑草稿、反思草稿），AI 不直接寫入狀態或 Portfolio。
- **診斷可推翻**：假設呈現含理由與證據引用，拒絕與確認同級（見 pathways pattern）。
- **不排名/不認證**：Assessor 產出不含分數等級；面板固定一句「AI 評估為初步參考」。
- **BYOK 與隱私**：首次開啟說明 key 只存本次瀏覽（session-only）、不進匯出與 peer 請求、可換 provider/model；設定區可清除 key。自由文字去識別化提醒在送出證據類內容時就近出現。
- **降低依賴**：每個面板固定「不用 AI 也能完成這一步」出口，連到該步非 AI 路徑；核心課程無 AI 可走完（F9 全域規則）。

## States

| 狀態 | 呈現 |
|---|---|
| 未設定 key | 說明 BYOK＋輸入欄（可見 label、遮罩）＋「先不用 AI」出口；不阻擋瀏覽 |
| 連線中 | 就近載入態＋取消；原頁面仍可操作（drawer 非模態阻擋，行動全屏時除外） |
| Provider 錯誤/key 無效/逾時 | 面板內錯誤＋下一步（檢查 key/換模型/改非 AI 路徑）；草稿與對話不遺失。真實 provider 行為未驗證，文案不承諾特定 provider |
| 產出可回填 | 回填按鈕明示去向（「帶回診斷步確認」），回填後焦點移至該步待確認區 |
| 無脈絡開啟（首頁等） | 角色預設 Learning Coach，脈絡標籤「一般諮詢」；產出不回填任何步 |

## 誠實狀態

| 元素 | 狀態 | 備註 |
|---|---|---|
| BYOK chat、4 agents、save 確認、隱私提示、載入 fallback | implemented（頁尾 chat 島形式） | 遷移為 drawer＋脈絡面板；token 對齊全站（P0-4） |
| 脈絡面板（各步嵌入、帶證據） | planned | P0-2 修復核心 |
| 七角色逐角色流程 | partial（4 agents 兼任） | 以角色語言呈現；Practice Partner 不呈現 |
| 真實 BYOK provider 行為 | 未驗證 | 錯誤文案保守；驗證為後續工作，不在介面承諾 |

## Responsive / A11y

- Drawer：Esc 關閉、焦點回還觸發按鈕；桌機非模態（可對照原頁），行動全屏模態＋焦點陷阱。
- 對話訊息 live region 宣告新回覆；輸入欄可見 label（或 aria-label＋可見提示）；與全站同一 token，深色模式無白島（P0-4/P2-1）。

## Acceptance checks

- [ ] 任一區任一步 ≤1 次點擊開啟 AI 支援，且脈絡標籤正確顯示目前位置
- [ ] AI 產出永遠經教師確認才成為狀態；無 AI 路徑在每步可見可達
- [ ] Key 不出現在匯出檔、peer payload、URL；清除 key 後面板回未設定態
- [ ] 深色模式下 drawer/面板與全站同一 palette，無硬編碼淺色區塊
