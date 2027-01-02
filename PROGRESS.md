# PROGRESS.md — Open Educator Web 2.0 進度
最後更新：2027-01-02（小卡：OPT-01／04／06／07 驗收）
## 2027-01-02 小卡：OPT-01 首頁入口＋OPT-04 check_alignment＋OPT-06 BYOK＋OPT-07 驗收（戴良維裁示剩下小卡自己完成、不再派工）

- **OPT-07 驗收**：fresh 同步 main `72090bc` 後本機重跑 `npm test` 352/352 PASS（獨立重跑，非建置者自報）；線上 manifest 已含正式五項。線上真呼叫（真瀏覽器模型選用工具）仍未驗。
- **OPT-01 首頁入口**：首頁「我的課堂卡住了」直接掛微課程對話（`BottleneckForm` 改掛 `MicroCourseChat`），公開 agent network 在首頁內跑；輸入框與送出鈕帶 `data-agent-check="input"/"send"`，送出即同意、揭露文案在輸入框上方明示（中英同步），第一句在首頁內送模型不跳頁。選定假設存紀錄並給續走連結；固定規則降級時文字留裝置、給微課程連結。首頁加 agent-manifest 與 chat.css 連結。
- **OPT-04 check_alignment**：包工作表 checkSheet 規則成能力 `check_alignment`，輸入 `{goal, evidence_task, lang}`（可加 activities／attempt／accuracy／parallel_task／scaffold），回提醒清單與觸發文字，不打分數；site-actions read action 註冊、manifest `agentTools` 宣告、hocon 成長夥伴 `website_check_alignment` 工具；README 中英加「Call OEW」章（同意／拒絕＝0 外呼／逾時降級），只宣稱已宣告＋自測，跨站真呼叫未驗。
- **OPT-06 BYOK**：對話畫面加選填金鑰設定（provider 網址、模型、金鑰）；金鑰只存 sessionStorage、只直連老師填的 provider，永不送本站伺服器或預設 Worker（驗證擋本站與 Worker 網域、非 https、帶帳密網址）；清除即回本站額度。manifest `byok_router` 改直連端點、`direct_byok: true`；SPEC §10.1 同步（同源 proxy 構想作廢，AGENTS 金鑰邊界優先）。未驗證：真金鑰真 provider 線上呼叫。
- **驗證（本機）**：新增測試 check_alignment 行為、BYOK 驗證與儲存、首頁入口標記與文案；`npm test` 360/360 PASS、改動檔 eslint 0 errors（1 既有型警告）、`next typegen` 後 tsc 0 errors、`build:agent` 通過（manifest 含 check_alignment）、`build:cloudflare` 成功，建置產物首頁含 manifest／chat.css 連結。未驗證：部署後線上首頁真瀏覽器送出、官方 check_site 重跑、真手機、BYOK 真呼叫、check_alignment 跨站真呼叫。
## 2027-01-02 霸丸：OPT-07 成果分析 analyze_outcomes（小卡正式名單，Dave 同意處理 repo）

- **做了什麼**：成果分析（`analyze_outcomes`）——彙整成果證據清單、計數與單一來源／無數字提醒並排呈現，不下因果結論、不排名，中英同步；確定性規則實作於 `agent/oew/capabilities.js`，經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_analyze_outcomes` 宣告；文件 `docs/opt-07-agent-capabilities.md` 同步為已建九項。`reflection_guide` 不在正式名單、留著不動。
- **原則**：只宣告做得出來的、未建不宣告；唯一保留的對外呼叫仍是 Open Docent `suggest_exhibition`，不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：`agent/tests/capabilities.test.mjs` 11 項，`npm test` 352/352 PASS，`build:agent` 通過（manifest agentTools 十項）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 霸丸：OPT-07 對話預演 rehearse_conversation（小卡正式名單，Dave 同意處理 repo）

- **做了什麼**：對話預演（`rehearse_conversation`）——依對話對象與重點給開場／追問／收尾固定句框，缺項與重點太多逐項提醒，不代寫整段對話、不收識別資訊，中英同步；確定性規則實作於 `agent/oew/capabilities.js`，經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_rehearse_conversation` 宣告；文件 `docs/opt-07-agent-capabilities.md` 同步為已建八項。`reflection_guide` 不在正式名單、留著不動。
- **原則**：只宣告做得出來的、未建不宣告；唯一保留的對外呼叫仍是 Open Docent `suggest_exhibition`，不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：`agent/tests/capabilities.test.mjs` 10 項，`npm test` 351/351 PASS，`build:agent` 通過（manifest agentTools 九項）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 霸丸：OPT-07 路徑規劃 plan_path（小卡正式名單，Dave 同意處理 repo）

- **做了什麼**：路徑規劃（`plan_path`）——依起點、目標與可用時間排固定三階段路徑與每階段證據點，缺項逐項提醒，不保證成效，中英同步；確定性規則實作於 `agent/oew/capabilities.js`，經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_plan_path` 宣告；文件 `docs/opt-07-agent-capabilities.md` 同步為已建七項。`reflection_guide` 不在正式名單、留著不動。
- **原則**：只宣告做得出來的、未建不宣告；唯一保留的對外呼叫仍是 Open Docent `suggest_exhibition`，不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：`agent/tests/capabilities.test.mjs` 9 項，`npm test` 350/350 PASS，`build:agent` 通過（manifest agentTools 八項）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 霸丸：OPT-07 情境練習 scenario_practice（小卡正式名單，Dave 同意處理 repo）

- **做了什麼**：情境練習（`scenario_practice`）——依情境、角色與目標句型組示範→輪替→獨立固定流程與觀察點，缺項逐項提醒，不判定學生表現，中英同步；確定性規則實作於 `agent/oew/capabilities.js`，經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_scenario_practice` 宣告；文件 `docs/opt-07-agent-capabilities.md` 同步為已建六項。`reflection_guide` 不在正式名單、留著不動。
- **原則**：只宣告做得出來的、未建不宣告；唯一保留的對外呼叫仍是 Open Docent `suggest_exhibition`，不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：`agent/tests/capabilities.test.mjs` 8 項，`npm test` 349/349 PASS，`build:agent` 通過（manifest agentTools 七項）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 霸丸：OPT-07 內容調整 adapt_content（小卡正式名單，Dave 同意處理 repo）

- **做了什麼**：內容調整（`adapt_content`）——依原文與目標讀者給改寫檢查清單與缺漏提醒（缺讀者、長句、術語未解釋），只用原文、不生成改寫稿冒充完成，中英同步；確定性規則實作於 `agent/oew/capabilities.js`，經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_adapt_content` 宣告；文件 `docs/opt-07-agent-capabilities.md` 同步為已建五項。`reflection_guide` 不在正式名單、留著不動。
- **原則**：只宣告做得出來的、未建不宣告；唯一保留的對外呼叫仍是 Open Docent `suggest_exhibition`，不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：`agent/tests/capabilities.test.mjs` 7 項，`npm test` 348/348 PASS，`build:agent` 通過（manifest agentTools 六項）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 霸丸：OPT-07 第四項反思引導（小卡改派，Hungarian 卡料先放）

- **挑哪項**：其餘能力中挑反思引導（`reflection_guide`）——把課前預測、課堂觀察與證據並排，回缺漏提醒（缺預測／觀察／證據逐項）與三個固定對照問題，中英同步；不判定成敗、不歸因，結論由老師依證據判斷。確定性規則實作於 `agent/oew/capabilities.js`，經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_reflection_guide` 宣告；文件 `docs/opt-07-agent-capabilities.md` 同步為已建四項。
- **原則**：只宣告做得出來的、未建不宣告；唯一保留的對外呼叫仍是 Open Docent `suggest_exhibition`，本批不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：`agent/tests/capabilities.test.mjs` 6 項（含反思缺漏、英文無中文、宣告一致），`npm test` 347/347 PASS，`build:agent` 通過（5 個 website toolbox，manifest agentTools 五項）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 小卡：OPT-02 根網址依語言＋英文直達入口（小艾老師同意放行並 push）

- **根網址**：`/` 不再硬導 `/zh`。Cloudflare 新增 Pages Function `functions/index.js` 依 Accept-Language 302 到 `/en/` 或 `/zh/`（q 值排序、其他語言與無標頭回中文、`Vary: Accept-Language`、不快取），共用解析 `lib/root-locale.js`；`_redirects` 移除根網址規則。Vercel 備援 `next.config.ts` 以 accept-language header 條件鏡像（英文開頭→`/en`，其餘→`/zh`）。
- **直達入口**：首頁 hero 加直達微課程按鈕，英文「Check my assessment」、中文「直接開始：檢查我的評量」（中英同步）；未動芋圓 OPT-01 輸入框元件。
- **驗證（本機）**：新增 `tests/opt02-root-locale.test.ts` 3 項，`npm test` 346/346 PASS、改動檔 eslint 0 errors、`next typegen` 後 tsc 0 errors；Function 本機實跑 en→/en/、zh→/zh/、fr→/zh/。未驗證：部署後線上根網址與首頁、真瀏覽器語言導向。
## 2027-01-02 霸丸：OPT-07 代理抽象化優先三項（小卡派工）

- **做了什麼**：評量品質審查（`assessment_quality_review`）、素材轉任務（`material_to_task`）、作答診斷（`answer_diagnosis`）三項抽象能力，確定性規則實作於 `agent/oew/capabilities.js`（中英同步、誠實標示限制、不打分數、不替學生下結論、素材只用原文），經 site-actions 註冊、manifest `agentTools` 與 hocon 成長夥伴 `website_*` 工具宣告；文件 `docs/opt-07-agent-capabilities.md`。
- **原則**：只宣告做得出來的、未建不宣告（其餘名冊維持規劃中）；唯一保留的對外呼叫是 Open Docent `suggest_exhibition`，本批不新增對外呼叫、未假裝已接（`allowed_peers` 仍空）；避開芋圓 OPT-01 首頁檔案，內容檔未動、part 登記不變。
- **驗證（本機）**：新增 `agent/tests/capabilities.test.mjs` 5 項，`npm test` 343/343 PASS，`build:agent` 通過（4 個 website toolbox）。未驗證：部署後線上實際呼叫、真模型是否正確選用工具。
## 2027-01-02 霸丸：微課程同意文案與行為對齊（小卡派工）

- **問題**：微課程頁上方提示文案寫「送出前會先讓您看過完整內容，由您決定要不要交給 AI」／"Before anything is sent you see the full text…"，暗示有獨立全文確認步驟；實際行為是輸入框上方揭露（送出即送給 AI、經 Worker 到 Workers AI Llama 3.3）＋「不送給 AI，改用固定選項」，按送出即送模型，沒有獨立確認步驟。
- **修法**：中英提示文案改述實際行為（揭露位置、按送出即送、固定選項只留在裝置），同意流程本身未改弱；新增回歸測試鎖定文案不再承諾全文確認步驟、中英同步。
- **驗證（本機）**：`npm test` 338/338 PASS。未驗證：部署後線上頁面。
## 2027-01-02 小卡：驗收三邊＋投稿包同步（小艾老師裁示照推薦全派）

- **驗收**：遠端 main head `361ed797`（霸丸 cherry-pick）確認，序為 `86b6c49` 球球文件證據→`06ca7f0` 小卡 OPT-03 UI→`361ed797` 霸丸 cherry-pick，無覆蓋。OPT-03 內容本機重跑 `npm test` 334/334 PASS（06ca 內容；cherry-pick 程式未在本機重跑完整 suite，霸丸自陳相關測試 8/8、完整 suite 未跑，照實標示待補跑）。文件證據核對：judge-walk 11 張截圖＋同意卡／摘要 PDF 4 份＋線上驗證紀錄皆在 repo。
- **投稿包同步**：OPT-05 清單與 submission-copy-en 更新過期狀態——Worker 已部署（英文煙霧測試無中文）、OPT-03 UI 與 cherry-pick 入 main 狀態、完整 suite／線上重走／真模型英文未驗照實標；YouTube、check_site P1–P6、agent_mcp.available=false、文案確認仍待。Beyond 截圖三張已拍（小卡工作區，本機建置產物，誠實標示非線上實拍）。
- **未驗證**：cherry-pick 完整 suite、部署後線上英文微課程、真手機、官方 check_site PASS。
## 2027-01-02 霸丸：cherry-pick PR #6 微課程英文模式修復（小卡派工，Dave 核准）

- **做了什麼**：PR #6（head `6418f5e`，舊 base 無共同祖先，不直接合併）10 檔變更重放到現行 main：hocon 語言硬規則（英文全英文回覆、只用 /en/ 網址、委派英文開頭）、build.mjs 模組表中英並列、chat.js 選定假設後收起失效表單／不顯示載入文字／焦點保留、evidence-first 新增 `evidenceMessage()`、中英 `fixed` 文案、新增 chat-language e2e 與 `test:language`。
- **衝突處理**：現行 main 已有 OPT-01 第一句直送模型與語言指令，PR 的證據追問攔截 hunk 已過時未套；e2e 與 evidence-first 測試斷言改配合現行流程（第一句直送、fixed 標示在 interview）。hocon 與 chat.js runTurn 手動整合 quiet/settling，保留 directiveSent。
- **驗證（本機）**：`node --test tests/evidence-first.test.ts` 8/8 PASS；改動 JS/MJS 語法檢查通過。未驗證：chat-language e2e 未實跑（需 build:agent＋Chrome＋playwright-core）、真模型英文回覆、完整 test suite、部署後線上頁面。
- **下一步**：部署後英文頁實測真模型；獨立驗收。
## 2027-01-02 小卡：Worker 部署＋OPT-03 UI（小艾老師核准部署；OPT-03 由芋圓轉小卡）

- **Worker 部署**：`oew-default-mode` 已部署 main `4aa0313` 的 `detectLanguage` 修正（Cloudflare 連接器上傳 7 模組，綁定照現行、secret 以 keep_bindings 保留未動、其他設定未改）。煙霧測試：`/default/status` 帶正式 Origin 回 200 `{"mode":"agent"}`；session token 簽發正常（secret 有保留）；英文診斷請求線上回 agent 假設且無中文；英文固定規則本機驗證無中文。未驗證：線上同意流程中英重走、真手機。
- **OPT-03 UI**：對齊檢查每項提醒（topic-changed 除外）新增建議寫法與「套用到」按鈕——建議遷移任務（evidence／parallel）、作答率／正確率標準（attempt／accuracy，含數字）、活動追加產出任務、提示退場、成果改寫；固定模板帶入老師已寫的主題，不是 AI，按下套用才填入且可再改（活動為追加不覆蓋）。新增 `lib/portfolio/check-suggestions.ts`，Worksheet 檢查清單顯示建議＋套用（鎖定時不顯示套用），中英訊息同步、檢查說明改為按下套用才填。微課程 Route 工作表連結深連結 `unit-3#field-evidence_task`，預填（fromDifficulty）照舊解析進工作表；agent 路徑預填維持空（假設不是任務，不預填證據欄，既有規則不變）。
- **驗證（本機）**：新增 `tests/opt03-check-suggestions.test.ts` 9 項（套用後該提醒消失、中英、追加不覆蓋、topic-changed 無建議、深連結錨點、預填解析），`npm test` 334/334、lint 0 errors（6 既有 warnings）、check:content 與 build:agent 通過；tsc 改動檔無錯誤（PageProps 為新 worktree 未 typegen 的既有環境問題）；build:cloudflare 因 node_modules symlink 與 Turbopack 不合失敗，非本次改動。未驗證：真瀏覽器／手機套用流程、部署後線上頁面、深連結捲動位置。
## 2027-01-02 球球：過期文件狀態同步＋同意卡／摘要證據入 repo（小卡派工）

- **線上驗證事實**：示範呼叫端 2027-01-02 真瀏覽器線上中英各走完一次（同意卡、邀請、選假設、交回摘要、打開 OEW 微課程頁）。發現兩問題：中文格式失敗外露原始 JSON、英文流程 AI 回中文——小卡已修推 main（`4aa0313`），Worker 部署待核准、修復後線上重走未驗，文件照實記載不宣稱線上已消失。同意前零請求只有本機量測、線上未驗；真手機未驗。
- **同步**：`submission-copy-en.md` 誠實狀態與待定事項、`README.en.md`、`evidence/judge-walk/README.md`（邀請摘要勾選並註明兩問題）、OPT-05 清單、本檔。兩場截止分清寫入 submission-copy 與 OPT-05 清單：Beyond 2027-01-04 06:00 台北、OPT-05（Open Agentic Web）2027-01-12 台北，不同場。
- **證據入 repo**：`evidence/judge-walk/demo-caller-online-verification-20270102.md`（中英步驟、摘要要點、兩問題原文要點、未驗證項）＋線上頁面 PDF 4 份（`07-demo-caller-consent-{zh,en}-online-20270102.pdf`、`08-demo-caller-summary-{zh,en}-online-20270102.pdf`，來源為同次真瀏覽器線上輸出）。2027-01-01 同意卡截圖仍存小卡工作區未入 repo，文件已註明。
- **核對**：開工 pull 最新 main `4aa0313`，內容檔未動、part 登記不變，未覆蓋他人。
## 2027-01-02 小卡：示範呼叫端兩問題修復（球球線上驗證發現，小艾老師裁示小卡修）

- **問題 1**：中文 AI 假設格式驗證失敗時頁面外露原始 JSON。根源：`chat.js` settle 無條件顯示回覆，schema_invalid 時回覆夾帶原始假設 JSON。修法：`looksLikeRawHypotheses` 攔截，格式失敗或夾帶 JSON 一律不顯示原始內容，乾淨降級固定規則並明說；hocon 明令不得把原始 JSON 貼給老師。
- **問題 2**：英文 UI 但 AI 假設／回覆／摘要全中文。根源：送出全文沒帶語言指令、Worker 固定規則語言只看最後一句（診斷員 request 多為中文）。修法：呼叫端 compose 全文首行加語言指令（同意卡看得到）、主站微課程第一句帶語言指令（只送模型）、hocon 要求英文流程全英文且轉達時寫明語言、Worker `detectLanguage` 明確指令優先。英文摘要訊息中文殘留一併清掉。
- **驗證（本機）**：新增回歸測試（原始 JSON 攔截、語言偵測、英文固定規則無中文），`npm test` 325/325、lint 0 errors（6 既有 warnings）、build:agent 成功。未驗證：線上同意流程重走、真手機。**Worker handler 有改，需部署才生效（待核准，未部署）；呼叫端與主站隨 Pages 自動部署。**

## 2027-01-02 小卡：頁首 logo 改橫排（小艾老師裁示）

- **問題**：品牌名 Open／Educator／Web 直排三行撐高導覽列（品牌欄被導覽擠窄而換行）。
- **修法**：`SiteHeader.module.css` 品牌改圖示＋「Open Educator Web」單行橫排（nowrap、不縮欄），桌面 grid 改品牌 auto＋導覽靠右單行不換行，窄桌面（62–75rem）縮字級與間距；手機品牌、Backup、語言、漢堡同列。圖示與配色不動，頁尾無品牌直排。
- **驗證（本機）**：`npm test` 323/323、lint 0 errors（6 既有 warnings）、build:cloudflare 成功；headless 1280 與 390（手機模擬）截圖頁首皆單行、高 61px、無水平溢出，中英同。未驗證：部署後線上頁面、真手機。


## 2027-01-02 小卡：英文「已開課」Open courses 改 Available courses（小艾老師裁示）

- **問題**：Open courses 易誤解為免費開放課程（MOOC）。
- **修法**：學院篩選／結果標籤、學院 intro／hint／目錄 summary／plannedNote、狀態標籤（Available — see syllabus、Partially available）、大綱 Available now／模組 available 全改；Open Educator Web、Open Agentic Web、openAccess 等真正 open 用法不動，中文「已開課」不動。
- **驗證（本機）**：`npm test` 全綠、lint 0 errors（見 commit）。未驗證：部署後線上頁面。

## 2027-01-02 小卡：英文學院頁 Learning paths 中文未翻譯修復

- **問題**：小艾老師截圖指出 `/en/academy/` Learning paths 5 條路徑標題與步驟全中文；連帶 Planned courses 課名、模組名在英文頁也是中文（原以 mandarinNote 誠實標示待翻譯）。
- **修法**：`content/catalog.json` 路徑 5 條、模組 63 個、課程 126 門全補 `titleEn`（自然英文、教師語氣）；學院頁英文取 titleEn、路徑步驟依 courseIds 組英文課名，中文頁不動；搜尋 keywords 保留雙語。移除 mandarinNote 文案與顯示。`validateCatalog` 新增英文標題存在且無 CJK 檢查。
- **驗證（本機）**：新增回歸測試（英文路徑／模組／126 課名無 CJK、頁面取 catalogTitle），`npm test` 323/323、lint 0 errors（6 既有 warnings）、next typegen 後 tsc 0 errors。未驗證：部署後線上英文頁真瀏覽器走查。
## 2027-01-02 小卡：region 同名修復（戴良維核准修並 push main）

- **問題**：霸丸線上抽查發現少數 aria region 同名重複、情境命名順序不一。逐節模擬中英名稱確認 104 組重複：goal／note 文字與標題等於節名的知識卡，region 名都只剩節名；情境／示範拆解標籤在標題後、任務版本切換在標題前，順序不一。
- **修法**：新增 `lib/course/region-names.ts`（`regionName`／`regionKey`／`blockContext`），命名順序統一「節情境｜保留標籤｜標題」；序號分組改依最終 region 名（不分型別），同名兄弟區塊 context 加（n／m）。延伸閱讀摺疊 context 改用該區塊 region 名；method-card／deep-read 內層 region 與「怎麼做」／適合摺疊補節 context；glossary 名稱去重。保留標籤不變（情境／示範拆解、任務版本切換、想深讀看這篇），課程內容文字與 P1 微課程流程未動。
- **驗證（本機）**：新增回歸測試逐節模擬全部課程中英 region／group／摺疊名稱唯一，`npm test` 322/322、lint 0 errors（6 既有 warnings）、next typegen 後 tsc 0 errors。未驗證：螢幕閱讀器實測、真瀏覽器／手機、部署後線上頁面。
## 2027-01-02 球球：judge-walk 清單同步（小卡派工）

- **同步**：`evidence/judge-walk/README.md` 與 OPT-05 清單對齊——示範呼叫端同意卡截圖、同意前零請求紀錄兩項勾選，註明來源（部署 commit `6480489`、同一建置產物本機 headless 390×844 拍攝／量測、同意前外部請求 0，截圖存小卡工作區未入 repo）；邀請走完＋交回摘要保持未勾（線上瀏覽器邀請未走完）。另修正 README 誠實標示過期 manifest localhost 說法。
## 2027-01-02 芋圓：OPT-01 P1 第一句直接送模型（Zheng 核准修並推 main）

- **背景**：Zheng 本機實跑官方 check_site 中英文，皆 FAIL 且唯一 FAIL 為 P1 page.runs（送訊息後 15 秒內無模型請求），其餘 22 項 PASS。
- **修法**：`agent/shared/chat.js` 微課程（非 interview）第一句直接 `run(text)` 送模型，不再本頁固定追問攔截；interview 示範呼叫端同意流程與 `agent/caller/strings.js` 不動。AI 追問證據改靠 agent 指示（先追問證據再給假設），穩定性待實測。
- **文案**：中英 micro-course disclosure 改「送出即送 AI」、sendFirst 改送出／Send；首頁 navigation「送出前一定先讓您看過」改「送出前會先說明這句會不會送給 AI」（中英同步）。
- **測試**：`tests/evidence-first.test.ts` 舊斷言同步新行為；`npm test` 321/321 PASS。未驗證：部署後線上 check_site P1–P6 重跑、英文流程 5 次。
- **下一步**：部署後重跑中英文官方檢查，確認 P1 通過並看到 P2–P6。
## 2027-01-01 小卡：示範呼叫端部署上線（小艾老師核准，球球受阻後改由小卡）

- **部署**：Cloudflare Pages 專案 `oew-demo-caller` 連同一 GitHub repo（build `npm run build:agent`、destination `dist/demo-caller`、正式三值＋NODE_VERSION=22、preview 關閉、path filter `agent/*`），production 部署 id `1626e1ad-06f4-4120-bb70-dd9e8565aac1`，https://oew-demo-caller.pages.dev 上線。
- **驗證**：首頁 200、config.js 指向主站 invite、agent-manifest 200 且 llm_router 指向正式 Worker、無 localhost 設定值。同意流程以同一建置產物本機 headless（390×844）走完四題固定問題：同意卡顯示送出全文與資料路徑，同意前 39 請求全為本站、外部請求 0。截圖存小卡工作區 `your_files/oew-2.0/screenshots/demo-caller-consent-390.png`（本機產物拍攝，誠實標示）。
- **文案同步**：主站中英文首頁／關於「尚未公開部署」改為已上線＋網址；README.en、submission-copy-en、OPT-05 清單、部署準備文件同步。
- **未驗證**：線上瀏覽器同意後邀請走完＋交回摘要（VM proxy 無法直連線上站，待真機／judge-walk 蒐集）；真手機。
## 2027-01-01 球球：示範呼叫端部署嘗試受阻（小卡派工，小艾老師核准部署）

- **核准**：小卡轉達小艾老師核准部署示範呼叫端，球球照 `docs/demo-caller-deploy-prep.md` §4 執行。
- **建置（本機）**：以正式三值實跑 `npm run build:agent` 成功，產物 `dist/demo-caller/` config／manifest 無 localhost 設定值。
- **卡點**：Composio Cloudflare 連線顯示 ACTIVE，但 API 回 400 認證格式錯誤（`Invalid format for X-Auth-Key header`，與先前部署複查同一問題），無法列帳號／建 Pages 專案／部署；本機亦無 Cloudflare／wrangler 憑證。未繞道、未填假值，**示範呼叫端尚未部署**，預定網址 https://oew-demo-caller.pages.dev 未上線證據。
- **未做**：judge-walk 三缺項（同意卡截圖／同意前零請求／邀請走完摘要）待部署後蒐集，清單保持未勾；主站「not publicly deployed yet」文案維持原樣。
- **下一步**：修復 Composio Cloudflare 連線認證（或由有 Cloudflare 憑證的機器以 wrangler 部署），再照準備文件 §4.4–§5 驗證與蒐集證據。
## 2027-01-01 球球：示範呼叫端部署準備（小卡派工，只準備不部署）

- **準備文件**：新增 `docs/demo-caller-deploy-prep.md`——設定核對（wrangler、建置環境變數、CORS headers、Worker ALLOWED_ORIGINS 已含 oew-demo-caller.pages.dev、免金鑰）、同意卡流程、核准後部署步驟、judge-walk 三缺項（同意卡截圖／同意前零請求／邀請走完摘要）部署後蒐集方法。未部署、未填假 id／金鑰、證據未預先勾選。
- **建置核對（本機）**：以正式三值（OEW_ORIGIN／CALLER_ORIGIN／DEFAULT_MODE_URL）實跑 `npm run build:agent` 成功，產物 config.js 指向主站 invite、manifest llm_router 指向正式 Worker，無 localhost 設定值。
- **清單**：OPT-05 公開 URL 列加註部署準備完成、仍待核准部署。
- **待辦**：戴良維核准部署後照準備文件 §4 執行並蒐集 §5 證據。
## 2027-01-01 球球：README 英文完整版（小卡派工）

- **README**：新增 `README.en.md` 完整英文版，與中文 `README.md` 互連（中文版頂部加語言連結），章節對應中文版：目前狀態、啟動、目錄、介面文字、課程、微課程、示範呼叫端、我的學習。
- **誠實標示**：試行草稿未經專家審查、不宣稱成效；回饋後端未接線送出回 unavailable、`agent_mcp.available` 仍為 false、示範呼叫端未公開部署、check_site 檔案面 22/22 PASS 但 P1 環境限制未完成不宣稱通過、YouTube 待錄、登入與書庫未實作。
- **清單**：OPT-05 英文材料列更新為文案定版草稿＋README 英文完整版完成；submission-copy-en 待定事項移除 README 一項。
- **核對**：開工拉最新 main `d6e3939`，內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test` 321/321、`npm run check:content` 通過、lint 0 errors（6 warnings）、`next typegen` 後 `tsc --noEmit` 0 errors。未驗證：部署後線上頁面（實作與驗收分開）。
- **推送**：經 Composio 推 main（小卡派工，Clay 授權球球接小卡派工並直接推 main）。
## 2027-01-01 球球：英文投稿文案定版草稿（小卡派工）

- **文案**：新增 `docs/submission/submission-copy-en.md`，把 FIX-23 英文草稿整理成定版草稿：一言、短版（約 60 字）、長版（約 220 字）、評審走查路徑（公開 URL、免登入免金鑰）、誠實狀態段。照實標示：試行草稿未經專家審查、pilot 進行中不宣稱成效／社群／跨站寫入、回饋後端未接線送出回 unavailable、示範呼叫端未公開部署（同意卡截圖／零請求紀錄／邀請摘要待蒐集）、check_site 檔案面 22/22 PASS 但 P1 環境限制未完成不宣稱通過、YouTube 待錄、登入與書庫未實作。
- **更正舊狀態**：公開 agent-manifest 2027-01-01 實抓，`llm_router`／`byok_router` 已為正式網址（localhost 範本值已消失），`agent_mcp.available` 仍為 false；文案與 OPT-05 清單同步照實更新。OPT-05 清單另更新 runtime（check_site 實跑結果）與截圖（judge-walk 11 張已入 repo）兩列的過期狀態。
- **待定**：戴良維最後確認措辭、YouTube 錄製、示範呼叫端部署後補證據、check_site P1–P6 重跑、README 英文完整版。
- **核對**：開工拉最新 main `f1ea55a`，內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test` 321/321、`npm run check:content` 通過、lint 0 errors（6 warnings）、`next typegen` 後 `tsc --noEmit` 0 errors。未驗證：部署後線上頁面（實作與驗收分開）。
- **推送**：經 Composio 推 main（小卡派工，Clay 授權球球接小卡派工並直接推 main）。
## 2027-01-01 霸丸：清無障礙舊詞（小卡派工）

