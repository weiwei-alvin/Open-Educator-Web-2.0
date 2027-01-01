# D-24 分支清理清單（2027-01-01，小卡）

遠端分支共 26 條（不含 main）。**本清單只盤點、不刪除**；刪除逐條經戴良維核准後執行（工單 D-24 規矩）。
判定方法：`git merge-base --is-ancestor <branch> origin/main`（基於 main `77d6462`）。

## A. 已合併進 main，可刪（11 條，內容已在 main，刪了不遺失）

| 分支 | 最後提交 |
|---|---|
| docs/course-design-sop | 2026-12-30 agy：課程設計 SOP v2.0 與 M3 3.1 示範 |
| docs/new-subject-sop | 2026-12-30 agy：新科目擴充 SOP |
| feat/acad-02-universal-view-and-layout | 2026-12-31 agy：ACAD-02 |
| feat/acad-03-track-worksheet-examples | 2027-01-01 路加：ACAD-03 |
| feat/course-tracer-unit1 | 2026-12-24 Claude |
| feat/micro-course-network | 2026-12-26 Claude：票 19 |
| feat/nextjs-skeleton | 2026-12-24 Claude |
| feat/phase-0 | 2026-12-27 Claude |
| feat/three-tier-academy-architecture | 2026-12-30 agy：三層學科架構 |
| fix/acad-01-course-hint-and-track-link | 2026-12-31 agy：ACAD-01 |
| spike/default-mode | 2026-12-27 Claude |

## B. 未合併、屬驗收／審查報告（9 條，刪前確認報告已另存或不再需要）

review/acad-01-acceptance、review/acad-02-acceptance、review/acad-03-acceptance、
review/fix-07-12-main-604e922、review/fix-10-main-f5fadc6、review/fix-19-24-main-31c8ca4、
review/oew-audit-20261229、review/r08-independent-audit、docs/bd-muse-20261229-c00afc1（補正任務書）。

## C. 未合併、可能還有未進 main 的內容（6 條，先確認再刪）

| 分支 | ahead | 說明 |
|---|---:|---|
| d-09-feedback-hardening | 1 | D-09 已由小卡合併推送 main（e301a2b），此分支為 agy 原稿，內容已進 main |
| fix/x01-richfield-auto-record | 1 | X-01 修復，RichField bug 已在 CI 線修掉（2027-01-01 紀錄），需確認等效 |
| research/r08-dual-track-integration | 2 | R08 雙軌映射研究，未進 main |
| feat/bottleneck-door | 4 | 票 06 舊線，功能已由後續版本取代（推測，需確認） |
| feat/ticket-19-consent-boundary | 2 | 票 19 同意邊界證據，功能已合併（推測，需確認） |
| docs/ticket-19-fixed-questions | 2 | 文件更正，需確認是否已在 main |

## 實機補驗紀錄（D-24 第四小項）

未完成：真機（iOS Safari／Android Chrome）、螢幕閱讀器、分享預覽實測（LINE／Facebook 貼上預覽）
皆未做。本次僅以 curl 驗證線上 OG 標籤、robots.txt、sitemap.xml、/og/zh.png 回 200。
