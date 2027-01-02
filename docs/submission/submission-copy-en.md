# Open Educator Web — English submission copy (final draft, updated 2027-01-02)

球球整理定版草稿，來源：FIX-23 英文草稿（`docs/submission/FIX-22-23-24-prep.md`）、
OPT-05 清單核對（`docs/submission/OPT-05-checklist-status.md`）、judge-walk 證據清單
（`evidence/judge-walk/README.md`）與 check_site 實跑紀錄（`evidence/check-site-20270101/`）。
狀態標示照實寫，不誇大；投稿前仍待戴良維最後確認與下方「待定事項」補齊。

---

## One-liner

Open Educator Web is a bilingual training and co-experiment space where teachers
learn a teaching method, try it in their own classroom, and compare notes with
peers — starting from the exact point where their lesson is stuck.

## Short version (about 60 words)

Open Educator Web helps teachers work on one real teaching difficulty at a
time. Its first course teaches Backward Design through a present-perfect case,
in nine modules (M0–M8). A 15-minute micro-course can also be invited into a
teacher's own AI, only after explicit consent, bringing the training to where
the teacher is struggling. Draft pilot: trial content, not yet expert-reviewed.

## Long version (about 220 words)

Open Educator Web is a professional growth and co-experiment space for
teachers: learn a teaching method, try it in your classroom, and try it
together with peers.

The first course is Backward Design — designing from the desired result,
through acceptable evidence, to learning activities — taught through a
present-perfect case. It runs nine modules (M0–M8, a planned 24 hours
including classroom practice) with interactive components in every section:
flip cards, annotated answer sheets, version-switch task cards, editable
worksheets, timelines and dialogues. A 15-minute micro-course entry point
starts from a teacher's own stuck point, turns it into two or three checkable
hypotheses, and leads to one small classroom step and a prediction.

The micro-course is also published as an agent network. Its public
description lives at
<https://open-educator-web-2-0.pages.dev/agent-manifest.json>, so a teacher's
own AI can invite it in — only after the teacher sees exactly what would be
sent and gives explicit consent. Before consent, nothing is sent. Progress and
portfolio records stay in the teacher's own browser by default; sharing is
item by item, with consent each time.

The site is bilingual (Traditional Chinese and English, kept in sync) and
needs no account or API key to try. This is a draft pilot: the content is a
trial draft, not yet expert-reviewed, and no learning outcomes are claimed
yet.

## Try it (judge walk, no login, no key)

1. Homepage (English): <https://open-educator-web-2-0.pages.dev/en/>
2. Academy and the Backward Design syllabus (M0–M8), then any module section
   for the interactive components.
3. Micro-course entry: <https://open-educator-web-2-0.pages.dev/en/micro-course/>
   — no connection is made before consent.
4. Agent description:
   <https://open-educator-web-2-0.pages.dev/agent-manifest.json>

Screenshots (desktop and 390px, English pages) are in `evidence/judge-walk/`,
with their source honestly labelled there.

## Honest status — what is not finished yet

- **Draft pilot.** Course content is a trial draft, not yet expert-reviewed;
  the pilot is in progress and no verified learning outcomes, community, or
  cross-site write-back are claimed.
- **Feedback backend not wired.** The feedback form exists, but its Worker is
  not deployed and `FEEDBACK_WORKER_URL` is not set, so submitting honestly
  returns "unavailable" instead of pretending to save.
- **Demo caller live, full flow walked online.** The cross-site demo caller
  is deployed at https://oew-demo-caller.pages.dev (2027-01-01). On
  2027-01-02 the full flow was walked online in both Chinese and English:
  fixed questions, consent card, one invite, hypothesis choice, handback
  summary, and opening the OEW micro-course page (record and page PDFs in
  `evidence/judge-walk/demo-caller-online-verification-20270102.md`). That
  walk found two problems — raw JSON shown to the teacher when hypothesis
  formatting failed in Chinese, and Chinese AI content in the English flow.
  Fixes were pushed to main on 2027-01-02 (commit `4aa0313`) and the Worker
  part was deployed the same day with approval; a smoke test returned an
  English agent hypothesis with no Chinese. The fixed flow has not yet been
  re-walked online end to end, so we do not claim the problems are gone
  live. The English micro-course mode fixes from PR #6 were cherry-picked
  onto current main on 2027-01-02 (commit `361ed797`; related tests 8/8,
  full suite not yet run for that commit, real-model English not yet
  verified online). Pre-consent zero-request evidence is a local measurement against the
  deployed build only; online zero-request and real-phone checks are not
  yet verified.
- **Agent manifest.** The public manifest now carries production router URLs
  (checked live on 2027-01-01; earlier localhost template values are gone),
  but `agent_mcp.available` is still `false`.
- **Official conformance check incomplete.** Running the official
  `check_site.mjs` on 2027-01-01, all 22 file-side checks passed for both the
  English and Chinese micro-course pages, reading the live manifest and
  network files. The page check (P1) failed in our local environment with a
  TLS/proxy limitation and P2–P6 were not checked, so we do not claim the
  official check has passed; it still needs a rerun from a machine that can
  connect directly to the public site. Full output is in
  `evidence/check-site-20270101/`.
- **Video not recorded yet.** The under-two-minute YouTube walkthrough,
  narrated by the entrant, is still to be recorded; there is no link yet.
- **Login and library not implemented.** Those pages are labelled as planned;
  records live in the browser, with export and restore.

## 待定事項（投稿前）

- 戴良維最後確認本稿措辭（定版草稿，非已投稿）。
- <2 分鐘 YouTube 錄製與連結補上。
- 示範呼叫端修復（`4aa0313`）Worker 已部署（2027-01-02 核准，英文煙霧測試無中文）；部署後線上重走中英流程、cherry-pick（`361ed797`）完整 suite 補跑；
  同意前零請求線上量測與真手機驗證。同意卡／邀請摘要證據已入
  `evidence/judge-walk/`（2027-01-02 線上 PDF＋紀錄）。
- 兩場投稿截止分清：Beyond 截止 2027-01-04 06:00 台北；OPT-05
  （Open Agentic Web）截止 2027-01-12 台北，兩者不同場。
- check_site P1–P6 在能直連公開站的 Chrome 機器重跑。