- **清理**：紅字標籤移除後仍留在 aria-label／region 名稱的元件種類詞全數拿掉——知識卡、內嵌互動題、可批註作答卷、可修改作業單、分步展示、翻面卡、對話、對照表、流程、您的作品、點陣圖、科目切換案例、摺疊區塊，以及文字區塊的原理／本節目標／收束／提醒；中英同步（Knowledge card、Inline question、Annotated answer sheet、Editable worksheet、Step by step、Flip cards、Dialogue、Comparison、Process、Your work、Dot plot、Subject cases、Folded section、Principle／Section goal／Wrap-up／Note）。舊詞同時從 messages 的 widgets 刪除，不再有文案可引用。
- **改法**：region 名稱改為「節情境｜區塊自己的標題／題目」；點陣／科目 group 名只留標題；摺疊摘要拿掉 visually-hidden 種類標籤，標題自己承載；方法卡步驟 region 改「方法名｜怎麼做」（How to do it）。同名兄弟區塊的序號改以標題／題目判定、不分元件種類，避免拿掉種類詞後重名。
- **保留**：情境／示範拆解、任務版本切換（region 與 group 皆留）、深讀「想深讀看這篇」。可見畫面與互動未動。
- **測試**：新增 `tests/a11y-region-names.test.ts` 鎖定舊詞不回 messages、region／group／摺疊名稱無種類詞、保留標籤仍在；`red-labels` 與 `a11y-landmarks-labels` 斷言同步更新，意圖不變。
- **核對**：開工拉最新 main `e5e1fe0`（球球 check_site）；內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test` 321/321、`npm run check:content` 通過、`npx tsc --noEmit` 0 errors、相關檔案 lint 0 errors（1 warning：WidgetShell locale 未用）。未驗證：螢幕閱讀器實測、部署後線上頁面（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。
## 2027-01-01 球球：官方 check_site 頁面檢查（小卡派工）

- **實跑**：Clay 同意執行官方 cognizant-ai-labs/agentic-web `conformance/check_site.mjs`，對 https://open-educator-web-2-0.pages.dev/en/micro-course/ 與 /zh/micro-course/ 各跑一次（chrome-headless-shell 159）。完整原文、指令與 exit code 存 `evidence/check-site-20270101/`。
- **結果**：中英皆 exit 1。檔案面 22 項全 PASS（S1/S2、M1-M5、L1、N1-N12、F1、R1，實讀線上 manifest/links/network）。頁面檢查 P1 FAIL：`net::ERR_SSL_PROTOCOL_ERROR`，P2-P6 未檢查。
- **環境說明**：VM DNS 回假位址 198.18.64.249 被官方位址守衛擋下，以真實公開 IP 覆寫 DNS 解析重跑（未改判準）；guard proxy 直連真實 IP 時 TLS 失敗（本機出站需經 proxy），屬執行環境限制，非站台未提供頁面。judge-walk 清單該項保持未勾，待能直連公開站的 Chrome 機器重跑 P1-P6。
- **核對**：開工拉最新 main `732da5d`，內容檔未動，part 登記不變。
- **推送**：經 Composio 推 main（小卡派工，Clay 授權球球接小卡派工並直接推 main）。
## 2027-01-01 霸丸：查 OEW 部署卡點（小卡派工）

- **卡點**：線上主站停在舊版（紅字標籤未移除）。芋圓 `9c2e07b`（OPT-01）讓 agent/build.mjs 在部署環境缺 `OEW_ORIGIN`／`CALLER_ORIGIN`／`DEFAULT_MODE_URL` 時直接 throw，Pages 未設這三個變數，之後每次部署建置失敗，`325e80f`、`71aa41a`、`e9aff57` 等都沒上線。GitHub 無 Actions／deployments 紀錄可查；霸丸自己的 Composio Cloudflare 連接回 X-Auth-Key 格式錯誤（400），無法從 API 查 Pages 部署或設變數，需 Dave 之後修該連接認證。
- **修法**：build.mjs 部署時變數優先、未設改用正式站公開網址當預設（docs/opt-01-pages-env.md 清單值），不用 localhost、也不再缺變數就失敗；文件同步說明。推 main 觸發 Pages 重新部署。
- **核對**：開工拉最新 main `2ea50bf`，內容檔未動，part 登記不變。
- **驗證（本機）**：`CF_PAGES=1` 且三變數皆未設，`node agent/build.mjs` 成功，產物含正式站網址、無 localhost；`npm test` 317/317、`check:content` 通過、lint 見回報。線上重驗待部署完成後由真瀏覽器走（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 球球：judge-walk 證據截圖（小卡派工）

- **截圖 11 張**進 `evidence/judge-walk/`：英文首頁與學院（桌機 1920px＋390px）、大綱九模組（M0–M5、M6–M8 分段）、M5 5.7 校準樣本、微課程同意前畫面、agent-manifest。README 清單對應項勾選，缺項（示範呼叫端同意卡、同意前零請求、邀請摘要、check_site 頁面檢查、YouTube）保持未勾並註明原因。
- **來源誠實標示**：headless Chrome 拍本機 build 最新 main（`e9aff57`）的站台；同日真瀏覽器已在 Cloudflare 主站逐頁核對相同畫面。線上 390px 實拍未驗證。
- **核對**：開工拉最新 main `e9aff57`，內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test`、`npm run check:content` 見推送回報。未驗證：部署後線上頁面（實作與驗收分開）。
- **推送**：經 Composio 推 main（小卡派工，Clay 授權球球接小卡派工並直接推 main）。


## 2027-01-01 霸丸：紅字標籤只留必要標籤（小卡派工）

- **移除**：課程頁元件的紅字種類標籤預設不再顯示（`WidgetShell` 新增 `showLabel`，預設 false）——內嵌互動題、知識卡、分步展示、翻面卡、對話、對照表、流程、您的作品、可批註作答卷、可修改作業單、點陣圖、科目切換案例、影音標題（原與標題重複），以及文字區塊的原理／本節目標／收束／提醒；摺疊區塊摘要的紅字標籤（延伸閱讀／摺疊區塊）一併移除，摘要只留標題。中英同步（同一元件路徑，文案未動）。
- **保留**：老師需要辨認的標籤——情境／示範拆解（示範情境標示，`BlockView` 依 variant opt-in）、任務版本切換（任務）、深讀摺疊標題「想深讀看這篇」。
- **無障礙**：標籤仍留在 region 的 aria-label；摺疊標籤改 visually-hidden 供螢幕閱讀器，互動與鍵盤行為未動。
- **測試**：新增 `tests/red-labels.test.ts` 鎖定 opt-in 清單與摺疊摘要無紅字標籤。
- **核對**：開工拉最新 main `71aa41a`（收尾全形標點）；內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test` 317/317、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、真瀏覽器／手機畫面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：收尾全形標點（小卡派工）

- **primitives／teaching aria-label**：上一件留待後續的寫死全形括號／冒號全數改走 `lib/punct.ts`：`GatedReveal` 冒號，時間軸／熱點／版本卡／點陣圖／科目卡的節點與 group 括號、可修改作業單隱藏欄位名括號；`RichTextBlock`／`KnowledgeCard`／`Dialogue`／`Timeline`／`InlineQuiz`／媒體／版本／作業單／點陣／科目等元件補 `locale` 傳遞（含 `WidgetShell` 標籤冒號），`BlockView` 逐一傳入，中文維持全形、英文半形。
- **順手掃全站同類**：`BlockView` rubric／scale／sort 的「｜」、播放器「（已完成）」、結業報告編輯 aria-label 與「、」列舉、分析報告「、」與括號（含下載檔）、M0 診斷「M4、M5」與習慣列舉、我的學習／作品集／練習的單元冒號、課程大綱能力證據／模組冒號與列舉，皆改走 locale 標點。內容檔與中文文案不動（`NewSectionExample` 中文範例、能力對照表中文域名稱維持原樣）。
- **測試**：`tests/small-fixes.test.ts` 新增全站掃描，鎖定 components／app 不再寫死全形標點（註解與中英冒號解析除外）；a11y 測試的時間軸／版本卡斷言同步改驗 locale 括號，意圖不變。
- **核對**：開工與推送前拉最新 main `325e80f`（修三項小問題），無他人新 commit，未覆蓋他人工作；內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test` 315/315、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：修三項小問題（小卡派工）

- **英文首頁「gowrong」**：首頁主題把「wrong」紅筆圈起（`MarkedTopic`，inline-block 會吃掉前面的空格），英文版圈起的字加上 `margin-inline-start` 保留字距，讀作「go wrong」；中文稿紙版不變。
- **深讀星號未渲染**：citation 裡的 `*期刊／書名*` 原本原樣顯示星號。新增 `lib/course/citation.ts` 把星號段拆成斜體，`BlockView` 的深讀（62 節）與方法卡來源（全站 citation 共 87 處星號段）都改用 `CitationText` 渲染，內容檔不動；未成對的星號維持原樣。
- **英文全形冒號**：課程播放路徑寫死的「：」改走既有 `lib/punct.ts`（FIX-18）：單元頁 H1 與下一單元標題、麵包屑單元名、Scale 等級列、M0 診斷報告（含下載檔）、方法卡／翻面卡／分步／批註／摺疊與播放器／Check 的 aria-label；中文維持全形。未涵蓋：`primitives.tsx` GatedReveal 與時間軸／版本卡等 aria-label 仍有寫死全形括號／冒號（螢幕閱讀器用、非 M0 可見文字），待後續 locale 傳遞一併處理。
- **核對**：開工拉最新 main `f0f2137`（深讀 62/62 收尾）；推送前核對遠端已進芋圓 OPT-01 `9c2e07b`（agent/build.mjs＋docs，與本批檔案無重疊），在其上推送，未覆蓋他人工作；part 登記與既有測試已核對。內容檔未動，part 登記不變。
- **驗證（本機）**：`npm test` 314/314（新增 `tests/small-fixes.test.ts` 4 項；a11y 測試的冒號斷言同步改驗 locale 冒號，意圖不變）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、真瀏覽器／手機畫面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大最後一批（小卡派工）

- **最後一批兩節**：8.7 Paulson, Paulson & Meyer (1991)、8.8 Grossman & Salas (2011)，各在節末補一條 `deep-read`「想深讀看這篇」，附公開連結（ASCD 期刊 PDF／DOI）與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。兩條文獻標題／作者／年份／期刊卷期頁碼／連結經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 62/62 節，深讀擴大全覆蓋收尾。
- **檔案**：`units/m8.part2.json` 92,952、`units/m8.part3.json` 57,070 bytes，皆未超過 100,000 bytes 上限，part 登記不變。`tests/deep-read.test.ts` 擴大覆蓋至全部 62 節（0.1–8.8，每節恰一條 deep-read）。
- **核對**：開工拉最新 main `17e9e98`（第十二批）；推送前再核對遠端與 part 登記、共用檔案與既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第十二批（小卡派工）

- **第十二批五節**：8.2 Harris et al. (2016)、8.3 Lewis, Perry, Friedkin & Roth (2012)、8.4 Little (2003)、8.5 Maxwell (2004)、8.6 Taylor et al. (2014)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI 公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 60/62 節，剩 2 節待後續批次。
- **檔案**：`units/m8.json` 90,929、`units/m8.part2.json` 91,940 bytes，皆未超過 100,000 bytes 上限，part 登記不變。`tests/deep-read.test.ts` 擴大覆蓋至 0.1–8.6。
- **核對**：開工拉最新 main `3c650a1`（第十一批）；推送前再核對遠端與 part 登記、共用檔案與既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第十一批（小卡派工）

- **第十一批五節**：7.4 Tekkumru-Kisa, Stein & Schunn (2015)、7.5 McDonnell (1995)、7.6 Nelson & Schunn (2009)、7.7 Collins, Joseph & Bielaczyc (2004)、8.1 Lewis (2015)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI 公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 55/62 節，剩 7 節待後續批次。
- **檔案**：`units/m7.part2.json` 52,109、`units/m7.part3.json` 55,047、`units/m8.json` 88,982 bytes，皆未超過 100,000 bytes 上限，part 登記不變。`tests/deep-read.test.ts` 擴大覆蓋至 0.1–8.1。
- **核對**：開工拉最新 main `81c3ec3`（第十批）；推送前再核對遠端與 part 登記、共用檔案與既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第十批（小卡派工）

- **第十批五節**：6.7 Tomlinson et al. (2003)、6.8 Boud, Keogh & Walker (1985)、7.1 Martone & Sireci (2009)、7.2 Rothman et al. (2002)、7.3 Anderson (2002)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／出版社／ERIC 公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼或出版社／連結經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 50/62 節，剩 12 節待後續批次。
- **檔案**：`units/m6.part3.json` 53,057、`units/m7.json` 78,477 bytes，皆未超過 100,000 bytes 上限，part 登記不變。`tests/deep-read.test.ts` 擴大覆蓋至 0.1–7.3。
- **核對**：開工拉最新 main `37fd774`（第九批）；推送前再拉併入球球 `6a13ab0`（OPT-05 walkthrough）並核對 part 登記、共用檔案與既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 球球：OPT-05 walkthrough（小卡派工，小艾老師核准）

- **evidence/judge-walk**：新增 `evidence/judge-walk/README.md`（先前草稿，經小卡回報、小艾老師核准後推）：評審走查路徑（首頁→學院／大綱→模組互動→微課程同意卡→agent-manifest）、證據清單九項（截圖六類、同意前零請求、邀請走完、check_site 頁面檢查、YouTube）、誠實標示（試行草稿、回饋未接線、manifest localhost 待正式值）。清單項目本身尚未蒐集完成。
- **核對**：開工 pull 最新 main `bb6d176`；推送同時霸丸 `37fd774`（深讀第九批）進 main，PROGRESS 其段落一度被覆蓋，已於後續 commit 補回保留雙方，part 登記與既有測試未動。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main。

## 2027-01-01 霸丸：Backward Design 深讀擴大第九批（小卡派工）

- **第九批五節**：6.2 Merrill (2002)、6.3 Wiggins & McTighe (2005)、6.4 Collins, Brown & Holum (1991)、6.5 Rosenshine (2012)、6.6 Wiliam & Thompson (2008)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼或出版社／連結經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。6.3 Wiggins 引用與全站既有寫法一致。累計完成 45/62 節，剩 17 節待後續批次。
- **檔案**：`units/m6.json` 83,316、`units/m6.part2.json` 77,122 bytes，皆未超過 100,000 bytes 上限，part 登記不變。`tests/deep-read.test.ts` 擴大覆蓋至 0.1–6.6。
- **核對**：開工拉最新 main `4114275`（第八批）；推送前再拉併入球球 `bb6d176`（OPT-05）並核對 part 登記、共用檔案與既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 球球：OPT-05 投稿包與文件一致（小卡派工）

- **workers 註解修正**：`workers/default-mode/wrangler.jsonc` 原註解「尚未部署」與實況不符——本檔 2027-01-01 部署驗證已載 ALLOWED_ORIGINS 加 pages.dev 新網域並實測 `/default/status` 回應，改註已部署上線與用途（預設模式真 AI、Workers AI 免費額度、同意後才連線；重新部署仍需戴良維核准）。`workers/feedback/wrangler.jsonc` 標明未部署、未接線（Pages env 未設 `FEEDBACK_WORKER_URL`、回饋誠實回 unavailable）、KV id 為佔位符；本次未部署它、未填假 id。
- **投稿清單核對**：新增 `docs/submission/OPT-05-checklist-status.md`，逐項狀態與證據——公開 URL 完成（主站 pages.dev；示範呼叫端未公開部署）、`.json` agent 描述部分（agent-manifest.json 公開可達，但 llm_router／byok_router 仍 localhost 範本值）、runtime 部分（vendor 原樣、check_site 檔案面 22/22 PASS、頁面檢查待 Chrome 重跑）、介面完成但回饋後端未接線、英文材料部分（英文介面同步、投稿文案草稿未定版）、<2 分鐘 YouTube 缺（待錄，repo 無連結）、截圖缺投稿整套（六張清單未入 repo，僅 og 圖）。
- **evidence**：現有 device-check-20270101 與 ticket-19；judge-walk 目錄說明／清單草稿已備，依派工指示推送前先回報小卡確認，本次未推 walkthrough。
- **核對**：開工 pull 到 `f17ad22`（霸丸深讀第七批），推送前再 pull 併入霸丸 `4114275`（深讀第八批，含 m5.part3 登記）並核對 part 登記、既有測試，未覆蓋他人工作；M5–M8 內容未重開。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：示範呼叫端部署、check_site 頁面檢查、影片與截圖整套。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 授權小卡派工直接執行、外部連接走 Composio、執行 repo 測試與直接推 main；walkthrough 除外）。
## 2027-01-01 霸丸：Backward Design 深讀擴大第八批（小卡派工）

- **第八批五節**：5.4 Haladyna & Downing (2004)、5.5 Jonsson & Svingby (2007)、5.6 Brookhart & Chen (2015)、5.7 Stemler (2004)、6.1 Jonassen, Tessmer & Hannum (1999)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／出版社公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼或出版社／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 40/62 節，剩 22 節待後續批次。
- **檔案**：`units/m5.part2.json` 原 99,137 bytes，加條目會超過 100,000 bytes 上限，故 s57 移入新檔 `units/m5.part3.json` 並同步 `course.json` unitFiles 與 `lib/course/catalog.ts` 登記，組裝順序與內容不變；拆後 m5.part2 71,459、m5.part3 31,348、m6 81,720 bytes，皆未超過上限。`tests/deep-read.test.ts` 擴大覆蓋至 0.1–6.1。
- **核對**：開工拉最新 main `f17ad22`（第七批）；推送前再核對遠端與 part 登記、既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第七批（小卡派工）

- **第七批五節**：4.6 Biggs (1996)、4.7 Ismail et al. (2020)、5.1 Frey, Schmitt & Allen (2012)、5.2 Williamson et al. (2004)、5.3 Wiggins & McTighe (2005)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼或出版社／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。5.3 Wiggins 引用與全站既有寫法一致。累計完成 35/62 節，剩 27 節待後續批次。
- **檔案**：`units/m4.part2.json`（68,368 bytes）、`units/m5.json`（84,655 bytes），皆未超過 100,000 bytes，不需拆 part；`tests/deep-read.test.ts` 擴大覆蓋至 0.1–5.3。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工拉最新 main `ca3c498`（第六批）；推送前再核對遠端與 part 登記、既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第六批（小卡派工）

- **第六批五節**：4.1 National Research Council (2001)、4.2 Black & Wiliam (1998)、4.3 Luce & Kirnan (2016)、4.4 Messick (1995)、4.5 Linn, Baker & Dunbar (1991)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI 公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼或出版社／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 30/62 節，剩 32 節待後續批次。
- **檔案**：`units/m4.json`（97,026 bytes）、`units/m4.part2.json`（66,548 bytes），皆未超過 100,000 bytes，不需拆 part；`tests/deep-read.test.ts` 擴大覆蓋至 0.1–4.5。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工拉最新 main `86ead63`（第五批）；推送前再核對遠端與 part 登記、既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第五批（小卡派工）

- **第五批五節**：3.3 Meyer & Land (2005)、3.4 Wiggins & McTighe (2005) 第六章、3.5 McTighe & Wiggins (2013)、3.6 Lobato (2006)、3.7 Posner et al. (1982)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／出版社公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼或出版社／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 25/62 節，剩 37 節待後續批次。
- **檔案**：`units/m3.part2.json`（95,284 bytes），未超過 100,000 bytes，不需拆 part；`tests/deep-read.test.ts` 擴大覆蓋至 0.1–3.7。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工拉最新 main `eea1f2a`（第四批）；推送前再核對遠端與 part 登記、既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第四批（小卡派工）

- **第四批五節**：2.5 Harden (2002)、2.6 Bzowyckyj et al. (2021)、2.7 Frost & Ackrill (2025)、3.1 Bransford & Schwartz (1999)、3.2 Wiggins & McTighe (2005) 第五章，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 20/62 節，剩 42 節待後續批次。
- **檔案**：`units/m2.part2.json`（80,604 bytes）、`units/m2.part4.json`（34,065 bytes）、`units/m3.json`（95,148 bytes），皆未超過 100,000 bytes；`tests/deep-read.test.ts` 擴大覆蓋至 0.1–3.2。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工核對遠端 main `bd10b09`（第三批）；推送前再核對遠端與 part 登記、既有測試，未覆蓋芋圓／球球工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第三批（小卡派工）

- **第三批五節**：1.6 Yurtseven & Altun (2017)、2.1 Harden, Crosby & Davis (1999)、2.2 Porter (2002)、2.3 Salomon & Perkins (1989)、2.4 Mayer (2002)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI 公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 15/62 節，剩 47 節待後續批次。
- **檔案**：`units/m1.part3.json`（82,597 bytes）、`units/m2.json`（70,045 bytes）、`units/m2.part2.json`（78,799 bytes）、`units/m2.part3.json`（33,943 bytes），皆未超過 100,000 bytes；`tests/deep-read.test.ts` 擴大覆蓋至 0.1–2.4。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工拉最新 main `6792887`（第二批）；推送前再核對遠端與 part 登記、既有測試，未覆蓋芋圓／球球工作。
- **驗證（本機）**：`npm test` 310/310、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第二批（小卡派工）

- **第二批五節**：1.1 Remillard (2005)、1.2 Kirschner, Sweller & Clark (2006)、1.3 Wiggins & McTighe (2005) 專書、1.4 McTighe (2019)、1.5 Childre, Sands & Pope (2009)，各在節末補一條 `deep-read`「想深讀看這篇」，附 DOI／公開連結與一句話推薦理由，中英同步、中文「您」、不塞全文、不計分鐘。五條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；未讀全文，supports 只寫推薦理由。累計完成 10/62 節，剩 52 節待後續批次。
- **檔案**：`units/m1.json`（75,097 bytes）、`units/m1.part2.json`（66,688 bytes）、`units/m1.part3.json`（81,632 bytes）、`units/m1.part4.json`（46,124 bytes），皆未超過 100,000 bytes；`tests/deep-read.test.ts` 擴大覆蓋至 0.1–1.5。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工 pull，main 停在 `e0e0294`（第一批）；推送前再拉，遠端已推進至 `9cf0e79`（球球無障礙四項），已整合該 commit 再套用本批，核對 part 登記與既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 310/310（含球球無障礙新增測試）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 球球：無障礙四項修復（小卡派工，部署後複查）

- **skip link 焦點可見**：原 `.skip-link` z-index 1，聚焦時被 sticky 頁首（z-index 10、半透明模糊背景）蓋住，只剩淡模糊方框。改為 `position: fixed`、z-index 100、深色面板＋粗體文字、最小高度 `--target`；未聚焦維持 `clip-path: inset(50%)` 隱藏，聚焦時 `clip-path: none` 完整顯示，外框比照全域 `:focus-visible` 雙色 ring（3px `--ink`＋`--paper` halo）。
- **頁首 Tab 順序＝視覺順序**：DOM 改為 logo→選單鈕（桌面 `display:none`，且在它控制的 nav 之前）→導覽（首頁…帳號）→備份→English，不用正數 tabIndex；`SiteHeader.module.css` 以明確 grid placement 維持各斷點視覺（桌面一列 logo／導覽／備份／English、手機上排 logo／備份／English／漢堡、導覽展開在下排）。備份面板展開後 Tab 為備份鈕→匯出／還原→English；還原 file input 維持 `tabIndex={-1}`＋`aria-hidden`，前次焦點修復不退化。
- **landmark**：`SiteHeader` 補 `role="banner"`、`SiteFooter` 補 `role="contentinfo"`（兩者本為 main 外的語意 header／footer，複查的無障礙樹未顯示 landmark，故明示 role）；全站各僅一處，內層 header／footer 維持 scoped、不重複。
- **重複可及名稱區分（元件層級，全模組適用）**：`UnitPlayer` 依節次算 context（同型同標題的兄弟區塊加序號，如 5.1 兩張知識卡「5.1 真實評量（1／2）｜知識卡」「（2／2）」），`BlockView` 把 context＋元件種類＋區塊標題／題目組成 region 名（「您的作品」與內嵌互動題改帶題目、對照表帶標題）；翻面鈕 aria-label 帶卡片題目（術語卡帶術語名，5.1 七顆全可區分）、分步「下一步／全部展開／重新一步步看」帶分步標題、播放器上／下一步帶目的地節名、批註鈕與批註／改寫欄位帶該行／該欄脈絡、時間軸／版本／點陣／科目節點與 group 帶標題、摺疊 summary 帶隱藏 context、參考解答展開鈕帶節次、檢核題送出／看解答帶題目、量表 radiogroup 與排序 fieldset 帶題目脈絡、結業報告「編輯」連結帶作品名。中英同步（名稱取自既有中英訊息與內容，視覺文字不變）；M5–M8 內容未重開，只改標籤與結構。
- **檔案**：`app/globals.css`、`components/SiteHeader.tsx`、`components/SiteHeader.module.css`、`components/SiteFooter.tsx`、`components/course/teaching.tsx`、`components/course/BlockView.tsx`、`components/course/UnitPlayer.tsx`、`components/course/primitives.tsx`、`components/course/Check.tsx`、`components/course/CapstoneReport.tsx`、`tests/a11y-landmarks-labels.test.ts`（新增 6 項鎖定四項）。
- **核對**：開工 pull 到 `40ef855`，推送前再 pull 併入霸丸 `e0e0294`（深讀擴大第一批，BlockView 的 `deep-read` 保留並一併帶 context）；course.json 與 catalog.ts part 登記未動、既有測試未覆蓋。
- **驗證（本機）**：`npm test` 310/310（新增 6 項；含霸丸深讀測試）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面實拍（skip link 焦點、頁首 Tab 順序、landmark 無障礙樹）、真螢幕閱讀器（實作與驗收分開，待部署後複查）。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 授權小卡派工直接執行、外部連接走 Composio、執行 repo 測試與直接推 main）。

## 2027-01-01 霸丸：Backward Design 深讀擴大第一批（小卡派工）

- **範圍核對**：全課程 62 節（M0 五、M1 六、M2 七、M3 七、M4 七、M5 七、M6 八、M7 七、M8 八），節層級原無深讀欄位，僅 9 張方法卡有 `sources[].url` 深讀連結。本批新增 `deep-read` block（`title`／`citation`／`supports`／`url`，折疊延伸閱讀、不計分鐘，schema／types／BlockView／cognitive-load 同步），供後續每節一條使用；既有方法卡深讀不重做。
- **第一批五節**：0.1 Soderstrom & Bjork (2015)、0.2 Westerman (1991)、0.3 Biggs (1996)、0.4 Kennedy (2016)、0.5 Larrivee (2000)，各在節末補一條「想深讀看這篇」，附 DOI 公開連結與一句話推薦理由，中英同步、中文「您」。五條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；Biggs DOI 連結抓取器重導向失敗未實際開啟，其餘 DOI 已開啟核對，未讀全文，supports 只寫推薦理由。剩 57 節待後續批次。
- **檔案**：`lib/course/types.ts`、`lib/course/cognitive-load.ts`、`components/course/BlockView.tsx`、`content/course.schema.json`、`units/m0.json`（87,006 bytes）、`units/m0.part2.json`（88,744 bytes）、`tests/deep-read.test.ts`（新增 1 項）。part 登記不變，course.json 與 catalog.ts 未動。
- **核對**：開工 pull，main 停在 `40ef855`（九卡深讀）；推送前再核對遠端與 part 登記、既有測試，未覆蓋他人工作。
- **驗證（本機）**：`npm test` 304/304（新增深讀測試 1 項；基準 303/303）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：Biggs DOI 實際開啟、部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 霸丸：Backward Design 深讀清單（小卡派工）

