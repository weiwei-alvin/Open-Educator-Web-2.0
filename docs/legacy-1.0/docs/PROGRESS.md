# Engineering progress

## 2026-12-15 — Homepage keeps only the teacher flow; engineering proof moved to About

- User ruling: if it is not for teachers, it does not belong on the homepage. Trust & Interop Inspector, Origin A/B explainer, Open Agentic Web / BYOK / cross-origin demo copy moved to About technical notes (function retained, inspector mounts there).
- Homepage now: one plain sentence, bottleneck input, diagnosis to next steps, and one line "Privacy check: passed — your information has not been sent anywhere."
- Consent step in plain words; exact JSON and partner address collapsed under technical details.
- Verification: `node --test "tests/*.test.mjs"` (222 passed, 0 skipped); pinned `c664b0f` build-networks main and peer PASS 0 errors. `research/` untouched.

## 2026-12-15 — Vocabulary keywords, AI wait indicator, preset i18n completion

- User test: "我的學生背不起來單字" missed every keyword tree and waited on free AI. Vocabulary/memorization keywords (單字/詞彙/背誦/記不住 and English equivalents) now route locally to the grammar tree — instant, no AI called.
- Unmatched input now shows a spinner plus a live progress line ("Thinking… usually about 10 seconds. (Ns)", bilingual) instead of a static card.
- Free-AI latency: output caps shortened (max_tokens 700, tighter character ranges); measured live diagnosis 9.2s. A faster-MoE-first model order was tried and reverted — it returned schema-invalid output and the fallback chain cost ~34s; Mistral stays first with the reason recorded in `workers/oew-free-ai/worker.js`, redeployed.
- Preset-case i18n: all 101 display strings from the seven prewritten trees plus the generic tree, and the step labels (Teacher Diagnosis / Consent Card / 60-Second Learning Map), entered the zh dictionary — verified zero missing display strings, so each language shows one language only.
- Verification: `node --test "tests/*.test.mjs"` (222 passed, 0 skipped); pinned `c664b0f` build-networks main and peer PASS 0 errors. `research/` untouched.

## 2026-12-15 — Course quality tier labels (Verified / Peer-tested / Community)

- Open co-creation governance written into the site: three tiers defined in `course-tiers.js` — Verified (editor-reviewed for accuracy, sources, license), Peer-tested (classroom evidence reported by other teachers), Community (contributed or drafted, not yet reviewed). Academy featured cards, finder and quiz results, and the course player show a bilingual tier badge; Academy carries a "How to read the course labels" legend; About gains an "Open co-creation, honest labels" section (contribution template with required goals/sources/license, report-and-takedown, version history, promotion only through review or evidence).
- Honest current state: none of the fifteen courses has had expert review or a teacher pilot, so none is labeled Verified or Peer-tested; Backward Design is labeled "Community · Draft pilot · not yet expert-reviewed", the fourteen short courses "Community · Not yet expert-reviewed". Unknown/future courses default to Community.
- Verification: `node --test "tests/*.test.mjs"` (222 passed, 0 skipped, including new `tests/course-tiers.test.mjs`); pinned `c664b0f` build-networks main and peer PASS 0 errors. `research/` untouched.

## 2026-12-15 — Homepage bottleneck: keyword-first routing, free AI for unmatched input

- Root cause fixed: the keyless flow had only three prewritten trees with English-only keywords, so Chinese input always fell into the grammar tree; the typed bottleneck was not quoted in later steps; a configured BYOK key only changed a badge without calling the agent.
- Now: seven prewritten trees (grammar/writing, speaking, feedback, lesson prep, mixed levels, classroom management, motivation) with Chinese + English keywords, matched locally and honestly labeled with the matched keywords. Unmatched input goes to the teacher's own AI when a BYOK key is configured (real agent call, mock routes rejected), otherwise to the free `oew-free-ai` Cloudflare Worker (Workers AI, production-origin gate, rate limit, identifier block; see `workers/oew-free-ai/README.md`). Any AI failure falls back to a labeled generic diagnosis with self-selected type. The typed bottleneck is quoted in Step 1, all three cards, the export, and the experiment prefill. Card 2 badge now states the actual source (deterministic / free AI / BYOK).
- Verification: `node --test "tests/*.test.mjs"` (214 passed, 0 skipped, including new `tests/diagnosis-router.test.mjs` with synthetic AI responses); free-AI endpoint verified live (OPTIONS CORS for the production origin, 403 for other origins, unmatched Chinese input returns a generated diagnosis). Network definition files (hocon/manifests/runtime) untouched, so the pinned `c664b0f` checker result is unchanged from main `05c3311`. `research/` untouched.

## 2026-12-15 — AI Settings guided three-step setup

