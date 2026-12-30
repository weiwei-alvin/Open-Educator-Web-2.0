# GOV-002 — 授權／隱私／發佈審查（research/ 私人 repo 推送就緒度）

- 日期：2026-12-12（Asia/Taipei）；工單：GOV-002
- 範圍：`research/` 全目錄（491 檔、約 13 MB；431 md、54 csv、
  2 txt、2 log、1 py、1 json；無二進位、影像、字型、PDF 檔）
- 依據：GOV-001.4（複驗＋敏感檢查後僅進私人 repo，不公開、
  不部署）、GOV-001.8（程式碼 MIT、OEW 原創架構／示範／教材
  CC BY 4.0 原則；第三方維持各自授權）、RS-001（未確認授權的
  框架 descriptor 不進公開 JSON／agent instructions／投稿材料）、
  QA-002 §4（著作權／隱私查核）、COMP-003 Evidence-Privacy-Protocol
  v0.2-needs-review、`docs/ssot/OPEN-KNOWLEDGE-POLICY.md`
- 性質：本報告是**發佈就緒度審查**，不是法律意見；不升級任何
  gate、來源、能力、概念或單元狀態（全數維持 NEEDS REVIEW）；
  **本工單不推送、不部署、不公開任何內容。**

## 結論先行（go / no-go 總表）

| 發佈去向 | 裁決 | 條件／理由摘要 |
|---|---|---|
| **私人 repo**（僅創作者與受邀協作者可見） | **CONDITIONAL GO** | 先完成 §5 三項清理（prompts 日誌、raw output 本機路徑、帶 key 參數的下載 URL）並加 `research/` 權利聲明；確認 repo 為 private 且存取清單最小化 |
| **公開 repo**（含把現行公開 repo 直接加入 research/） | **NO-GO** | 434 筆來源中 257 筆授權未逐筆登錄；框架 descriptor 再利用授權未核實；gate NEEDS REVIEW；違反 GOV-001.4 |
| **公開網站／公開 JSON／agent instructions／投稿材料** | **NO-GO** | 同上，且 RS-001 明文排除未確認授權 descriptor；研究圖譜 2,000 節點、CD 能力層皆未核准公開（GOV-001.2／.6） |
| **以 CC BY 4.0 釋出 research 原創部分** | **NO-GO（現階段）** | 原創與第三方衍生內容未逐檔分離標示；無 LICENSE／NOTICE；CC BY-SA 素材混入時不能以 CC BY 重新授權（§3） |
| **以 MIT 釋出 research 內程式碼** | **CONDITIONAL GO** | 僅 `mapping/build_mappings.py` 一檔；加授權標頭並確認無第三方程式碼片段後可隨私人 repo 進版控；公開 MIT 釋出另待根目錄 LICENSE 落地 |
| **蒐集真實教師證據作正式判讀** | **NO-GO** | 隱私協議未經法規審查、撤回／刪除 NOT TESTED（§4）；試行維持合成／去識別預設 |

一句話：**私人 repo 可以推，但要先清理三處並加聲明；公開與
上站一律不行，授權原則（MIT／CC BY 4.0）目前只是原則，
尚未落實為逐檔可執行的授權標示。**

---

## 1. 敏感資料掃描

方法：對 `research/` 全部文字檔做樣式掃描（憑證樣式、email、
台灣手機、身分證字號樣式、卡號樣式、本機路徑、私有 IP、
URL 權杖參數、創作者姓名／住址關鍵詞、學生資料關鍵詞），
命中逐類人工判讀真偽。限制：樣式掃描不能證明「絕對無個資」
（例如以自然語言敘述的可識別事件），亦未做全文相似度比對；
結論用語為「未發現」，不是「保證不存在」。