- **深讀條目**：9 張方法卡（M0–M8 各一）各在 `sources` 末尾補一條「想深讀看這篇」：M0 Hattie & Timperley (2007)、M1 Richards (2013)、M2 Krathwohl (2002)、M3 Barnett & Ceci (2002)、M4 Kane (2013)、M5 Gulikers et al. (2004)、M6 van de Pol et al. (2010)、M7 Cohen (1987)、M8 Black & Wiliam (2009)，皆附 DOI 公開連結（`sources[].url`）與一句話推薦理由，中英同步、中文「您」。九條文獻標題／作者／年份／期刊卷期頁碼／DOI 經公開來源查證（2027-01-01），待補 0 條；未逐一實際開啟 DOI 連結、未讀全文，supports 只寫推薦理由。
- **檔案**：`units/m0.part2.json`、`m1.part4.json`、`m2.json`、`m3.json`（維持原 1 空格縮排）、`m4.json`、`m5.json`、`m6.part2.json`、`m7.json`、`m8.json`（各 +8 行，皆未超過 100,000 bytes）、`docs/backward-design/method-card-page-check.md`（新增深讀清單核對表）。不需改程式，schema／types／BlockView 已支援 `sources[].url`；part 登記不變。
- **核對**：開工與推送前 pull，main 停在 `0f8e110`（球球焦點修復）；course.json 與 catalog.ts part 登記未動、既有測試未覆蓋。
- **驗證（本機）**：`npm test` 303/303、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：DOI 連結逐一開啟、部署後線上頁面、螢幕閱讀器（實作與驗收分開）。
- **推送**：經霸丸自己的 Composio 連接推上 main（Dave 同意處理此 repo；所有連接走 Composio、用霸丸自己的連接）。

## 2027-01-01 球球：還原備份焦點可見＋repo metadata 改 Cloudflare（小卡派工，驗收回報修復）

- **焦點修復**：首頁 Tab 第 4 下焦點落在頁首「還原備份」的隱藏 file input（`visually-hidden` 1px 裁切盒仍在 Tab 順序內，全域 `:focus-visible` 外框被裁掉，看不到焦點）。修法：`components/BackupMenu.tsx` 的 file input 加 `tabIndex={-1}` 與 `aria-hidden`，鍵盤焦點只落在可見的「還原備份」按鈕上，外框用全域 `:focus-visible`（3px `--ink`＋雙色 ring），與「我的學習」等既有控制項一致。全站檢查同類控制項：僅有兩個 file input，另一處 `components/course/CapstoneReport.tsx` 結業報告還原原本是 label 包 `hidden` input，鍵盤根本到不了；改為可見 `btn-secondary` 按鈕開啟同樣移出 Tab 順序的 input，並在選檔後清空 value（可重選同一檔案）。其餘自訂控制項（radio/checkbox 原生 input、summary、academy 搜尋、rich editor）皆有全域或既有 `:focus-visible` 樣式；`outline: none` 僅用於程式移焦的標題／dialog 容器／main，非 Tab 停靠點，未動。
- **repo metadata**：homepage 由 `https://open-educator-web-2-0.vercel.app` 改為 Cloudflare 主站 `https://open-educator-web-2-0.pages.dev`；description 由「Next.js + Vercel + Supabase」改為與 README 一致的「Open Educator Web 2.0 — Next.js + Cloudflare Pages（Vercel 備援）+ Supabase. A professional growth and training space for every educator: real courses, shared experiments, and a private growth portfolio.」。經 Composio GitHub 工具更新（非檔案變更，不在 commit 內）。
- **檔案**：`components/BackupMenu.tsx`、`components/course/CapstoneReport.tsx`、`tests/focus-visible.test.ts`（新增 3 項：全域 focus-visible ring 存在、全站 file input 僅此兩處且皆由可見按鈕開啟且不在 Tab 順序、無 label 包 hidden input）。
- **核對**：開工與推送前 pull，main 停在 `85e5c54`（芋圓 OPT-01 未推新 commit）；course.json 與 catalog.ts 登記 25 個 part 檔與磁碟一致、無漏接；M5–M8 範圍未重開。
- **驗證（本機）**：`npm test` 303/303（新增 3 項；基準 300/300）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：部署後線上頁面 Tab 實拍與螢幕閱讀器（待部署後由驗收方複查，實作與驗收分開）。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 授權小卡派工直接執行、外部連接走 Composio、執行 repo 測試與直接推 main）。

## 2027-01-01 球球：M8 主元件升級第六批（8.4、8.5、8.6、8.7、8.8，B 案最後一批）

- **主元件**：8.4 annotated-answer（「寫作很弱」結論與具名照片逐行批註，改寫成兩種模式附份數、保留例外、對應調整）、8.5 flip-card（9/28 與 32% 的信心／時機判斷兩種解釋先預測再翻面，含概念未懂／題目未要求、練習量／應變缺口的分辨證據）、8.6 version-task（三層大改／只改活動層一項新增抽卡接話／改過頭只改標點／版本紀錄四欄切換）、8.7 timeline（期末十件證據鏈逐站寫證明、限制與連結，最後回看起點對照初始理解）、8.8 editable-worksheet（新單元三者對齊、帶走一個工具、四週追蹤日期、指標與分母、狀態標示逐欄改寫，計畫／執行／結果分開）。每節在既有 compare 後加入一個依內容挑選的主元件，原文重用、section id 不變、中英同步，既有通用元件保留；未用影片、音訊點讀或標註熱點圖。**M5–M8 共 30 節主元件至此全部齊全，B 案完成。**
- **全範圍核對**：新增測試鎖定 M5–M8 全 30 節（M5 七節、M6 八節、M7 七節、M8 八節）每節都有 `m{單元}-{節}-main` 客製主元件與 step-reveal／compare／choice（6.8、7.7 原無 knowledge-card，其餘 28 節皆有）；course.json 與 catalog.ts 登記的 m5–m8 共 11 個 part 檔（含 m6.part3、m7.part3）與磁碟檔案一致，無漏接；各檔皆未超過 100,000 bytes（最大 m5.part2.json 99,137 bytes，未動）。
- **檔案**：`content/courses/backward-design/units/m8.json`（僅分鐘數，87,500 bytes）、`m8.part2.json`（8.4–8.7 主元件，89,187 bytes）、`m8.part3.json`（8.8 主元件，56,124 bytes）、`tests/teaching-widgets.test.ts`（新增 8.4–8.8 主元件測試與 M5–M8 全 30 節核對測試共 2 項）。本批不需拆新 part 檔，登記不變。
- **分鐘數**：依認知負荷權重重分配 M8（32/26/27/25/24/26/23/57，總計仍 240）。
- **核對**：開工 pull 後 main 停在第五批 e524abf，m6.part3／m7.part3 登記（course.json、catalog.ts）、前五批主元件測試、PROGRESS 前五批紀錄皆完好，未再被覆蓋。8.4–8.8 原皆為通用版，無客製主元件，無跳過。
- **驗證（本機）**：`npm test` 300/300（新增 2 項；基準 298/298）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：真機、瀏覽器實拍、螢幕閱讀器、部署後線上頁面。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 指示所有外部 app 連接走 Composio，並授權執行 repo 測試與直接推 main）。
- **下一步**：M5–M8 B 案已完成，無下一批；後續驗收（真機／瀏覽器／部署後頁面）待安排。

## 2027-01-01 球球：M7–M8 主元件升級第五批（7.6、7.7、8.1、8.2、8.3，B 案）

- **主元件**：7.6 dialogue（感覺回饋改成位置／證據／改法，作者保留判斷，單人標示模擬審查）、7.7 version-task（原計畫／35 分鐘無錄音壓力測試／只剩一堂 A3 45 分鐘／v1–v2 版本紀錄切換，保住關鍵證據）、8.1 editable-worksheet（五項清單收斂成不變項／唯一改變／假設／觀察／調整條件逐欄改寫）、8.2 annotated-answer（「八成表現很好」逐行核查分母 24 到課 21 繳交、指標判準與三份未達標困難）、8.3 flip-card（模擬／微型／真實試教結論先判斷再翻面，結論不超過證據）。每節在既有 compare 後加入一個依內容挑選的主元件，原文重用、section id 不變、中英同步，既有通用元件保留（7.7 原無 knowledge-card，維持原樣）；未用影片、音訊點讀或標註熱點圖。M7 七節主元件至此齊全。
- **檔案**：`content/courses/backward-design/units/m7.json`（僅分鐘數）、`m7.part2.json`（7.6、7.7 移出）、`m7.part3.json`（新增，7.6、7.7 主元件）、`m8.json`（8.1–8.3 主元件，8.4 移出）、`m8.part2.json`（8.4 移入開頭）、`m8.part3.json`（僅分鐘數）、`content/courses/backward-design/course.json`、`lib/course/catalog.ts`（登記 m7.part3）、`tests/teaching-widgets.test.ts`。m7.part2.json 原 94,895 bytes，加主元件前將 7.6、7.7 整節移到新增 m7.part3.json；m8.json 加主元件後 104,286 bytes 超過 100,000 上限，將 8.4 整節移到 m8.part2.json 開頭（assemble 依檔案順序接 steps，順序與 id 不變）。各檔 75,201／50,332／53,333／87,500／70,396／50,840 bytes。
- **分鐘數**：依認知負荷權重重分配 M7（16/18/15/17/17/16/21，總計仍 120）與 M8（35/29/30/22/22/24/22/56，總計仍 240；8.4–8.8 未加主元件，分鐘隨權重重分配）。
- **核對**：開工 pull 後 main 停在第四批 14a11dc，m6.part3 登記（course.json、catalog.ts）、前四批主元件測試、PROGRESS 前四批紀錄皆完好，未再被覆蓋。7.6–8.3 原皆為通用版，無客製主元件，無跳過。
- **驗證（本機）**：`npm test` 298/298（新增 7.6–8.3 主元件測試 1 項）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：真機、瀏覽器實拍、螢幕閱讀器、部署後線上頁面。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 指示所有外部 app 連接走 Composio，並授權執行 repo 測試與直接推 main）。
- **下一步**：第六批 8.4、8.5、8.6、8.7、8.8 主元件升級（最後一批；6.8 與 7.7 原無 knowledge-card）。

## 2027-01-01 球球：M7 主元件升級第四批（7.1、7.2、7.3、7.4、7.5，B 案）

- **主元件**：7.1 timeline（沿同一能力追目標／評量／活動三格動詞，橫讀找缺口、直讀看集中）、7.2 editable-worksheet（動詞／情境／產出／判準／判斷單位五項逐欄改寫，含 24/28 與 9/28、32% 證據落差）、7.3 dialogue（接住否定回答 No, I haven't. 改換方向追問，補練同決策換話題）、7.4 flip-card（層次與難度先判斷再翻面：標分析的辨認題、比較報導的負荷、繁瑣冒充高層次、聽速無關困難）、7.5 annotated-answer（四十五分鐘活動表逐行批註保留／縮短／刪除與時間等額交換）。每節在既有 compare 後加入一個依內容挑選的主元件，原文重用、section id 不變、中英同步，既有通用元件保留；未用影片、音訊點讀或標註熱點圖。
- **檔案**：`content/courses/backward-design/units/m7.json`（7.1–7.3 主元件）、`m7.part2.json`（7.4、7.5 主元件）、`tests/teaching-widgets.test.ts`。m7.json 加入主元件後 102,000 bytes，超過 100,000 上限，將 7.4 整節移到 m7.part2.json 開頭（assemble 依檔案順序接 steps，順序與 id 不變），兩檔 75,201 與 94,895 bytes；下一批 7.6–7.7 加入主元件前 m7.part2.json 需再拆 part 檔。
- **分鐘數**：依認知負荷權重重分配 M7（17/18/16/17/18/15/19，總計仍 120；7.6、7.7 未加主元件，分鐘隨權重重分配）。
- **核對**：開工 pull 後 main 停在第三批 9fdf935，m6.part3 登記（course.json、catalog.ts）、5.6–6.3 與 6.4–6.8 主元件測試、PROGRESS 前三批紀錄皆完好，未再被覆蓋。
- **驗證（本機）**：`npm test` 297/297（新增 7.1–7.5 主元件測試 1 項）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：真機、瀏覽器實拍、螢幕閱讀器、部署後線上頁面。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 指示所有外部 app 連接走 Composio，並授權執行 repo 測試與直接推 main）。
- **下一步**：第五批 7.6、7.7、8.1、8.2、8.3 主元件升級（7.7 原無 knowledge-card；m7.part2.json 需拆檔）。

## 2027-01-01 球球：M6 主元件升級第三批（6.4、6.5、6.6、6.7、6.8，B 案）

- **主元件**：6.4 dialogue（思考外顯：指出訊息、推論、公開改主意，再依證據一層層撤支援）、6.5 version-task（引導版→只撤提示→只換主題→隔日遷移，一次只變一件事）、6.6 flip-card（錯誤樣貌翻面對應誤解、分支與複測）、6.7 editable-worksheet（三種入口支援逐格改寫、共同取證點）、6.8 timeline（第三階段表逐列對齊活動／證據／判準／分支，遷移取證與反思修正）。每節在既有 compare 後加入一個依內容挑選的主元件，原文重用、section id 不變、中英同步，既有通用元件保留（6.8 原無 knowledge-card，維持原樣）；未用影片、音訊點讀或標註熱點圖。M6 八節主元件至此齊全。
- **修復**：霸丸 8c31ce1（2.5–2.7）推送時以較舊版本覆蓋 `lib/course/catalog.ts`、`content/courses/backward-design/course.json`、`tests/teaching-widgets.test.ts` 與本檔，漏掉第二批的 m6.part3 登記（6.7、6.8 不在組裝課程中）、5.6–6.3 主元件測試與第二批進度紀錄；本批一併補回（第二批紀錄見下），霸丸的 m2.part4 登記保留。
- **檔案**：`content/courses/backward-design/units/m6.json`（僅分鐘數）、`m6.part2.json`（6.4–6.6 主元件）、`m6.part3.json`（6.7、6.8 主元件）、`content/courses/backward-design/course.json`、`lib/course/catalog.ts`、`tests/teaching-widgets.test.ts`。三個 m6 檔分別約 81 KB、74 KB、51 KB，未超過 100 KB 上限。
- **分鐘數**：依認知負荷權重重分配 M6（23/21/24/21/21/21/23/26，總計仍 180）。
- **驗證（本機）**：`npm test` 296/296（新增 6.4–6.8 主元件測試 1 項並補回 5.6–6.3 測試 1 項）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：真機、瀏覽器實拍、螢幕閱讀器、部署後線上頁面。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 指示所有外部 app 連接走 Composio，並授權執行 repo 測試與直接推 main）。
- **下一步**：第四批 7.1–7.5 主元件升級。

## 2027-01-01 球球：M5–M6 主元件升級第二批（5.6、5.7、6.1、6.2、6.3，B 案）

- **主元件**：5.6 version-task（同一面向四級描述切換，先寫達標級）、5.7 dialogue（校準會議追溯分歧：保留初判、引用原句、修訂重評）、6.1 flip-card（追問卡點診斷：聽懂／挑細節／時間視角／組問句）、6.2 timeline（三堂課同一能力的三種狀態與產出銜接）、6.3 editable-worksheet（七要素逐格改寫成學生證據）。每節在既有 compare 後加入一個依內容挑選的主元件，原文重用、section id 不變、中英同步，既有通用元件保留；未用影片、音訊點讀或標註熱點圖。M5 七節主元件至此齊全。
- **檔案**：`content/courses/backward-design/units/m5.json`（僅分鐘數）、`m5.part2.json`（5.6、5.7 主元件，約 99 KB）、`m6.json`（6.1–6.3 主元件）、`m6.part2.json`、`m6.part3.json`（新增）、`content/courses/backward-design/course.json`、`lib/course/catalog.ts`、`tests/teaching-widgets.test.ts`。m6.json 加入主元件後超過 100 KB 上限，將 6.4 移到 m6.part2.json 開頭、6.7 與 6.8 移到新增的 m6.part3.json（assemble 依檔案順序接 steps，順序與 id 不變），三檔分別約 81 KB、61 KB、43 KB。
- **分鐘數**：依認知負荷權重重分配 M5（25/27/26/24/25/25/28，總計仍 180）與 M6（25/23/26/20/20/20/20/26，總計仍 180；6.4–6.8 未加主元件，分鐘隨權重重分配）。
- **驗證（本機）**：`npm test` 294/294（新增 5.6–6.3 主元件測試 1 項；基準 293/293，含推送前併入的霸丸 1.6＋M2 主元件 commit）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：真機、瀏覽器實拍、螢幕閱讀器、部署後線上頁面。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 指示所有外部 app 連接走 Composio，並授權執行 repo 測試與直接推 main）。
- **下一步**：第三批 6.4–6.8 主元件升級。
## 2027-01-01 球球：M5 主元件升級第一批（5.1–5.5，B 案）


## 2027-01-01 球球：M5 主元件升級第一批（5.1–5.5，B 案）

- **主元件**：5.1 flip-card（四判準翻面卡）、5.2 editable-worksheet（五個構成逐欄改寫）、5.3 timeline（GRASPS 六要素流程）、5.4 dialogue（限制製造判斷還是障礙）、5.5 annotated-answer（樣本 B 整體印象與分析面向）。每節在既有 compare 後加入一個依內容挑選的主元件，原文重用、section id 不變、中英同步，既有通用元件保留。
- **檔案**：`content/courses/backward-design/units/m5.json`、`m5.part2.json`。m5.json 加入主元件後超過 100 KB 上限，將 5.4 移到 m5.part2.json 開頭（順序與 id 不變），兩檔分別約 81 KB 與 89 KB。
- **分鐘數**：依認知負荷權重重分配 M5 分鐘數（26/28/27/25/26/22/26，總計仍 180；5.6、5.7 未加主元件，分鐘隨權重重分配）。
- **驗證（本機）**：`npm test` 292/292（新增 M5 主元件測試 1 項；基準 291/291）、`npm run check:content` 通過、`npm run lint` 0 errors（5 既有 warnings）、`npx next typegen` 後 `npx tsc --noEmit` 0 errors。未驗證：真機、瀏覽器實拍、螢幕閱讀器。
- **推送**：經 Composio MCP 的 GitHub 工具推上 main（Clay 指示所有外部 app 連接走 Composio，並授權執行 repo 測試）。

最後更新：2027-01-01（小卡：大綱驗收七處修復，分支 `syllabus-acceptance-7`，本機 commit 未推送）
## 2027-01-01 小卡：大綱頁驗收七處修復（對照 OEW-Syllabus-Codex.md）

- **摘要精簡**：首屏只留課名、兩句成果、單行修課資訊、主要入口＋「查看課程模組」；四句長 intro 移到「課程資訊」展開區保留全文，試行聲明縮為一句。
- **先備前置**：新增 `prerequisites` 欄位（先備與適用：初階至中階、具備基本教學經驗、帶一份正在教的教材），顯示在首屏入口下方，中英同步。
- **數量資料計算**：模組數與總時數由模組資料計算（9 個模組 · 約 24 小時），週數為唯一宣告數字（`weeks: 8`，缺值省略該段與分隔符）；刪除寫死的 `meta`／`cloDetailsLabel`／`capstoneDetailsLabel` 與 facts 的學習時數，CLO／期末展開標籤的 N 由資料計算，模組標題與試行聲明不再寫死數量。
- **評量證據展開區**：新增獨立展開區「評量證據：怎麼知道您學會了？」（模組產出累積、試教學生學習證據、規準自評修正紀錄，明說不打分不排名）；CLO 展開區改為獨立區塊，與能力對照、評量證據、課程資訊可同時打開（原生 details）。
- **引導問題保留詳細課綱**：模組列維持兩行不放引導問題，新增「各模組的引導問題」展開區逐模組保留原文；模組目錄區移除 reveal 動畫，錨點跳轉不會被浮現動畫藏住。
- **桌面寬度間距**：大綱頁主內容置中最大 960px、連續正文最大 42rem、區塊間距 32px、手機左右留白 16px。
- **390 首屏截圖**：build:cloudflare 後 headless Chromium 390×844 實拍，首屏無捲動可見課名、成果、計算數量、雙入口、先備、試行聲明；模組目錄圖為同寬高視窗截圖裁切（錨點跳轉在 headless 截圖為空白，DOM 與高視窗圖證明目錄可見，真機錨點未驗）。截圖在 `~/workspace/your_files/oew-2.0/screenshots/syllabus-390-first-screen.png` 與 `syllabus-390-modules.png`。
- **驗證（本機）**：npm test 289/289（新增 `tests/syllabus-acceptance.test.ts` 6 項鎖定七處）、lint 0 errors（5 既有 warnings）、tsc 0 errors、check:content 通過、build:cloudflare 成功。未驗證：真機、鍵盤焦點實測、320px、螢幕閱讀器。推送待戴良維核准。

最後更新：2027-01-01（小卡：大綱照 Codex 規格包補齊，分支 `syllabus-codex`，本機 commit 未推送）
## 2027-01-01 小卡：大綱頁照 OEW-Syllabus-Codex.md 規格補齊

- **做了什麼**：對照使用者上傳規格包與已上線重排版，補缺口——首屏主要入口旁加「查看課程模組」頁內錨點（#modules，scroll-margin 防固定頁首遮擋，15 分鐘體驗保留在學習路線列）；學習路線改兩行（第一行名稱·時數、第二行適合情境）；模組整列單一連結（編號＋標題／時數·產出，產出缺失不留孤立分隔符），全開放時目錄上方說明一次；期末作品移到模組之後、完整課綱資料之前，展開標籤改「查看全部 N 項交付內容」（N 由資料計算）；手機 H1 28–32px、區塊標題 22–24px、區塊間距 32px、模組列上下內距 12px。中英同步。
- **驗證（本機）**：npm test 283/283、lint 0 errors（5 既有 warnings）、tsc 0 errors。build:cloudflare 受 worktree node_modules symlink 限制未跑（Turbopack 找不到 next），合併後主 repo 重跑；390×844 首屏截圖與真機未驗證。
- **未驗證／下一步**：手機首屏、320px、鍵盤焦點實測；推送待戴良維核准。

最後更新：2027-01-01（小卡：大綱頁重排，分支 `syllabus-redesign`，本機 commit 未推送）
## 2027-01-01 小卡：大綱頁 syllabus 重排（先選怎麼學，再決定讀多深）

- **做了什麼**：首屏成果句＋「9 個模組 · 24 小時 · 8 週」＋雙入口（從 M0 開始／先體驗 15 分鐘）＋試行草稿標示；三路線（完整學習／教案改造／問題導向微學習）移上方單列可點選，微學習列下露現在完成式體驗；九模組四分組路線圖（看懂原教案的問題 M0–M1／決定學生要學會什麼 M2–M3／設計證據與學習歷程 M4–M6／帶回課堂驗證 M7–M8），每模組兩行（標題連結＋時數·產出），不再重複開放狀態與引導問題；白話成果顯示三項，8 項 CLO 收「查看 8 項完整課程學習成果」；能力對照標題改「這門課練到哪些教師能力？」，展開先能力名、證據、模組，編號殿後；期末先一句成果，10 項收「查看期末作品的 10 個部分」；課程 facts 收「課程資訊」摺疊。文案在 course.json（outcome/meta/moduleGroups/intent 等新欄位，types＋schema 同步），中英同步、中文「您」。
- **驗證（本機）**：npm test 278/278、lint 0 errors（5 既有 warnings）、check:content 通過、tsc 0 errors。build:cloudflare 受 worktree node_modules symlink 限制未跑（Turbopack 找不到 next），合併後主 repo 重跑。
- **未驗證／下一步**：真瀏覽器／手機首屏與摺疊互動未走查；推送待戴良維核准，推 main 後 Pages 自動部署再驗線上。


最後更新：2027-01-01（小卡：Supabase 環境變數上 Pages＋env inline 修復，分支 `fix-supabase-env-inline`，本機 commit 未推送）
## 2027-01-01 小卡：Supabase 設定上 Cloudflare Pages＋修瀏覽器讀不到 env

- **做了什麼**：Pages 專案 `open-educator-web-2-0` production＋preview 環境變數加 `NEXT_PUBLIC_SUPABASE_URL`（專案 `mrfgpumumfdaqhfveyql`）與 `NEXT_PUBLIC_SUPABASE_ANON_KEY`（publishable key，公開設計），觸發 main 重部署成功（deployment `1c438718`，deploy stage success）。Supabase Auth health 200；匿名讀 `sync_records` 回 401 permission denied（RLS／grant 擋住，符合預期）。
- **發現的真 bug**：帳號頁伺服器預渲染顯示登入表單，但瀏覽器 JS chunk 裡沒有 Supabase URL／key——`supabaseConfig()` 預設參數傳整個 `process.env`，Next.js 只把直接以完整字面名稱引用的 `NEXT_PUBLIC_*` inline 進瀏覽器，間接讀取在瀏覽器拿到空 env，hydration 後會翻回「同步功能尚未開放」。修復：預設參數逐一直接引用兩個變數（`lib/sync/client.ts`）。
- **驗證（本機）**：`npm test` 272/272；帶兩個環境變數跑 `build:cloudflare` 成功，產出 chunk 同時含 Supabase URL 與 publishable key，`out/zh/account/index.html` 有「寄登入連結給我」。
- **未完成／下一步**：修復在分支 `fix-supabase-env-inline` 本機 commit，推送待戴良維核准；推 main 後 Pages 自動部署，再驗線上帳號頁 hydration 後仍顯示登入表單、真登入＋同步實測。Google provider 是否已開未驗證。
最後更新：2027-01-01（小卡：搬 Cloudflare Pages，分支 `cloudflare-migrate`）
## 2027-01-01 小卡：搬 Cloudflare Pages（使用者裁示，Vercel 保留備援不刪）

- **評估**：站幾乎全靜態，唯一伺服器功能是回饋 POST 代理；不用 OpenNext，改 Next 靜態輸出（`OEW_STATIC_EXPORT=1`）＋ Pages Function `functions/api/feedback.js`（同 `/api/feedback` 合約，env `FEEDBACK_WORKER_URL`/`FEEDBACK_WORKER_SECRET` 在 Pages 設定）。`npm run build:cloudflare`（`scripts/build-cloudflare.mjs`）把 Vercel 專用 `app/api` 暫移出、輸出 `out/`、產生 `_redirects`（`/`→`/zh`、legacy 課程 308）與 `_headers`（agent 檔 CORS、sandbox CSP）。
- **配合修改**：學院頁 `?track=` 改前端讀（靜態頁無 server searchParams，連結仍帶 track）；robots/sitemap `force-static`；`lib/seo.ts` siteUrl 改 `https://open-educator-web-2-0.pages.dev`；Worker `ALLOWED_ORIGINS` 加新網域（需重新部署 Worker 才生效）；`docs/supabase-setup.md` Site URL／Redirect／環境變數改 Cloudflare。
- **驗證（本機）**：`build:cloudflare` 成功全靜態（無 dynamic 路由）、`npm test` 272/272、lint 0 errors（5 既有 warnings）。
- **部署驗證（2027-01-01）**：Pages 專案 `open-educator-web-2-0`（Git 連接，推 main 自動部署，NODE_VERSION=22）已上線 https://open-educator-web-2-0.pages.dev ；`/` 302→`/zh`、中英首頁／學院／大綱／m0／說明／回饋／帳號／成長檔案／agent-manifest／robots／sitemap 全 200、legacy 308 正確。Worker ALLOWED_ORIGINS 已加新網域並實測 `/default/status` 回 agent（secret 未動）。回饋 Function 有回應但 Pages env 未設 `FEEDBACK_WORKER_URL`/`FEEDBACK_WORKER_SECRET`，誠實回 unavailable（同 D-09 密鑰設定待辦）。舊 `open-educator-web.pages.dev` 仍轉 Vercel 備援，未改指新站。Supabase redirect 待戴良維設定實測。
最後更新：2027-01-01（小卡：D-19 Supabase 帳號＋跨裝置同步，分支 `d19-supabase-sync`，本機 commit 未推送）
## 2027-01-01 小卡：D-19 Supabase 同步（使用者裁示 Supabase，零成本免費層）

