# PILOT-002 — Acceptance Review（作者 Muse ≠ 審查者 agy）

- 日期：2026-12-12（Asia/Taipei）；工單：PILOT-002
- 審查者：agy CLI（唯讀，未修改任何檔案）；原始輸出：
  `PILOT-002-agy-raw-output.md`（未刪改）
- 審查範圍：`research/pilot/` 全部檔案，對照 QA-002
  （`research/governance/QA-002-p0-evidence-blockers.md`＋
  `QA-002-p0-pilot-verdicts.csv`，24 GO-CONDITIONAL／8 NO-GO）
- 狀態：**draft-pilot / v0.2-needs-review / NEEDS REVIEW**
  （修復後維持不變；不推送、不部署）

## 結論先行

**Verdict：ACCEPT-WITH-FIXES**（agy 原判）。Critical 2／
Major 7／Minor 6。Critical 與 Major 已於 2026-12-12 全數
修訂（修復紀錄見下），Minor 多數一併處理。因修訂涉及
步驟 3／4 重寫、新增 worked example、登錄表與 manifest
重整，**屬實質修訂，須經獨立複驗（作者≠審查者）後，
始可交付專家審查或教師試行**——本文件不宣稱修復已驗證。

**Gate 明確不可 PASS，維持 NEEDS REVIEW。** 即使編輯性
缺陷全數修復，B-P0-1（逐概念追溯修復）、B-P0-2（核心
原典 HOLD 裁決）、B-P1-1（專家審查＋LIC-001/002 授權
回填）、B-P1-4（隱私法規審查與撤回實測）、B-P1-5（判準
真人試評）、教師試行、WCAG 2.2 AA 實測皆未發生。

## 八項查核矩陣（agy 判定，修復前）

| # | 查核 | 判定 | 依據摘要 |
|---|---|---|---|
| 1 | QA-002 遵循／NO-GO 與排除概念不偷渡 | Fail | K-0377／K-0374 異名偷渡、K-0372 跨界、K-0389 滲漏、Studio 模板欄位 |
| 2 | 五步流程完整性 | Partial | 基線斷鏈、步驟 4 維度 6 時序矛盾、案例未路由 |
| 3 | 來源／HOLD 揭露與登錄表 | Partial | 03/accessible 缺 S010 揭露、登錄表漏 02–05 與案例、S020 狀態高估 |
| 4 | 無因果／效果宣稱 | Pass（附 Minor） | 無成效宣稱；少數絕對措辭待軟化 |
| 5 | 原創性／著作權 | Fail | 複製 UbD Stage 1–2 模板欄位架構，與「未複製模板」聲明矛盾 |
| 6 | Rubric／答案鍵 | Partial | 答案鍵優良；rubric 隱性四階量尺且無不適用條件 |
| 7 | 學習體驗品質 | Partial | 缺 worked example、accessible 兩處不實宣稱、時長失準 |
| 8 | Manifest 準確度 | Partial | 32 列裁決一致；骨架敘述膨脹、practice 對映漂移 |

值得保留（agy）：去模板化貼近語言教師的教學寫作；8 則
合成案例與不適用條件設計；無因果宣稱／L2 上限／WCAG
目標誠實邊界；8 項 NO-GO 正文與案例確實留白。

## 修復紀錄（2026-12-12，作者 Muse；待獨立複驗）

### Critical

- **CRIT-01 排除概念異名偷渡**：U-0078「涵蓋／接觸／
  不涵蓋」三欄改為兩欄（01 課 2.1、02 工作表 C、案例
  78-A、05 連動檢查），刪減決策明確歸回 K-0363 工作表 D，
  並明示 K-0377 不講授不評量；步驟 3 移除 Enduring
  understanding 講授與必填（見 CRIT-02）。
- **CRIT-02 Studio 模板欄位偷渡**：步驟 3 全面改寫為
  MOD-C01 原創欄位（預期產出目標／入口假設／獨立產出
  證據＋平行任務／過程檢核點／判準／活動序列／鷹架淡出／
  預埋決策點）；Transfer goal／Enduring understanding／
  Essential questions／Performance evidence／Other evidence
  不再講授或必填，僅於 03 附註與 accessible 模板註記中
  作工具相容對照並揭露 S010 HOLD 與 ASCD 商標，註明可
  留空。accessible 純文字模板同步改為 MOD-C01 欄位。
  檔名 `03-practice-studio-ubd.md` 沿用以免連結失效，
  檔內已揭露檔名沿用不代表採用其模板。來源登錄表新增
  P1-C18 登錄此範圍。

### Major