| 類別 | 結果 | 判讀 |
|---|---|---|
| 憑證（API key／token／password／私鑰／Bearer／雲端金鑰樣式） | **0 命中** | 無憑證進 research/ |
| Email | 1 命中 | 誤報：第三方大學上傳檔的 URL 路徑片段，非個人信箱 |
| 台灣手機／身分證字號樣式 | **0 命中** | — |
| 卡號樣式 | 134 命中 | 全數誤報：DOI／ISBN 數字串，逐類抽查確認 |
| 創作者住址關鍵詞 | **0 命中** | 住家／公司地址未進 research/ |
| 創作者姓名／GitHub 帳號 | 4 命中（GOV-001、HANDOFF、prompts 日誌） | 屬署名與專案識別，私人 repo 可接受；公開前須創作者明示同意以本名署名 |
| 本機絕對路徑（`/home/<user>/…`） | 102 命中、4 檔 | `prompts/agy-12.txt`、`prompts/codex-b2.log`、`prompts/agy-12.log`、`governance/QA-001-agy-raw-output.md`（78 處）。僅洩漏本機目錄結構，風險低，但不應進版控（§5 清理） |
| URL 權杖參數 | 1 筆（2 檔） | 國家圖書館 PDF 下載連結帶 `key=` 等參數（`disciplines/OEW-R-12/06-evidence-register.csv` 與 `integration/INT-001/Master-Source-Register.csv` 同一筆）。疑似簽章／時效連結：非帳號憑證，但應換成穩定落地頁連結，避免連結失效與不必要的參數外流 |
| 私有 IP／localhost | **0 命中** | — |
| 學生資料 | 未發現真實個案 | 「真實學生」14 處全為否定聲明（案例虛構／去識別）；合成案例標示 304 處、去識別要求 1,560 處；姓名／學號／座號／成績單等詞全出現在「禁止蒐集」脈絡。與 COMP-003 協議 §1 一致 |
| 海盜／未授權全文連結 | **0 命中** | 無 sci-hub／libgen 類連結；來源連結以 doi.org（279）、ERIC、政府法規站為主 |

補充觀察：

- `prompts/` 兩份 `.log`（codex-b2.log 約 180 KB、1,617 行）是
  AI 工具原始輸出，含本機路徑與完整提示脈絡，屬工作痕跡而非
  研究產物；`.txt` 提示檔同理。建議整目錄不進 repo（或僅保留
  去路徑化摘要），理由是最小揭露與 repo 可讀性，非個資風險。
- `governance/QA-001-agy-raw-output.md` 同屬 raw output；
  正式結論已在 QA-001 報告中，raw 檔可排除或去路徑化後保留
  作稽核痕跡（二選一，見 §5）。
- 長引文啟發式檢查：>120 字元 blockquote 僅 17 行、13 檔，
  未見整段轉載第三方原文的跡象；各學科報告多有「原創摘要、
  僅連結、不轉載」聲明（「原創摘要」見於 12 檔、「不轉載／
  僅連結」8 檔，未全覆蓋 21 學科——聲明覆蓋率本身是 §3 的
  待補項）。此檢查不能取代逐段相似度比對，公開前仍須抽查。

## 2. 第三方授權清單（434 筆來源）

資料源：`integration/INT-001/Master-Source-Register.csv`
（434 列、21 學科；canonical ID 去重後 393 個唯一來源，
31 個 ID 跨學科重複出現、72 列屬重複群組——引用總量時應
區分「434 列」與「393 唯一來源」）。授權欄位逐筆彙總：

| 授權類別（依登錄文字歸類） | 列數 | 再利用判讀 |
|---|---:|---|
| **未逐筆登錄（not recorded）** | **257（59%）** | 授權未知。只能書目引用＋原創摘要＋連結；任何複製、改寫、圖表重製、descriptor 轉載皆 NO-GO，查明前視同保留所有權利 |
| 出版商／作者／APA 等版權、僅連結（copyrighted／link only） | 131 | 同上：連結與原創摘要可，轉載不可 |
| 政府／官方法規文本 | 24 | 台灣法規文本涉及著作權法第 9 條等規定，但登錄文字本身註明「使用前確認」；非 CC 授權，不得逕以 CC BY 標示轉載。引用須連結官方頁並註明版本 |
| Open access（授權未註明／須查出版頁） | 10 | 「開放取用」≠ CC。逐筆查出版頁授權前視同保留權利 |
| CC BY（含 Frontiers 開放取用） | 4 | 可再利用，須署名、附授權連結、標示修改；登錄多註「以出版頁為準」，實際引用前複核版本（3.0／4.0） |
| **CC BY-SA 3.0 IGO（UNESCO）** | 3 列／2 作品 | 見 §3.1：ShareAlike 傳染性，與 CC BY 4.0 不可混授權 |
| Public domain（美國，含 Project Gutenberg） | 2 | 美國公有領域不等於台灣亦然（作者卒年／翻譯版本須另查）；連結引用安全，整段轉載前查台灣狀態 |
| **OECD terms；link only** | 2（另有多筆 OECD 未登錄） | 見 §3.2：非 CC，圖表與資料再利用受 OECD 條款拘束 |
| UNESCO official text（未註 CC） | 1 | 僅連結＋署名；不得推定 CC |