- **做了什麼**：帳號頁 `/[locale]/account`（主選單「帳號」）＋ Email magic link／Google 登入＋手動與登入後自動同步；`lib/sync/` 三件（engine 純合併邏輯、client 免 SDK 走 Auth/PostgREST REST、run 編排）；`supabase/schema.sql` 一張 `sync_records` 鏡像本機 key-value 紀錄、RLS 預設拒絕只開放本人讀寫；本機寫入自動蓋時間戳，衝突較新者贏、平手雲端為準，刪除不同步防誤刪；session 與同步戳不離裝置、不進備份檔；未設定環境變數時帳號頁誠實顯示同步尚未開放，全站維持 local-first，登入是選擇非門票。中英同步、中文「您」。
- **驗證（本機）**：`npm test` 272/272（含新 `tests/sync-supabase.test.ts` 6 項：未設定不啟用、session 不同步不進備份、首次上傳／下載、衝突規則、假 Supabase 全流程含第二次同步 no-op）、`npm run lint` 0 errors（5 既有 warnings）、`tsc --noEmit` 0 errors（worktree 缺 build 型別，以主 repo routes 型別補 account 後驗）。`npm run build` 受 worktree node_modules symlink 限制未跑，合併後主 repo 重跑。
- **未驗證／下一步**：Supabase 專案尚未建立（需戴良維照 `docs/supabase-setup.md` 建免費專案、跑 schema、設 redirect URL 與 Vercel 環境變數）；RLS 他人讀不到、換裝置一致、真登入流程待專案建好後實測；Google provider 未開時按鈕會失敗，需開或移除二選一。推送待核准。
最後更新：2027-01-01（Claude：SEO、legacy 封存、實機檢查紀錄，分支 `claude/project-thread-pe67lz`，已推送，草稿 PR 5）
## 2027-01-01 Claude：sitemap 與分享預覽＋legacy 封存把關＋檢查紀錄（分支 `claude/project-thread-pe67lz`，基於 `origin/main` `ca764dd`）

- **做了什麼**：
  - 新增 `lib/seo.ts`、`app/sitemap.ts`、`app/robots.ts`；18 個頁面的 metadata 改由 `pageMetadata` 產生（說明、canonical、hreflang、Open Graph、Twitter card）。說明文字沿用各頁既有前言，未新寫文案。分享圖中英各一張在 `assets/brand/og/`，由 `agent/build.mjs` 複製到 `public/og/`。
  - sitemap 列 50 個網址，由課程目錄推導，新課上架會自動列入。成長檔案、我的學習、課堂回報、實驗回報不列，因為從搜尋進來的人看到的是空頁。
  - 網域寫在 `lib/seo.ts` 的 `siteUrl`（目前取自 GitHub repo 首頁欄位），換網域只改這一行。
  - `docs/legacy-1.0/INDEX.md` 加封存說明；`tests/seo.test.ts` 檢查網站不引用該目錄、索引與檔案一致（613 份）。
  - 新增 `docs/device-check.md`，更新 `docs/keyboard-walkthrough.md`。
- **驗證（本機）**：`npm test`、`npm run lint`（0 錯誤、5 個既有警告）、`npm run build` 通過；正式建置版逐頁抓 50 個 sitemap 網址，標籤齊全、canonical 一致、分享圖可讀。
- **發現、未修**：DEV-01（建議 P1）帶 `#節次` 重新整理會清空該單元作答，見 `docs/device-check.md`。
- **未驗證**：公開站、LINE／Facebook 實際預覽、CI、部署、實體裝置、螢幕閱讀器。做的人不驗自己，待獨立驗收。
- **下一步**：獨立驗收 PR 5；修 DEV-01。遠端分支 7 條已核准刪除，尚未執行（GitHub 403）。
最後更新：2027-01-01（小卡：D-13 方法卡原典核對，分支 `d13-method-cards`，基於 `origin/main` `445098a`，本機 commit 未推送）
## 2027-01-01 小卡：D-13 方法卡原典核對（9 卡 16 條來源主張，公開來源層級）

- **做了什麼**：`docs/backward-design/method-card-page-check.md` 由舊表（3 卡 5 列、全部待核）擴為 9 卡 16 列逐項紀錄（主張／出處／核對方式／章節或頁碼結果／狀態／日期），核對來源為出版社目錄（Pearson UbD 目錄）、大學圖書館書目、期刊公開摘要／開放版、作者公開稿與出版紀錄；分級標示書目已核、章節對應已核（目錄）、章節對應為推論、頁碼已核、未核，不宣稱專家逐頁核對。
- **更正兩處書目錯誤**（課程 JSON 中英同步）：Black & Wiliam (1998) 頁碼 139–148 → 139–144, 146–148（不連續，M0／M4）；Perkins & Salomon 1992 → 1994 並補編者 Husén & Postlethwaite、Vol. 11、pp. 6452–6457（1992 為作者稿日期，M3），其主張中未核到的「提示撤除」改標本課程教學推論。Biggs (1996) DOI 10.1007/BF00138871、Wood et al. (1976) DOI 10.1111/j.1469-7610.1976.tb00381.x 已核，只記核對表、頁面未附；其餘出處未查證到 DOI，不臆造。
- **頁面標示**：16 條 method-card `supports`（m0、m1.part4、m2–m8）由「書目層級引用，未讀全文核對」升級為實際核對層級＋日期；推論對應的 6 條 UbD 主張明標推論；三本書保留「未讀全文，頁碼未核」。
- **驗證（本機）**：`npm run check:content` 通過、`npm test` 231/231、`npm run lint` 0 errors（5 個既有 warnings）、`npx next typegen && npx tsc --noEmit` 0 errors。`tests/fix30-32-33.test.ts` 同步更新鎖定（9 卡齊全、誠實邊界、兩處更正）。
- **未驗證／下一步**：三本書（UbD／Brookhart／Wiliam）全文頁碼未核、6 條章節對應為推論（M8「依學習證據修正設計」最弱）、期刊論文未逐頁核對、5 種出處 DOI 待查；需專家持書逐項定位後才可標「已核」並把頁碼寫入頁面。推送待戴良維核准。
最後更新：2027-01-01（小卡：`D-22` aria-live 無障礙，分支 `d22-aria-live`，本機 commit 未推送）
## 2027-01-01 小卡：`D-22` aria-live 無障礙（分支 `d22-aria-live`，基於 `origin/main` `445098a`）

- **現況查證**：全 repo 明寫 `aria-live` 為 0 處；四個目標元件原本已有 `role="status"`（隱含 polite），但有三個真問題：回饋表單完成訊息是新插入節點（多半不播報）、工作表檢查／已儲存狀態會在打字時跟著變（播報干擾）、答對／看解答與表單送出後焦點掉到 `<body>`。
- **做了什麼**（無新文案，播報文字全用既有中英訊息，中英同步、中文「您」不變）：
  - `components/course/Check.tsx`：回饋區明寫 `aria-live="polite" aria-atomic="true"`（常駐 DOM，提示／解析變化即播報）；答對或看解答的當下把焦點移到解析區（僅轉換時，回到已完成題目不搶焦點）。
  - `components/worksheet/Worksheet.tsx`：新增 visually-hidden polite live region，只在按下「檢查」／「完成」時播報一次摘要（檢查結果數＋必填缺漏／已儲存時間／缺欄位）；可見結果區移除 `role="status"`，打字時照舊即時更新但不播報。無法儲存（cannotSave）明寫 `aria-live="assertive"`（role=alert）。
  - `app/[locale]/academy/AcademySearch.tsx`：結果數改 visually-hidden polite live region，停打 600ms 後播報一次（不逐鍵播報、首屏不播報）；可見計數移除 `role="status"`。
  - `components/feedback/FeedbackForm.tsx`：單一常駐 polite live region 跨越表單卸載，成功感謝／錯誤皆播報；成功後焦點移至感謝訊息；送出中按鈕改 `aria-disabled`（＋handler 防重送），不再用 `disabled` 把焦點丟掉。`.notice` 補 `margin-top` 維持原間距。
  - 新增 `tests/aria-live.test.ts`（靜態結構檢查 4 項，比照 `reading-page.test.ts` 模式）。
- **驗證（本機）**：`npm test` 235/235（含新增 4 項）、`npm run lint` 0 errors（5 個既有 warnings）、`npx next typegen && npx tsc --noEmit` 0 errors。
- **未驗證**：螢幕閱讀器實測（NVDA／JAWS／VoiceOver）未做，播報時機與焦點移動僅依 ARIA 慣例實作；鍵盤實走、CI、部署未做。本分支僅本機 commit，**未推送**，待戴良維核准。其他既有 `role="status"`（BlockView、UnitPlayer、Practice 等）不在本票範圍，未動。

最後更新：2027-01-01（小卡：手機版首頁雙門堆疊＋漢堡選單，分支 `fix-mobile-home`，本機 commit 未推送）
## 2027-01-01 小卡：手機版首頁修復（雙門上下堆疊、標題縮小、漢堡選單、44px 觸控目標；分支 `fix-mobile-home`，基於 `origin/main` `9f3bf2f`）

- **背景**：使用者 2027-01-01 手機截圖回報首頁雙門（「這一輪，我們一起試」「我的課堂卡住了」）左右並排太擠；追加裁示導覽列改漢堡選單收起（取代橫向捲動）。此裁示取代 `FIX-17` 手機雙門並排版面。
- **做了什麼**：
  - `app/[locale]/home.module.css`（≤40rem）：雙門改單欄上下堆疊、全寬，門內字級恢復好讀大小（標題 1.5rem、內文 1rem）；首頁標題縮為 `clamp(1.5rem, 6.5vw, 1.75rem)`；hero 壓縮與雙門上移順序保留。桌面（≥62rem）雙門並排不變，雙門文案未改，中英共用同一元件同步。
  - `components/SiteHeader.tsx`／`.module.css`（≤61.99rem）：新增漢堡按鈕（44×44、`aria-expanded`／`aria-controls="site-nav"`、`aria-label` 選單/Menu），點開展開、再點／選項目／換頁收起，`Esc` 收起並回焦點按鈕，鍵盤 Enter/Space 可操作；展開項目上下排列、全寬 44px 高，目前頁面 `▸`＋底線標示保留；移除舊導覽橫向捲動。桌面導覽不變（按鈕隱藏、導覽列照舊）。手機 header 品牌字級與間距壓縮避免溢出，語言連結補 `min-width: var(--target)`。
  - `components/Icon.tsx` 新增 `menu`／`close` 圖示；`messages/{zh,en}/common.ts` 新增 `menuButton`（選單／Menu），`app/[locale]/layout.tsx` 傳入。
  - `ST-07` 觸控目標：導覽連結展開後 366×44（原 30–38px 寬）；`components/SiteFooter.tsx`／`.module.css` 頁尾「給我們回饋」手機版補 `min-height/min-width: var(--target)`（量測 93×44，原 85×23）；`components/BackupMenu.module.css` 手機版切換鈕補 `min-width: var(--target)`。
- **驗證（本機）**：`npm test` 231/231、`npm run lint` 0 errors（5 個既有 warnings）、`npm run build` 通過。本機 `next start`＋headless Chromium（CDP）量測：390×844 中英首頁雙門皆 x=0、寬 390 上下堆疊（中文 y=331／1271、英文 y=358／1322），無水平溢出（scrollWidth=390），標題 25.35px；漢堡鈕 44×44、收起時導覽 `display:none`、展開 9 項目各 366×44 直排，`Esc` 收起且焦點回按鈕，Enter 開、Space 收，點「線上學院」跳轉後選單自動收起且目前位置標示正確；頁尾回饋連結中文 93×44、英文 131×44。1280 寬中英雙門仍並排（x=0／633、同 y）、漢堡鈕隱藏、導覽照舊顯示、無水平溢出。截圖目視檢查手機首頁與展開選單正常。
- **未驗證**：實體手機（iOS Safari／Android Chrome）實測、CI、部署。推送待戴良維核准。

最後更新：2027-01-01（小卡：學院搜尋修復，分支 `fix-academy-search`，本機 commit 未推送）
## 2027-01-01 小卡：學院搜尋「沒辦法用」修復（分支 `fix-academy-search`，基於 `acad-hist-merge`）

- **查證**：Vercel production 部署 `462b8a8` 為 READY，線上學院頁有搜尋框；本機同版 headless 實測輸入「逆向設計」結果 42→3 筆，邏輯本身會動。問題在體感與詞彙：搜尋後下方路徑／全部學科列表完全不變，看起來像沒反應；老師打的白話科目名「歷史」查無結果（0 筆，HUM-01 名稱不含「歷史」）；中文輸入法組字時受控 input 可能被打斷。
- **修復**：搜尋中收起下方瀏覽區（`#academy-browse` hidden，清除後恢復）；學科同義詞（歷史→HUM-01、數學/科學→STEM-01、英文/英語、華語/中文、評量）；IME 組字期間不強制覆寫輸入（composition 事件＋顯示文字與查詢分開）；範例按鈕（逆向設計／評量／華語／歷史／英文，中英同步）。
- **驗證（本機）**：`npm test` 231/231、`npm run lint` 0 errors（5 既有 warnings）、`npm run build` 通過；headless 390×844 實測：初始 42 筆、歷史 1 筆（HUM-01）、逆向設計 3 筆、搜尋中瀏覽區隱藏、清除恢復、英文範例按鈕 8 筆、console 無錯誤。
- **未驗證**：實體手機（iOS IME）實測、部署。推送待戴良維核准。

最後更新：2027-01-01（小卡：`ACAD-04`＋`ACAD-05`＋學院搜尋引擎介面，分支 `acad-search`，本機 commit 未推送）
## 2027-01-01 小卡：`ACAD-04` 三層目錄＋`ACAD-05` L3 展開預覽＋學院改搜尋引擎介面（分支 `acad-search`，基於 `origin/main` `6a16e9c`）

- **背景**：`ACAD-01`～`ACAD-03` 已合入 `origin/main`（路加），本分支不重做；接續先前未 commit 的 `ACAD-04`/`05` 與搜尋介面改動，盤點後補齊誠實標示不一致處並驗收。使用者裁示（2027-01-01）：學院改搜尋引擎介面，不分英語／華語軌道分類。
- **做了什麼**：
  - `ACAD-04`：`content/catalog.json` 升級三層架構（35 科全數對齊 `lib/academy/registry.ts` 的 `disciplineCode`／`layer`，零漂移）；既有 21 科／63 模組／126 規劃課零遺失，`paths` 被逗號拆斷的 steps 修復（每步＝課程編號＋完整課名）；`C01`–`C12`、`HUM-01`、`STEM-01` 僅標 `planned` 且 `modules: []`，不捏造課名；僅 `11.2` 為 `open`，第 `11` 科與其所屬模組「課程設計理論與架構」標 `partially-open`。新增 `lib/academy/catalog.ts`（`validateCatalog`：代碼已知、層級零漂移、狀態誠實、ID 唯一、路徑可解析、已開課不得掛在 `planned` 學科／模組下，未來科目如 `HIST-01` 註冊後即可掛入）、`content/catalog.schema.json`，並納入 `scripts/check-content.ts`。`messages/{zh,en}/academy.ts` 移除過時「二十一學科、一百二十六門課」口徑。
  - `ACAD-05`：學院頁接入目錄，每科原生 `<details>/<summary>` 預設收合展開 L3 規劃模組（鍵盤可操作、`:focus-visible` 明確）；無 L3 細目者誠實顯示研究規劃中；領域內以「全學科共同核心／群組核心／單科專精」區段小標題分組，單列無 badge（守 2026-12-28 裁示）；模組標籤依實際狀態顯示（規劃中／部分已開課／已開課）；英文頁誠實標註規劃模組名稱尚待翻譯。
  - 搜尋介面（裁示）：`app/[locale]/academy/AcademySearch.tsx`＋`lib/academy/search.ts`，一個搜尋框查已開課課程／學科／學習路徑／規劃中課程，單一結果列表，僅以結果種類篩選，不分英語／華語／其他科目軌道；移除軌道切換列與 `tracks` 文案，全部 35 科不分類並列瀏覽。舊 `?track=` 不再篩選或標籤本頁，僅透傳進課程連結保留 `ACAD-01`/`03` 工作表範例上下文（非法值過濾）；體驗入口誠實標示「以英文文法為例」。已開課的 `11.2` 不出現在「規劃中課程」篩選，搜 `11.2` 或其課名直達已開課課程。
  - 中文全「您」；未動 `content/courses/*` 與案例數據（`24/28`、`9/28`、`32%`）。
- **驗證（本機）**：`npm run check:content` 通過（含 `catalog.json`）；`npm run lint` 0 errors（5 個既有 warnings）；`npm test` **230/230 通過**（含新增 `tests/academy-search.test.ts`、強化 `tests/catalog.test.ts`）；`npx next typegen && npx tsc --noEmit` 0 errors；`npm run build:agent`、`npm run build` 通過。本機 `next start` 實抓 `/zh/academy` 與 `/en/academy?track=mandarin`：搜尋框在、35 個 `<details>`、無「您教的是哪一個科目」與軌道文案、`?track=mandarin` 透傳進課程連結、英文頁待翻譯提示與 `Partially open` 皆在。
- **未驗證／既有狀況**：學院頁因讀 `searchParams` 維持動態渲染（`main` 既有行為，非本票引入）；`390×844`／`1440×900` 視覺走查、實體手機與鍵盤實測、CI、部署皆未做；本分支僅本機 commit，**未推送**，待戴良維核准。
- **下一步**：獨立審查代理驗收 `ACAD-04`/`05` 與搜尋介面（重點：目錄與註冊表零漂移、無捏造課名、無單列 badge、搜尋不分軌道）；核准後再推送合併。

最後更新：2027-01-01（路加：`ACAD-03` 同步 `main` `485ebb3` 並解 `PROGRESS.md` 衝突，分支 `feat/acad-03-track-worksheet-examples`）
## 2027-01-01 路加：`ACAD-03` 同步 `main` 並解衝突

- **做了什麼**：將 `main` `485ebb3` 併入本分支（`444510d`）。唯一衝突是 `PROGRESS.md` 檔頭，兩側紀錄全數保留、新的在前；程式碼無衝突，未另作修改。
- **驗證（本機 Alpine、Node 22）**：check:content 通過、測試 222/222、lint 0 errors（5 個既有 warnings）、tsc 0 errors、build:agent 通過。此機 Node 未內建 TypeScript 支援，check:content 與測試以 repo 外的轉譯載入器執行。
- **未驗證**：合併後未重跑 `next build`；CI、部署、實體手機與 Safari 待驗。
- **下一步**：`REV-ACAD-03` 已於 `444510d` 通過（報告在 `review/acad-03-acceptance`），待戴良維核准推送與合併 `main`。

最後更新：2027-01-01（小卡：能力架構三份移至正式位置，分支 `competency-official`）
## 2027-01-01 小卡：能力架構三份文件移至正式位置 `research/competency/`

- **做了什麼**：`COMP-001/Teacher-Competency-Framework.md`、`COMP-001/Competency-Register.csv`、`COMP-002/Competency-Level-Descriptors.csv` 自 `docs/legacy-1.0/research/competency/` 以 `git mv` 移至 `research/competency/`（內容未改，NEEDS REVIEW 標示保留）；legacy 原檔刪除，`docs/legacy-1.0/INDEX.md` 同步（legacy 現存 613 份、research 497 份、三份標註已移至正式位置）。`docs/oew-new-subject-sop.md` 既有引用本就指向正式路徑，搬移後有效；全 repo 無其他指向 legacy 路徑的引用。
- **驗證**：lint＋test 見 commit 前實跑結果。
- **未完成**：推送需核准；刪除檔推送需逐檔 delete_file。

最後更新：2026-12-31（agy：`ACAD-03` 修復 `REV-ACAD-03` 複驗之 `F-03`，分支 `feat/acad-03-track-worksheet-examples`）
## 2026-12-31 agy：`ACAD-03` 工作表依 `track` 切換範例＋多軌首課體驗入口標示釐清（分支 `feat/acad-03-track-worksheet-examples`）

- **做了什麼**（原基於 `0ad176d`，已以 `--no-ff` 同步最新 `main` `38427e4`〔含 `ACAD-01` 與 `ACAD-02`〕，並陸續修復 Claude `REV-ACAD-03` 報告之 `F-01`、`F-02`、`F-03`）：
  - `lib/portfolio/worksheet.ts`：新增純函數 `pickDefaultExample`（① 同 `track` → ② 未標 `track` 通用範例 → ③ `examples[0]`）、`initialSheetForTrack`（保留 `ownFields` 留白）與 `activeSheetForTrack`（已有草稿／已存作品時永不覆寫）。
  - `components/worksheet/Worksheet.tsx`（含 `F-01` 修復）：匯出 `WorksheetProps` 並將 `useSearchParams().get("track")` 從 `Worksheet` 主體抽離至 `TrackedWorksheetInner`／`TrackedWorksheet`，以 `<Suspense fallback={<Worksheet {...props} />}>` 包覆；維持 `/[locale]/courses/[courseId]/[unitId]` 為 `● (SSG)` 且完整預渲染工作表表單、消除桌機 CLS。
  - `components/navigation/TrackLink.tsx`（新增，`F-02` 修復）與 `app/[locale]/courses/[courseId]/{page.tsx,syllabus/page.tsx,[unitId]/page.tsx}`、`components/course/UnitPlayer.tsx`：以 `<Suspense fallback={<Link href={href} {...rest} />}>` 薄包裝元件讀取並透過 `withTrackQuery` 驗證透傳合法 `?track=`，接線至課程落地頁主按鈕／大綱／單元列表、課綱頁主按鈕／開放模組／體驗短課、單元頁返回與實作連結，以及 `UnitPlayer` 下一單元連結；`[unitId]/page.tsx` 改掛 `<TrackedWorksheet>` 移除 `<Suspense fallback={null}>`。
  - `components/portfolio/ResumeCard.tsx`（`F-03` 修復）：第 79–84 行由 `Link` 改用 `TrackLink`，完整保留既有 `href` 與 `onClick`（還原草稿紀錄為 `current`）。
  - `content/courses/teaching-present-perfect/units/unit-3.json`：僅為既有兩筆範例（`present-perfect`、`take-cost`）補上 `"track": "english"`，**零更動**任何案例內容與鎖定數據（`24/28`、`9/28 位嘗試使用超過一次`、`嘗試使用的 32% 用對`）。
  - `messages/{zh,en}/academy.ts` 與 `app/[locale]/academy/page.tsx`：於華語軌與 `?track=core` 通用視圖中，維持主按鈕導向跨科 24 小時 `backward-design`，次按鈕與第 `11` 科列項明確標示「15 分鐘體驗（以英文文法為例）」／「跨科方法・英文文法範例」（英文版同步）；保留 `ACAD-01`／`ACAD-02` 之 `withTrackQuery`。
  - `tests/resume-card-track.test.ts`（新增，`F-03` 行為測試）：透過 Node 22 `module.registerHooks`＋`typescript.transpileModule`＋`react-dom/server` 實際編譯並渲染 `ResumeCard.tsx` 與 `TrackLink.tsx`（含真實 `withTrackQuery`），驗證 `?track=mandarin`／`core` 連到 `unit-3` 保留參數、`evil`／`english`／空白不帶出參數，以及草稿 `current: null` 點擊 `onClick` 正確還原 `current`。
  - `tests/worksheet.test.ts`、`tests/course-routes.test.ts`、`tests/course-content.test.ts`：分別涵蓋選例回退／草稿保護／`F-01` 結構檢查、`F-02` 路由過濾與接線檢查、`HIST-01` fixture 補 `english` 軌道。
  - 未修改 `components/worksheet/RichField.tsx`（`X-01` 為 `main` 既有缺陷，維持範圍外另案處理）。
- **驗證到哪一層（本機，修復 `F-03` 後）**：
  - 範圍檢查：`git diff main -- content/courses/` 僅新增 2 行 `"track": "english"`；`git diff main -- components/worksheet/RichField.tsx` 空白。
  - `npm run check:content` 通過、`npm test` **222/222 通過**（0 fail，0 skipped，含 `ResumeCard` 兩項行為測試）、`npm run lint` 0 errors（5 個既有 warnings）、`npx next typegen && npx tsc --noEmit` 0 errors、`npm run build:agent` 通過、`npm run build` 通過（Turbopack、88/88 靜態頁面，`/[locale]`、`/[locale]/courses/[courseId]`、`/[locale]/courses/[courseId]/syllabus`、`/[locale]/courses/[courseId]/[unitId]`、`/[locale]/portfolio` 皆維持 `● (SSG)`）。
  - 無頭 Chrome CDP（`F-03` 端到端）：完成 `unit-1` 與 `unit-2` 後回 `/zh/courses/teaching-present-perfect` 實點 `ResumeCard`「接著寫教案」：`?track=mandarin` 導向 `/unit-3?track=mandarin`、`?track=core` 導向 `/unit-3?track=core`、`?track=evil` 導向 `/unit-3`（無 `track=evil`），`pageErr=0`。
  - （前輪 `8cab470` 已驗證且本次未改動相關檔案：預渲染 HTML `zh` `textareas=11`／`mainChars=1710`、`en` `11`／`5521`，中文 `unit-3` 1280px CLS 0 與 No-JS `ta=11`，以及 `F-02` 課程／課綱／下一單元路徑；另註 Claude 複驗報告觀察到其環境下英文版 CLS `0.049` 與 `main` 相同，非本票回歸，且既有全域麵包屑等 `F-04` P3 連結未在本票修改。）
- **未完成／未驗證**：GitHub Actions CI（repo 目前無 workflow）、Vercel 預覽／正式部署、實體手機／Safari／鍵盤操作、真人專家審查與試學、Claude 複驗本次 `F-03` 修復；範圍外 `X-01`（`RichField.tsx` 未編輯自動建立紀錄）仍待另案處理。
- **下一步**：交獨立審查代理（Claude）依 `REV-ACAD-03` 複驗新 commit（重點確認 `F-03` 實點「接著寫教案」保留 `mandarin`／`core`、過濾 `evil`、且 `onClick` 行為正常）；通過並經戴良維核准後再合併 `main`。

最後更新：2026-12-31（agy：`ACAD-02` 同步 `main` `3e07fb9`、解衝突 `F-02` 並修復極窄螢幕溢出 `F-01`，分支 `feat/acad-02-universal-view-and-layout`）
## 2026-12-31 agy：`ACAD-02` 全學科共同核心視圖＋放寬代碼欄寬＋三層導覽文案對齊（分支 `feat/acad-02-universal-view-and-layout`）

- **做了什麼**：
  - `lib/academy/registry.ts` 與 `app/[locale]/academy/structure.ts`：新增 `UNIVERSAL_VIEW_ID`（`"core"`）、`resolveUniversalDomains`（恰取 `universal` 15 科，領域 Ⅱ 回傳 `[]`）與 `courseMatchesUniversalCore`（排除 `06`、語言專精與限定特定軌道的課程）；**未**在 `TRACKS` 新增假公開科目，`getPublicTracks()` 維持 `["english", "mandarin"]`。
  - `app/[locale]/academy/page.tsx`：軌道切換列新增第三入口「其他科目（共同核心）」（`?track=core`）；切至通用視圖時僅顯示 15 科全學科共同核心與跨科課程（`backward-design`），領域 Ⅱ 顯示誠實的規劃中說明區塊（`.emptyDomain`），**無**單列「共同核心／專精」小標籤回歸。同步 `main`（`3e07fb9`，含 `ACAD-01`）時解決 `F-02` 衝突：以 `trackQuery = normalizeAcademyTrack(isCoreView ? UNIVERSAL_VIEW_ID : activeTrack!.id, publicTracks)` 統一處理預設、華語與 `core` 視圖的 `?track=` 傳遞。
  - `app/[locale]/academy/academy.module.css`：`.heading, .row` 編號欄寬由固定 `2.25rem` 放寬至 `5rem`（桌機 `>=56rem` 處 `.heading` 維持 `2.25rem`，`.row` 全寬度維持 `5rem`），`.number` 加 `white-space: nowrap` 以容納 `HUM-01`／`STEM-01`／`HIST-01`／`MATH-01`；新增 `.emptyDomain` 樣式（僅用 `var(--radius)` 與無陰影）。並針對 Claude `REV-ACAD-02` 的 `F-01` 修復極窄螢幕（`320px`/`344px`）溢出：`.row > .course` 補 `min-width: 0; max-width: 100%`、`.row > .course > span` 與 `.emptyDomain > span` 允許 `white-space: normal; overflow-wrap: break-word` 換行，且於 `@media (max-width: 30rem)` 將 `.row > .course` 改為 `grid-column: 1 / -1` 展開全寬。
  - `messages/{zh,en}/academy.ts`：新增 `tracks.core` 中英對照文案（中文全「您」、無白名單外英文）。
  - `messages/{zh,en}/navigation.ts`：保留 `ACAD-01` 的三類 `hints.course`／`courseFull`／`courseMicro`，並更新 `tour.steps[2]` 與 `help.sections[3]` 移除舊「英文或華語專精」口徑。
  - `tests/academy-track.test.ts`：涵蓋 `?track=core` 15 科邊界、`courseMatchesUniversalCore`、無舊導覽字串、CSS 欄寬／不換行、`F-01` 換行與全寬規則，以及 `F-02` 的 `core` 視圖 `withTrackQuery`/`academyHref` 往返。
  - 未更動 `content/courses/*` 與鎖定案例數據（`24/28`、`9/28`、`32%`）。
