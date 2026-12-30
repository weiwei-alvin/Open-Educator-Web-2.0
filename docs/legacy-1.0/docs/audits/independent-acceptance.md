# OEW 獨立補正驗收報告

2026-12-13（台北） · [Draft PR #24](https://github.com/weiwei-alvin/Open-Educator-Web/pull/24) · `integration/oew-p0-p2` · [受測版本](https://github.com/weiwei-alvin/Open-Educator-Web/commit/5461b8c6ade82396400a68d587f82aca577e11d2)
基準 `e6983bea423c9fff0c71faf4511dffcefb9501d9`。受測 Git tree 為 `ebf6bd17188fafab44319260ad6a90ab9f31fde5`。報告另行提交，未改動受測程式。未合併、未部署、未關單，hold-scaling 維持。

**正式驗收 FAIL**。逐張比對 13 張工單原文及進度留言，均未關閉。依工單整體條件裁定，#9 已有可重現的規格差異，不能只列為待部署。技術驗證不代表教育核准。人審欄 NOT_VERIFIED 表示未見本次獨立簽核或此工程項未要求單獨簽核。Owner 是本輪查核負責人，與 GitHub assignee 分開。

[完整 14 欄矩陣 CSV](acceptance-matrix.csv) · [測試輸出與診斷節錄](acceptance-results.txt) · [System 02–04、L3–L6 與九階段證據](../acceptance-17-21.md) · [ENG-001](../eng-001.md) · [公開讀取與 AI 驗證邊界](../interoperability.md)

## 總表

| Issue | 查核人 | 裁定 | 實測與缺口 |
|---|---|---|---|
| [#15](https://github.com/weiwei-alvin/Open-Educator-Web/issues/15) | A | PENDING_HUMAN_APPROVAL | PASS 5/5。五門審查狀態與圖譜引用一致。 創作者逐門裁決，未升級大綱。 |
| [#16](https://github.com/weiwei-alvin/Open-Educator-Web/issues/16) | A／主控 | PASS | PASS 8/8。兩份 schema 與 21 筆索引 PASS，雙站 PASS。 無技術阻塞。#15 核准另計。 |
| [#17](https://github.com/weiwei-alvin/Open-Educator-Web/issues/17) | B | PASS | PASS 7/7。規格及資料契約一致。真人長期成效 NOT_VERIFIED。 本單驗收規格，未對成效下結論。 |
| [#18](https://github.com/weiwei-alvin/Open-Educator-Web/issues/18) | B | PENDING_HUMAN_APPROVAL | PASS 6/6。兩尺寸均 9/9、四維度 PASS。 規準與教學適切性待人審。 |
| [#19](https://github.com/weiwei-alvin/Open-Educator-Web/issues/19) | B／C／主控 | PASS | PASS 10/10。兩入口、三分頁、重整與保留無關資料 PASS。跨站模擬 PASS。 本單驗收規格與本機。#4、#7 外部驗證分列。 |
| [#20](https://github.com/weiwei-alvin/Open-Educator-Web/issues/20) | A／B | PENDING_HUMAN_APPROVAL | PASS 5/5。2/2、21/21 PASS。 索引提案及模板示例待創作者裁決。 |
| [#21](https://github.com/weiwei-alvin/Open-Educator-Web/issues/21) | B | BLOCKED | PASS 4/4。兩尺寸各 9/9 PASS。真人證據 BLOCKED。 #10 缺三位教師、至少一位真實 BYOK 與獨立遷移作品。 |
| [#22](https://github.com/weiwei-alvin/Open-Educator-Web/issues/22) | 主控／B | PASS | PASS 7/7。390/1280px 各 15/15 ID，續填、取消、兩次證據、匯出、刪除 PASS。 技術流程無阻塞。使用合成觀察，未實施真實課堂實驗。 |
| [#23](https://github.com/weiwei-alvin/Open-Educator-Web/issues/23) | 主控／A | BLOCKED | PASS 3/3。945 配對重建無差異。7 可能漏標、9 部分線索、5 不足均為初審。 排序完成，人工覆核及解除量產限制未核准。 |
| [#25](https://github.com/weiwei-alvin/Open-Educator-Web/issues/25) | 主控 | BLOCKED | PASS 11/11。ddbb57a 兩站 PASS，異版預設拒絕 PASS。c664b0f 主站 28、同儕 7 項錯誤 FAIL。 主辦方實際版本 NOT_VERIFIED。工程鎖版完成，升級未核准。 |
| [#4](https://github.com/weiwei-alvin/Open-Educator-Web/issues/4) | C／主控 | BLOCKED | PASS 15/15。兩站合成值儲存 PASS。受控委派 PASS。真實服務 BLOCKED。 缺授權、金鑰、服務商與費用上限。真人確認及拒絕未驗證。 |
| [#7](https://github.com/weiwei-alvin/Open-Educator-Web/issues/7) | C／主控 | BLOCKED | PASS 13/13。取消、單次、內容一致、忽略、離線模擬 PASS。正式新版 BLOCKED。 尚未部署兩站新版或授權模型呼叫。 |
| [#9](https://github.com/weiwei-alvin/Open-Educator-Web/issues/9) | C／主控 | FAIL | PASS 7/7。兩站 HTTPS 200、CORS、雙向 partner、9+3 讀取 PASS。本機拒絕 6/6 PASS。原規格只允許主站 2 項，實測 9 項 FAIL。 七項額外課程讀取待裁決。新版部署、真實委派及 #4 #7 BLOCKED。 |

## 主控複驗

- 180/180 Node 測試，略過 0。兩個 schema、21 筆 L3 引用、945 配對重建無差異，JavaScript 語法及 git diff --check 通過。各單專項測試重疊，不能相加當作總數。
- #16 在基準版本已有部分 21/5 文案。本輪逐檔鎖定 README、兩組動作說明、HOCON 與重新生成的 network。原 16 門的核准歷史、15 個能力領域／45 項相容能力、78 項候選研究能力均保留獨立語意。
- #21 修復讀取不存在的 prompts，呈現原有起點診斷、分流、回饋修訂及獨立遷移。手機與桌面各九階段逐段對照。沒有改課程核准狀態。
- #22 既有補丁 1898672、015b0c5、5193ec2 已重驗。空白分頁、無憑證、封鎖外部請求。輸入自訂問題、假設與反證條件、觀察判準、基線、核准課程、單次改變、同法複測、替代解釋、反思與下一步。讀回 JSON 比對兩次觀察及決策。兩入口刪除後舊紀錄不能再匯出，其他分頁與重整均驗證。未模擬真人學習成果。
- #4 發現舊設定保存至 localStorage 並可寫入回環主機 cookie，合成值重現 persistent setup。修正後兩站只把新設定寫入分頁 sessionStorage。測試重整、另一獨立分頁、刪除、不寫入持久設定。舊版已存資料未代為刪除，瀏覽器工作階段還原仍須注意。AI 設定與教學紀錄分別管理。
- #25 固定版建置器的工具清單原為全站共用。本輪保留官方版本，在兩站附帶的執行程式加入角色限制。主站四個角色的網站動作上限依序為 12、1、3、1，同儕兩角色為 3、1。檢查實際動作表、允許的展示引用、內部委派與不允許的派送。此限制不會令已送入模型的文字自動匿名。

## 真實環境與判斷界線

| 驗收 | 狀態 | 觀察或解除條件 |
|---|---|---|
| [主站](https://open-educator-web.pages.dev/) 及 [同儕站](https://open-educator-peer.pages.dev/) 既有 HTTPS | PASS | 使用信任執行環境 CA 的新 Chromium 環境，雙站 200。兩方向各讀五個跨站檔案，官方工具均通過。bridge 的 .html 轉向無副檔名路徑。未跳過 TLS 驗證。 |
| 公開資料隔離 | PASS | 既有站實際執行九加三項。分支另用兩個 HTTP 來源，注入合成標記並逐項讀取，未出現標記。每站各拒絕三項私有動作。公開站沒有注入標記或執行寫入。 |
| #9 原公開範圍 | FAIL | 主站比工單多課程地圖、核心學科、知識圖譜、學習系統、教學設計、示範課程與微課程。白名單已逐項記載。未自行擴權、縮減既有公開介面或修改工單基準。 |
| #4 真實 BYOK | BLOCKED | 未提供受控金鑰、供應商與預算。合成 SSE 測到委派和草稿，未呼叫付費服務。結構化診斷檢查欄位、數量與 ID。聊天自由文字及看似 JSON 的文字不自動受驗證，不能保證來源、事實、匿名或診斷正確。 |
| #7 新版正式跨站 Agent | BLOCKED | 分支已驗證逐次同意、取消、單次及失敗保留。示例接收器使用規則。真實 Agent 需先核准部署並以兩站部署 ID、一次同意紀錄、去識別摘要及回覆證據重驗。逾時無法證實未送達。 |
| [#10](https://github.com/weiwei-alvin/Open-Educator-Web/issues/10) 真人 pilot | BLOCKED | 未取得符合條件的真人紀錄。先完成隱私與同意程序，再由至少三位語言教師完成示例，至少一位完成真實 BYOK，記錄診斷、假設、單堂實驗、修正與複驗。教學成效另採獨立設計、修訂及陌生情境遷移作品。 |
| 主辦方建置版本 | NOT_VERIFIED | 專案鎖版及候選版比較不代表主辦方採用相同版本。升級須另核准。 |

## 本輪三個獨立代理

三個本機 worktree 均由 e6983be 分出，由主控逐一重跑專項，再整合至同一個 PR #24。透過 GitHub 建立提交會重建作者及時間資料，故 SHA 不同。以下兩端逐一比對完整 Git tree，三個 GitHub 提交皆為受測版本的直接父提交。工作分支僅本機使用。未另開三個 PR。原始開發輪次的模型身分及工作樹紀錄 NOT_VERIFIED，本次執行不能追認前次身分。

| 代理／本機分支 | 本機 SHA | GitHub SHA | 相同 tree | 主控複驗 |
|---|---|---|---|---|
| A / audit-a | `a68cfd4daf38b56298638ac6943db4b4424e7e98` | [5c60a78cbe1cf95cbab01b4d65332013155fac28](https://github.com/weiwei-alvin/Open-Educator-Web/commit/5c60a78cbe1cf95cbab01b4d65332013155fac28) | `71076b01d899774d8dc16c26c03d44642fb2c795` | PASS 29/29 |
| B / audit-b | `8971eafca84c592599642542abd233d2f0102813` | [3fbb1a4a7c1f3d3a97b2de0ec4182c697655c76f](https://github.com/weiwei-alvin/Open-Educator-Web/commit/3fbb1a4a7c1f3d3a97b2de0ec4182c697655c76f) | `0ee5af63f12b3bb24a4794e219371600aa0bdbc4` | PASS 39/39 |
| C / audit-c | `a9449193e3cdee62313c24eb86b2460dab8918b2` | [d0b00bacf6c9154c6973b32f70c6020d3d46432a](https://github.com/weiwei-alvin/Open-Educator-Web/commit/d0b00bacf6c9154c6973b32f70c6020d3d46432a) | `0206a77217c6a9a061d9bd49bc2a59a9f766e94a` | PASS 31/31 |

- A 審查學科契約、永久 ID、完整同意預覽與官方生成差異。主控核對舊 140 字提示及無關訂單指令已移除。
- B 審查教學規格與閱讀器。主控核對九階段內容及授權文字，保留原課程及人工核准限制。
- C 審查橋接與資料流。主控另跑正式 HTTPS 及本機隔離測試，保留 #9 範圍差異。
- 主控建立雙站權限及 BYOK 工作階段回歸檢查。未依代理宣告或提交數給予驗收。

## 重跑

自受測版本根目錄以 Bash 執行。Node 24.24.0、Python 3、jsonschema、Playwright、Chromium 158.0.8127.0。可將 CHROMIUM 設定為當地可執行檔。官方工具工作樹依 ENG-001 準備。逐工單指令見 CSV。正式站結果會隨部署改變。

```bash
# 各自 worktree 執行，下列順序為 A、B、C
node --test tests/{agent-current-framework-contract,core-disciplines,agentified,public-bridge-scope}.test.mjs
node --test tests/{learning-system,instructional-system,learning-support-system,systems-integration,curriculum-module-index,l4-l6-template,ux-regressions,priority-build}.test.mjs
node --test tests/{public-bridge-scope,peer-interoperability,diagnosis-validation,byok-runtime,byok-smoke-happy-path,peer-consent}.test.mjs
# 整合版本
node --test tests/*.test.mjs
git ls-files '*.js' '*.mjs' | xargs -P4 -n1 node --check
git diff --check c736f5b
python3 checks/schemas.py
node scripts/validate-curriculum-module-index.mjs
node scripts/build-curriculum-coverage-matrix.mjs
git diff --exit-code -- curriculum-coverage-matrix.json
node checks/build-networks.mjs ../aw
for check in byok-session inquiry record-lifecycle mod-c01 peer-fixture; do python3 "checks/$check.py" || exit 1; done
python3 checks/public-origins.py --local
python3 checks/public-origins.py
```