未登錄的 257 列分布：OEW-R-05 全 28 列、R-06／07／08／09／12
各 20 列、R-21 19 列、R-15／16／19 各 18 列等——即多數學科
的證據登錄根本沒有授權欄位內容。這是公開 NO-GO 的主因：
**不是已知侵權，而是授權狀態大面積未知**，與
OPEN-KNOWLEDGE-POLICY「每項外部資源保留原始來源與授權資訊」
的規範尚有落差。

### 框架 descriptor 專項（RS-001 相關）

研究語料中被當作框架引用的第三方體系，授權登錄狀態如下：

| 框架 | 出現處 | 登錄狀態 | 判讀 |
|---|---|---|---|
| UNESCO AI Competency Framework for Teachers | SRC-0283（R-15）；Guidance for generative AI SRC-0076（R-04／R-15） | **未登錄** | SSOT 記載「UNESCO AI 為 CC BY-SA 3.0 IGO」，但 register 未登錄，兩處不一致。未向官方頁複核前，不得以 CC BY-SA 或 CC BY 任一身分再利用其 descriptor；複核後若為 BY-SA，依 §3.1 處理 |
| UNESCO Futures of Education／GEM Report 2020 | SRC-0003、SRC-0306 | CC BY-SA 3.0 IGO（已登錄） | 可引用改寫，衍生須同授權（§3.1） |
| CAST UDL Guidelines 3.0 | SRC-0243（R-11／R-13／R-17） | 版權保留／未登錄；QA-002 已核官方頁：© CAST、非 CC，圖形組織者不得複製 | 僅名稱、結構、高層次轉述＋官方連結；descriptor 逐項轉載 NO-GO |
| OECD（PISA、Education at a Glance、Learning Compass、Curriculum Overload、TALIS 等） | SRC-0005／0006 登錄 OECD terms；SRC-0075／0207／0208／0388／0389／0393 未登錄或版權保留 | 非 CC | 原創摘要＋連結；圖表、指標表、框架圖不得複製進 CC BY 教材；資料引用須依 OECD 條款署名 |
| CEFR（Council of Europe） | SRC-0096（6 學科共用）等 8 列 | **未登錄** | can-do descriptor 為受保護文本；研究內以概念轉述為主，公開層不得整表轉載 descriptor，查明授權（Council of Europe 條款）前 NO-GO |
| DigCompEdu（European Commission） | SRC-0274（R-15） | **未登錄** | 不得推定授權；查官方頁前僅連結引用 |
| Cambridge／APA／出版社框架與量表 | 散見各學科 | 版權保留／僅連結 | 同出版商類別 |

結論：RS-001 的排除規則在研究層**執行正確**（descriptor 未進
公開層），但研究層內部的授權登錄不足以支撐任何公開再利用；
六個 Tier 1 框架「再利用授權全部 unverified」的 SSOT 記載
與本次清單一致，未改善。

## 3. MIT／CC BY 4.0 原則的適用判讀

GOV-001.8 定的是**原則**；原則落地還缺三件事：逐檔標示、
LICENSE／NOTICE 檔、第三方內容分離。目前 repo 根目錄與
`research/` 皆無 LICENSE、NOTICE、.gitignore。

### 3.1 CC BY-SA 3.0 IGO（UNESCO）相容性

- CC BY-SA 的 ShareAlike 要求：改寫／衍生作品須以**相同授權**
  （BY-SA 3.0 IGO 或相容版本）釋出。把 UNESCO BY-SA 文本
  改寫進標示 CC BY 4.0 的 OEW 教材，會違反 ShareAlike——
  CC BY 不含 SA，不能「升級／降級」吸收 BY-SA 內容。
- 可行作法（三選一，逐處標明）：(a) 僅事實引用＋原創摘要
  （不構成衍生文本複製）並署名連結；(b) 改寫段落獨立標示
  CC BY-SA 3.0 IGO，與 CC BY 4.0 正文分區；(c) 不用其文本，
  只連結。現行研究寫法屬 (a)，私人 repo 無礙；公開教材
  製作時須逐處選定並登錄。
- IGO 變體另有爭端解決等條款差異，引用時保留「3.0 IGO」
  全稱，不得簡化為 CC BY-SA 4.0。

### 3.2 CAST／OECD 等非 CC 內容

- CAST UDL、OECD 文件、CEFR、DigCompEdu（未查明前）皆非
  CC BY；其圖形組織者、量表、descriptor、圖表**不得**複製或
  近似重製進 CC BY 4.0 釋出的教材，否則 CC BY 標示會誤導
  下游使用者以為可自由再利用（授權污染）。