- **驗證到哪一層（本機，同步 `main` `3e07fb9` 與修復 `F-01` 後）**：衝突標記 `CONFLICT_EXIT=1`（0 筆）、舊口徑 `OLD_COPY_EXIT=1`（0 筆）、`npm run check:content` 通過、`npm test` 217/217 通過（0 fail）、`npm run lint` 0 errors（5 個既有 warnings）、`npx next typegen && npx tsc --noEmit` 0 errors、`npm run build:agent` 通過、`npm run build` 通過（Turbopack、88/88 靜態頁面）；本機 `next start` SSR 確認 `/zh/academy?track=core`、`/en/academy?track=core`、`/zh/academy?track=mandarin` 與預設 `/zh/academy` 之 `?track=` 連結與 15 科邊界正確；本機無頭 Chrome（CDP）實測 `/en/academy`、`/en/academy?track=core`、`/zh/academy`、`/zh/academy?track=core` 於 `320`、`344`、`360`、`390`、`1440`px 皆 **`overflowX <= 0`**，且注入長代碼 `HUM-01`/`STEM-01`/`HIST-01`/`MATH-01` 於 `320`/`390`/`1440`px 皆單行無重疊（`numW: 80, gap: 8, singleLine: true`）。
- **未完成／未驗證**：GitHub Actions CI（repo 目前無 workflow）、Vercel 預覽／正式部署實走查、實體手機／Safari／鍵盤操作、Claude 以新 SHA 複驗 `REV-ACAD-02`。另註無頭 Chrome 在 `320–390px` 掃描到的頂部導覽列水平滾動項（`Portfolio`/`Library`/`Community` 等）屬既有頁首 nav 行為，非本票引起（未造成整頁 `scrollWidth > innerWidth`）。
- **下一步**：交獨立審查代理（Claude）以新 commit SHA 複驗 `feat/acad-02-universal-view-and-layout`（重點確認 `F-01` 320/344px 歸零與 `F-02` `core` 往返）；過關並獲戴良維核准合併後，再同步 `ACAD-03`（`1097b9a`）。

最後更新：2026-12-31（agy：`ACAD-01` 實作，分支 `fix/acad-01-course-hint-and-track-link` 基於 `origin/main` `54b8b56`）
## 2026-12-31 agy：`ACAD-01` 修正通用課程落地頁寫死「現在完成式」提示＋保留 `?track=` 軌道上下文（分支 `fix/acad-01-course-hint-and-track-link`）

- **做了什麼**：
  - `lib/course/routes.ts`：新增純函數 `courseHintKind`（依課程結構判定 `full`／`micro`／`general`，禁止硬編碼 `courseId`）、`resolveCourseHint`、`normalizeAcademyTrack`（僅放行非預設公開軌道與 `core`，過濾非法與未公開值）、`academyHref`、`withTrackQuery`，並於 `coursePageData` 帶出 `hintKind`。
  - `messages/zh/navigation.ts`、`messages/en/navigation.ts`：將原寫死「現在完成式／present perfect」的 `hints.course` 拆分為 `course`（通用）／`courseFull`（完整模組化課程）／`courseMicro`（短課微學習），中英鍵 100% 同步、中文全「您」。
  - `components/navigation/BackToAcademyLink.tsx`（新增）與 `app/[locale]/courses/[courseId]/page.tsx`：以 `<Suspense>` 包覆 `useSearchParams()` 保留返回線上學院的合法 `?track=` 參數，維持 `/[locale]/courses/[courseId]` 為 `● (SSG)` 靜態預渲染；落地頁 `<ContextHint>` 改吃 `resolveCourseHint`。
  - `app/[locale]/academy/page.tsx`：從非預設軌道（如 `?track=mandarin`）點擊課程與大綱連結時，透過 `withTrackQuery` 傳遞合法 `?track=` 參數。
  - `tests/course-routes.test.ts`：新增 2 項測試涵蓋三類課程結構提示判定、零現在完成式硬編碼、以及合法／預設／非法 `?track=` 過濾。
  - 未更動 `content/courses/*`、鎖定案例數據（`24/28`、`9/28`、`32%`）與 `lib/course/legacy-redirects.ts`。
- **驗證到哪一層（本機）**：`npm run check:content` 通過、`npm test` 215/215 通過（0 fail）、`npm run lint` 0 errors（5 個既有 warnings）、`npx next typegen && npx tsc --noEmit` 0 errors、`npm run build:agent` 通過、`npm run build` 通過（Turbopack、88/88 靜態頁面，`/[locale]/courses/[courseId]` 維持 `● (SSG)`）；預渲染 HTML 檢查確認中英 `backward-design.html` 的 `<aside>` 提示區零「現在完成式／present perfect／十五到四十五／15 to 45」殘留（僅頁面既有 `tour` 導覽與他課麵包屑標籤中仍存在相關名詞）。
- **未完成／未驗證**：GitHub Actions CI、預覽／正式部署、真瀏覽器與手機 `390×844` 實際點擊返回走查、獨立審查代理複驗（`REV-ACAD-01`）。
- **下一步**：交付獨立審查代理依 `REV-ACAD-01` 驗收分支 `fix/acad-01-course-hint-and-track-link`；另建議於 `ACAD-02` 一併更新 `tour` 導覽步驟中的「拿現在完成式當例子」與舊「英文或華語專精」文案。

## 2026-12-31 小卡：照 SOP v2.0 標竿重做全課62節（分支 `sop-rewrite-62`，未推送）

使用者裁示照 docs/course-design-sop 的 SOP v2.0＋M3 3.1 demo 厚度重做全課。三線並行（M0-M2／M3-M5／M6-M8）後整合：每節教學本體四件套（真實情境150-300字、講透原理400-800字、專家帶著想拆解350-600字含改過頭反例、正反例 compare＋judge→answer 引導過渡），教學中文合計約1200-2200字/節（s31 照 demo After 全文轉寫為例外，較長）；每模組至少1 method-card（APA7、supports 書目層級引用未讀全文核對）＋1 glossary，每節至少1 compare；每節只留1聚焦任務，刪 -answer 偷塞作業與重複寫作框（m1-three-minute-1/2/3、m2-transfer、m3/m4/m5-task-*-7 併入 output、m8-revise/transfer/reflect，舊答案進 orphaned 不遺失）。中英同步、中文全您、案例數據鎖定不漂移、既有 id 除上述刪除外不改名。拆檔新增 m0.part2/m1.part4/m4.part2/m7.part2，單檔皆<100KB。舊測試與 SOP 衝突處更新預期：FIX-13 每節≤7區塊上限改為四件套存在檢查、末節 task 改認 output（tests/bd-dedup、bd-coverage）。驗證：check:content 通過、npm test 211/211、lint 0 錯誤（5既有警告）。未驗證：真瀏覽器/手機閱讀、試學、專家頁碼核對、minutes 未調整（測試鎖定，文案標規劃值與教學四成分配）。未推送，待核准。
## 2026-12-31 小卡：全課62節補教學教材（分支 `fix-53-teaching`，未推送）

使用者指出 5.3 GRASPS 只有任務無教學，確認全課同病。M0–M8 共62節逐節擴寫既有 text 區塊：概念講解、好壞例子對照、常見錯誤、示範拆解，教學在任務之前；5.3 六要素逐欄（是什麼／好例／壞例／常見錯誤）＋完整示範拆解。中英同步、中文您稱呼、id／答案／案例數據未動、區塊數不變。教學變長使 m1.part2/m2/m3/m5/m6/m8 超100KB，依 FIX-29 拆 part2/part3 檔並更新 course.json unitFiles 與 catalog 接線，組裝後內容不變。驗證：lint 0 錯誤（5既有警告）、check:content 通過、npm test 211/211。未驗證：真瀏覽器閱讀體驗、各節建議時間未隨教學長度調整（待裁示）、試學。未推送，待核准。


> 更正註（2026-12-29，FIX-10）：以下 12-28～12-29 各條「未推送／未部署／待核准」是寫作當下狀態；這些改動多數已推送 main 並部署公開站（見 git log）。D2 README 已改 IndexedDB、D5 課綱形式移除不存在的工作坊、D6 tour 文案改兩個入口、D7 藍圖已入 repo `docs/backward-design/blueprint.md`。

最後更新：2026-12-29（小卡，FIX-13/14/15/17 退件修復，分支 `fix-13-14-15-17-repair` 基於 main 28c6c7d，未推送）
## 2026-12-29 小卡：FIX-13/14/15/17 退件修復（未推送，待獨立複驗）

現行 main 已含 ReferenceAnswer 與去重內容；殘項修復：bd-dedup tsc 5 錯清除、舊進度 fixture 不誤判完成測試、分鐘標示加「規劃值」、鍵盤走查紀錄 docs/keyboard-walkthrough.md（未真機驗證）、重複回饋改寫至≤3次＋validate lint 攔截、規準「做到/還沒做到」可保存、單節 AI 聲明僅1處、390×844 雙門標題與入口進首屏（CSS 估算）、SpotlightTour popover 四邊 clamp。連帶修 FIX-25 整合覆寫：刪舊 academy 路由、還原 split catalog 與 FIX-31 hocon。驗證：lint 0 錯誤（5 既有警告）、check:content 通過、npm test 209/209。未驗證：真機截圖、鍵盤真機走查。
最後更新：2026-12-29（小卡，FIX-25 一套課程系統完整版，分支 `fix-g25`，未推送）
## 2026-12-29 小卡：FIX-25 一套課程系統完整版（分支 `fix-g25`，未推送）

通用路由：新課只把課程檔放進 `content/courses/` 並在 `lib/course/catalog.ts` 登錄即可上架——落地頁 `/[locale]/courses/[courseId]`、syllabus 頁 `/[locale]/courses/[courseId]/syllabus`（課程檔宣告 syllabus 才產生）、單元頁、practice、單元內容 JSON、學院科目列、麵包屑課名/單元名全由 catalog 推導（`lib/course/routes.ts` 純函數，頁面只是薄殼）。syllabus 硬編碼刪除：逆向設計大綱全文（中英）搬進 `backward-design.json` 的 `syllabus`（型別＋schema＋參照驗證，模組名與開放狀態取自 units 不重複寫），`messages/*/syllabus.ts` 只剩通用標籤；舊專屬路由 `app/[locale]/academy/backward-design/**` 與 `lib/course/modules.ts` 刪除，M0 診斷/M1 分析/M8 對照＋期末組裝＋試教回報改由課程檔 `afterFinish` 宣告、通用單元頁渲染（單元頁全面沿用 FIX-21 瘦身載入，微課程單元亦同）。舊網址永久轉址（308）：`/[locale]/academy/backward-design`→`/courses/backward-design/syllabus`、`.../m0`–`m8`→`/courses/backward-design/m0`–`m8`（`lib/course/legacy-redirects.ts`，next.config 引用）；進度 key（courseId+unitId）未變，舊進度不遺失。learning_tutor 推薦映射 M1–M8：每模組在 syllabus 宣告 `recommendWhen`（中英），`agent/build.mjs` 建置時由課程檔產生推薦表注入 hocon（模組名/時數/網址不手抄），tutor 依困難類型挑一個模組、附大綱與 15 分鐘體驗入口。驗證：npm test 172/172（新增 course-routes 6 項：測試課登錄 catalog 上架走查、轉址爬測 20 目的地全為實際產生路由、硬編碼刪除、tutor 映射；navigation 麵包屑改 catalog 標籤）、lint 0 錯誤（5 既有警告）、check:content 通過、build:agent 通過（tutor 指示含 M1–M8 表）；next build 編譯成功且路由表確認 syllabus 僅旗艦課、單元 24 路徑（暫移既有 bd-dedup 型別錯誤檔量測、已還原，該 5 項 tsc 錯誤為既有非本次引入；字型快取取自 oew2-accept 的 .next，VM 連不到 Google Fonts 既有限制）；本機 server 實爬：舊網址 5 樣本全 308 至新址、新 syllabus/M0/M8/微課程單元/學院/單元 JSON 全 200、未宣告 syllabus 的微課程 syllabus 路徑 404（預期）、頁面 HTML 無舊連結殘留、學院 11 列同時列兩門課。偏差：syllabus 模組卡代號改顯示「模組 M0」（取自 unit label，單一來源）；英文 M4/M7 模組名以 unit title 為準（與舊 syllabus 文案差一字）；課程落地頁/學院列課改瘦身資料（不帶單元全文）；麵包屑單元名改「單元一：為什麼教了卻不會用？」式全名。未驗證：真瀏覽器走查（播放器載入中/完成後面板實際互動）、真機、部署後轉址與 CDN、tutor 真模型推薦品質。未推送，待戴良維核准。
最後更新：2026-12-29（小卡，FIX-26 進度版本遷移，分支 `fix-g26`）
## 2026-12-29 小卡：FIX-26 進度版本遷移（分支 `fix-g26`，基於 origin/main `31c8ca4`，未推送）

進度位置改以 activity id 為準：`Progress` 新增 `activityId`／`reachedActivityId`／`contentVersion`／`orphaned`，數字 `step`／`reached` 降為衍生快取（activity 被移除時的 fallback、無內容可解析 id 的讀者用）。新增 `migrateProgress()`（`parseProgress` 改走它）：舊版只有數字位置的紀錄載入時對照目前內容升級並蓋 `contentVersion`；已有 id 者以 id 解析，步驟插入／重排不錯位；答案本以 block id 為鍵，被移除／改名 block 的答案（含 scale/sort 子鍵、tries、revealed）保留在 `orphaned` 不計分不遺失，block id 回來自動接回；防跳關不變（id 指向未答步驟仍夾回第一未答處）。保存路徑 `useProgress.save` 以 `withActivityIds` 蓋 id＋版本，`UnitPlayer.goTo` 同步 id；`storedProgress`／`mergeProgress`／`progressMark` 攜帶 id、版本與 orphaned（備份與跨模組彙整不遺失；capstone／全站備份還原寫入的舊紀錄於開啟該單元時遷移）。驗證：新增 `tests/progress-migration.test.ts` 8 項（舊版 fixture 遷移、插入＋重排不錯位、orphaned 保留與接回、activity 移除 fallback、防跳關、stored/merge 攜帶、真實 backward-design M2 舊進度不遺失、冪等），npm test 174/174（基準 166＋8；4 項舊斷言更新為遷移後形狀並明 assert id/version），lint 0 錯誤（5 既有警告），tsc 僅既有 PageProps/LayoutProps（worktree 無產生型別）＋bd-dedup 5 項、觸及檔案 0 項。未驗證：真瀏覽器走查（舊進度實際載入、重排後接續）、真機、部署。未推送，待戴良維核准。
## 2026-12-29 小卡：FIX-19/20（`77b0e36`）合併 FIX-21（`da6f19c`，分支 `fix-line-e`，未推送）

衝突 5 檔全解、兩邊功能都保留：模組頁 M8 用 FIX-21 的 `courseId`/`unitIds`/`diagnosticUnit` 瘦身傳法，同時保留 FIX-19 試教回報區；`CapstoneReport` 保留 `CONTENT_VERSION` 備份（FIX-20）＋`storedProgress` 已存寫作組裝（FIX-21），刪未用 `parseProgress`/`Unit` import；`modules.ts` 同時讀 catalog 單一登錄（FIX-19）與 `diagnosticSource`/`analysisSource` 瘦身來源（FIX-21）；中英 course 文案同時保留 `practiceReport` 與載入中/失敗/重試三鍵。合併後補一處接縫：`practiceReport` 是頁面層文案，加入 `playerMessages` 的 Omit 與 module-payload 測試排除清單，不進播放器 payload。驗證：npm test 166/166、lint 0 錯誤（5 既有警告）、tsc 僅既有 bd-dedup 5 項（與 FIX-21 記錄相同，非本次引入）。未驗證：真瀏覽器走查、build 載重量測（合併後未重量）、真機。未推送，待戴良維核准。
## 2026-12-29 小卡：FIX-21 模組頁載重拆分（分支 `fix-line-e2`，未推送）

根源：模組頁把九個模組全文（`units`）傳給播放器等 client 元件，只為算 started/finished 與組裝期末報告，HTML/RSC 每頁都背整門課。拆分：頁面只帶當前模組第一節，其餘節由新靜態路由 `/course-units/backward-design/<m>/<locale>` 按需載入（預渲染 JSON，載入中/失敗重試文案中英同步）；其他模組只傳 id（marks 改讀已存進度 `progressMark`）；期末組裝改讀已存寫作（`storedProgress`）；M0 診斷/M1 分析報告改用瘦身來源（`diagnosticSource`/`analysisSource`，等值測試鎖定）；播放器訊息只傳用到的子集（`playerMessages`）；保存進度改合併寫入（`mergeProgress`），未載入節的答案不會被洗掉；順修 FIX-18 漏接的 locale 傳遞（UnitPlayer→BlockView→Check）。量測（build 預渲染檔，暫時略過既有 TS 錯誤量測、未提交該設定）：改前 zh HTML 296,601–302,081B／RSC 約 268KB、en HTML 344,743–349,626B／RSC 約 315KB；改後 zh HTML 33,707–47,214B／RSC 21,383–31,783B、en HTML 35,551–49,190B／RSC 22,577–33,221B，九模組雙語全 ≤80KB；HTML gzip 最大 13,692B，按需 JSON 最大 49,691B（gzip 14,134B），Slow 4G（1.6Mbps）估算 HTML+JSON 傳輸約 0.14 秒（估算、非真機節流實測）。本機 server 實測：m1 頁 200（43,091B，第一節在 HTML、第四節文字不在）、JSON 200（45,683B，6 節完整）、不存在模組 404。驗證：npm test 155/155（新增 module-payload 6 項）、lint 0 錯誤（5 既有警告）、tsc 僅剩既有 bd-dedup 5 項（改前另有 locale 2 項已修；完整 build 因此仍需該 5 項先修）。未驗證：真瀏覽器走查（載入中畫面、回訪接續、完成後概念標記）、真機 4G、部署後 CDN 快取。內容檔本身未拆檔（每 Lesson 一檔屬 FIX-29）。未推送，待戴良維核准。
## 2026-12-29 小卡：工單第二線 FIX-16/17/18（分支 `fix-line-d`，未推送）

FIX-16 工作表檢查：AI 假設「還缺什麼」不再預填證據任務欄（留在假設本身）；按檢查時必填空白逐格列出缺漏，不再假通過。FIX-17 首頁分流：雙門免展開直接可見、首頁一個主按鈕、聚光導覽不自動彈出（說明中心重播主動開啟才開）、刪「認識這個網站／自行探索」入口卡。FIX-18 英文標點與列印：共用元件標點依 locale（新增 lib/punct.ts，英文頁全形標點 0）、麵包屑 m0–m8 顯示模組名、列印時 reveal 強制顯示不空白。驗證：npm test 142/142、lint 0 錯誤（5 既有警告）、check:content 通過；tsc 僅既有 PageProps/LayoutProps 30 項（worktree 無產生型別，與基準相同）。未驗證：390px/桌機截圖、首次造訪走查、列印預覽截圖、真機。未推送，待戴良維核准。
## 2026-12-29 小卡：工單第一線 FIX-01/03/04/05/06（分支 `fix-line-a`，未推送）

FIX-01 gitleaks CI（增量掃描、自訂金鑰檔規則，本機 binary 實測乾淨 exit0／金鑰檔 exit1，Actions 未實跑）；FIX-03 72 處挖空還原＋9 處疊字修復，grep 見英文版=0、疊字=0，語言測試教學例句白名單、內容 lint 禁佔位字；FIX-04 同意文案改 Cloudflare Workers AI Llama 3.3，model 欄位固定實際模型；FIX-05 麵包屑 courses 層改指 academy，路由爬測 missing=[]；FIX-06 text 區塊依空行切段。驗證：npm test 140/140、lint 0 錯誤（5 既有警告）。未驗證：Actions 實跑、M5/課程頁截圖、真機走查。未推送，待戴良維核准。

## 2026-12-29 小卡：M1 依戴良維設計重做（分支 `bd-m1-foundations`，未推送）

戴良維提供 M1 完整設計（120 分鐘 6 節、理論地圖＋共同語言＋第一次專業診斷、產出原始教案問題分析報告），據此重做 M1，取代原九段版。1.1 備課模式 15 分（星期日晚情境、備課順序分類、四種起點、投入與成果、出口任務）；1.2 雙陷阱 20 分（歷史與地理案例、教案偵探 5 情境檢核、迷思澄清、陷阱檢核表）；1.3 核心理念 20 分（定義、旅行類比、設計順序與教學順序、五原則、方法卡含出處、第一組術語 8 個、術語配對 4 題）；1.4 三階段 30 分（三組術語各 8 個、現在完成式三階段示例、三階段 12 卡分類）；1.5 對比案例 20 分（英文／國文／對外華語三對照、公民教案對齊錯誤分析）；1.6 適用與限制 15 分（八情境、限制、六迷思、三分鐘逆向設計工具、整合報告甲乙丙丁＋規準自評做到／還沒做到）。新增 glossary 術語卡區塊（型別、schema、驗證、播放器可展開：白話解釋／實例／易混淆／之後深化模組），共 32 個術語分層介紹。完成後彙整原始教案問題分析報告（確定性彙整、非分數）可下載，存本機。文案全「您」、不用「結業」、不顯示分數等級；中英同步、無 emoji、ADHD 播放器沿用；M0、M2–M8 與課程 meta 語意比對逐字未動。驗證：check:content 通過、lint 0 錯誤（5 既有警告）、npm test 122/122（新增 M1 六節時數／偵探 5 題／術語 32 個／12 卡分類／報告彙整測試）、tsc 通過。偏差：未另設 10 題概念測驗與權重計分（與不顯示分數原則衝突，改以偵探、配對、分類檢核）；備課順序與分類用點選不用拖曳；報告丙與自評用可複選不用逐項是／否表。未驗證：真瀏覽器走查、手機版面、build（VM 連不到 Google Fonts 既有限制）、真人試用、專家審查。未推送、未部署，待戴良維核准。

## 2026-12-29 小卡：M0 依戴良維設計重做為課前診斷模組（分支 `bd-m0-diagnostic`，未推送）

戴良維提供 M0 完整設計（體驗式課前診斷、60 分鐘 5 節、產出個人診斷檔案、M0–M8 首尾呼應），據此重做 M0，取代原九段版。0.1 看見最終成果 8 分（陳老師虛構案例 92%／4/30、初始判斷不揭露解析、改造前後對照、八週旅程、學習方式、期待與要求確認）；0.2 備課習慣 12 分（習慣調查 3 題含可複選、18 項自評量表六面向、6 題情境診斷）；0.3 分析看似成功的課 15 分（示範教案、證據分類點選、缺口三問、揭露後續結果與替代原因提醒、重新判斷）；0.4 選擇改造單元 10 分（條件、跨學科範例、專案表、真實／模擬標示）；0.5 建立個人診斷檔案 15 分（原始教案、困境可複選、初始假設、個人目標）。新增三種互動區塊 scale／multi／sort（型別、schema、驗證、播放器、進度保存），證據分類用點選不用拖曳（鍵盤與手機可用，全部選完才顯示參考分類）。完成後顯示個人診斷檔案（自評平均與情境判斷分開、建議重點模組、正式能力尚未評定）並可下載；M8 完成畫面顯示 M0 起點對照。文案全「您」、不用「結業」、不顯示正式能力等級；既有 24/28、32%、9/28 示範數據在 M1–M8 未更動（語意比對確認 M1–M8 逐字相同）。中英同步、無 emoji、ADHD 播放器沿用。驗證：check:content 通過、lint 0 錯誤（5 既有警告）、npm test 121/121（新增 M0 五節／18 項／6 題與診斷彙整測試）、tsc 通過。未驗證：真瀏覽器走查、手機版面、build（VM 連不到 Google Fonts 既有限制）、真人試用、專家審查。未做：教案檔案上傳（改貼上文字或簡易表格）、成長夥伴主動回饋（報告為確定性彙整）、等值情境測驗（M8 目前顯示起點對照，未重測自評與情境題）。未推送、未部署，待戴良維核准。


## 2026-12-28 小卡：學院科目卡移除核心／專精標籤（分支 `open-agentic-section`，未推送）

戴良維裁示科目卡「共同核心」字樣不需要留。移除華語軌科目列的共同核心／華語專精標籤與對應 CSS、中英訊息鍵（英文軌本無此標籤）；學院介紹文案的共同核心＋專精說明保留。驗證：lint 0 錯誤（5 既有警告）、npm test 119/119。未驗證：真瀏覽器畫面。未推送、未部署，待戴良維核准（與 Open Agentic 專區同分支一併推送）。

## 2026-12-28 小卡：首頁 Open Agentic 專區（分支 `open-agentic-section`，未推送）

戴良維指出網站沒提到 Open Agentic，而這是重要特性。首頁主行動之後新增專區「Open Agentic Web：把培訓帶到您身邊」：三步驟（在自己的 AI 說困難→經同意邀請代理人→微課程陪改一小步交回摘要）、三 agent 介紹（成長夥伴／卡點診斷員／教學導師）、明說同意前不連線、老師掌控；誠實標示跨站示範呼叫端尚未公開部署、站內可先試同一流程。關於頁新增「Open Agentic Web 的精神」：開放、互通、老師掌控與目前狀態。中英同步、您稱呼、無 emoji，專區在主行動之後不破壞一次一件事。驗證：lint 0 錯誤（5 既有警告）、npm test 119/119（語言測試專有名詞清單加入 Open Agentic Web）。未驗證：真瀏覽器畫面、build（VM 連不到 Google Fonts 既有限制）。未推送、未部署，待戴良維核准。

## 2026-12-28 小卡：favicon 未更新修復（分支 `favicon-cache-fix`，未推送）

戴良維截圖分頁圖示還是舊的。根源：`app/icon.svg` 舊佔位圖仍在版控，Next.js 檔案慣例優先於 metadata icon 設定，分頁一直用舊圖。修復：刪除 `app/icon.svg`；metadata icon 與 manifest icons 改 `/logo/oew.svg?v=2` 破快取。驗證：`npm run build:agent` 成功且 `public/logo/oew.svg`、`public/manifest.webmanifest` 確實複製存在；lint 0 錯誤（5 既有警告）、npm test 119/119。未驗證：真瀏覽器分頁圖示、完整 build（VM 連不到 Google Fonts 既有限制）。未推送、未部署，待戴良維核准；推送時注意 `app/icon.svg` 是刪除檔。

## 2026-12-28 小卡：導覽列消失修復（分支 `nav-focus-fix`，未推送）

戴良維截圖：大綱頁與微課程頁整條導覽列不見。根源：專注模式狀態存在本機 `oew:calm:v1` 且全站套用（`body.focus-mode` 隱藏 header／footer／麵包屑），在課程頁開啟後到其他頁仍隱藏，而那些頁沒有關閉開關，導覽列就一直消失。修復：專注模式改為僅當次頁面有效（FocusToggle 本地狀態，離開頁面自動移除 class），`parseCalm` 永遠回傳 `focus: false`，舊儲存值不再隱藏導覽列；所有頁預設顯示導覽列，動效偏好維持儲存。中英同步（無文案變更）。驗證：lint 0 錯誤（5 既有警告）、npm test 119/119（preferences 測試鎖 stored focus 不隱藏導覽）。未驗證：真瀏覽器畫面、build（VM 連不到 Google Fonts 既有限制）。未推送、未部署，待戴良維核准。

## 2026-12-28 小卡：華語軌五領域分組＋logo 破圖修復（分支 `academy-domains-logo`，未推送）

戴良維指出英文軌科目分五大領域，華語軌也應如此。華語軌改比照英文軌五領域呈現（共同核心 11＋華語專精 C01–C12＝23 科，每科標共同核心／華語專精）：Ⅰ教育基礎 01–04；Ⅱ語言教育專精 06＋C01–C08；Ⅲ課程與教學 11、12＋C09–C11（延伸 13 教材／14 評量／15 數位）；Ⅳ課室與教育實踐 18＋C12（延伸 16 班級經營／17 差異化）；Ⅴ教師專業與教育治理 19–21。英文軌維持 21 科五領域。logo 破圖根源：`agent/build.mjs` 每次 build 整包刪除重建 `public/`，手放的 `public/logo/oew.svg` 與 `public/manifest.webmanifest` 被刪，部署後 404。修復：來源移到 `assets/brand/`（logo SVG＋manifest），build 時複製進 public；導覽列與 favicon 引用維持 `/logo/oew.svg`。中英同步、您稱呼、無 emoji。驗證：lint 0 錯誤（5 既有警告）、npm test 119/119（新增華語五領域分組測試）、tsc 通過、本機 `npm run build:agent` 後 `public/logo/oew.svg` 與 `public/manifest.webmanifest` 確實存在。未驗證：真瀏覽器畫面、完整 build（VM 連不到 Google Fonts 既有限制）、部署後 logo 載入。未推送、未部署，待戴良維核准。

