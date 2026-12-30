# OEW-R-13｜研究缺口（Research Gaps）

## 搜尋紀錄（2026-12-12）

- 工具：公開網路搜尋（browser.search）；後段查詢因速率上限（429）停止，未重試，影響見下。
- 中英文關鍵字：materials development Tomlinson principles evaluation；Mayer multimedia learning coherence signaling redundancy；CAST UDL Guidelines 3.0；OER meta-analysis Hilton；readability formulas Coh-Metrix limitations；cognitive load worked example expertise reversal；vocabulary coverage 98% Hu Nation；WCAG 2.2 contrast captions alt text；Creative Commons BY NC ND SA；台灣教科書審定著作權教學合理使用；Dunlosky practice testing distributed practice；authentic materials Gilmore；culturally sustaining pedagogy Paris；CEFR Companion Volume mediation；captions L2 listening meta-analysis。
- 納入：同行審查回顧／統合分析、理論原典、官方框架（CAST、智慧財產局）、大學圖書館指引。排除：商業教材行銷頁、無作者部落格主張、AI 生成內容（不作來源）。
- 核驗程度：20 個來源中，官方頁面核驗 1（OEW-R-13-S011）、摘要核驗 2（OEW-R-13-S006、OEW-R-13-S019）、搜尋摘錄核驗 7、二手摘要核驗 10。**無一來源宣稱全文核驗**；引用時須併讀 06 的 verification_status 與 limitations。

## 未解問題與證據不足

1. **WCAG 2.2 官方原文未直接取得**（搜尋速率上限）：OEW-R-13-S012 經二手摘要核驗；作合規宣稱前須查 W3C 官方文本。
2. **Tomlinson、McGrath、Paris、Ladson-Billings 原典全文未讀**：主張經二手摘要，細節（如原則確切條數與措辭）待原典核對。Q1 因此僅有 2 筆同源二手來源（OEW-R-13-S001、OEW-R-13-S002），未達 ≥3 筆獨立核驗門檻，已於 01 Q1 明示；待補第 3 筆獨立來源或原典核對。
3. **台灣在地證據薄弱**：覆蓋、多媒體、OER 證據多來自英語／高等教育／歐美情境；台灣中小學、補習班、成人華語教材的試用研究待補。
4. **華語教材難度分級**：本報告覆蓋證據為英語閱讀；華語字詞覆蓋、TOCFL 分級與教材對應未涵蓋，待專項研究。
5. **教材評估表的效度**：05 規準為本工單綜合建議，未經信效度驗證；評分者一致性與預測效度待試用研究。
6. **著作權現行條文**：OEW-R-13-S018 為 2016 年解釋，2022 年修法（第 46、46-1、47 條）僅經二手評析摘錄；實務判斷須查現行法條並諮詢專業人士。
7. **AI 生成教材品質**：生成內容的正確性查核流程與標示規範交 OEW-R-15，本工單僅定「不得作來源」原則。

## 與其他工單交接

- OEW-R-03 學習科學：認知負荷、記憶與練習的機制證據。
- OEW-R-11 課程設計：目標與內容選擇的上位決策。
- OEW-R-12 教學設計：教材在課堂流程中的使用安排。
- OEW-R-14 教育評量：回饋證據、規準效度、形成性使用。
- OEW-R-15 數位教育與 AI：平台、AI 生成與治理。
- OEW-R-17 差異化與融合：個別化調整與特殊需求。
- OEW-R-20 政策法規：著作權與學生權益的法律判斷。

## 需要更新的主題

- CAST UDL、WCAG、CEFR 版本更新時同步修訂 M7／M4。
- OER 證據（2020 年後統合分析）與台灣開放教材政策。
- 華語／台灣在地教材試用證據累積後，修訂難度與文化適切性章節。
- 05 規準經至少兩位獨立評分者試評後，修訂行為描述與門檻。

## 跨 AI 審查修復紀錄（Fix Log，2026-12-12）

依 `research/reviews/OEW-R-13-review-by-agy.md`（判定 Needs-fix，無 Critical、4 項 Major）逐項修復：

- **M-1（簡碼）**：7 份 Markdown 共 158 處簡碼 `SNNN` 全面改為完整來源 ID `OEW-R-13-SNNN`（程式替換並計數核對）。
- **M-2（CSV 混配 URL）**：`06-evidence-register.csv` 8 筆 `doi_or_url` 改指向原典／官方紀錄，實際查閱之二手頁移記於 `limitations`——OEW-R-13-S001 改 Cambridge DOI 10.1017/9781139042789；OEW-R-13-S002 改原典 ISBN 9780748613304（Edinburgh University Press, 2002）；OEW-R-13-S005 改 DOI 10.1207/S15326985EP3801_4；OEW-R-13-S008 改原典 ERIC EJ624903（原誤指 OEW-R-13-S009 複製研究 PDF，已移除並於 limitations 註明）；OEW-R-13-S012 改 W3C 官方 https://www.w3.org/TR/WCAG22/（核驗層級仍為二手摘要，未宣稱已讀官方原文）；OEW-R-13-S013 改 DOI 10.3102/0013189X12441244；OEW-R-13-S014 改 DOI 10.3102/00028312032003465；OEW-R-13-S020 改歐洲理事會官方 https://rm.coe.int/16809ea0d4 並還原原典題名／作者。核驗層級（verification_status）未因換連結而升級。
- **M-3（對齊）**：`04-learning-path.md` 主路徑補齊 C4（U2 選用／改作／不用決策、U5 改作修訂）與 C9（U8 反思札記），U1–U8 現完整涵蓋 C1–C9；`05-practice-and-assessment.md` §3.1 規準補列「評估分析（M2）」面向（八面向改九面向，§3.3 自評分數同步改為修改前 4/18、修改後 17/18），並新增規準／§2 實踐任務對 C1–C9 之顯式對照。
- **M-4（Q1 來源不足）**：`01-research-report.md` Q1 新增「來源不足明示」，載明僅 2 筆同源二手來源、未達 ≥3 筆門檻、結論屬待補強概括；08 缺口第 2 項同步載明待補第 3 筆獨立來源。
- **Minor 順手修復**：m-1 OEW-R-13-S019、OEW-R-13-S007 改正式 DOI（原連結移記 limitations）；m-2 01 Q6 正文加註 2022 年著作權法第 46、46-1、47 條修正提醒；m-3 跨工單簡稱（R-NN、11／12、10／14）統一為 OEW-R-XX。m-4（04 篇幅擴寫）屬 v1.1 建議，未於本次定點修復擴寫。
