# Regression Test Report — Phase 7 (2026-12-11)

Command: `node --test "tests/*.test.mjs"`

- Baseline before redesign: 112/112 pass.
- After Phase 5–7: **120/120 pass** (8 new tests).
- New: tests/course-finder.test.mjs (5) — real catalog integrity,
  filter behavior, quiz option→course/skill mapping validity,
  recommendation rationale + no ranking, homepage mount order and
  honest labeling, no localStorage/fetch in quiz code.
- New: tests/redesign-ui.test.mjs (3) — Modern Academic shell, tokens/
  fonts/grouped nav/hero, assistant blue removed, site.css token-only,
  functionality anchors preserved.
- Existing banned-terms tests pass: no demo/blueprint/internal language
  in visible copy ("Coming later" used instead of internal status words).
- Agent network, runtime, site actions, persistence, peer consent,
  knowledge graph, micro-module reading: untouched behavior, covered by
  the pre-existing suite.
- Local HTTP smoke: index, CSS, course-finder.js, tokens, data JSON 200.

## Not verified
Live BYOK conversation, real peer cross-origin call, and browser visual
rendering (no browser in VM) — unchanged from pre-redesign status.

## Priority build P0/P1 (2026-12-11, creator priority list)

- P0-1 Growth Cycle stepwise wizard (guided-demo.js): five steps
  Evidence → Hypotheses (teacher confirms) → Learn and practise →
  Second evidence → Reflect and progress; progress indicator, step jump
  buttons, Back/Next with per-step validation, draft resume from
  browser-local storage, keyboard-native controls, focus moves to the
  step heading. Example case and own-evidence (assistant) entries kept.
- P0-2 Needs-oriented homepage entry (needs-entry.js): nine plain-language
  needs routing to a preset course search, the two-minute check, the
  example-case cycle, or the assistant with own evidence.
- P1-1 Course reader (course-reader.js): Backward Design + 14 short
  courses as full lessons — essential question, outcomes, sections,
  practice task, success evidence, reflection, related concepts,
  previous/next course, local progress checklist. Academy, Library,
  course finder, and quiz link into `#course=<id>`.
- P1-2 Studio (studio.js): operable backward-design planner — Stage 1
  results, Stage 2 evidence/rubric, Stage 3 plan, alignment check,
  local save/reopen, Markdown/JSON export. Teacher edits; AI optional.
- P1-3 Portfolio dashboard (dashboard.js): timeline, dimension
  shortfall/progress against own baseline (no ranking/total score),
  next actions, Markdown/JSON export, delete-all-local, honest empty
  state. Sources: saved cycles + course progress + Studio drafts only.
- Tests: 120 → **126/126 pass** (tests/priority-build.test.mjs, 6 new;
  course-finder href expectation updated to course-reader links).
- Local HTTP smoke: index, new modules, data JSON all 200.
- Not verified: browser visual rendering / screen reader / real-device
  touch (no browser in VM) — unchanged limitation. Live BYOK and peer
  cross-origin human flow remain previously unverified.


## Homepage seven sections 06–07 + reconfiguration (2026-12-11)

- 06 Continue Your Journey (continue-journey.js): returning teachers
  with local records see Welcome back workbench cards — Continue
  learning (course, n of 5 steps), Resume your design (Studio draft),
  Continue your growth cycle (wizard draft step or saved cycle).
  New visitors: section hidden, exploration homepage unchanged.
  Real local data only.
- 07 Our Philosophy: editorial manifesto (OUR BELIEF / Great teaching
  is never finished.) with Discover our philosophy expansion; replaces
  Why this exists.
- Homepage/workspace separation (views.js hash routing): homepage =
  Hero, Starting Point, Featured, Growth Cycle, Case of the Week,
  Continue Journey, Philosophy, footer. Workspaces (Pathways/example
  case, Academy+finder+16 disciplines, standalone Diagnostic quiz,
  course reader, Knowledge, Library/Assessment/Community tools,
  Studio, Portfolio, Assistant) in workspace view with Home banner;
  deep links (#academy, #course=<id>, …) still work.
- Assessment structured-JSON input moved into Advanced collapsible;
  AI provider settings into Assistant settings collapsible.
- Palette harmonised to creator proposal, AA recomputed (see
  design/brand/color-system.md). Fonts unchanged.
- Tests: 130 → **135/135 pass** (tests/homepage-sections.test.mjs, 5
  new; redesign/course-finder expectations updated).
- Not verified: browser visual rendering / screen reader / real-device
  touch (no browser in VM) — unchanged limitation.