## 2026-12-28 小卡：逆向設計 M2＋M4＋M5 模組（分支 `bd-m2-m4-m5`，未推送）

戴良維裁示依藍圖順序續做。內容 `content/courses/backward-design.json` 新增 M2 成果、M4 證據、M5 表現任務與規準，各 3 小時（180 分鐘）、九段（情境→診斷→概念→示範→引導→獨立→回饋→遷移→反思），現在完成式案例貫穿（24/28、32%、9/28 示範數據未更動）。M2 產出學習成果表（期末「預期學習成果」）、M4 產出成果與證據對照表（期末「形成性評量」基礎）、M5 產出完整第二階段設計表（期末「表現任務」＋「評量規準」），皆存本機瀏覽器；規準只寫描述、不顯示分數等級。路由沿用 `[moduleId]`（m2／m4／m5）與 UnitPlayer（步驟進度、分鐘、專注模式、計時器、回訪接續）；大綱頁 M2／M4／M5 卡標「現在可以上」並連到模組頁，M3／M6／M7／M8 即將開放；課程 intro 與大綱狀態文案同步。中英同步、中文稱呼老師用「您」、無 emoji、試行草稿未經專家審查。驗證：`npm run check:content` 通過、lint 0 錯誤（5 既有警告）、`npm test` 118/118（bd-modules 更新鎖五模組時數 60／120／180／180／180）、`tsc --noEmit` 通過。未驗證：真瀏覽器走查與手機版面、build（VM 連不到 Google Fonts 既有限制）、真人試用、內容專家審查。未推送、未部署，等戴良維核准。下一步：M3／M6／M7／M8 依藍圖順序。

## 2026-12-28 小卡：學院華語軌科目可見修復（分支 `academy-mandarin-visible`，未推送）

戴良維回報華語教學科目是空的。根源：切換華語軌是同路徑換 searchParams，Motion 捲動浮現只依 pathname 重新觀察，新區塊永遠停在透明狀態；未開放學科降級（變灰變小）也讓科目像不存在。修復：Motion 依 pathname＋searchParams 重新觀察（layout 以 Suspense 包裹）；學院科目區塊移除 reveal 不藏內容；未開放科目名稱恢復正常字色字級，每科加「即將開放」狀態標籤（英文 Coming soon）；英文軌同步。驗證：lint 0 錯誤（5 既有警告）、npm test 115/115、tsc 通過。未驗證：真機畫面、build（VM 連不到 Google Fonts）。未推送、未部署，待核准。

## 2026-12-28 小卡：首頁視覺修復（分支 `homepage-visual-fix`，未推送）

戴良維截圖回報很醜：左邊內容被切、紅線橫貫、卡片巨大下半空白、字級過大。根源：「今天先做一件就好」區塊無容器 class 貼左緣；WelcomeGuide 紅色 border-top 橫貫；卡片 grid 等高拉伸＋內距過大；hero 標題 4rem。修復：hero 統一容器（標題/定義句/今天先做一件對齊同一邊距）、標題降至 clamp 上限 3rem、移除 welcome 紅線改細綠線、卡片 align-items:start 不等高拉伸、內距 space-4→space-3、卡片標題降級、卡片頂線紅改深綠、「其他入口」摺疊對齊容器。驗證：lint 0 錯誤（5 既有警告）、npm test 115/115。未驗證：真機桌面/手機實際畫面、build（VM 連不到 Google Fonts）。未推送、未部署，待核准。

## 2026-12-28 小卡：ADHD 友善改版（分支 `adhd-friendly`，未推送）

戴良維裁示網站對 ADHD 老師不友善，照六原則改版，不宣稱醫療效果、文案不標籤使用者：1) 一次一件事——首頁「今天先做一件就好」＋約10分鐘，第一堂課為唯一主按鈕，共同實驗與學院降次要，雙門收進「其他入口」摺疊；2) 切小塊——大綱期末任務清單、說明中心各主題改摺疊卡片，重點先行；3) 進度看得見——課程步驟完成打勾（aria 標已完成）、第幾步/共幾步＋約剩幾分鐘；4) 隨時可停可接——首頁接續卡擴及所有狀態（不再只提醒回報），課程頁回訪顯示「接著上次：第X步已打開」；5) 專注模式——課程頁開關隱藏選單/頁尾/麵包屑，動效一鍵關在頁尾，偏好存本機 oew:calm:v1（lib/preferences.ts）；6) 時間感——任務標約幾分鐘、可選5分鐘計時器無壓力文案。中英同步、您稱呼、無 emoji、稿紙視覺、reduced-motion 尊重。驗證：lint 0 錯誤（5 既有警告）、npm test 115/115（新增 preferences 測試2項）、tsc 通過。未驗證：真機專注模式/計時器/摺疊感受、手機版面、build（VM 連不到 Google Fonts），需部署後真機看。未推送、未部署，待核准。

## 2026-12-28 小卡：聚光式分步導覽（分支 `spotlight-tour`，未推送）

戴良維確認要聚光式分步導覽。原生實作（components/navigation/SpotlightTour.tsx，無新相依）：遮罩挖洞高亮真實元件（data-tour 錨點：首頁雙門、第一堂課卡、學院入口、選單說明、我的學習，共五步），每步標題＋一句說明＋步驟指示與圓點、上一步/下一步/略過/完成、Escape 關閉、左右方向鍵、焦點進提示框；提示框依空間放目標下方或上方，手機不遮目標；捲動定位跟隨、resize 重量；錨點缺失跳過不空白遮罩；reduced-motion 關閉轉場與平滑捲動。首次造訪自動啟動一次，首頁任務入口「認識這個網站」與說明中心重播可再啟動（取代舊四步介紹面板）；狀態存 oew:guidance:v1 的 tour 欄位，與 welcome 及學習進度分離，完成/略過不重播，舊存檔無 tour 欄位視為未看過。中英同步、您稱呼、稿紙視覺紅筆框、無 emoji。驗證：lint 0 錯誤（5 既有警告）、npm test 113/113（新增 tour 狀態測試）、tsc 通過。未驗證：真瀏覽器聚光定位與手機提示框位置、build（VM 連不到 Google Fonts），需部署後真機看。未推送、未部署，待核准。

## 2026-12-28 小卡：導覽與視覺改版（分支 `navigation-visual-redesign`，未推送）

戴良維回饋導覽草率、只有文字連轉場特效都沒有；依走查清單改版：每頁一個主按鈕（.btn-primary/.btn-secondary 全域層級）、首頁任務入口改圖示卡片、學院未開放學科降級、大綱模組表改卡片且學習成果收合、大綱→微學習過渡說明與麵包屑標籤一致（微學習：現在完成式）、狀態詞統一（即將開放/尚未開始）、移除內部備忘文案（頁尾建置中、課程入口說明改老師語言）、我的學習空狀態主按鈕與五種進度收合、說明中心卡片化。動效：template 頁面轉場、Motion.tsx 捲動浮現（IntersectionObserver，無 JS 內容可見）、卡片懸停浮起、頁首黏性＋紅筆底線動畫、單元進度條、紅筆圈記手寫動畫沿用；全部尊重 prefers-reduced-motion。圖示 inline SVG（components/Icon.tsx），不用 emoji。中英同步、您稱呼。驗證：lint 0 錯誤（5 既有警告）、npm test 112/112、tsc 通過。未驗證：真機動效與手機版面、build（VM 連不到 Google Fonts），需部署後看。

## 2026-12-28 小卡：網站導覽 P0（分支 `navigation-p0`，未推送）
- 戴良維採用導覽規格（NAV-01~05 P0）：全站選單巢狀頁所在位置標示（▸＋底線＋「目前位置」，非只顏色）、多層頁麵包屑、手機選單橫向捲動、說明入口進主選單。
- 首頁首次任務入口「今天，您想從哪裡開始成長？」：解決教學困境／提升專業能力／繼續未完成任務（僅有真實進度時顯示）／認識這個網站四步介紹／自行探索；可關閉不重播，Escape 關介紹，狀態存本機 `oew:guidance:v1` 與學習進度分離。
- 情境提示：微課程頁與課程頁目的句＋下一步引導，不阻擋操作。說明中心最小版 `/[locale]/help`：六主題連真實頁＋重播引導（只重設引導）。
- 無假入口（Studio/Assessment/Community 不建新入口）、站上不顯示分數等級、中英同步、中文稱呼老師用「您」、稿紙視覺無 emoji。
- lint 0 錯誤（5 既有警告）、npm test 112 項全過（新增導覽測試 4 項）、tsc 通過。未驗證：真瀏覽器畫面/鍵盤走查、手機版面、build（VM 連不到 Google Fonts 既有限制）。未推送、未部署，待核准。

## 2026-12-28 小卡：首頁三層說明（分支 `homepage-three-layers`，未推送）
- 戴良維裁示：老師第一眼要看懂 OEW 是培訓與共同實驗空間、學院是共同核心＋英文/華語專精的師培地圖、第一堂課是逆向設計（現在完成式為例），不講成只教逆向設計或提供教案。
- 首頁標題下加定義句；雙門下方加「第一堂課」卡（連課程頁）與「線上學院」入口卡（連學院頁）；中英同步，中文稱呼老師用「您」。
- lint 0 錯誤（5 既有警告）、npm test 106 項全過。未推送、未部署，待核准。


## 2026-12-28 小卡：公開部署後檢查與回饋 Worker
- 網站已公開部署 Vercel（main 73cab07，部署保護已關閉）：https://open-educator-web-2-0-git-main-alvinthisis-8540s-projects.vercel.app
- 官方 check_site（cognizant-ai-labs/agentic-web conformance）對公開網址 /zh/micro-course：檔案面 22 項全 PASS（S1/S2、M1-M5、L1、N1-N12、F1、R1）；頁面檢查因 VM Chrome 無法啟動（Hatch WebGL domain policy）未完成，工具原文：The files meet the Stage 1 criteria, but the page check didn't finish。VM DNS 回假位址（198.18.x）會被官方位址守衛擋下，檢查時以真實公開 IP 覆寫 DNS 解析，未改工具判準。頁面檢查須在能跑 Chrome 的機器重跑後才能宣稱官方檢查通過。
- 新增 workers/feedback/：POST 存 KV（FEEDBACK_KV）、GET /export 需 Bearer EXPORT_TOKEN；wrangler.jsonc 與 README 部署步驟齊，測試 3 項通過。未部署、未推送；部署後設 Vercel FEEDBACK_WORKER_URL。

## 目前狀態（2026-12-26）
- SPEC v0.6 已由戴良維審定，取代 v0.5：微課程 agent 可被其他人的 AI 經同意邀請合作、培訓走到老師卡住處、網站是回來受培訓的家；Open Stack 更正為小卡提案、降可選展示（peer 非比賽門檻）；站內門二與外部邀請統一流程、三卡降摘要；公開 network 只發布成長夥伴、卡點診斷員、教學導師三個 agent；模型 DeepSeek V4.1 Flash :1017 經 Cloudflare Worker 預設模式，每月 US$20 硬上限。
- 預設模式 spike（Claude，2026-12-26）五項完成：跨網域載入／委派／site action、Worker 限流熔斷、模型比較（DeepSeek 多層欄位 30/30）、參考 runtime 行為、官方 check_site 本機 PASS。證據與未驗證清單見 SPEC 附錄 A；公開 HTTPS 重跑前不得宣稱官方檢查通過。
- 票務依 v0.6 調整：新增票 19（微課程 network 與 runtime）、票 20（示範呼叫端與交回）；票 07 拆為 Open Stack 可選展示；票 05 拆兩步（第二步不等票 03，2026-12-27 裁示）；票 06 改站內微課程入口；票 11 前置移除 07。關鍵路徑：02→19；02→04→05 第一步→08；到齊後→20→11→12。
- 票 01 已合併 main（PR #1，642205b）。票 02 分支 feat/course-tracer-unit1 完成（f930087），待小卡獨立驗收，未合併、未部署。Vercel 未綁定、Supabase 未建立（2026-12-25 查證）。
- 下一步：小卡獨立驗收票 02；票 19 正式開工（部署與使用 Ollama key 前須戴良維核准）。

---
## 歷史紀錄（2026-12-24）
## 目前狀態
- Repo 建立：2026-12-24，公開，預設分支 main。1.0 repo（Open-Educator-Web）未更動，維持上線備援。
- `SPEC.md` v0.1 已推上 main（commit d8aa4c5）：Next.js＋Vercel＋Supabase、雙門首頁、21 科五大領域、原生 LMS、逆向設計三單元切片、共同實驗兩週三層、成長檔案私人預設、9 個代理人、Open Agentic Web 互通重驗、雙語中文為主、資料模型與 RLS、分期與驗收標準。
- 程式碼：票 01 Next.js 骨架已在分支 `feat/nextjs-skeleton` 完成，2026-12-24 經戴良維核准推上同名遠端分支；待小卡驗收，未合併 main、未開 PR、未部署。Supabase 專案未開，Vercel 未綁定。

## 已定案（2026-12-24 戴良維裁示）
- 使命：讓老師得到受教育與培訓的機會；首頁感覺「我可以一起試」；雙門並列（本輪實驗＋我的卡點）。
- 共同實驗：兩週一輪、同一主題大家一起試、三層參與（旁觀／試一次／完整）；初期編輯部出題，後期老師提案投票；第一輪「AI 的答案，錯在哪裡？」一個似是而非的關鍵錯誤。
- 成長檔案：主要給老師自己回顧，預設私人，分享逐筆同意；不排名不打分。
- 學科：二十一科五大領域定案（SPEC §4）。
- LMS：原生自建，Moodle 只作參考；第一堂課逆向設計三單元垂直切片，整條路走完；雙語同步、中文為主。
- 技術：Next.js＋Vercel＋Supabase；未登入 local-first 免註冊。
- 新 repo 名 Open-Educator-Web-2.0；賽後接管時再評估改名互換。

- 視覺（戴良維，票 01 執行中裁示）：2.0 配色不必延續 1.0 黃綠色票，以有質感為準。Claude 採用「稿紙、藍黑墨水、紅筆」：冷白紙面、淡綠格線、藍黑文字與深色面，紅色只用於批改記號。SPEC §10「沿用 1.0 黃綠色票」尚未改寫，待戴良維或小卡更新。
- 語言（戴良維，2026-12-24 票 01 期間裁示）：兩種語言各自獨立。中文頁只用中文、英文頁只用英文，頁面上不並列對照；中文頁只保留專有名稱 Open Educator Web、Open Stack、AI。AGENTS.md「術語中英對照」與 SPEC §5.4「術語保留英文對照」、§8.2 的 planned 標示字樣尚未配合改寫，票 02 課程內容動工前需先更新。

## 未定事項（SPEC §13）
能力架構版本（78 項五級 vs 15 領域）、網域與 1.0 下線時機、提醒管道、投票轉換判準、商業模式與成本上限、語音反思隱私、授課代理人模型來源。

## 已知環境問題
- Codex 在小卡 VM 的執行元件缺失（code-mode host 不存在），2026-12-24 派工四票因此失敗、無檔案更動；修復前實作派 agy（需自動核准旗標）或補習班電腦 Claude。
- GitHub 連接器無建 repo 權限；建 repo 走瀏覽器，推檔案走連接器正常。

## 下一步（待戴良維裁示順序）
1. 審定 SPEC.md v0.1。
2. 建 Next.js 骨架（App Router、雙語路由、雙門首頁殼）＋ Supabase 專案與 RLS 初始 schema。
3. 逆向設計三單元雙語內容（中文定稿先行）→ LMS 切片實作 → 交叉驗收。
4. Open Agentic Web 互通：公開 agent network JSON、Open Stack peer composition 重驗、官方檢查。
5. 黑客松投稿材料（英文文案、截圖、兩分鐘影片），截止 2027-01-12 00:00 台北。

## 紀錄
- 2026-12-24：repo 建立；SPEC.md v0.1 推上 main（d8aa4c5）；AGENTS.md 與本檔建立。
- 2026-12-24（Claude）：票 01 Next.js 骨架，分支 `feat/nextjs-skeleton`。
  - 做了什麼：`/zh`、`/en` 雙語路由，根路徑導向 `/zh`，切換語言停留同頁；雙門首頁；七區頁面殼；21 科五大領域；18 個代理人名冊（全部標 planned）；i18n 字典與缺譯 fallback；CSS variables 色票；`.env.example`；README 啟動說明。
  - 驗證層級：只到本機（Windows、Node 24.19、Chrome）。`npm run build`、`npm run lint`、`npm test` 通過；正式建置版逐頁自動檢查通過（14 頁、1280／390／320px）。未做：CI、部署、實機手機、Safari／Firefox、真人試用、獨立驗收。
  - 未完成：診斷、課程、登入、書庫連線與代理人皆未實作，頁面已標示。
  - 待裁示：
    1. 派工單 WORK-ORDER-01 不在 repo，本次依使用者訊息內的規格執行。
    2. SPEC §3 的 Pathway 與 Assessment 不在票 01 的七區內，未建頁。
    3. SPEC §8.1 與 §8.2 的舊編號 5、6 重複，名冊採 A／B／I 編號。
    4. SPEC §8.2 規定只有成長夥伴直接面對老師，但教學導師「住在課程裡實際教學」，兩者關係需釐清（影響票 03）。
    5. SPEC §3 把成長檔案標為需登入，§2、§14-4 則承諾未登入可用本機資料。頁面未提登入。
  - 下一步：小卡驗收票 01；通過後由戴良維決定合併，再開始票 02。
- 2026-12-24（Claude）：票 01 小卡驗收為有條件通過，修正兩項，同一分支。
  - Academy 第 11 科「課程設計」底下標示第一堂課「如何教現在完成式」（Teaching the Present Perfect with Backward Design）即將開放；頁首改為「第一堂課準備中，其餘學科陸續開放」，中英同步。
  - `package.json` 加上 `engines.node` `>=22.18`，與 README 一致（`package-lock.json` 同步）。
  - 驗證（本機）：`npm run lint`、`npm test`（2 項）、`npm run build` 通過；`/zh/academy`、`/en/academy` 皆看得到第一堂課標示；全站自動檢查 358 項通過。
  - 下一步：小卡複驗；戴良維核准後才合併 main。
- 2026-12-24（Claude）：依裁示分開兩種語言，同一分支。
  - 中文頁移除學科、領域、第一堂課的英文對照，以及代理人英文代號；「規劃中（planned）」改為「規劃中」。英文頁內容不變。
  - 新增 `tests/languages.test.ts`：中文字典混入英文、英文字典混入中文、英文缺譯，任一項都會讓 `npm test` 失敗。
  - 驗證（本機）：`npm run lint`、`npm test`（5 項）、`npm run build` 通過；全站自動檢查 360 項通過；14 頁逐頁掃描，除語言切換連結外沒有另一種語言。
- 2026-12-26（Claude）：預設模式 spike，分支 `spike/default-mode`，2026-12-26 經戴良維核准 push 並開草稿 PR；未合併、未部署。
  - 做了什麼：`spikes/default-mode/` 收錄 Worker、兩個測試網站、測試、模型實測的原始結果與 `REPORT.md`，給票 19 參考，不是票 19 的實作。
  - 依戴良維裁示：模型鎖 `deepseek-v4.1-flash:1017`；每 session US$0.05；每 IP 每天 10 個 session。創辦人故事由 OEW 頁面呈現，不用跨站 `get_story`。
  - 驗證層級：只到本機。帳本 10、Worker 18、瀏覽器 9、runtime 19 項通過（假模型）；真模型實測與官方 `check_site.mjs` PASS 是在改上限之前跑的。
  - 未完成：schema 檢查與重試、三個 agent、公開 HTTPS、獨立驗收，都屬票 19。
- 2026-12-27（Claude）：SPEC 0.6.1 補正，分支 `docs/spec-0.6-rulings`（從 main 8c6216c 開出），草稿 PR，只改文件。
  - 做了什麼：票 05 第二步不等單元二（戴良維裁示）；故事改由 OEW 頁面呈現、不分享 `get_story`；示範呼叫端的同意卡須顯示全文；AGENTS.md 兩句同意原則；票 09、13 改稱程式規則；票 09、10、14 前置寫明是 05 第二步。
  - 驗證層級：只核對文件之間的前置與用語，沒有執行測試。
  - 下一步：戴良維審閱，決定是否合併。
- 2026-12-24（Claude）：票 02 課程 tracer，分支 `feat/course-tracer-unit1`（從 main 32cbabf 開出）。
  - 做了什麼：課程內容格式（JSON 內容、JSON Schema、跨區塊檢查）；第一堂課單元一中英雙語五步（看班級、判斷、翻開寫作、錯位診斷、反思）；課程目錄頁與單元播放器；Academy 第 11 科可進入課程；進度存 `localStorage`，可續學、可重新開始；術語表 `content/glossary.ts`。新增開發依賴 `ajv`（執行 JSON Schema 驗證，不進瀏覽器）。
  - 標示：試行草稿，未經專家審查（Draft pilot）；案例標為示範用彙總資料；回饋標明事先寫好、不是 AI 產生。
  - 驗證層級：只到本機（Windows、Node 24.19、Chrome）。`npm run lint`、`npm test`（17 項）、`npm run build` 通過；壞內容使 build 失敗並指出位置；單元一中英各在 1280／390／320px 走完一遍；全站自動檢查通過。未做：CI、部署、實機手機、Safari／Firefox、真人試用、專家審查、獨立驗收。
  - 待裁示：
    1. 票面寫「僅 9/28 嘗試」；1.0 原稿（MOD-C01）的定義是「嘗試使用超過一次」，32% 是「嘗試的結構中用對的比例」。數字未動，頁面採原稿定義，SPEC §5.4 建議補上。
    2. 票面「術語中英對照」與「中英頁各自獨立」不能同時照做。頁面不並列，對照放在術語表並由測試檢查；中文頁標示用「試行草稿」而非 Draft pilot。
    3. SPEC §5.5 的審查狀態沒有 Draft pilot，schema 多加了 `draft-pilot`。
    4. 中文頁保留兩句英文例句，因為那是老師要教的語言；例句由 Claude 撰寫，待審查。
  - 未完成：單元二、三（票 03、04）、狀態機與成長檔案（票 05）。
  - 下一步：小卡驗收票 02。
- 2026-12-26（Claude）：票 19 微課程 agent network，本機分支 `feat/micro-course-network`，建立在 `feat/course-tracer-unit1`（票 02）之上，因為流程要打開單元一。未推送、未部署。
  - 做了什麼：三個 agent（成長夥伴、卡點診斷員、教學導師）的 network、manifest 與 CORS；`/zh/micro-course`、`/en/micro-course`；預設模式 Worker（`workers/default-mode/`）；示範呼叫端（`agent/caller/`）。官方 runtime 原樣放在 `agent/vendor/agentic-web/`，沒有改動。
  - 假設的格式檢查放在 Worker：失敗重試一次，再失敗改用固定規則模式，並在畫面上明說。
  - 創辦人故事選「OEW 頁面顯示」，不分享 `get_story`；故事頁面屬於票 20，這裡沒有做。
  - `/invite/agent-manifest.json` 給其他網站的 AI 邀請用，和根目錄那份用同一份 network，但不列 actions。原因：manifest 只要列了 actions，呼叫端就會載入 bridge；bridge 壞掉時整個邀請會卡住。
  - 同意卡顯示完整送出內容，一段對話只邀請一次。示範呼叫端自己的 AI 也用 OEW 的 Worker，所以邀請之前的對話就會經過 Worker，頁面上有寫。
  - 驗證層級：只到本機、假模型、Chrome。`npm run build`、`npm run lint`（0 錯誤、2 警告）、`npm test` 31 項、Worker 23 項、流程 22 項通過；官方 `check_site.mjs`（2775370）以 `--local-site` 執行結果 PASS。未做：真的模型跑這份三 agent network、公開 HTTPS、公開網址的官方檢查、部署後的紀錄檢查、Safari／Firefox、實機手機、獨立驗收。
- 2026-12-27（Claude）：票 04 工作表與票 05 第一步，本機分支 `feat/worksheet-portfolio`，建立在 `feat/micro-course-network`（票 19）之上，因為主線要從微課程頁接到單元一與工作表。未推送、未部署。
  - 票 04：單元三開放，11 個欄位，現在完成式與 take／cost 兩份範例；教案自動存在瀏覽器，可下載 Markdown、列印；10 條檢查規則（成果看不見、證據只看選答案、任務附提示、缺嘗試率或數字、活動停在填空、沒拿掉提示、缺平行任務等）。
  - 一小步、預測、對照三格不預填，範例只放在旁邊。缺成果、證據任務、活動、一小步或預測任一格，不能標記完成。
  - 票 05 第一步：成長檔案頁列出困難、假設、一小步、預測與單元一進度；回來時接續提問；匯出 Markdown 與 JSON；可逐筆刪除。課堂回報與反思屬於第二步，頁面標示即將開放。
  - 紀錄格式與票 06 共用，key 是 `oew:portfolio:v1`。
  - 驗證層級：只到本機、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 49 項、`npm run build`、工作表瀏覽器測試 17 項、票 19 流程測試 22 項通過。未做：CI、部署、Safari／Firefox、實機手機、紙本列印、真人試用、獨立驗收。
  - 與規格不同或待裁示：
    1. SPEC §5.4 寫「教學導師在此陪改」。目前的檢查是固定規則，頁面明說不是 AI，沒有接模型。
    2. 兩份範例與檢查文字由 Claude 撰寫，待戴良維審中文。
    3. SPEC §7.1 提到匯出檔可再匯入，票 05 第一步沒有列，尚未做，頁面有說明。
    4. 票 19 的教學導師指示仍寫「目前只有一堂課能上」，合併時要決定是否提到單元三。
  - 下一步：小卡驗收票 04 與票 05 第一步；戴良維決定是否推送。
- 2026-12-27（Claude）：票 06 站內微課程入口，本機分支 `feat/bottleneck-door`，建立在 `feat/worksheet-portfolio`（票 04、05 第一步）之上，因為後段直接接它的工作表與紀錄。未推送、未部署。
  - 做了什麼：首頁門二把老師寫的文字帶到 `/[locale]/micro-course`（只放在記憶體，不進網址、不儲存、不送出）；老師可選 AI 對話或固定選項；確認假設後列出單元一、工作表、一小步與預測的進度；都做完後顯示學習、探索、實踐三卡摘要。
  - 固定選項（`content/option-tree.ts`）：四種情況，每種三個假設，依後兩題的答案改變順序、支持與反證，並各有工作表草稿。頁面標明不是 AI、不分析老師寫的文字。選「都不是」時明說還沒有適合的原因。
  - AI 額度用完、模型故障、格式錯誤或對話載入失敗時，OEW 頁面改用這套固定選項，老師寫過的話會帶過去。示範呼叫端仍用票 19 的通用版本。
  - 驗證層級：只到本機、假模型、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 58 項、`npm run build`、門二流程 14 項、工作表 17 項、票 19 流程 22 項通過；官方 `check_site.mjs`（2775370）以 `--local-site` 執行結果 PASS。未做：真的模型、CI、部署、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 與規格不同或待裁示：
    1. 十二個假設與工作表草稿由 Claude 撰寫，沒有附研究出處，待戴良維審查；頁面標示試行草稿、未經專家審查。
    2. SPEC §5.6 第 4 步的真人故事屬於票 20，這裡沒有做；第 6 步的方法卡與出處仍待票 02 補。
    3. AI 對話選定的假設只預填「還缺的證據」，其他欄位留空，不由程式代寫。
  - 下一步：小卡驗收票 06；戴良維審固定選項的中文，並決定是否推送。