- 安全邊界：名稱、事實性結構描述、高層次原創轉述、官方連結
  ——即 OPEN-KNOWLEDGE-POLICY 現行規範，維持不變。

### 3.3 OEW 原創部分與 AI 生成內容

- 21 學科報告、INT／COMP／CURR 架構、mapping 等屬 OEW 原創
  撰寫（AI 輔助、跨 AI 審查），原則上可由創作者以 CC BY 4.0
  釋出；但 (i) 內容大量衍生自第三方框架概念，逐段「原創／
  轉述」未分離標示；(ii) AI 生成文本的權利歸屬與可授權性
  未經確認，創作者的人工審查／改寫程度未逐檔記錄；
  (iii) 無逐檔授權標頭與署名格式。在此之前逕掛 CC BY 4.0
  會把未查明的第三方權利一併「授權」出去，NO-GO。
- 私人 repo 不涉及對外授權，上述問題不阻擋私人推送；
  但 repo 內應明示「未授權、保留所有權利、不得公開」，
  避免協作者誤認已開放（§5 聲明範本要點）。

### 3.4 程式碼 MIT

- `research/` 內程式碼僅 `mapping/build_mappings.py` 一檔，
  屬專案自寫工具；MIT 原則適用無礙，補授權標頭即可。
- repo 其餘網站程式碼不在本工單範圍，但提醒：根目錄尚無
  LICENSE 檔，MIT 原則對外尚無法律文本支撐；公開 repo 現況
  下第三方引用網站程式碼的權利狀態不明，建議另立工單補
  LICENSE（MIT）＋ NOTICE（第三方內容清單）。

## 4. 隱私協議缺口（COMP-003 Evidence-Privacy-Protocol）

協議本身設計完整（最少化、匿名化程序、n<5 小群體保護、
四種判讀來源邊界、同意／撤回、用途限制），且研究語料實作
與協議一致（§1 未發現真實學生資料）。缺口在**法規與實施**
層面，皆已在協議 §7 與 QA-002 §4.3 自承，本報告彙總為
發佈門檻：

| # | 缺口 | 風險 | 解鎖條件 |
|---|---|---|---|
| P-1 | 未經台灣個資法／教育法規專家審查；「去識別化」法定標準（無從直接或間接識別）未核驗，`n<5` 是設計假設、非法定安全港 | 組合資訊可回推個人時仍屬個人資料，蒐集即負法遵義務 | 法規審查工單；協議升版並記錄審查者 |
| P-2 | 撤回／刪除流程 NOT TESTED；留存期間「帳戶存續期間」與 MVP「不設帳號、本地優先」前提矛盾（無帳號時以何為留存起訖、刪除如何證明） | 教師權利（查閱／更正／刪除）無法兌現 | 實作工單逐項驗收：匯出、刪除、備份清除、撤回連動判讀結論 |
| P-3 | AI 服務資料保留／訓練使用／跨境傳輸未逐家確認 | 去識別證據輸入 AI 後的二次利用與跨境法遵 | 核准 AI 服務清單＋條款查核紀錄；未核准者禁用（協議已有要求，缺清單） |
| P-4 | peer／expert 存取控制、留痕、迴避僅設計要求，未實施 | 判讀者越權下載／轉傳無技術阻擋 | 系統實作＋存取紀錄驗收 |
| P-5 | 事件通報無時限、負責人、通知對象定義 | 外洩時反應遲延 | 補 incident response 條款（時限／角色／紀錄格式） |
| P-6 | 未成年學習者去識別彙總的同意模式待倫理審查 | 即使彙總，學校／家長同意基礎不明 | 倫理審查結論；未決前維持「不進系統」 |
| P-7 | 合成化樣本標示靠人工自律，無檢核機制 | 合成樣本被誤稱為真實作品，或真實樣本混入 | 提交檢核清單工具化＋抽查紀錄 |
| P-8 | 教師剖面對雇主／機構揭露的防護僅靠聲明文字 | 形成性診斷被挪作績效／聘僱用途 | 用途限制隨匯出檔技術綁定（聲明＋格式）＋服務條款 |

判讀：以上缺口**不阻擋** research/ 私人 repo 推送（語料內
無真實證據資料），但**阻擋**真實教師證據蒐集與正式判讀
（與 QA-002 B-P1-4 一致），亦阻擋把協議宣稱為「已合規」。

## 5. 私人 repo 推送前清理清單（CONDITIONAL GO 的條件）

推送由 parent agent／創作者執行，本工單不執行。條件全數
完成後，私人 repo 推送為 GO：

