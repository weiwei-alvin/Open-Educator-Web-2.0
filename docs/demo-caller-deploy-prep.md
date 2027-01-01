# 示範呼叫端（oew-demo-caller）部署準備

狀態（2027-01-01，小卡部署）：**已部署上線 https://oew-demo-caller.pages.dev**。球球經 Composio 部署受阻（Cloudflare 認證格式錯誤）後，小艾老師裁示由小卡部署；小卡以 Cloudflare 連接器建 Pages 專案 `oew-demo-caller`（連同一 GitHub repo、build `npm run build:agent`、destination `dist/demo-caller`、正式三值＋NODE_VERSION=22 環境變數、preview 部署關閉、path filter `agent/*`），觸發 production 部署（id `1626e1ad-06f4-4120-bb70-dd9e8565aac1`）。驗證：首頁 200、config.js 指向主站 invite、agent-manifest 200 且 llm_router 指向正式 Worker；同意流程以同一建置產物本機 headless 走完四題固定問題，同意卡顯示送出全文與資料路徑，同意前外部請求 0（39 請求全為本站；線上瀏覽器因 VM proxy 無法直連，線上同意後邀請走完＋交回摘要尚未蒐集）。
本文件把部署前置、同意卡流程與證據蒐集步驟做齊，核准後照 §4 執行。

## 1. 是什麼

- 純靜態站，原始碼 `agent/caller/`，由 `npm run build:agent`
  （`agent/build.mjs`）產生到 `dist/demo-caller/`（產物不進版控）。
- 代表「老師自己的 AI」示範頁，必須和 OEW 主站不同網域；
  經使用者同意後才邀請 OEW 的 agent 進來（跨站邀請示範）。
- 預定網域：https://oew-demo-caller.pages.dev（尚未公開部署，
  主站英文首頁亦明寫 not publicly deployed yet）。

## 2. 設定（已核對，不需填假值）

| 項目 | 值／位置 | 狀態 |
|---|---|---|
| Wrangler | `agent/caller/wrangler.jsonc`：name `oew-demo-caller`、assets `../../dist/demo-caller` | 已備妥，無金鑰／id 佔位符 |
| 建置環境變數 | `OEW_ORIGIN=https://open-educator-web-2-0.pages.dev`、`CALLER_ORIGIN=https://oew-demo-caller.pages.dev`、`DEFAULT_MODE_URL=https://oew-default-mode.alvinthisis.workers.dev`（見 `docs/opt-01-pages-env.md`） | 2027-01-01 以此三值本機實跑 `build:agent` 成功；產物 `config.js` 指向主站 invite、`agent-manifest.json` 的 llm_router 指向正式 Worker，無 localhost 設定值（vendor runtime 內文提及 localhost 不在此列） |
| CORS headers | `agent/caller/_headers`（manifest／network／links 允許跨源讀取、sandbox-worker CSP） | 已備妥，build 時複製進產物 |
| Worker allowlist | `workers/default-mode/wrangler.jsonc` 的 `ALLOWED_ORIGINS` 已含 `https://oew-demo-caller.pages.dev` | 已在設定內；Worker 重新部署仍需戴良維核准，本次未動 |
| 金鑰 | 無。模型走預設模式 Worker（Workers AI 免費額度、免金鑰） | 不需填任何 secret |

注意：本機不帶環境變數 build 會用 localhost 預設值（本機測試用），
部署建置必須帶上表三個正式值，或在 Cloudflare Pages 專案設定同名變數。

## 3. 同意卡流程（部署後照此驗證）

1. 開示範呼叫端首頁：頁面說明這是 OEW 自製示範、與 OEW 不同網域。
2. 同意前固定問題（票 19）：由頁面照順序問，不是 AI、不連網；
   使用者寫的字只留在這一頁，不送出、不聯絡 OEW
   （`agent/caller/strings.js` disclosure）。
3. 答完後同意卡顯示**要送出的全文**與資料路徑（同意後才第一次
   聯絡 OEW、經預設模式 Worker 送到 Workers AI Llama 3.3）；
   按「同意，邀請一次」才邀請，一段對話只邀請一次。
4. 邀請後 OEW agent 在呼叫端頁面執行；選定假設交回呼叫端 AI，
   用來打開 OEW 頁面（票 20 交回：結構化摘要照原文顯示、
   沒走完可先交回、空白欄位不代填）。
5. 拒絕路徑：不同意則不邀請、不送出（既有本機證據
   `evidence/ticket-19/` 有同意／拒絕的網路紀錄範例）。

## 4. 部署步驟（等戴良維核准後才執行）

1. 確認核准範圍：部署示範呼叫端到 Cloudflare Pages
   （專案名 `oew-demo-caller`）；Worker 若需重新部署另行核准。
2. 以 §2 三個正式環境變數跑 `npm run build:agent`，
   核對產物 `config.js`／manifest 無 localhost。
3. 部署 `dist/demo-caller/`（wrangler pages deploy 或 Pages
   專案連 repo 建置，建置指令帶同名環境變數）。
4. 上線後實測：首頁載入、同意前零請求（§5）、同意卡全文、
   邀請走完＋交回摘要、拒絕路徑。
5. 更新：主站「not publicly deployed yet」文案、
   `docs/submission/OPT-05-checklist-status.md` 公開 URL 列、
   judge-walk 證據勾選、`PROGRESS.md`。

## 5. 證據清單對應（judge-walk 缺項，部署後蒐集）

對應 `evidence/judge-walk/README.md` 未勾三項，蒐集方法先寫好，
不預先勾選、不偽造：

- [ ] 示範呼叫端同意卡截圖：部署後開呼叫端、答完固定問題、
  停在同意卡（全文可見）截圖，英文／中文擇一並註明，裁掉位址列。
- [ ] 同意前網路紀錄零請求：DevTools Network 開啟後重新整理，
  答題至同意卡出現前，確認無送往 OEW 主站／Worker 的請求，
  匯出或截圖紀錄（含日期、瀏覽器）。
- [ ] 同意後一次邀請走完＋交回摘要：按同意走完一輪，
  截圖交回摘要畫面並記錄結果；失敗照實記錄不重拍充數。

## 6. 還缺什麼／等誰

- 戴良維核准部署（本次只準備）。
- 部署後 §5 三項證據蒐集與 §4.5 文件更新。
- 與本項無關的既有缺項不變：check_site P1–P6 重跑、
  <2 分鐘 YouTube 待錄、回饋後端未接線、agent_mcp.available=false。