- 2026-12-27（Claude）：票 08 共同實驗第一輪，本機分支 `feat/experiment-round1`，建立在 `feat/worksheet-portfolio`（票 04、05 第一步）之上。未推送、未部署。
  - 做了什麼：首頁實驗門與教學實驗室接到主題頁 `/studio/round-1`（說明、三層參與、四科範例、十四天節奏）；回報頁 `/studio/round-1/report`（試一次三句話；完整含預測、兩次嘗試的人數與證據、反思）；回報寫入成長檔案，可匯出、可刪除。
  - 國文、英文、數學、自然各一份範例，內容在 `content/experiments/round-1.ts`。教師版標出錯在第幾句、為什麼錯、正確說法、學生可能的想法、調整難易的方法；學生版可下載，不含答案。
  - 剩餘天數以台北日期計算。參與人數只算這個瀏覽器（0 或 1），頁面有說明。
  - 紀錄格式：`oew:portfolio:v1` 多一個 `experiments` 陣列，原有欄位不變；沒有這一欄的舊資料照常讀取。每筆 `visibility` 固定為 `private`。
  - 驗證層級：只到本機、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 57 項、`npm run build`、票 08 瀏覽器測試 13 項、工作表測試 17 項、票 19 流程測試 22 項通過。未做：CI、部署、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 待裁示或與規格不同：
    1. 開始日期 2027-01-04 是 Claude 提議的暫定值，待戴良維決定，改 `startsOn` 一處即可；設成 `null` 會顯示「還沒公布」。
    2. 四份範例由 AI 協助撰寫，頁面標示試行草稿，待戴良維與各科老師審查。
    3. SPEC §6 寫第 8–11 天看同儕結果、最後由代理人整理並由編輯部總結。Phase 0 回報只在老師自己的瀏覽器，這兩件事做不到，頁面已改寫並說明；第一輪總結怎麼產生尚未決定。
    4. 找錯教學的研究出處沒有讀到原文，沒有引用；頁面說明尚未證實有效。
    5. 提醒（站內或 Email）沒有做，票面未列。
  - 下一步：小卡驗收票 08。
- 2026-12-27（Claude）：票 05 第二步，本機分支 `feat/practice-report`，接在票 04／05 第一步、票 06、票 08 之後。未推送、未部署。
  - 狀態機：尚未開始、學習中、完成內容、完成教案、等你帶進教室、完成課堂回報、完成反思。狀態由已存的紀錄算出來，沒有可以勾選的地方；「獨立遷移」標示規劃中。
  - 條件：完成內容＝已開放的單元（工作表除外）都上完；完成教案＝教案、一小步與預測已存；等待實踐＝選定要試的日期；完成回報＝日期、有沒有照做、看到什麼、和預測比都填好，人數三格可以全空；完成反思＝三句話都寫。
  - 單元二開放後，新紀錄會納入；已完成內容的紀錄記下當時算進去的單元，不受影響。
  - 回報完成後教案與預測鎖定，避免事後改預測。日期到了，首頁會用當時的一小步和預測提醒回報。
  - 成長檔案新增時間線（做了什麼、發生什麼、我怎麼想），包含共同實驗的回報；匯出檔也包含回報與反思。「我給了什麼」等分享功能。
  - 驗證層級：只到本機、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 77 項、`npm run build`、票 05 第二步 16 項、工作表 17 項、門二 14 項、共同實驗 13 項、票 19 流程 22 項通過。和票 20 試合併：程式沒有衝突，只有說明文件與測試指令清單要手動合併。未做：CI、部署、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 與規格不同或待裁示：
    1. SPEC §7 的語音輸入、代理人成長回顧、Email 提醒不在這張票，沒有做。
    2. SPEC §14.2 全程只在本機走過；公開網址、Safari／Firefox、真老師試用仍缺。
    3. 「等待課堂實踐」要老師選日期才進入，日期之後可以改。
  - 下一步：小卡驗收；戴良維決定是否推送。
- 2026-12-27（Claude）：票 20 示範呼叫端與交回，本機分支 `feat/demo-caller-handback`，建立在 `feat/bottleneck-door`（票 06）之上。未推送、未部署。
  - 做了什麼：示範呼叫端打開 OEW 前，先列出要帶過去的全文；OEW 頁面再給老師看一次，按保存才寫進這台裝置；走完後交回結構化摘要，呼叫端照原文顯示，它的 AI 也讀同一份；沒走完可以先交回，空白欄位不代填；原本的頁面關掉時改用複製文字。
  - 故事頁與跳過的流程做好了，`content/stories.json` 是空的，因為第一則故事的文字還沒核准。沒有故事時，頁面不出現這一步。
  - 單元一新增第 5 步「帶走一個方法」：方法卡附三筆出處、適用與不適用情況。出處查到書目與摘要或二手介紹，沒有讀到全文；頁面有標示，待戴良維審查。
  - 驗證層級：只到本機、假模型、Chrome。`npm test` 63 項、`npm run lint`（0 錯誤、2 個既有警告）、`npm run build`、交回流程 12 項、故事流程 2 項（用標明是測試的假故事）、票 19 流程 22 項、門二 14 項、工作表 17 項、Worker 23 項通過；官方 `check_site.mjs`（2775370）以 `--local-site` 執行結果 PASS。未做：真的模型、CI、部署、公開 HTTPS 的兩個網域、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 與規格不同或待裁示：
    1. 呼叫端原本直接打開單元一，現在改開微課程頁，因為要先給老師看帶過來的內容。
    2. 交回後呼叫端的 AI 會再把摘要送到 Worker 與 Ollama Cloud，按鈕旁有寫。
    3. Norris 與 Ortega（2000）的 DOI 沒有查到可以確認的來源，所以沒有放連結。
    4. 這個分支的 SPEC、AGENTS 與票還是舊版，合併時以 main 的 0.6.1 為準。
  - 下一步：戴良維審故事文字與方法卡；決定是否推送；部署後補公開網址的驗證；小卡驗收票 20。
- 2026-12-27（Claude）：票 03 單元二與教學導師，本機分支 `feat/unit2-tutor`，接在票 04、05 兩步、06、08、20 之後（這條分支已把票 20 合進來，只有說明文件和測試指令清單需要手動合併）。未推送、未部署。
  - 單元二開放，六步：順序、預期成果、可接受的證據、學習活動、三階段排在一起、方法卡。中英各自獨立，全程用現在完成式示範，有正反例比較。
  - 六題檢核，各查一個概念。第一次答錯給針對該選項的提示，第二次再加一層提示，之後才能選擇看答案和解析。答對後也有解析。
  - 教學導師的提示是事先寫好的，頁面明說不是 AI 產生；沒有接模型。
  - 概念進度：自己答對才算，看了解析不算；上完單元、成長檔案與匯出檔都看得到。編輯瀏覽器資料不能跳過題目。
  - 狀態機：從課程目錄開始的新紀錄，要上完單元一與單元二才算完成內容。已記下完成內容的紀錄不變。另補一個缺口：教案先寫好、之後才上完單元時，上完當下就記下來，以後再開新單元也不會倒退。
  - 方法卡四筆出處：Wiggins 與 McTighe（2005）、Bardovi-Harlig（1992）、Schachter（1974）、van de Pol 等（2010）。查到書目與摘要或二手介紹，沒有讀到全文；初步查找沒有找到能確認逆向設計提高成績的統合分析，方法卡有寫明。
  - 票 19 的教學導師指示改了一句：後面還有單元二和工作表，由課程頁面接著帶。沒有用真的模型重測。
  - 驗證層級：只到本機、Chrome。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 87 項、`npm run build`、單元二 12 項、票 05 第二步 16 項、工作表 17 項、共同實驗 13 項、門二 14 項、交回 12 項、票 19 流程 22 項、故事 2 項通過（需要模型的用假模型）。未做：真的模型、CI、部署、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 待裁示或與規格不同：
    1. 單元二的中文、六題檢核與例句由 Claude 撰寫，待戴良維審。
    2. 已裁示（戴良維，2026-12-27）：從微課程來的老師只要上完單元一，寫好教案就能選日期、寫課堂回報；從課程目錄開始的老師仍要上完所有開放的單元。同一堂課再試一次時，不用重上。「我的學習」也照這個規則：先請老師選日期，單元二排在後面當作可以接著上的課。改完後在合併票 09 的分支上重測：`npm test` 99 項與九組瀏覽器測試通過（本機 Chrome、假模型）。
  - 下一步：戴良維審文字；小卡驗收；決定是否推送。
- 2026-12-27（Claude）：票 09 我的學習與進度建議，本機分支 `feat/my-learning-unit2`，接在票 03（`feat/unit2-tutor`）之後。未推送、未部署。
  - 做了什麼：`/zh/pathway`、`/en/pathway`，選單新增「我的學習」。內容是接著上次、今天可以做的事（最多三件）、待回報、課程與狀態、五種進度。規則在 `lib/learning/engine.ts`，頁面標明是固定規則、不是 AI。
  - 建議順序：到期的課堂回報、共同實驗回報、還沒寫的反思、放了 7 天以上的進度、還沒做完的部分；沒有別的事時才提再試一次或參加共同實驗。
  - 站內提醒：每一頁選單的「我的學習」旁顯示可以寫的回報件數。日期還沒到、這一輪還沒開始、只旁觀的不算；交出後消失。
  - 續學：回到最後動過的地方（單元第幾步、教案、課堂回報或共同實驗回報）。單元進度因此多記一個選填的 `savedAt`，舊資料照讀。
  - 單元二：未開放時不列入分母，也不會出現在建議；開放後自動列入，已完成的紀錄狀態不變。知識掌握用票 03 的 `conceptMarks` 計算，自己答對才算，看解析不算。
  - 驗證層級：只到本機、Chrome，已和票 03 的單元二、票 20 合在一起測。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 97 項、`npm run build`、票 09 瀏覽器測試 15 項；單元二 12 項、票 05 第二步 16 項、工作表 17 項、共同實驗 13 項、門二 14 項、交回 12 項、票 19 流程 22 項、故事 2 項通過（需要模型的用假模型）。單元二未開放的情形由單元測試檢查。未做：CI、部署、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - Claude 的設計選擇，可改：7 天算停滯（`stalledAfter`）、最多三件建議、選單名稱「我的學習」。
  - 與規格不同：SPEC §3 把三卡摘要也放在這一頁，票 09 沒有列，摘要仍在微課程頁。Email 提醒沒有做。
  - 下一步：小卡驗收；戴良維決定是否推送。
- 2026-12-27（Claude）：合併分支 `feat/phase-0`，包含票 02、03、04、05（兩步）、06、08、09、19、20，並已合入 main 的 SPEC 0.6.1。這條分支準備推送並開草稿 PR；不合併、不部署。上面各票寫的「未推送」是當時的狀態。
  - 驗證層級：只到本機、Chrome、假模型。`npm run lint`（0 錯誤、2 個既有警告）、`npm test` 99 項、`npm run build`；瀏覽器測試：單元二 12、我的學習 15、課堂回報 16、工作表 17、共同實驗 13、門二 14、交回 12、故事 2、票 19 流程 22；Worker 23 項；官方 `check_site.mjs`（2775370）以 `--local-site` 執行結果 PASS。未做：真的模型跑這份 network、部署、公開 HTTPS、Safari／Firefox、實機手機、真人試用、獨立驗收。
  - 待戴良維審：單元二文字、方法卡出處、固定選項與工作表範例、四份實驗範例、第一輪開始日期、第一則故事（草稿沒有放進 repo）。
  - 下一步：小卡驗收；戴良維決定是否合併。
- 2026-12-28（小卡）：票 06 八項文案修改同步進 main（cherry-pick `f9989bc`，戴良維核准），另改兩處不一致：輸入框標題「最近哪裡教不動？」→「最近哪一堂課卡住了？」、first-language 反證與還缺什麼「母語」→「中文」，中英文同步。OEW 開發由小卡收回自己做（戴良維 2026-12-28 裁示，Claude 專心艋舺三百年）。驗證：lint 0 錯誤（2 個既有警告）、單元測試 99 項通過（小卡本機）；build 因小卡 VM 連不到 Google Fonts 未親驗。下一步：小卡走頁面流程驗收票 02、04、05、06，通過後再議部署。
- 2026-12-28（小卡）：Academy 共同核心＋領域專精（分支 `mandarin-track`，戴良維同意 agy 研究的華語專精 12 科）。SPEC 新增 §4.1：共同核心 11 科（01–04、06、11、12、18–21）、英文專精 5 科（05、07、08、09、10）、華語專精 C01–C12（中英名稱照 agy 報告，來源待抽查）；13–17 方法論在華語軌由 C09–C12 延伸承接。Academy 頁可切換英文教學／華語教學兩軌（`?track=mandarin`），英文軌維持 21 科五大領域與第一堂課標示，華語軌顯示共同核心＋C01–C12；中文新文案稱呼老師用「您」。未推送、未部署。驗證：lint 0 錯誤（2 個既有警告）、`npm test` 103 項通過（含新增 academy-track 4 項；TBCL／TOCFL 加入中文頁專有名稱允許清單）；build 因 VM 連不到 Google Fonts 失敗，屬環境限制，未親驗。未完成：華語案例整合（掛 C04）、agy 來源抽查、頁面實機走查。
- 2026-12-28（小卡）：站內回饋表單，本機分支 `feedback-form`（戴良維核准）。新增 `/[locale]/feedback` 頁與中英 `feedback` 訊息模組；三題定版：1「哪裡讓您停下來、想了一下才懂？」2「有沒有哪句話，是老師您覺得奇怪的？」3「什麼樣的地方，會讓老師您想留下來、想多待一下子？」；選填科目與聯絡方式，預設匿名，送出前寫明保存用途與不公開不販售。中文稱呼老師一律用「您」（戴良維裁示）。入口：三卡摘要頁「試完了？告訴我們三件事」與頁尾「給我們回饋」。後端 `/api/feedback` 驗證欄位（至少一題、長度上限）與基本限流，轉送 `FEEDBACK_WORKER_URL`；未設定回 503，頁面誠實顯示暫時無法送出並保留已寫內容。驗證：lint 0 錯誤（2 個既有警告）、單元測試 104 項通過（含新增回饋驗證 5 項）；build 因小卡 VM 連不到 Google Fonts 未親驗。未完成：Worker 端儲存（KV）與部署時設定 `FEEDBACK_WORKER_URL`、回饋匯出方式、真人試用。未推送、未部署。
- 2026-12-28（小卡）：三件工作合併成一包（分支 `oew-package`，戴良維核准）：合併 `mandarin-track`（Academy 共同核心＋華語專精 C01–C12）與 `feedback-form`（站內回饋表單，基底較舊，PROGRESS 衝突兩邊保留、文案以票 06 新句子為準，已確認無「教不動」舊句）。全站中文改「您」（戴良維裁示）：`messages/zh` 與 `content` 稱呼老師的「你」改「您」共 229 處 13 檔；保留 5 處學生語境例外（共同實驗學生版「請你完成：」、單元二學生寫作題目 3 處、固定選項老師問學生的引句「你選哪一個？為什麼？」）；測試斷言同步更新。驗證：lint 0 錯誤（2 個既有警告）、`npm test` 108 項全過；build 因 VM 連不到 Google Fonts 失敗，屬環境限制，未親驗。未推送、未部署，等戴良維核准一次推送。
- 2026-12-28（Claude）：票 19 示範呼叫端的同意邊界（小卡工單，2026-12-27），分支 `feat/ticket-19-consent-boundary`，從 `feat/phase-0`（f940de1）開出，因為呼叫端程式還不在 main。
  - 問題：示範呼叫端自己的 AI（teacher_ai）跑在 OEW 的 Worker 上，老師同意前打的字就送到 Worker；頁面載入時也會向 Worker 問額度。舊測試只記 OEW 網站（localhost:3000）收到的請求，沒記 Worker，所以沒抓到。
  - 做了什麼：同意前由頁面問四個固定問題（困難、教了什麼怎麼教、學生錯在哪裡、沒有提示時會不會自己用；可以「不知道，跳過」），不是 AI、不連網；照固定格式排出全文放在同意卡，註明沒有經過 AI；老師同意後才第一次聯絡 OEW，直接把同一段全文交給 OEW 的成長夥伴（runtime 的 resolveRemote＋Session.invoke），不經呼叫端自己的 AI，所以送出內容和同意卡一字不差；同意後輸入框收起。呼叫端不在載入時問額度，額度用完要到邀請時才知道並明說。文案同步（同意前的字只留在這一頁；同意卡寫明之後選定的假設與交回摘要也會經 OEW 的 Worker 給這一頁的 AI）。teacher_ai 指示改為只處理選定假設與交回。
  - 檔案：`agent/shared/chat.js`、`agent/caller/{site.js,strings.js,teacher_ai.hocon}`、`agent/build.mjs`（config 加 inviteUrl）、測試 `agent/tests/consent.e2e.mjs`（新）、`consent.node.mjs` 與 `node-dom/`（新）、`flow.e2e.mjs`、`handback.e2e.mjs`、`steps.mjs`、`fake-ollama.mjs`、README；證據在 `evidence/ticket-19/`。
  - 驗證層級：只到本機雲端機器（Linux、Node 22.24），上游是假模型，不是 AI。`npm run lint`（0 錯誤，2 個既有警告）、`npm test`（99 項）、`npm run build`（含 build:agent 與官方 build_network --check）通過；`worker.e2e.mjs` 23 項通過；`consent.node.mjs` allow／decline 各 4 項通過（Node 假 DOM 跑真正的頁面程式、真正的 Worker 程式碼，記下每一個 fetch 與模組載入）；對照組：換回修正前的程式，第一項就因載入時向 Worker 發出 `/default/status` 而失敗。
  - 待驗：這台機器不能下載 Chromium，所以 Chrome 版的 `consent.e2e.mjs`、`flow.e2e.mjs`、`handback.e2e.mjs` 與其他瀏覽器測試（door、story 等，OEW 頁面共用 chat.js）沒有跑；官方 `check_site.mjs` 也需要 Chrome，沒有重跑。未做：CI、部署、真模型、真人試用、獨立驗收。
  - 與規格不符／待裁示：SPEC §5 第 2 步與票 20 仍寫「先由呼叫端 AI 問清並整理」，本票改成頁面固定問題，SPEC 與票 20 文字未改，待戴良維或小卡更新。
  - 下一步：小卡在有 Chrome 的機器跑 `cd agent/tests && npm ci && npm run test:consent`（以及 flow、handback）與 check_site，獨立驗收；不部署、不合併。
- 2026-12-28（小卡）：票 19 同意邊界修正合併進 main 最新版（分支 `consent-merge`，從 `1024210` 切，合併 `feat/ticket-19-consent-boundary` `6016f46`）。唯一衝突 PROGRESS.md，兩邊紀錄都保留；文案以 main 新句子為準：示範呼叫端「最近哪裡教不動？」改「最近哪一堂課卡住了？」（含測試斷言），呼叫端中文稱呼老師的「你」改「您」。未推送、未部署。驗證：見下方測試結果（lint／npm test）；build 因 VM 連不到 Google Fonts 未親驗，屬環境限制。
- 2026-12-28（小卡）：預設模式 Worker 模型來源改 Cloudflare Workers AI 免費額度（戴良維裁示，Ollama Cloud 沒錢），分支 `workers-ai-mode`。env.AI binding 呼叫 `@cf/meta/llama-3.3-70b-instruct-fp8-fast`（官方文件確認 function calling＋JSON mode；Qwen2.5-Coder 程式專用未列工具呼叫），移除 OLLAMA_API_KEY 依賴，IP_HASH_SECRET 保留；network 模型名同步更新，舊名保留相容映射。預算帳本改免費額度保護：每日 200／每小時 60／session 30 次請求、IP 每天 10 session，超限降 scripted 明說，50%/80% 警示。OpenAI 相容 SSE 格式不變，同意、限流、誠實降級文案保留。驗證：ledger 測試 8 項全過、語法檢查通過；真模型中文品質與 tool_calls 未驗，worker.e2e 待 mock AI binding 重跑。未推送、未部署。
- 2026-12-28（小卡）：LMS 開源元件四件實作（戴良維裁示一次引入，分支 `lms-oss-components`，基於首頁三層 `39c420e`；安裝觸發風險檢查，戴良維明確同意後繼續）。授權查證（npm registry）：Dexie.js Apache-2.0、SurveyJS（survey-core／survey-react-ui）MIT、Tiptap（@tiptap/react／starter-kit）MIT、h5p-standalone MIT，皆零付費授權。做了什麼：Dexie 取代手寫 localStorage——`lib/browser-store.ts` 改 IndexedDB（資料庫 `oew`、表 `records`）＋記憶體快取維持同步讀寫介面，舊 `oew:` localStorage 紀錄首次載入自動遷移後移除，跨分頁 BroadcastChannel 同步，新增 `exportRecords()` 供老師匯出自己的紀錄，IndexedDB 被拒時降級本機工作階段並標示未保存；SurveyJS 渲染課程檢核題選項（`components/course/SurveyChoice.tsx`，選取不等於作答，提交／提示／解析仍由教學導師邏輯處理，答完鎖定）；Tiptap 編輯教案工作表「活動」欄（`components/worksheet/RichField.tsx`，粗體／條列，儲存值仍為純文字，保存、檢查、Markdown 匯出不變）；h5p-standalone 播放自製 H5P 示範教材（`assets/h5p/oew-demo`（建置時複製到 public/h5p），自製函式庫 H5P.OewDemo 1.0，題目標示示範；播放器 frame 建置時自 h5p-standalone 套件複製到 public/h5p-player），課程頁新增「互動教材示範」區，中英同步、中文稱呼老師用「您」。驗證：lint 0 錯誤（5 個既有警告）、`npm test` 全過（含新增 browser-store 降級測試）、`tsc --noEmit` 通過；build 因 VM 連不到 Google Fonts 未親驗，屬環境限制。未驗證：真瀏覽器 IndexedDB 遷移與跨分頁、SurveyJS／Tiptap／H5P 實際畫面與互動（VM 無 Chrome）、H5P 字型檔未複製（CSS 引用的 Inter／Open Sans 字型缺檔時退回系統字型）、手機版面。未推送、未部署，等戴良維核准。
- 2026-12-28（小卡）：逆向設計 24 小時課程藍圖存檔＋Syllabus 頁（戴良維核准，分支 `lms-oss-components`）。藍圖文件 `逆向設計24小時課程藍圖.md`（COURSE-11-BD、9 模組 M0–M8 共 24 小時 8 週、遷移目標、U1–U6、核心問題、CLO-01–08、期末任務十項提交與規準權重、三種入口、八份設計文件檢查表、製作順序 M0＋M1 先行）。網站新增 `/[locale]/academy/backward-design` Syllabus 頁（中英同步、中文稱呼老師用「您」、稿紙視覺、無 emoji）：簡介、遷移目標、CLO、9 模組表（時數／核心問題／產出／陸續開放）、期末任務、三種入口（現有三單元為微學習入口）、試行草稿未經專家審查標示，站上不顯示分數等級排名；首頁第一堂課卡與學院頁連到 Syllabus。驗證：lint 0 錯誤（5 個既有警告）、`npm test` 107 項全過、`tsc --noEmit` 通過；build 因 VM 連不到 Google Fonts 未親驗，屬環境限制。未驗證：真瀏覽器畫面與手機版面。未推送、未部署，等戴良維核准。
- 2026-12-28（小卡）：推送整包後 Vercel 部署失敗（main `4896848`，deployment `dpl_ByRScrzzU9YKtgyX6yFVJxUt7XiD` ERROR，公開站仍為上一版）。build logs：prerender `/en/academy/backward-design` 失敗「Objects are not valid as a React child (found: object with keys {})」。根源：`lib/fallback.ts` 的 `withFallback` 只處理字串／陣列／物件，模組 `hours` 數字被轉成空物件 `{}`，英文頁渲染爆掉；中文頁不經 fallback 故本機未發現。修復：非物件值（數字等）直接透傳，新增 i18n 測試鎖住。驗證：`npm test` 108 項全過、lint 0 錯誤（5 既有警告）、`tsc --noEmit` 通過、英文 syllabus hours 實測 1,2,3,3,3,3,3,2,4。修復在本機分支 `lms-oss-components`，未推送，等戴良維核准推送後重新部署驗證。
- 2026-12-28（小卡）：逆向設計 24 小時課程 M0＋M1 模組（戴良維裁示，分支 `bd-m0-m1`，基於 main `ee622aa`）。內容 `content/courses/backward-design.json`：M0 診斷 1 小時、M1 基礎 2 小時，各九段（情境→診斷→概念→示範→引導→獨立→回饋→遷移→反思），現在完成式案例貫穿（24/28、32%、9/28 示範數據未更動）；M0 產出改造單元＋問題清單、M1 產出原始教案問題分析，皆為期末任務一塊，存本機瀏覽器。健檢補強併入：可觀察學習目標寫在模組摘要、產出練習＋自評對照、半成品引導、常見誤解與段考進度約束（M1 回饋段）。新路由 `/[locale]/academy/backward-design/[moduleId]`（m0／m1）沿用 UnitPlayer：步驟進度、每步與剩餘分鐘（步驟新增 `minutes` 欄位與 schema）、專注模式、計時器、回訪接續；大綱頁 M0／M1 卡連到模組頁並標「現在可以上」，其餘即將開放。中英同步、中文稱呼老師用「您」、無 emoji、試行草稿未經專家審查、不顯示分數等級。驗證：`npm run check:content` 通過、lint 0 錯誤（5 既有警告）、`npm test` 118 項全過（新增 bd-modules 3 項）、`tsc --noEmit` 通過。未驗證：真瀏覽器走查與手機版面、build（VM 連不到 Google Fonts 既有限制）、真人試用、內容專家審查。未推送、未部署，等戴良維核准。下一步：M2／M4／M5 依藍圖順序。
- 2026-12-28（小卡）：整合戴良維上傳的 OEW 圖示包（分支 `oew-icons`）。public 放入 favicon.ico／favicon-16/32/48.png／apple-touch-icon.png（180）／icon-192/512.png／logo 全尺寸 PNG 與 oew.svg、oew-dark.svg；head 經 Next metadata 掛 favicon＋apple-touch，舊 app/icon.svg 佔位圖移除；新增 public/manifest.webmanifest（原無 PWA manifest）掛 icon-192/512；導覽列站名前加 logo（桌機 40px、手機 32px，旁有站名文字故 alt=""，依圖示包 README）。驗證：lint 0 錯誤（5 既有警告）、`npm test` 118 項全過。未驗證：真瀏覽器 favicon／logo 畫面、build（VM 連不到 Google Fonts 既有限制）。未推送、未部署，等戴良維核准。
- 2026-12-28（小卡）：圖示推送修正（分支 `oew-icons-svg-only`）。PNG/ICO 二進位無法經 connector 推送，main `feffdaa` 只上 SVG 與文字檔；metadata favicon 改引用已上線 `/logo/oew.svg`，移除 favicon.ico／favicon-32.png／apple-touch-icon.png 引用；manifest icons 改 SVG（sizes any），移除 icon-192/512.png 引用，避免 404。未推送、未部署，等戴良維核准。
- 2026-12-28（小卡）：favicon 小尺寸優化（分支 `favicon-small-optimized`，基於 main `6cf2e20`，戴良維回報幾乎看不到）。`app/icon.svg` 改 64 畫布小尺寸版：深綠開書形放大填滿（左右各留 2 單位）、內頁白形縮小讓綠框加粗、金菱形放大，移除原版細節旗形，16px 仍可辨識書形＋菱形；metadata icon 改引用 `/icon.svg?v=3` 破快取並確保用優化版，導覽列 logo 維持原版 `/logo/oew.svg`。未推送、未部署，等戴良維核准。
- 2026-12-28（小卡）：逆向設計 M3 理解遷移、M6 學習經驗、M7 對齊、M8 實踐修正完成（戴良維裁示，分支 `bd-m3-m6-m7-m8`），24 小時課程九模組全數開放。內容 `content/courses/backward-design.json` 新增四模組（M3 3 小時、M6 3 小時、M7 2 小時、M8 4 小時），沿 M0–M5 模式：各九段、現在完成式案例貫穿（24/28、32%、9/28 示範數據未更動）、產出存本機為期末任務一塊（M3 長期遷移目標＋核心理解與核心問題、M6 完整學習活動與教學流程、M7 教學對齊檢核表與修訂版、M8 試教紀錄與修正報告＋期末任務十項組裝與六面向規準自評，不打分數）、ADHD 播放器沿用（步驟打勾、分鐘、專注模式、計時器、回訪接續）。路由 `/[locale]/academy/backward-design/m3|m6|m7|m8`；大綱頁九卡全標「現在可以上」，狀態文案改九模組全開；試行草稿未經專家審查、中英同步、全「您」、無 emoji。既有五模組內容逐字未動（語意比對確認）。驗證：`npm run check:content` 通過、lint 0 錯誤（5 既有警告）、`npm test` 119 項全過（bd-modules 更新鎖九模組時數 60／120／180／180／180／180／180／120／240）、`tsc --noEmit` 通過。未驗證：真瀏覽器走查、手機版面、build（VM 連不到 Google Fonts 既有限制）、真人試用、內容專家審查。未推送、未部署，等戴良維核准。
- 2026-12-29（小卡）：逆向設計補正任務書執行（分支 `bd-coverage-20261229`，基於 main `96c241d`）。M2–M8 由九段通用結構改為課節制，全課 62 節（5/6/7/7/7/7/8/7/8），每節目標/內容/示範與常見錯誤/檢核題/實作/自評，舊九段區塊保留原編號分置各節、舊作答可讀回；M1 補 10 題概念檢核、訪談案例、四級規準表；播放器導覽改節名清單加 #節號定位可回訪；期末十件自動組裝/匯出/備份還原（衝突確認）上 M8 完成畫面；覆蓋矩陣 `docs/backward-design/coverage.md` 與交接 `handoff.md`。驗證：check:content 通過、lint 0 錯誤（5 既有警告）、npm test 128/128、tsc 通過；build 未跑（VM 連不到 Google Fonts）。未驗證：瀏覽器 62 節走查、手機真機、真人試學時數、內容專審。未合併 main、未推送，等戴良維核准。
- 2026-12-29（小卡）：整合戴良維上傳 M3–M7 教材包（分支 `bd-m3m7-package`）。36 節各新增任務/示範/獨立判斷/參考解析四區塊共 144 塊，含貫穿案例（校刊記者）、工作表任務、M5 四級規準與校準樣本（不計總分）、M7 錯例修訂；中英等值、您稱呼、舊作答編號保留、節號定位與 ADHD 播放器不變。中文頁英文例句改中文說明（語言測試規則），英文版保留。驗證：check:content 通過、lint 0 錯誤（5 既有警告）、npm test 128/128。未驗證：真瀏覽器走查、手機、試學、專審。未推送，等戴良維核准。
- 2026-12-29（小卡）：課程開發期完全開放旗標（戴良維裁示，分支 `bd-open-access`，基於 `bd-m3m7-package`）。新增 `lib/course/access.ts`：`openAccess` 預設開，環境變數 `NEXT_PUBLIC_OEW_OPEN_ACCESS=0`（或 `false`）關閉、重新部署即恢復 gating，不需改程式。開放時：播放器「下一步／完成」不因未作答攔截（`UnitPlayer.forward`），進度讀取不把位置夾回第一個未答課節、完成狀態照記錄保留（`parseProgress` 新增 open 參數）；模組頁本來就可直接開啟，完成畫面的下一模組連結照常。作答與進度記錄不變、答案驗證不變，gating 邏輯全保留。驗證：lint 0 錯誤（5 既有警告）、npm test 132/132（新增 course-open-access 4 項；既有 gating 測試改傳關閉旗標驗原邏輯）、tsc 通過。未驗證：真瀏覽器走查。未推送，等戴良維核准；正式上線前記得在 Vercel 設 `NEXT_PUBLIC_OEW_OPEN_ACCESS=0`。
- 2026-12-29（小卡）：完全開放仍被擋補修（分支 `bd-open-access`）。戴良維實測仍跳「請先回答這一步的每個問題」——該分支尚未推送部署，線上站無旗標。盤點全 repo：needChoice/needCheck/needReflection 僅 `UnitPlayer.forward` 一處顯示，pendingBlock 僅 forward 與 parseProgress 兩處呼叫。補修：放行決策收進 `lib/course/progress.ts` 新增 `blockingBlock`（open 時一律 undefined，涵蓋下一步、最後一步完成、完成畫面下一模組連結；關旗標回 pendingBlock 原 gating），UnitPlayer 改用之；旗標解析容忍大小寫與空白。作答記錄與答案驗證不變。驗證：lint 0 錯誤（5 既有警告）、npm test 134/134（新增全課兩門課每節未作答 open 不擋/closed 恢復、旗標解析）。未驗證：部署後真瀏覽器走查（推送部署後須實測）。未推送，等主代理推送。