- **MAJ-01 K-0372 跨界錯歸**：01 課 3.1 移除 Biggs 建構
  對齊講授，改為 K-0382 原創對比操作＋追溯待修復揭露，
  明示 K-0372 屬 NO-GO U-0077 不講授；課 3 來源與參考
  書目移除 Biggs；登錄表 P1-C06 更正歸屬。
- **MAJ-02 K-0389 滲漏**：01 課 4.3、案例 81-B 答案鍵、
  04 維度 5 皆加 K-0389 邊界揭露；維度 5 時間檢核明確
  掛鉤 K-0362 時間算術。
- **MAJ-03 登錄表不全**：`source-and-claim-register.csv`
  由 13 列擴充為 27 列（新增 01 課 2.1/3.4/4.1、02–05、
  案例、worked example 全部主張，區分原創合成與來源
  支撐）；P1-C04 與 01 參考書目補 `pending INT-001`；
  未實際引用的 S013 自課 2 標頭、參考書目、登錄表與
  README 移除。
- **MAJ-04 流程斷鏈**：02 新增工作表 E 基線紀錄（兩分鐘
  基線嘗試／既有作業彙總，含分母定義；合成情境補虛構
  基線數字嘗試率約 33%、正確率約 35%）；04 維度 6 改為
  教學前「對照與決策計畫」，教學後反思移至步驟 5 自檢；
  01 每課末加案例路由；03 加純文字模板連結、簡化對齊圖
  空白表格、Studio 入口說明。
- **MAJ-05 Rubric 隱性量尺**：04 全面改寫——六維度改為
  「檢核項目＋常見落差型態＋不適用條件」，移除單調四階
  與「樂觀」標籤，明示檢核項目非量尺、不彙總不排序；
  逐維度補不適用條件（理解型／辨識型目標、短期工作坊、
  合成情境、教學前草案）。
- **MAJ-06 無範例與不實宣稱**：新增 `worked-example.md`
  端到端合成範例（工作表節錄→草案→對齊圖→一維判讀→
  修訂對照）；accessible「修訂對照範例」宣稱現指向該檔，
  「兩分鐘基線嘗試」已實際寫入 02 工作表 E；README 時長
  修訂（步驟 1 含案例 4–5 小時、步驟 3 90–120 分鐘、
  步驟 5 合成預演 45–60 分鐘／實際施教另計）。
- **MAJ-07 Manifest 對映**：`content-manifest.csv` 32 列
  逐列精確化——NO-GO practice 與 accessible 處置分開
  （field-schema skeleton only／format-only skeleton）並
  補段落錨點；GO practice 精確對映章節並與 03/04/05
  檔頭一致（05 檔頭同步更正）；GO accessible 註明
  shared spec + per-unit equivalence row。裁決計數維持
  24 GO-CONDITIONAL／8 NO-GO，與 QA-002 CSV 一致。

### Minor（多數已處理）

- MIN-01 絕對措辭軟化（案例 78-B/81-B、01 課 3.1/4.2、05）。
- MIN-02 `rehearses` 譯出；01 補已有英文名術語對照
  （zh-only 維持不自創）；transfer goal 前置使用已移除。
- MIN-03 02／05 加一對一／極小班間接識別警語，小班預設
  合成情境。
- MIN-04 案例 80 補水平銜接檢視點、81-A 補課程生成
  判讀問句；03 自我檢查補交付物 #3；01 檢核題自評提示
  未逐題添加（案例路由已補，列為複驗時可再議）。
- MIN-05 02 明確錨定 MOD-C01 辨識 vs. 獨立產出落差，
  工作表 E 註記非 K-0359/K-0361 框架。
- MIN-06 執行紀錄檔數更正（10 Markdown + 2 CSV，並加
  PILOT-002 addendum）；accessible 補 CAST URL 與對齊圖
  表格位置；不當範例隨 CRIT-02 移除。

## 殘餘阻斷（編輯修復無法解除）

B-P0-1 逐概念追溯修復與 INT-001 複驗；B-P0-2 核心原典
HOLD 創作者裁決；B-P1-1 專家審查與授權回填；B-P1-2
因果證據缺席（主張邊界永久受限）；B-P1-3 C-0049 軟
相依；B-P1-4 隱私協議法規審查與撤回實測；B-P1-5 判準
試評；B-P1-6 六個排除概念完整性限制；時長校準、WCAG
實測、教師試行未發生。網站 Studio 工具欄位本身仍含
模板術語，改版屬網站工作，未在本工單處理（課程層已
揭露並取消必填）。

## 下一步

1. 獨立複驗本修復（不同 AI，作者≠審查者）——修復規模大，
   複驗前不得交付專家審查或教師試行。
2. 創作者裁決 B-P0-2＋追溯修復工單；LIC-001/002 授權回填。
3. Gate 維持 NEEDS REVIEW；不推送、不部署。
