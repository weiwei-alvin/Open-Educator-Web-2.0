# Codex｜R08 雙軌課程獨立驗收

**2026-12-30（台北）｜FAIL，暫緩合併。** 這批資料可供研究討論。若用來排課、判定教師是否完成實作或編寫法規教材，會遇到必修缺課、證據等級衝突及法源錯引。先修 P1，再重跑下列測試並由領域專家複審。

| 審查基準 | 已核對內容 |
|---|---|
| GitHub | [research/r08-dual-track-integration 的固定提交](https://github.com/weiwei-alvin/Open-Educator-Web-2.0/commit/4789aeea08f2a86016914e1d0ffb0f06dc0b6c2d) • 4789aeea08f2a86016914e1d0ffb0f06dc0b6c2d |
| 範圍 | [Outputs/R08](../../Outputs/R08/) 遠端目錄恰 21 檔，逐檔核對 blob。相對 edd86073be82c0ef254c736acaf8f4e47ec854fc 新增 21 檔，另增 [PROGRESS.md](../../PROGRESS.md) 5 行，無課程原檔變動。 |
| 外部輸入 | 此樹沒有 R08.md、Tools/Acceptance.md 或原驗證程式。採用委託人先前的 OEW-R08-Ready.zip，含兩份規則、R01–07 原始 47 檔、複核 5 檔、原目錄 3 檔。SHA-256 為 `ceeae64904095e9fb264de466facf27e94e3072be574242c42a92d5c79086b64`。無從比對主責電腦上的副本。 |
| 身分與界線 | Codex 獨立複驗，保留受審檔原貌。只提交本報告及 [audit.py](audit.py)。未執行主責腳本，未合併、部署、跑產品 CI、進行真人試教或代替專家評議。 |

## 一、Findings 與修正條件

P0 指立即事故，P1 阻擋本次合併，P2 影響正確性或重現，P3 為記錄改善。相同根因合併列示。PASS 限於指定命題。FAIL 包括資料矛盾和無足夠證據放行，後者不推定工作從未執行。

| 級別 | 發現、影響及複驗條件 |
|---|---|
| P0 | 未發現已部署事故、資料破壞或正式對外發證。此提交為研究成果。 |
| P1-01 | **法規與課程錯引。** LV-01–12 將 R05-S001–012 依序當作台灣法源，與原 R05 法規矩陣逐筆不符。LV-02、03、07 甚至只引無關資料。EA-274 把 PBIS 標成待施行法律，EA-275 把視訊疲勞文獻掛上補教法規校正。錯誤延伸到 CAT-203、OEW-20-01 等。須依主張逐筆重接原文、條次、版本，再同步來源表、課程和矩陣。詳第四節。 |
| P1-02 | **必修閉包與抵免。** [learning-pathways.json](../../Outputs/R08/learning-pathways.json) 的 PW-10、15 華語分支必修序列抵達 OEW-11-03 前缺 OEW-C10-01。說明文字提到此限制，機讀序列與時數未落實。另有 9 條路徑即使允許選修彼此補足仍缺必要課。PW-15 把不可抵免的 OEW-09-02 列為入學 RPL。分軌編列課序、實修時數與抵免例外，逐條重跑。 |
| P1-03 | **模擬表現誤標。** [courses.json](../../Outputs/R08/courses.json) 中 23/23 門 Tier-2 的 `claims_classroom_transfer` 為 true。OEW-18-02 的合格條件反而明禁把模擬視為真實遷移。須區分課程追求的結果與當前可宣稱的證據，未有課堂證據前禁止宣稱。 |
| P1-04 | **跨表失效參照。** [existing-course-crosswalk.csv](../../Outputs/R08/existing-course-crosswalk.csv) 的 CAT-202 降級到 OEW-20-01 L5-U4，但課程只有 U1–U3。11 筆降級中 1 筆找不到單元。另 CAT-016 的立場書在 U3，交叉表卻指 U4。應用完整 unit_id 驗證存在性與題旨。 |
| P1-05 | **跨批裁決未進圖。** CBR-62 指定 R04-13-C01 為 R07-C09-03 必要先備，映射後 OEW-C09-03 的完整上游仍無 OEW-13-01。CBR-01、49、70 的共修對應 05-06／13-03、C05-01／C09-01、C12-03／18-03，在 118 筆 `corequisite_ids` 全空。CBR-49 另與必要先後順序衝突。逐項確認採納、替代或撤銷，再重新計圖。 |
| P1-06 | **既有課程對照失真。** MOD-C01 在 R08-S024 已有原始內容依據，仍有 7/9 模組時數不符，部分階段錯位。另有案例欄名改變統計意義。應直接依兩份實際課檔建立對照，改寫建議另列。 |
| P2-01 | **跨軌推薦。** `next_recommended_en_ids` 有 26 條指向華語獨立課，華語欄有 10 條指向英語獨立課，例如 MOD-C01 推薦 OEW-C09-03、OEW-03-01 推薦 OEW-08-05。ID 全院有效，但不在所屬子圖。需另標跨軌選讀或過濾。 |
| P2-02 | **分批建置承諾不成立。** Report §9.3 展開 ID 得 14／36／47／20，表述為 14／36／41／26。Wave 1 缺 01-01、02-01，無法開齊 PW-01。累計 Wave 2 能開齊 PW-02、03，PW-04、05、06、08、14 仍各缺 8、3、1、6、6 門必修。要按路徑反查各波可用課。 |
| P2-03 | **查證程度與交接誇大。** Handoff §二將 156 筆稱為一手全文確認。478 列 AccessDepth 中 Full-text 51、Official-Statute-Text 4，後者亦有錯標。287 筆降級含摘要 210、官方網頁 50、僅標題 27，不能一概稱為付費牆。R08 新增 24 列有 10 列為摘要。請分列書目、讀取深度、命題支持度。 |
| P2-04 | **研究交付缺欄。** 缺足以獨立重建的逐科比較、逐課估時與教學設計資訊，見第五節。12 共同科為 R08 研究裁決，現行 [SPEC §4.1](../../SPEC.md) 仍列 11 科。轉產品規格前須記錄採用決策。 |
| P3-01 | **過程可追溯性。** 同一提交有 A–E 產物，無獨立階段時間證據。建議保留各階段清單、查詢詞、輸入雜湊、驗證指令與失敗清單。原備份目錄與開檔先後未驗證。 |

## 二、獨立重算

從儲存庫根目錄執行，使用 Python 3.10 以上標準庫。原始研究包須另備，不在審查分支重發。

```bash
python3 Review/R08-independent/audit.py /path/to/OEW-R08-Ready.zip
```

本次腳本正常跑到結尾並傳回 1，111 個檢查 PASS、35 個檢查 FAIL，含分軌及逐項重複測試，不等於 35 個獨立缺陷。改版複驗應先核對新提交，再更新固定輸入雜湊。腳本不連網，外部查證另見第四節。

| 項目 | 結果 | 重算依據 |
|---|---|---|
| 檔名與數量 | PASS | 8 JSON、8 CSV、5 Markdown。Handoff §1.1 誤列 7 CSV、6 Markdown。 |
| R01 複核軌跡 | PASS | 比對原檔與複核檔，僅 International-Programs 相同，Report、Handoff、Sources、Subject-Boundaries 有異。 |
| 兩軌原始資料 | PASS | 自兩份 Markdown 擷取 126、138 課，按顯示碼回查索引，全部必要及建議欄相符。交集 66，聯集 198。 |
| 原 ID 雙向覆蓋 | PASS | 一主處置各一列。KEEP 1、REVISE 45、MERGE 124、SPLIT 2、MOVE 7、DOWNGRADE 11、REMOVE 3、RESEARCH 5。分拆後 200 對關係正反集合相等，單元層另見 P1-04。 |
| 提案雙向覆蓋 | PASS | 直接讀取 R02–07 各批 L4，10＋28＋18＋18＋19＋16＝109。與 ID Crosswalk 及 courses.lineage 對得上。15 ADD 無原 ID。另有 10 筆 Phase B 補缺標記，計數口徑不同。 |
| 現役與隔離 | PASS | 118 現役，1 Developed-Draft-Pilot、117 Proposed-Needs-Expert-Review。5 RESEARCH、3 REMOVE 均未當作現役、路徑課程或 DAG 節點。 |
| 分層及能力 | PASS | 33 科、12 共同含 16、英語 21、華語 24。54 個 L3 非空。D01–15 均暫定，正反索引一致。33 科、54 模組、118 課、15 領域之細碼皆為 JSON null，118 筆矩陣為文字 null。未附 78 項原表，無法認定 78 項已覆蓋。 |
| 主動使用欄位的 TBD | PASS | 先備、圖、路徑、有效課程及裁決目標未見 TBD／待接。歷史原文欄保留標記合理。 |
| 來源覆蓋 | PASS | 478 個既有來源 ID 等於原 7 表聯集，新增 24 個。references 內三陣列與對應 CSV 相同。所有課程證據 ID 存在。 |
| 全部裁決已落實、所有 ID 有效 | FAIL | 必要／建議邊均有效，其他欄位見 P1-04、05。R02 的 10 筆 DownstreamRecommendations 有待接標記，裁決表沒有以其課程為來源的行。如 R02-01-C01 的 17 科建議，在 01-02 後續欄也未見。 |
| MOD-C01 案例原數值 | PASS | [原課綱](../../content/courses/backward-design.json) 與 [微課程](../../content/courses/teaching-present-perfect.json) 均有 24/28、32%、9/28。R08 完整保留數值與 11.2 識別。 |
| MOD-C01 內容與時數 | FAIL | 依 M0 到 M8，原檔為 1、2、3、3、3、3、3、2、4 小時。R08 為 1.5、2.5、3、3.5、3、2.5、3.5、2.5、2。合計都為 24。原 M4 評量證據被寫成活動，M6 活動被寫成試教。32% 指嘗試中用對的比率，9/28 指嘗試超過一次的人數。`free_writing_transfer_error_or_rate` 與 `follow_up_transfer_count` 易誤解為錯誤率、追蹤遷移人數。 |

### 必要圖與全圖

從每課 track_layer 建節點，以 required_common 及各軌 additional 重組必要邊，獨立比對 full_ids 和圖檔，加入 recommended 再用 graphlib 拓撲排序。全圖依 QA V07 定義包含必要及建議，另檢查 next、共修及降級目標。共同框架可跨軌使用，學科視圖數不直接決定課程節點數。

| 作用域 | 節點 | 必要邊 | 建議邊 | 失效端點／孤立 | 必要／全圖循環 | 判定 |
|---|---:|---:|---:|---|---|---|
| 英語 | 81 | 101 | 74 | 0／0 | 0／0 | PASS |
| 華語 | 101 | 146 | 102 | 0／0 | 0／0 | PASS |
| 全院聯集 | 118 | 173 | 120 | 0／0 | 0／0 | PASS |

### 15 條路徑

對雙軌路徑分開執行，合計 25 個情境。按 required_sequence 逐步檢查當下已修集合，再遞迴追查所有上游。先暫認列已宣告入學抵免，再單獨驗可抵免性。選修採寬鬆測試，允許同軌選修互相補足，仍缺課才列 FAIL。「全選」沿用原資料的跨軌選項聯集，僅驗加總。兩欄時數均依課程 ID 去重，未加表外缺課。選修欄的英／華數字是各軌仍缺的不同課數，破折號表示不適用。

| 路徑 | 必修／全選小時 | 計時 | 必修順序 | 選修池閉包（英／華） |
|---|---:|---|---|---|
| PW-01 零師培 | 92／112.5 | PASS | PASS | PASS 0／0 |
| PW-02 新手英語 | 184／229 | PASS | PASS | PASS 0／— |
| PW-03 新手華語 | 199／251 | PASS | PASS | PASS —／0 |
| PW-04 國高中補教 | 232.5／262.5 | PASS | PASS | PASS 0／— |
| PW-05 一對一英文 | 132.5／170.5 | PASS | PASS | FAIL 8／— |
| PW-06 一對一華語 | 194.5／220.5 | PASS | PASS | FAIL —／2 |
| PW-07 成人 | 142／214 | PASS | PASS | FAIL 7／5 |
| PW-08 兒童 | 140／206 | PASS | PASS | FAIL 3／1 |
| PW-09 混合程度 | 156／200 | PASS | PASS | PASS 0／0 |
| PW-10 課程設計 | 148／197 | PASS | FAIL 華 | FAIL 0／1 |
| PW-11 教材設計 | 94／167 | PASS | PASS | FAIL 3／0 |
| PW-12 語言評量 | 71／128 | PASS | PASS | FAIL 1／1 |
| PW-13 行動研究 | 88／126 | PASS | PASS | FAIL 2／7 |
| PW-14 AI 教學 | 103／166 | PASS | PASS | PASS 0／0 |
| PW-15 資深進修 | 186／268 | PASS | FAIL 華，另有兩軌 RPL 衝突 | FAIL 10／19 |

華語 PW-10 第 15 步、PW-15 第 11 步要修 11-03。必須先排 C01-02（12h）、C05-01（7h）、C10-01（6h），14-01 已在序列中。沿用現有圖且未額外抵免時，必修分別為 **173h、211h**。後者假定入學七項都已滿足，若 09-02 必須補修則再加 6h。PW-05 的五門選修各有未滿足先備，例如 05-04 缺 05-02、05-03。PW-09、14 雖能在選修池內排出順序，仍需呈現相依組合。各缺課 ID 由腳本輸出。

## 三、雙軌先備與課程抽樣

[原 ID 處置表](../../Outputs/R08/existing-course-crosswalk.csv) 與 [先備表](../../Outputs/R08/prerequisites.json) 都能找回全部 10 組原始差異。下表判的是從舊差異到目前資料的可追溯性。允許明示合併和改設計，未把原本的每條邊視為不可變更。表內省略 OEW- 前綴。

| 原 ID | 原差異（英／華） | 現役核對 |
|---|---|---|
| CAT-061 | 054／C01.2 | PASS，06-01 建議 05-03／C01-02 |
| MOD-C01 | 111 共同加 141／C10.1 | PASS，英建議 11-02、14-01，華另加 C10-01。111 已併入本課，11-02 屬新設建議。 |
| CAT-116 | 必要 114 加 141／C10.1，建議 146／C10.6 | PASS，11-03 華語另需 C10-01、另建議 C10-02。路徑實作另判 FAIL。 |
| CAT-121 | 141／C10.1 | PASS，12-01 華語另建議 C10-01 |
| CAT-125 | 143／C10.5 | PASS，12-04 兩軌改為必要 14-01 |
| CAT-182 | 144／C10.5 | FAIL，聲稱統一對接 14-01，18-02 的必要及建議均無此課 |
| CAT-183 | 141／C10.1，另有 191 | PASS，18-03 必要 14-01，建議 19-01，華另建議 C10-01。文字仍稱英語 14-01 為建議，須改。 |
| CAT-186 | 146／C10.6 | PASS，18-04 華語另建議 C10-02 |
| CAT-211 | 146／C10.6 | PASS，21-01 華語另建議 C10-02 |
| CAT-213 | 144／C10.5 | FAIL，21-02 只要求 01-02、建議 20-03，缺宣稱已統一的 14-01，舊必要 181 也未說明去向 |

**抽樣方式。** 每一母體依固定檔案順序，各自重設 `random.Random(0x4789aeea)`，按提交 SHA 前八碼決定種子，不放回抽取。以原批 Sources 的 SupportedClaim 對照實際課程主張。以下判定只適用列出的命題，設計建議與研究效果分開看。

| 抽樣 | 結果與可追溯依據 |
|---|---|
| C11.3 | FAIL。鏡頭、白板、分組任務只引 R07-S060，研究比較華裔與非華裔分項語能。 |
| C04.5 | PASS。R06-S046/047 能支持用「了」的習得與遺漏作偏誤分類案例，合併是設計裁決。 |
| CAT-121 | PASS。R04-S032 對應目標導向設計，Sims 系列供選用機制。10h 是規劃值。 |
| CAT-073 | FAIL。R01-S021、R03-S011 所列主張是 CELTA 評量及 LTTC 身分，缺 CCQ 技巧與重複性證據。 |
| CAT-124 | FAIL。R04-S034/035 為課程地圖與 CIPP 評鑑，無法支撐權變鷹架的主張。 |
| OEW-C05-01 | PASS。R08-S010/011 支持詞表版本與分級參考。未檢驗 MTSS 操作效度。 |
| OEW-19-04 | PASS。R05-S052、R08-S021 可支持行動研究與研究方法取向，四個質性指標仍應補章節。 |
| OEW-08-07 | FAIL。R03-S052 支持冠詞書面回饋，R04-S058 是教師判斷準確度。兩者不能驗證 LLM 批改偏差，須另列設計推論或補引。 |
| OEW-06-01 | PASS。R03-S022/025/040 可連回中介語、跨語言影響與「把」字句習得。 |
| OEW-08-08 | PASS。R03-S001/048 可支持英語教學與技能平衡設計，未證明應試課已產生正向反撥。 |

定向擴查 R05 的 18 門提案，有 15 門與最終課程引用集合沒有交集。更換文獻本身容許，需解釋替代依據。反例是 OEW-21-02 的同儕社群與職涯規劃僅引 R05-S063/064/065，三筆分別是補教法、管理準則和不適任通報。原 R05-21-C02 所引為 S075/076/077/078/081。

## 四、來源核驗

### 台灣法規與官方版本

[法規表](../../Outputs/R08/R08-Legal-Verification.csv) 的官方事實與資料表引文分欄判定。以 2026-12-30 為基準。查核限文件內容，不處理個案法律適用。

| 項目 | 官方核對 | 引文／一致性 |
|---|---|---|
| TW-L04／LV-04 | PASS。[性別平等工作法](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0030014) 115-12-02 修正，[行政院令](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032233/ch01/type1/gov01/num2/Eg.htm) 定 116-01-01 施行。14 週、陪產檢及陪產假 14 日及每名子女最多 60 日育兒假可核。60 日併入育兒留停，應連同資格及事由說明。[實施辦法](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0030018) 115-12-23 修正。 | FAIL。R05-S004 是 PBIS，正確原列為 S062。R08-S001 能支持母法，S002 的台北市頁面本次未讀到，另核官方令及子法。 |
| TW-L05／LV-05 | PASS。[H0080097](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0080097) 確為不適任人員辦法，107-02-05 發布。[115-09-24 公報](https://gazette.nat.gov.tw/egFront/eguploadpubWrapper?file=%2FEG_FileManager%2Feguploadpub%2Feg032179%2Fch05%2Ftype3%2Fgov40%2Fnum15%2FEg.htm&metaid=168563) 為第 3、9 條修正預告。 | FAIL。S005 是 Zoom 疲勞。原矩陣 S063 為母法，另須校正 EA-335／S065 舊碼。Unresolved U04 又把 H0080097 寫為設立及管理準則。 |
| TW-L08／LV-08 | PASS 僅限版本。[個資法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) 114-11-11 修正部分施行日未定。 | FAIL。S008 是遠距華語互動論文，應回 S067。§20 有多種目的外利用事由，依同意時 §7 要求告知後單獨表示，未一概要求書面。OEW 去識別、分項同意和替代方案應標為平台要求。 |
| TBCL 2026／LV-14 | PASS。[國教院公告](https://coct.naer.edu.tw/news.jsp?ID=19) 2026-11-30，13,290 詞。[修訂說明](https://coct.naer.edu.tw/file/files/TBCL%E8%8F%AF%E8%AA%9E%E6%96%87%E8%A9%9E%E8%A1%A82026%E4%BF%AE%E8%A8%82%E7%89%88%E4%B9%8B%E4%BF%AE%E8%A8%82%E5%85%A7%E5%AE%B9%E6%9A%A8%E6%94%B6%E8%A9%9E%E5%8E%9F%E5%89%87%E8%AA%AA%E6%98%8Ev1130.pdf#page=1) 原 14,452，差 1,162。 | PASS。R08-S010 及官方修訂表吻合。 |
| TOCFL 2027／LV-14 | PASS。[華測會 FAQ](https://tocfl.edu.tw/tocfl/index.php/teach/faq) 說明 2027 起新版為命題分級參考之一，八千詞表保留、停更。CAT 納入準備級另列。 | PASS。R08-S011 支持。不得將 2027 詞表切換當作整個 TOCFL 2.0 的首次生效日。 |
| MOE 116／LV-13 | PASS。[教育部 115-07-30 公告](https://www.moe.gov.tw/News_Content.aspx?Create=1&n=9E7AC85F1954DDA8&s=F42F60A015137A63) 四筆試併兩科、共 3 小時 20 分、口試維持，核證另需外語證明。所列條件未含教學實習。 | FAIL。R08-S012 支持核心事實，R06-S002／EA-354 是詞表下載頁，須改接正式公告。仍以 116 年簡章核定細節。 |

**法源回接清單。** 依原始 R05-Legal-Matrix-TW.csv 的 SourceID，TW-L01 至 L12 依序為 R05-S059、060、061、062、063、064、066、067、068、021、069、082。此為對照起點，修訂時仍須對應最新條文。S066 應核 [教育部 FL023114](https://edu.law.moe.gov.tw/LawContent.aspx?id=FL023114)。EA-281、282 的 CLASS 觀察工具與師培學分表也被標成法規原文。請一併回查 [references.json](../../Outputs/R08/references.json) 和 [課程矩陣](../../Outputs/R08/course-evidence-matrix.csv)。

### Evidence Audit 隨機抽驗 15 筆

[抽樣表](../../Outputs/R08/R08-Evidence-Audit.csv) 未攜入原批 SupportedClaim，故由 SourceID 回查原批來源表。PASS 僅涵蓋下列抽核的主張與證據深度。無法證實的部分具體列明。此抽樣不估算整體錯誤率。

| 抽號／來源 | 判定 | 對讀結果 |
|---|---|---|
| EA-019／R01-S019 | PASS | [紐西蘭 Teaching Council 對照表](https://teachingcouncil.nz/assets/Files/Code-and-Standards/TC-Transitioning-from-the-2017-Standards-to-the-2026.pdf#page=6) 可證 2017 版 Te Tiriti 與學習文化要求。引用時須標歷史版本，2026 已有新架構。 |
| EA-028／R01-S028 | PASS | [教育部指引](https://ws.moe.edu.tw/Download.ashx?n=70FF865D5FF4A15C9E19C921E9396A8B9BD226539EB7FD2A126897A6CFA92E1A84CC52DD2A98EC8A5E28C079045CA71E7E3374C244CC79CEA678DA48CD664DD3AEB00FA035A7E6A244D125D0DC6FD6F4B94D73CE03C797F19A92CDE520AD8B8BEA4B4BEAD8B0244417E2E8AE56CF9998D1BAE1C06DF60170CAFAC6959FD058EF158253EF0EAD0107&u=C099358C81D4876C1E56C80575D0643748B3BF4A1300B4B2D79E2D4100B5492E3427945312A8D6AEB40B81885C6EA288C7916672765DA7D08F25A72C14993863#page=7) 對應課程教學、評量及正向學習環境。限職前素養。 |
| EA-049／R01-S049 | PASS | [師大 114 修業規定](https://www.tcsl.ntnu.edu.tw/wp-content/uploads/114%E5%AD%B8%E5%B9%B4%E5%BA%A6%E8%8F%AF%E8%AA%9E%E7%B3%BB%E5%AD%B8%E5%A3%AB%E7%8F%AD%E4%BF%AE%E6%A5%AD%E8%A6%8F%E5%AE%9A.pdf) 列有華語修辭學、漢語語言學、語言測驗與統計。限課程存在。 |
| EA-077／R01-S077 | FAIL | [國教院研究摘要](https://epaper.naer.edu.tw/edm?content_no=2702&edm_no=139&grp_no=2) 比較海外教學經驗與自評差異。原批延伸到海外實習的提升作用，R08 未指出這項推論跳躍。YearVersion 仍填平台名稱。 |
| EA-100／R02-S019 | FAIL | 原 handle 10497/759 未確認能定位該手冊。[NIE 2019 學程表](https://repository.nie.edu.sg/bitstream/10497/21760/1/2019-PGDE.pdf#page=23) 可核 QED50A、50T。Title-only 限制合理，原引文仍待修。 |
| EA-133／R02-S052 | PASS | [Jussim 與 Harber](https://doi.org/10.1207/s15327957pspr0902_3) 摘要支持平均效應小及群體差異。第二篇不在此 DOI，保留 Pending。 |
| EA-139／R02-S058 | FAIL | [ED568736](https://eric.ed.gov/?id=ED568736) 只對應三書中的 Dilemmas。另兩本的連結藏在原主張，R08 未保留分項來源，不能以一筆摘要涵蓋三書。 |
| EA-256／R04-S052 | PASS | [REL 2017-259](https://files.eric.ed.gov/fulltext/ED572929.pdf) 23 篇達標研究，平均效果約 0.26 SD。不可解讀為每種實施方式均有效。 |
| EA-269／R04-S065 | PASS | [Bastani 等](https://doi.org/10.1073/pnas.2422633122) 所涉為高中數學、一般 AI 練習與撤除工具後的獨立測驗，R08 有標外推限制。 |
| EA-276／R05-S006 | PASS | [ERIC 書目摘要](https://files.eric.ed.gov/fulltext/ED235648.pdf#page=65) 佐證 Kounin 書與課室管理主題。R08 僅認書目存在，未把書名當成效研究。 |
| EA-297／R05-S027 | PASS | [Gaudin 與 Chaliès](https://doi.org/10.1016/j.edurev.2015.06.001) 回顧關注錄影觀察、注意與動機。僅支持方向，無法據此保證遷移。 |
| EA-336／R05-S066 | FAIL | 官方契約規範載於 [FL023114](https://edu.law.moe.gov.tw/LawContent.aspx?id=FL023114)，五日審閱期可核。原 FL014605 無法支持該書目，且套用了付費牆／專書註解。 |
| EA-351／R05-S081 | PASS | [Mercer 與 Kostoulas 編著](https://doi.org/10.21832/MERCER9450) 的書名、年份與教師心理主題吻合。未核逐章效果。 |
| EA-378／R06-S026 | PASS | [Cambridge 書目與章目](https://doi.org/10.1017/CBO9781139166935) 支持漢語句法參考用途。教學轉化屬設計推論。 |
| EA-471／R07-S059 | FAIL | [原文首頁](https://doi.org/10.46451/ijclt.2020.06.05) 支持成人初學者口語、書寫分項比較。實有六名作者，表內只列 Zhao 一人且無等人標記。 |

### 強制另查的研究

- **R01-S064／R08-S013，FAIL。** [NCEE 完整報告](https://ies.ed.gov/sites/default/files/migrated/nces_pubs/ncee/pubs/20164010/pdf/20164010.pdf) 的研究概要與[摘要](https://eric.ed.gov/?id=ED569156) 支持兩測驗平均低兩個百分位點，僅州考主分析達顯著。完整報告另載州考在敏感度分析中均未達顯著。80h 工作坊以外的 13h 已包括五次各兩小時社群與三次教練。R08 只記摘要存取，寫成 13h 社群另加教練，漏報敏感度，將可能機制寫成確定原因。原 R01-S064 已提社群與教練，亦應更正 Report §2.3 對原文的歸述。
- **Sims 與 Kraft 核心數據，PASS。** [Sims 等](https://eric.ed.gov/?id=EJ1470831) 104 項隨機試驗為有限支持。[Kraft 等表 6](https://scholar.harvard.edu/sites/scholar.harvard.edu/files/mkraft/files/kraft_blazar_hogan_2018_teacher_coaching.pdf#page=30) 的小型組 0.63／0.28、大型組 0.34／0.10 與 R08 一致。分組供解讀研究用。未重跑統合分析。

## 五、依委託規則逐項驗收

### R08.md 原始條款

同列含多個必要條件時，任一條件無證據或矛盾即判 FAIL，已完成部分保留在說明。原始學術資料為有條件通過的研究底稿。

| 條款 | 判定 | 依據 |
|---|---|---|
| 範圍、平台定位及資料盤點 | PASS | Report §§0–1、9，涵蓋三場域、雙軌及非學位定位。沒有把舊目錄本身充當效果證據。 |
| 必答 1 先凍結再看目錄 | FAIL | [PhaseB](../../Outputs/R08/R08-PhaseB-Frozen-Requirements.md) 有基準表及自述。無可獨立驗證的開檔先後紀錄。 |
| 必答 2 兩軌數量、舊碼及差異 | PASS | 原始三檔全比，穩定碼／顯示碼分列。10 組原差異保留紀錄。實作落差見第三節。 |
| 必答 3 逐筆處置及理由 | FAIL | 198 筆欄位及 2 組分拆齊備，ADD 另計，REMOVE 有影響說明。CAT-202 無實際承接單元，部分理由引文錯誤。 |
| 必答 4 能力、孤立、圖與驗證 | FAIL | 暫定能力反向索引及 DAG 通過。先備閉包、模擬證據與跨批決議未通過。 |
| 必答 5 十五種路徑與驗收 | FAIL | 15 種均有起點、目標、課序、抵免、時數、成果與判準。PW-10、15 等問題見第二節。 |
| 必答 6 缺口、實習、優先序及專家清單 | FAIL | Report §9 和 [Unresolved](../../Outputs/R08/R08-Unresolved-Issues.md) 有上述內容，Wave 承諾與必修資料衝突。 |
| 必答 7 七份 JSON 與兩份 CSV | PASS | 全部存在、可解析。沒有輸出分段需求。 |
| 研究方式、檢索紀錄 | FAIL | Report §10 有日期、資料庫、納排及限制。未見足夠中英文查詢詞或 Gemini Deep Research 執行紀錄，無法驗證指定方式。 |
| 書目、頁節、存取、授權與主張 | FAIL | 新表有書目、權限、限制等欄，R08-S016 的 DOI 欄填期刊卷期，法規錯引及摘要深度問題見第四節。 |
| E1–E7、反證、信心與推論 | FAIL | 原處置有信心與反證。新課估時、設計推論及關鍵主張未一致分離，來源存在不足以解除疑點。 |
| L1–L6 及獨立成課 | PASS | 5 領域、33 學科、54 模組及多種課型，保留單元、節點、舊編號與三層選擇。內容完整性另判。 |
| 能力細碼 | PASS | 表缺件狀態明確，未以暫定領域自動授予能力。 |
| 分科 1 知識體系 | FAIL | [disciplines](../../Outputs/R08/disciplines.json) 有摘要，[Gap Audit](../../Outputs/R08/R08-Knowledge-Gap-Audit.csv) 14 列聚焦缺口。未逐科分列操作、條件、迷思、爭議與選層理由。 |
| 分科 2 跨機構比較 | FAIL | 上游分批有表，21 份成果未附統一比較列或逐科回指機構、年份、必選修、實作與評量的精確索引。 |
| 分科 3 L3／L4 規格 | FAIL | [modules](../../Outputs/R08/modules.json) 有核心問題與邊界，未逐模組列知識與成果。最終 L4 未系統列對象、必選修、設立理由、核心問題、持久理解、迷思與估時根據。尤須補無上游提案可查的新課。 |
| 分科 4 能力與評量 | FAIL | [competencies](../../Outputs/R08/competencies.json) 雙向索引與作品欄存在，欠逐課可操作的診斷、形成性檢核，Tier-2 與真實遷移混淆。 |
| 分科 5 先備分類及等效作品 | FAIL | 必要先備有依賴技能、缺少影響、驗證及等效作品。共修與必要邊不符跨批裁決。 |
| 輸出格式、交接範圍與續接位置 | PASS | Report 結論先行，來源與交接檔存在，分開揭露專家、未核原表、真人試用與下一步。統計可信度另判。 |

### 8 項強制整合補正

| 項 | 判定 | 依據 |
|---|---|---|
| 1 五維查核與優先版本 | FAIL | 欄位齊全，法源和查核註記錯接，詳 P1-01。 |
| 2 IGTP、遷移與 S064 | FAIL | 15/118 選用 IGTP，7/7 知識微課不宣稱遷移。23 門模擬課與完整報告複核未過。 |
| 3 學科知識補強 | PASS | 限設計覆蓋。KG-01–07 及課程可見教育史社公平、情境學習、哲學、英語語言學六課、漢語基礎、華語獨立口說、研究素養／行動研究／進階量化及質性混合方法。 |
| 4 第 16 科、實作與既有課 | FAIL | 共用 16 與語言能力／通用話語分層清楚。M0–8 和微試教證據對照未過。 |
| 5 跨批解析、圖、路徑與抵免 | FAIL | 三張圖無環，但未落實全部依賴，見 P1-02、05。 |
| 6 細碼、三層及逐課雙向審查 | FAIL | 細碼、三層和兩個母體的 ID 覆蓋通過。處置單元與證據不符，無法認定逐課內容審查通過。 |
| 7 額外八檔與 QA | FAIL | 八檔全在，明列未查項；[QA V08](../../Outputs/R08/R08-QA-Report.md) 的 0 違規遭反例推翻。 |
| 8 階段保存及續接 | FAIL | A–E 成果可見，逐階段保存順序與副本同步缺獨立證據。未對外宣稱專家正式驗收。 |

### Tools/Acceptance.md

| 項 | 判定 | 依據 |
|---|---|---|
| 1 R01 證據類型與轉用限制 | PASS | 複核註記與來源表保有規範、學程、實證及限制。僅確認具備這些材料，不放行個別錯引。 |
| 2 分批覆蓋 | PASS | 實際 L4 科碼集合 4＋6＋5＋6＋6＋6＝33 科，Partial、Pending 與未解事項分列。 |
| 3 原 ID 一主處置 | PASS | 198 無重複。15 新增另計，5 待研究隔離。 |
| 4 新舊數量、共用及銜接分列 | PASS | 原表、ID Crosswalk、課程及分軌欄可重建數量。相依正確性另見第 5 項。 |
| 5 分軌驗圖、抵免、路徑與計時 | FAIL | DAG 與表列計時通過，閉包及抵免不通過。 |
| 6 逐課證據與作品 | FAIL | 來源鍵可解，法規與部分課程的主張無相應證據。78 細碼留空通過。 |
| 7 來源節次、版本及風險 | FAIL | 版本重點可核，法源歸屬和統計解讀有誤。已保留專家清單與反證。 |

### 21 檔與進度紀錄

逐檔以主要用途判定。所有檔案均通過存在性與 blob 核對。

| 檔案 | 判定 | 依據 |
|---|---|---|
| R08-PhaseB-Frozen-Requirements.md | PASS | 有獨立基準內容；凍結先後未證。 |
| R08-Knowledge-Gap-Audit.csv | PASS | 14 筆缺口與修訂方向可追。 |
| R08-Evidence-Audit.csv | FAIL | EA-274 等錯置。 |
| R08-Legal-Verification.csv | FAIL | LV-01–13 引文問題。 |
| R08-Sources.csv | FAIL | S013、S016 深度與書目欄。 |
| R08-Cross-Batch-Resolution.csv | FAIL | R02 缺逐項對照，CBR-62 未落實。 |
| R08-Course-ID-Crosswalk.csv | PASS | 126 列及原課、提案對應一致。 |
| existing-course-crosswalk.csv | FAIL | CAT-202、182、213 等。 |
| disciplines.json | FAIL | 科數通過，分科 1 缺欄。 |
| modules.json | FAIL | 結構通過，分科 3 缺欄。 |
| courses.json | FAIL | 模擬證據、模組時數及引文。 |
| course-evidence-matrix.csv | FAIL | 與課程表相符但繼承錯引。 |
| competencies.json | PASS | 暫定能力雙向可追、細碼空。 |
| prerequisites.json | FAIL | 抵免、共修、跨軌後續矛盾。 |
| R08-Global-Prerequisite-Graph.json | PASS | 限已宣告邊的投影及無環性。修正上游後須重建。 |
| learning-pathways.json | FAIL | 華語必修及多條選修不閉合。 |
| references.json | FAIL | 鏡像正確，沿用錯引。 |
| R08-Report.md | FAIL | §2.3、§8、§9.3 反例。 |
| R08-QA-Report.md | FAIL | V08 不成立，V01 第二目錄未能複驗。 |
| R08-Unresolved-Issues.md | FAIL | U04 法規名稱與代碼不符。 |
| R08-Handoff.md | FAIL | 檔案類別、全文數與三組共用先備統計失真。 |
| PROGRESS.md 第 5–8 行 | FAIL | 日期、SHA 基準、數量及未做專家審查等狀態可對。無法重現 12/12、15/15 閉包、兩處同步及 287 筆均付費牆。保留當時紀錄，後續補上本次複驗與新 SHA。 |

## 六、放行條件

1. 修正 P1-01 至 P1-06，針對所有法規列與錯引擴查課程逐一簽核。新版本保留更正前後來源、條次、課程與裁決 ID。
2. 重驗全部 25 個分軌情境，逐課檢核可抵免性。每個選項要有可執行的先備組合與補修時數。同步修正跨軌提示、建置波次和對外統計。
3. 補足研究規格及可重現證據，更新 QA、Handoff、PROGRESS，再由獨立人員針對修正 SHA 驗收。專家審查、教師試用及正式能力映射分別記錄。

**本次決議為要求修正。** 不將這份審查分支直接併入 main，因其父提交即為待修版本。