- 2026-12-29（小卡）：工單第二線 FIX-07/08/09/10/12，分支 `fix-line-b`。大綱主按鈕收斂 1 顆連 M0、微學習改 15 分鐘體驗入口；互動邊框 #6b8575（對紙面 3.9:1）；M6–M8 方法卡出處說明改對應階段；README/SPEC 模型名同步 Workers AI、藍圖入 repo；案例數據定義 lint 測試新增。lint 0 錯誤；npm test 有 1 項語言測試失敗（同意揭露英文詞，屬第一線 FIX-04 改動範圍，非本線）。未推送。
- 2026-12-29（小卡）：工單 FIX-19＋FIX-20，分支 `fix-line-e`（基於 origin/main `ad63c8e`；/tmp 空間被其他線 worktree 佔滿，本線 worktree 改放 `~/workspace/projects/oew-e-wt`）。
  - FIX-19：`backward-design` 登錄 catalog（微課程仍第一，`firstCoursePart` 不變），`modules.ts` 改讀 catalog 單一登錄；新增 `lib/learning/flagship.ts` 純函式由同一份模組進度算 M0–M8 狀態與期末十件作品。`/zh/pathway` 我的學習新增旗艦課區（完成數、下一模組、M0–M8 各列狀態/步數/寫作處數、試教回報連結）；`/zh/portfolio` 成長檔案新增旗艦課區（模組進度＋十件作品狀態與全文、回模組連結、試教回報連結），只在開始過旗艦課後顯示。兩頁都經 browser-store 即時訂閱，完成任一模組即反映（含跨分頁）。M8 完成畫面新增試教回報區，連到 practice 頁並明說需先有完成教案。中英同步、中文全「您」。
  - FIX-20：頁首新增「備份」選單（`components/BackupMenu.tsx`＋`lib/backup.ts`）：2 次點擊匯出全部紀錄 JSON（只含 `oew:` 紀錄，含 `contentVersion` 與匯出時間）；還原先驗證檔案，覆寫不同既有紀錄前跳確認（列筆數），取消不動任何紀錄，不靜默覆蓋。`CONTENT_VERSION`（2026-12-29）在 `lib/course/content-version.ts`，catalog 轉出；M8 期末備份也帶 contentVersion，舊備份無此欄仍可還原。成長檔案匯出說明同步改為可還原。
  - 驗證：`npm test` 160/160（新增 flagship 5 項：登錄、未開始、完成 M0 即反映進度與作品、進行中狀態、全完成；backup 6 項：contentVersion、非備份檔拒絕、空瀏覽器免確認、同值非衝突、衝突扣留不覆寫、舊期末備份相容）；`npm run lint` 0 錯誤（5 個既有警告，皆非本線檔案）。未驗證：截圖走查（VM 無可用瀏覽器，未做完成 M0 前後對照截圖）；`npm run build` 因 worktree 的 node_modules 為 symlink、Turbopack 拒絕解析而未跑通（環境限制，非程式錯誤）；`tsc --noEmit` 有既有錯誤（unitId page、BlockView、bd-dedup，非本線檔案，基底即存在）。catalog 登錄後 `/courses/backward-design` 通用課程頁也會產生（與學院模組頁共用同一份進度），通用路由收斂屬 FIX-25。未推送、未部署，等戴良維核准與獨立驗收。

- 2026-12-29（小卡）：FIX-27 閱讀頁首屏＋視覺收斂，分支 `fix-g27`（基於 origin/main `31c8ca4`，worktree `~/workspace/projects/oew-g27`）。做了什麼：節目錄改側欄（≥62rem 左欄 15rem sticky、內容右欄），手機改下拉抽屜（切換鈕顯示「單元步驟 · 第 n 步，共 m 步」、`aria-expanded`/`aria-controls`，展開為絕對定位面板、選節自動收合）；閱讀頁（模組頁＋單元頁）加 `page--reading`：H1 降至 clamp(1.5rem,…,1.875rem)、頁首間距收緊；專注模式＋計時器控制鈕由目錄區移至節末 footer；自動存檔提示在目錄 meta 區（`role=status`，未存過顯示「作答會自動存檔在這台裝置」，存過顯示「已自動存檔 HH:MM」取既有 `progress.savedAt`，不能存時顯示既有 cannotSave，中英同步）；token 收斂：新增 `--radius: 0.5rem` 全站圓角統一（圓形圖示與進度條 pill 除外）、移除 `--shadow-card/lift` 與所有卡片陰影及 hover 上浮（改邊框加深）、按鈕只剩主/次兩種（`btn-primary/btn-secondary`，播放器與重新開始的自有 main/quiet 併入）、標題字體 Iansui 楷體換 Noto Serif TC（`lib/fonts.ts`，400/600）、移除 body 稿紙格線背景（書寫區 textarea 行線保留，屬書寫輔助）。驗證：`npm run lint` 0 錯誤（5 既有警告，非本線檔案）；`npm test` 170/170（新增 `tests/reading-page.test.ts` 4 項鎖 token/側欄抽屜/控制位置/存檔提示）。首屏為 CSS 量測估算（無瀏覽器截圖，未親驗真機）：以最長摘要 M1（107 字）估，1366×768 首段首行約在 451px（餘裕約 317px）；390×844 約在 750px（餘裕約 94px，麵包屑換行＋接續提示同時出現約 810px，仍在首屏）。未驗證：真瀏覽器/真機畫面與抽屜互動、build（VM 連不到 Google Fonts，Noto Serif TC 下載未親驗）、tsc 有既有 PageProps 生成型別錯誤（基底即存在，非本線檔案）。本機 commit，未推送、未部署，等獨立驗收與戴良維核准。
- 2026-12-29（小卡）：整合不一致修復（分支 `fix-13-14-15-17-repair`，未 commit）。根因：FIX-25/26/27（`28c6c7d`）以 FIX-29–33 之前的樹為底，蓋掉 split 課程佈局與 FIX-31 證據優先規矩。修復：syllabus 搬入 `content/courses/backward-design/course.json`、afterFinish 搬入 m0/m1/m8 單元檔；catalog 回到 assemble split 檔（保留 FIX-25 目錄衍生路由說明）；刪除舊 `app/[locale]/academy/backward-design` 路由（通用 syllabus/單元頁＋legacy redirect 已涵蓋，其 syllabus.module.css 的卡片陰影一併消失）；hocon 還原 FIX-31（先追問證據、您、不用第三人稱、反證條件句、只有一個鏡子案例、24/28＋9/28＋32% 正確定義）並保留 FIX-25 模組推薦表；agent/build.mjs 回到 loadCourse 讀 split 並複製 evidence-first.js（chat.js 有 import，先前漏複製）。測試兩處改讀 split 來源（course-routes 的 readCourse 與 build 斷言），意圖不變、非放寬。驗證：`npm test` 209/209（修前 205/209）、`npm run check:content` 通過、`npm run build:agent` 通過（產物含 evidence-first.js、模組表由 syllabus 生成）；tsc 仍有既有 PageProps/fix30 錯誤，非本批檔案。未驗證：真瀏覽器走查、next build、部署。扁平 `content/courses/*.json` 重複檔仍在（其他測試仍讀），待另行收斂。

- 2026-12-30（小卡）：A11Y-01／FIX-28 刪 SurveyJS 與 H5P 示範（戴良維裁示，分支 `fix-28-delete-demo`，基於 main `75be7b4`）。檢核題選項改原生 radio（`Check.tsx`，name 以題目 id 區分 `check-{id}`、legend 可見、挑選不等於作答與提交／提示／解析邏輯不變、答完鎖定），刪 `SurveyChoice.tsx`；課程頁移除「互動教材示範」區，刪 `H5pDemo.tsx`、`assets/h5p/`、型別宣告與 build 複製步驟，中英 h5p 文案與 player-messages 欄位一併清；`package.json`／lockfile 移除 survey-core、survey-react-ui、h5p-standalone（node_modules 約 87MB、survey core min 約 2.16MB、H5P frame 約 144KB 不再進包）。同屬 FIX-28 範圍：Tiptap 編輯器補 `role=textbox`＋`aria-labelledby` 可及名稱。順修 main 既有 2 項失敗：刪舊 `app/[locale]/academy/backward-design` 路由殘留（通用路由＋308 轉址已涵蓋，含其陰影 CSS）。新增 `tests/no-demo-deps.test.ts` 鎖套件與示範不回歸。驗證：lint 0 錯誤（5 既有警告）、check:content 通過、npm test 211/211（修前 main 207/209）、build:agent 通過且 public 無 h5p 目錄；tsc 僅既有 PageProps 生成型別錯誤。未驗證：真瀏覽器／螢幕閱讀器走查、axe 實跑、next build。本機 commit，未推送，等戴良維核准。

## 2026-12-30（小卡，1.0 文檔搬移，分支 migrate-1.0-docs，未推送）

- OEW 1.0（weiwei-alvin/Open-Educator-Web main a9176e8e）文檔 621 份（13.28 MB）去重搬入 docs/legacy-1.0/：搬入 616 份（13.24 MB，research 500、docs 40、design 31、peer 11 等），跳過 5 份（AGENTS/PROGRESS/README 2.0 同路徑新版取代；2 份 LICENSE.txt 與 2.0 內容完全相同）。原文未改，NEEDS REVIEW 標示保留；索引 docs/legacy-1.0/INDEX.md。

- 2026-12-31：修 catalog 漏接 4 拆檔（34e80c8）Vercel READY；open-educator-web.pages.dev 302 轉址 2.0，1.0 舊部署全刪（剩轉址版 1 個），GitHub 自動部署關閉。

- 2027-01-01（小卡）：歷史科 HIST-01～03 研究與設計文件（分支 `hist-research`，基於 origin/main `6a16e9c`，worktree `~/workspace/projects/oew-hist-wt`，本機 commit、未推送、未部署、未改產品程式碼／SPEC／registry，歷史軌未上線）。
  - HIST-01（S01）：`Outputs/S01-history/` 六檔——研究報告、來源 28 筆（證據四分法，多為 Abstract-Only/Syllabus/Title-Only 誠實標示）、學程比較 14 列（國際 8＋台灣 6）、BoK/PCK 24 項、迷思 12 項、交接 checkpoint。四套標準（課綱／教師專業標準／教檢專門科目／升學測驗）嚴格區分；無編造頁碼／DOI／數據，效果數字皆摘要轉述。
  - HIST-02（S02）：`Outputs/S02-history/` 12 項交付＋`validate_s02.py`、MANIFEST、SHA256SUMS，打包 `Outputs/OEW-S02-history-Deliverables.zip`（testzip、sha256sum -c 實跑通過）。HUM-01 保留名稱並提案明定邊界；專精 HIST-01～07、課程 10 門（規劃值學習 54＋實作 45 小時）；不使用 replacedUniversal；確認 06 未入歷史軌；BoK 24 項全數分流；能力映射 29 列×14 欄（正式 78 項，缺漏 HIST-EXT-01～04 提案）；DAG 腳本驗證 0 循環／0 失效 ID／0 TBD／0 孤立課程。
  - HIST-03（S03）：`Outputs/S03-history/` 旗艦課 `hist-source-evidence` UbD 藍圖（6 模組、規劃值）、15 分鐘微課程（claims_classroom_transfer=false、L1 上限）、工作表範例 JSON（track: history、一小步／預測留白）、作者自檢表含給專家 5 問。方法卡書目層級、頁碼標 PAGE-TO-VERIFY。
  - 驗證：`npm run lint` 0 錯誤（5 既有警告，非本批檔案）；`npm test` 222/222；CSV/JSON 全數可解析；S03 中文無「你」。驗證層級僅本機文件與既有測試，未做專家審查、真人試學、瀏覽器走查。
  - 待辦不執行：HIST-04 專家審查、HIST-05 試學、HIST-06 使用者拍板（見 `Outputs/README-history.md`）。全部文件標 NEEDS REVIEW / Proposed-Needs-Expert-Review / draft-pilot。

## 2027-01-01 Worker 線（分支 worker-line，未推送）

小卡：使用者同意在 repo 執行。ST-01 fallback 統一（診斷請求預算／模型故障／
格式不符一律降 scripted 假設並以 X-OEW-Reason 明說）；ST-02 短效 session
token（GET /default/session 簽發、綁 session+Origin、15 分鐘、nonce 一次性
帳本防重放，chat.js 每次呼叫先領 token）；ST-03 handler 抽出
workers/default-mode/src/handler.js，agent/tests/worker-mock.test.mjs 以
mock AI binding 驗 10 項。ALLOWED_ORIGINS 填 Vercel 正式／git-main 與
pages.dev。刪舊單檔課程 JSON ×2 與 app/icon.svg，四支測試改 loadCourse
拆檔，icon 改 /logo/oew.svg。byok_router 範本值改 SPEC §10.1 同源
/api/model-proxy/v1（尚未實作，畫面無金鑰入口）。
驗證：npm test 241/241、lint 0 errors、build:agent 產 manifest 無範本值。
未驗證／待辦：Worker 尚未部署（部署需核准，部署後 ALLOWED_ORIGINS 才生效，
線上 403 在部署前仍在）；真模型品質；示範呼叫端網域待部署後加入 allowlist。
- 2027-01-01（小卡）：D-17 工作表檢查校準（分支 `d17-checks-calibration`，基於 origin/main `445098a`，worktree `~/workspace/projects/oew-d17-wt`，本機 commit、未推送、未部署，主 worktree 未動）。
  - 保留 `lib/portfolio/checks.ts` 固定 Regex 規則、不建 AI 評分；每條提醒帶觸發文字（`matched`，跨欄位衝突另帶 `context`），工作表逐條顯示「觸發原因」，中英同步、中文全「您」。
  - 行動動詞庫擴充跨學科：朗讀／複述／改寫／翻譯／辯論、史料比對／考證／論證／引用史料、推導／證明／計算／列式／作圖、實驗／測量／提出假設／記錄數據／分析等，英文同步（derive／argue／prove／calculate／measure／analyze 等）；形近詞（說明書／計算機／實驗室／身分證明）不算產出。
  - 老師可標「這項提醒不適用」（`lib/portfolio/check-calibration.ts`）：標記只存本機瀏覽器 `oew:check-calibration:v1`、不送出，相同觸發文字不再顯示、觸發改變再出現，畫面顯示已標總數可恢復全部；標記隨站台備份匯出供之後校準回看（依規則計數），不自動停用規則、不影響其他老師。校準紀錄 `docs/checks-calibration.md`。
  - 誤報案例集 `tests/checks-calibration.test.ts`：英文／華語／歷史／數學／科學各中英一份好教案共 10 份，誤報 0/10（0%，手寫案例集、非課堂證據）；明顯問題 12 份全抓到且各只觸發對應一條；另有跨學科動詞正例、形近詞反例、觸發文字與不適用標記測試。
  - 驗證：`npm test` 237/237（基線 231＋新增 6）；`npm run lint` 0 錯誤（5 既有警告，非本批檔案，改後檔案另跑 targeted eslint 通過）；`npx tsc --noEmit` 通過（先 `npx next typegen` 補產生路由型別，否則新 worktree 缺 `.next/types` 會誤報 PageProps）。
  - 未驗證：真瀏覽器／手機畫面與不適用標記的 IndexedDB 實際保存、真人教師試用與真實誤報率、專家審查。下一步：獨立驗收後等戴良維核准推送。

- 2027-01-01（小卡）：D-14 認知負荷治理＋時數校準（分支 `d14-cognitive-load`，基於 origin/main `77d6462`，worktree `~/workspace/projects/oew-d14-wt`，本機 commit、未推送、未部署）。摺疊機制：長文（>900 字）核心段落先行、其餘進「延伸閱讀」`<details>` 手動展開不砍內容；方法卡整張摺疊為延伸閱讀（術語卡原本即摺疊）；中英同步、觸控目標 44px。分鐘重估：每節依中文字數（300 字/分）＋互動區塊 allowance（反思 2、檢核 1、對照 1.5 等，摺疊的方法卡/術語不計）算權重，在模組規劃總時數內重分配（總量維持 24 小時含線下實踐，標規劃值）；最重節 3.1 由 25→53 分、M8 期末 30→64 分，輕節下修。公式在 `lib/course/cognitive-load.ts`，測試鎖定每節分鐘＝公式結果。驗證：npm test 274/274（新增 2）、lint 0 errors（5 既有警告）、tsc 通過。未驗證：真瀏覽器/手機摺疊互動、試學實測時間（D-12 未跑，分鐘仍是規劃值非實測）、使用者抽看一節（工單要求改版前先看範例，本次機制先行待抽看）。

- 2027-01-01（小卡）：教學元件庫＋M3 優先佈置（分支 `teaching-widgets`，基於 origin/main `2968b74`，worktree `~/workspace/projects/oew-widgets-wt`，本機 commit、未推送、未部署）。元件庫 `components/course/teaching.tsx`：圖文（text variant＋title/image/highlight）、知識卡、翻面卡（glossary 同步改翻面）、對話框、對照表、摺疊、分步、時間軸、內嵌互動題外殼；音訊／熱點圖介面預留（無素材只顯示文字），影片依使用者裁示不做、已移除。M3 三優先元件：可批註作答卷（逐行批註＋老師自寫批註存本機）、可切換版本任務卡（選擇存檔）、可修改作業單（原文可見、欄位改寫存本機），另加 28 人點陣圖（24/28、9/28；32% 為嘗試比例不畫人數）與科目切換案例卡。3.1 六元件去影片為五元件，手機首屏順序標題／目標／開場提問／小宇作答卷；3.2 翻面卡（六面向）、3.3 版本卡（位置／材料／概念）、3.4 可修改作業單（標籤改主張）、3.5 版本卡（快問快答／核心問題）、3.6 時間軸（課堂到數月後）、3.7 批註作答卷（迷思錯誤），其餘區塊通用元件（目標／情境圖文、知識卡、分步、對照、內嵌題、寫作、摺疊解析）。原文重用、id 不變；M3 分鐘依 D-14 公式重算（53/22/19/22/19/21/24，總量 180）。驗證：npm test 283/283（新增 tests/teaching-widgets.test.ts 5 項）、lint 0 errors（5 既有警告）、tsc 通過、check:content 通過。未驗證：next build（worktree node_modules symlink 限制，合併後主 repo 重跑）、真瀏覽器／手機首屏實測、螢幕閱讀器。其他 55 節通用元件佈置其後已完成（芋圓 `3d4bf3a` 推 main；此句為霸丸 2027-01-01 更正過期寫法）。

- 2027-01-01（小卡）：修 2 項測試失敗（分支 `fix-2tests`，基於 origin/main `2559f37`，worktree `~/workspace/projects/oew-fix2tests-wt`，本機 commit、未推送、未部署）。①檔案超 100KB：教學元件佈置後 m0.json 112,674 bytes，將 s03 移入 m0.part2.json 前端（m0 79,441／m0.part2 77,550）；同查 m8.part2.json 104,416 亦超限，s88 拆出新檔 m8.part3.json（53,610／50,840），manifest unitFiles 與 catalog.ts 同步接線。組裝後內容除分鐘外與 main 逐字一致（id／順序不變，作答不遺失）。②分鐘重校準：元件佈置改變內容權重，依 D-14 公式（lib/course/cognitive-load.ts）重算全課每節分鐘，m1／m2／m4／m5／m6／m7／m8 共 20 節調整（模組總量不變，仍 24 小時規劃值；M8 期末 s88 64→60），tests/bd-modules.test.ts 寫死的 m1 分鐘同步更新。驗證：npm test 289/289（修前 287/289）、check:content 通過、改動檔 eslint 通過。未驗證：next build（worktree node_modules symlink 限制，合併後主 repo 重跑）、真瀏覽器／手機。

- 2027-01-01（芋圓）：M4 主元件升級（推 main `75c66ea`）。4.1 版本切換任務卡、4.2 時間軸、4.3 翻面卡、4.4 批註作答卷、4.5 翻面卡、4.6 可修改作業單、4.7 時間軸；內容取自各節既有正反例對照、中英同步、原區塊保留。驗證：course.schema.json 逐區塊驗證通過。未驗證：真瀏覽器／手機、npm test（本機無完整 repo）。

- 2027-01-01（霸丸）：M0 主元件升級第一批五節（小卡派工，戴良維核准處理 repo 並推送）。0.1 可批註作答卷（陳老師班 92% 與兩週後 4/30 兩種證據逐行批註）、0.2 翻面卡（四種備課起點先猜盲點）、0.3 可修改作業單（示範教案目標／練習／證據三格改寫）、0.4 可切換版本任務卡（選過大／剛剛好／選過小）、0.5 可批註作答卷（診斷檔案誠實快照批註）；內容取自各節既有案例與正反例對照、中英同步、中文「您」、原區塊與 id 保留、案例數字未動。M0 分鐘依 D-14 公式重算（12/15/13/9/11，總量 60）；一併修 M4 主元件升級後未重算的分鐘（26/25/25/26/24/26/28，總量 180），使分鐘公式測試恢復通過。驗證（本機）：npm test 290/290（新增 M0 主元件測試 1 項；基準 289/289，M3 完成時 283/283 其後大綱測試 +6）、check:content 通過、lint 0 errors（5 既有 warnings）、next typegen 後 tsc 0 errors。未驗證：真瀏覽器／手機、螢幕閱讀器、部署後線上頁面。推送經戴良維核准，走霸丸自己的 Composio 連接。

- 2027-01-01（霸丸）：M1 主元件升級第二批前五節（小卡派工續行，戴良維核准處理 repo 並推送；M1 共六節，1.6 併入下一批）。1.1 可修改作業單（週日晚備課單：投入／成果／教材取捨三格改寫）、1.2 可批註作答卷（林老師歷史覆蓋與王老師地理活動兩案例逐行批註）、1.3 可切換版本任務卡（先排課表／先寫終點句／把教案倒著寫三種起點）、1.4 時間軸（三階段地圖，每站回頭對準上一站）、1.5 可修改作業單（公民教案目標／活動／評量／成功標準四格對齊改寫）；內容取自各節既有案例、中英同步、中文「您」、原區塊與 id 保留、案例數字未動。M1 分鐘依 D-14 公式重算（17/20/18/23/17/25，總量 120；1.6 未加主元件，分鐘隨權重重分配由 27 調為 25）。驗證（本機）：npm test 291/291（新增 M1 主元件測試 1 項；基準 290/290）、check:content 通過、lint 0 errors（5 既有 warnings）、next typegen 後 tsc 0 errors。未驗證：真瀏覽器／手機、螢幕閱讀器、部署後線上頁面。推送經戴良維核准，走霸丸自己的 Composio 連接。

- 2027-01-01（霸丸）：1.6＋M2 前四節主元件升級第三批五節（小卡派工續行，戴良維核准處理 repo 並推送）。1.6 可切換版本任務卡（完整三階段／微型版／先處理限制，依情境選規模）、2.1 可修改作業單（目標欄內容／目的／活動三句逐格改寫成成果）、2.2 可修改作業單（依據欄原文摘錄／出處位置／轉述／查詢日期四格）、2.3 可批註作答卷（24/28、9/28、32% 三種證據逐行判層次）、2.4 可切換版本任務卡（同動詞「分析」與「評鑑」在兩向度的三個位置）；內容取自各節既有案例、中英同步、中文「您」、原區塊與 id 保留、案例數字未動。分鐘依 D-14 公式重算：M1（16/20/17/23/17/27，總量 120；1.6 補主元件後由 25 調為 27）、M2（30/26/27/23/22/20/32，總量 180）。m2.json 加主元件後超過 100KB，s23 移入新檔 m2.part3.json 並同步 course.json unitFiles 與 catalog 接線，組裝順序與內容不變。驗證（本機）：npm test 293/293（新增本批主元件測試 1 項；基準 292/292，含球球 M5 第一批測試）、check:content 通過、lint 0 errors（5 既有 warnings）、next typegen 後 tsc 0 errors。未驗證：真瀏覽器／手機、螢幕閱讀器、部署後線上頁面。推送經戴良維核准，走霸丸自己的 Composio 連接。

- 2027-01-01（霸丸）：2.5–2.7 主元件升級最後一批三節（小卡派工續行，戴良維核准處理 repo 並推送）。2.5 可修改作業單（模糊目標動詞／條件／標準三格逐格改寫）、2.6 可切換版本任務卡（少兩節課三種刪法：取消訪談／跳過無關段落保訪談／刪光先備）、2.7 可批註作答卷（成果表活動冒充成果／不可觀察動詞／缺出處三項逐行批註，穩定編號不重排）；內容取自各節既有案例、中英同步、中文「您」、原區塊與 id 保留、案例數字未動。M2 分鐘依 D-14 公式重算（29/24/25/22/25/22/33，總量 180）。m2.part2.json 加主元件後超過 100KB，s27 移入新檔 m2.part4.json 並同步 course.json unitFiles 與 catalog 接線，組裝順序與內容不變。**至此 M0–M2 共 18 節主元件升級全部完成**（M0 五節、M1 六節、M2 七節）。驗證（本機）：npm test 294/294（新增本批主元件測試 1 項；基準 293/293）、check:content 通過、lint 0 errors（5 既有 warnings）、next typegen 後 tsc 0 errors。未驗證：真瀏覽器／手機、螢幕閱讀器、部署後線上頁面。推送經戴良維核准，走霸丸自己的 Composio 連接。