1. **排除工作痕跡**：`research/prompts/`（2 log＋2 txt）不進
   repo；`research/governance/QA-001-agy-raw-output.md` 二選一：
   排除，或去本機路徑化（78 處 `/home/<user>/…` 改相對路徑）
   後保留作稽核痕跡。
2. **換穩定連結**：國家圖書館帶 `key=` 參數的 PDF 下載 URL
   （`disciplines/OEW-R-12/06-evidence-register.csv`、
   `integration/INT-001/Master-Source-Register.csv`）改為
   無參數的書目落地頁或 DOI／ISBN 記載。
3. **加權利聲明**：`research/README.md`（或 NOTICE）明示：
   NEEDS REVIEW 未驗收、保留所有權利未開放授權、第三方
   內容權利歸原權利人且多數僅連結引用、不得公開／部署／
   轉載、公開須經 GOV 重新審查。避免私人 repo 協作者誤用。
4. **確認私人性**：repo visibility = private、存取清單僅
   必要人員、不與公開 repo 共用 fork 關係；推送後以未登入
   狀態驗證不可見。
5. （建議）補 `.gitignore` 排除 `prompts/*.log`、raw output
   類檔案與本機路徑產物，防日後誤加。

不需處理：創作者姓名／GitHub 帳號署名（私人 repo 可接受）；
434 筆來源書目與連結（書目引用不涉轉載）；合成案例與
去識別設計文件。

## 6. 分類 go / no-go 矩陣

| 內容類別 | 私人 repo | 公開 repo | 網站／公開 JSON／agent／投稿 |
|---|---|---|---|
| 21 學科研究（disciplines/） | GO（清理後） | NO-GO | NO-GO |
| 知識整合（integration/，含 434 來源登錄、2,000 節點圖譜） | GO（清理後） | NO-GO | NO-GO（公開層維持 63 節點） |
| 能力架構（competency/，CD01–CD12／78 能力） | GO | NO-GO | NO-GO（網站維持 D01–D15 相容層） |
| 課程架構（curriculum/，藍圖／backlog） | GO | NO-GO | NO-GO |
| 跨 AI 審查（reviews/） | GO | NO-GO | NO-GO |
| 映射（mapping/，含 build_mappings.py） | GO（程式補 MIT 標頭） | NO-GO（程式單獨公開另議） | NO-GO |
| 治理文件（governance/，GOV／QA／register） | GO（raw output 除外） | NO-GO | NO-GO |
| 工單（work-orders*/） | GO | NO-GO | NO-GO |
| prompts/ 日誌與提示 | **NO-GO（排除）** | NO-GO | NO-GO |
| 既有 15 門核准課程（research 外） | 不在本工單 | 依 course-approval-register 既有裁決 | 依既有裁決（deployment-unverified） |

公開解鎖的最低條件（任一類別）：gate PASS 或創作者明示
公開裁決＋該類別第三方授權逐筆登錄完成＋descriptor 查核
（§2 表）＋LICENSE／NOTICE 落地＋逐檔授權標示＋個資複掃。
目前無一類別滿足。

## 7. 後續工單建議（依序）

1. **PUSH-PREP**：執行 §5 清理＋聲明，推送私人 repo 並驗證
   私人性（parent agent／創作者）。
2. **LIC-001**：257 筆未登錄來源授權逐筆補登（優先框架類：
   UNESCO AI、CEFR、DigCompEdu、CAST、OECD 全系列），
   修正 register 與 SSOT 對 UNESCO AI 授權記載的不一致。
3. **LIC-002**：根目錄 LICENSE（MIT）＋ NOTICE（第三方清單）
   ＋ research 逐檔授權標示規格；CC BY-SA 分區標示規則入
   教材製作標準（CURR-002 Unit-Design-Standard 增補）。
4. **PRIV-001**：隱私協議法規審查（P-1／P-6）＋撤回／刪除
   實測規格（P-2），真實證據蒐集前完成。
5. 公開層擴充（圖譜／CD 能力）維持 GOV-001 分層裁決，
   待 MAP 審查與創作者裁決，不因私人推送而提前。

## 誠實邊界

- 本審查為樣式掃描＋登錄彙總＋文件判讀，未做全文相似度
  比對、未逐筆開啟 434 筆來源查授權頁、未諮詢法律專業；
  「未發現敏感資料」與「授權未知」是查核結果，不是合規保證。
- 434 列／393 唯一來源、257 未登錄等數字以 2026-12-12
  Master-Source-Register 快照為準；register 修訂後須重跑彙總。
- gate 全數維持 NEEDS REVIEW；本報告不構成公開、部署或
  正式判讀的核准。