- `settings.html` now leads with a guided setup (`ai-settings-guide.js`) above the assistant panel: Step 1 service cards (Otari recommended/default, OpenRouter, custom OpenAI-compatible address) with get-a-key links; Step 2 large key input with show/hide and a Test connection button that makes one authenticated `GET /models` call to the chosen service and reports the result without echoing the key; Step 3 model choice with the recommended model marked, or a custom model name. Saving writes the same tab-session setup the runtime reads (`runtime/byok.js`); the completion state shows service, model, and Connected (only when the connection test passed for that setup) or Saved in this tab, with one-click Clear saved key. The page states the key lives only in sessionStorage and is cleared with the tab. Otari EU keys route to the EU gateway, matching the runtime. All strings follow the EN / 繁中 toggle (dictionary + patterns in `i18n.js`); Modern Academic styling unchanged; `research/` untouched.
- Verification: `node --test "tests/*.test.mjs"` (208 passed, 0 skipped, including new `tests/ai-settings-guide.test.mjs`); pinned `c664b0f` build-networks main and peer PASS 0 errors. No live key was used; the connection test is covered with synthetic responses.

## 2026-12-15 — English / 繁體中文 language toggle

- Every page carries an EN / 繁中 toggle in the primary nav (`i18n.js`). English is the default and the review path is unchanged; the choice persists in `localStorage` (`oew-lang`) across pages, and switching reloads so each module renders in the chosen language.
- zh-Hant mode translates rendered text through a dictionary (700+ entries) plus templated-string patterns, with a MutationObserver covering dynamically rendered diagnosis options, the consent card, the three learning-map cards, and the experiment designer (including prefilled field values). Teacher-entered text matches no entry and is never rewritten. Course titles keep English with a Chinese gloss; full course-body text and internal validation errors remain English.
- Verification: `node --test "tests/*.test.mjs"` (202 passed, 0 skipped, including `tests/i18n.test.mjs`: default-English homepage has no Chinese, persistence, key-string coverage); pinned `c664b0f` build-networks main and peer PASS.

## 2026-12-15 — Multi-page site architecture

- The single page split into shareable pages: Home (`index.html`, diagnosis entry, three-card learning map, experiment designer, Trust Inspector), Academy (`academy.html`, featured courses, search, diagnostic check, course reader), Knowledge (`knowledge.html`, 21 disciplines, knowledge graph), Studio (`studio.html`), My Growth (`growth.html`, renamed from Portfolio: growth record, pathways, example case, inquiry, saved-cycle tools), About (`about.html`), AI Settings (`settings.html`, BYOK assistant). Shared static header/footer nav with `aria-current="page"`; each page loads only its own scripts.
- Legacy hashes on the homepage redirect to the owning page (`views.js`): `#academy`, `#knowledge`, `#studio`, `#portfolio`, `#example-case`, `#assistant`, `#course=<id>`, and the other former workspace anchors. Cross-page links updated throughout; My Growth need cards preset the Academy finder via `academy.html?skill=…&q=…#find`.
- Verification: `node --test "tests/*.test.mjs"` (198 passed, 0 skipped); pinned `c664b0f` `checks/build-networks.mjs` main and peer PASS 0 errors; `check_partner.mjs` OK for both networks against local fixtures. No local browser was available for visual/console smoke; page structure, nav, rename, and redirects are covered by `tests/independent-pages.test.mjs`.

## 2026-12-15 — Card 3: next-lesson experiment designer

- Base: main `bbfd4d9a8c84e9f3686c786944a1ec12fca8b520`. Card 3 now opens a dedicated five-field view inside the existing learning-map session. Neither the homepage path, course recommendations, peer consent nor external action allowlists changed.
- The selected diagnosis and classroom bottleneck drive the editable rule-based prefill. The after-lesson report remains blank until the teacher enters an observation. Markdown download and a print/PDF stylesheet work without a key. Going back to the map retains edits in memory; reload persistence, tracking, outcome comparison, and accounts are intentionally out of scope.
- An explicit BYOK action uses the visitor's configured provider for a bounded lesson-planning suggestion without tools or peer dispatch. Invalid, mock or failed results cannot replace teacher edits; the teacher's report is never generated. Tests used synthetic provider responses only.
- Verification: `node --test "tests/*.test.mjs"` (195 passed, 0 skipped); `node checks/build-networks.mjs /path/to/agentic-web` (pinned `c664b0f`, main and peer 0 errors). `checks/experiment-designer.py` passes the keyless browser path, download, single-page A4 output and retained edits at 390 and 1280 CSS px. Set `OAW_PARTNER_CHECK` to that pin's `check_partner.mjs` to also verify both directions against the local fixtures with matching Pages headers.
- No live provider, Cloudflare production, or teacher pilot verification. No deployment or main push. This engineering note lives outside `research/` as requested.
