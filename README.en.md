# Open-Educator-Web-2.0

[繁體中文](README.md) | English

Open Educator Web 2.0 — Next.js + Cloudflare Pages (Vercel as backup) + Supabase. A professional growth and training space for every educator: real courses, shared experiments, and a private growth portfolio.

Live site: <https://open-educator-web-2-0.pages.dev/en/> (no account or API key needed to try).

## Current status

The first course, "Backward Design" (a planned 24 hours across nine modules, M0–M8), and the 15-minute entry point "Backward Design — a present-perfect case" are both usable. This is a draft pilot: trial content, not yet expert-reviewed, and no verified learning outcomes are claimed. The default mode runs on the Cloudflare Workers AI free tier (Llama 3.3 70B) and connects only after consent. Lesson plans, small steps, predictions, classroom reports and reflections live in the growth portfolio inside the teacher's own browser. Login and library connections are not implemented yet; those pages are labelled "coming soon" or "planned". See `SPEC.md` for the product spec and `PROGRESS.md` for progress.

Honest status — what is not finished yet:

- **Feedback backend not wired.** The feedback form exists, but its Worker is not deployed and `FEEDBACK_WORKER_URL` is not set, so submitting honestly returns "unavailable".
- **Agent manifest.** The public description at <https://open-educator-web-2-0.pages.dev/agent-manifest.json> carries production router URLs, but `agent_mcp.available` is still `false`.
- **Demo caller live, full flow walked online.** The cross-site demo caller is deployed at https://oew-demo-caller.pages.dev (2027-01-01). On 2027-01-02 the full flow (fixed questions → consent card → one invite → hypothesis choice → handback summary → OEW micro-course page) was walked online in both Chinese and English; record and page PDFs are in `evidence/judge-walk/`. That walk found two problems (raw JSON shown on a formatting failure in Chinese; Chinese AI content in the English flow). Fixes are on main (commit `4aa0313`, 2027-01-02) but the Worker part still needs deployment (pending approval) and the fixed flow has not been re-walked online. Pre-consent zero-request evidence is a local measurement only; online zero-request and real-phone checks are unverified.
- **Official conformance check incomplete.** Running the official `check_site.mjs` on 2027-01-01, all 22 file-side checks passed for both the English and Chinese micro-course pages. The page check (P1) failed in our local environment with a TLS/proxy limitation and P2–P6 were not checked, so we do not claim the official check has passed; it still needs a rerun from a machine that can connect directly to the public site. Full output is in `evidence/check-site-20270101/`.
- **Video not recorded yet.** The under-two-minute YouTube walkthrough is still to be recorded; there is no link yet.
- **Login and library not implemented.** Records live in the browser, with export and restore.

English submission copy (final draft) is in `docs/submission/submission-copy-en.md`; the submission checklist status is in `docs/submission/OPT-05-checklist-status.md`; judge-walk screenshots are in `evidence/judge-walk/`.

## Getting started

Requires Node.js 22.18 or later (verified locally with 24.19).

```bash
npm install
npm run dev      # http://localhost:3000 , redirects to /zh
```

| Command | Purpose |
|---|---|
| `npm run build` | Production build (the first build downloads the display font from Google Fonts and needs network; after that the site serves it itself) |
| `npm start` | Run the build output |
| `npm run check:content` | Validate course content format; `npm run build` runs it first |
| `npm run lint` | ESLint |
| `npm test` | Tests for language, missing-translation fallback, course content format and progress |

No environment variables are needed right now. `.env.example` only lists the variable names a future Supabase connection will use; put real values in `.env.local` and never commit them.

## Layout

- `app/[locale]/`: the seven area pages; `zh` is the default, `en` is kept in sync.
- `app/tokens.css`: CSS variables for colors, type sizes and spacing. Components use semantic tokens only, never raw color codes.
- `content/courses/`: course content, one JSON file per course; the format is defined in `content/course.schema.json`.
- `content/glossary.ts`: the single source for Chinese–English terminology.
- `components/course/`, `lib/course/`: the course player, format validation and progress saving.
- `messages/zh`, `messages/en`: UI text. Chinese is the source; when English is missing, the page shows the Chinese original with a note instead of going blank.
- `lib/`: locale, dictionaries and fonts.
- `components/`: shared components.

## Adding or changing UI text

1. Edit `messages/zh/<area>.ts` first.
2. Sync `messages/en/<area>.ts`.
3. Components read text from `getMessages(locale)`; no hard-coded strings in TSX.
4. Chinese pages use Chinese only and English pages English only — no side-by-side bilingual text. On Chinese pages only proper names may stay in English (`Open Educator Web`, `Open Stack`, `AI`), enforced by `npm test`.

## Courses

| Path | Content |
|---|---|
| `/[locale]/courses/teaching-present-perfect` | Course catalog (entered from subject 11 in the online academy) |
| `/[locale]/courses/teaching-present-perfect/unit-1` | Unit 1 |
| `/[locale]/courses/teaching-present-perfect/unit-2` | Unit 2: the three Backward Design stages, six check questions and tutor hints |
| `/[locale]/courses/teaching-present-perfect/unit-3` | Unit 3 worksheet |
| `/[locale]/pathway` | My learning: continue learning, things to do today, reports due, course status, five kinds of progress |
| `/[locale]/portfolio` | Growth portfolio (reads only this browser's records) |

- To change a course, edit JSON only — no player changes needed. Every text segment has `zh` and `en`; when `en` is missing, the English page shows the Chinese original with a note.
- Missing fields, type errors, duplicate ids or links to non-existent options fail `npm run build` and `npm test` with the exact location, e.g. `units[0].steps[1].blocks[0].options[2].feedback.zh`.
- Displayable blocks: `text`, `case`, `choice`, `compare`, `reflection`, `method-card`. `worksheet` is shown by the worksheet page, must be the only block in its unit, and its field codes must match `lib/portfolio/record.ts`. `rubric`, `experiment`, `transfer`, `reference` and `knowledge-node` are format-only for now; putting them in an open unit is blocked.
- A `choice` block with an `answer` is a check question and must also have `concept`, `hint`, `explanation` and at least four options. A wrong answer first shows that option's `feedback`; a second wrong answer adds the `hint`; only then can the explanation be revealed. The rules live in `lib/course/progress.ts` and never go through a model. Hints must not give away the answer, enforced by `npm test`.
- Concept progress is computed by `conceptMarks()`: answering correctly yourself counts, viewing the explanation does not. The browser test is `npm run test:unit2`.
- Progress and work are stored in the browser's IndexedDB (Dexie, `lib/browser-store.ts`) and are not sent out; old `localStorage` data is only a migration source, and IndexedDB is authoritative after migration.
- Worksheet checks are fixed rules in `lib/portfolio/checks.ts` that look at wording only — not AI.
- Browser tests: run `npm run build` first, then in `agent/tests` run `npm ci` and `npm run test:worksheet`.

## Micro-course (door two)

- Homepage "My lesson is stuck" runs the public agent network on the homepage itself (sending is the consent step, disclosed above the input) → the chosen hypothesis is saved → `/[locale]/micro-course` → unit 1 → worksheet → three-card summary.
- The fixed-option questions, hypotheses and drafts live in `content/option-tree.ts`; the rules are in `lib/micro-course/tree.ts`. No model is involved.
- Browser test: `cd agent/tests && npm ci && npm run test:door` (needs Chrome; the AI part uses a fake model).
- Taking it into the classroom, classroom reports and the three-sentence reflection live at `/[locale]/courses/<course>/practice`; the state rules are in `lib/portfolio/practice.ts`: state is computed from saved records, never stored separately, and a missing earlier step blocks the next one. The browser test is `npm run test:practice`.

## Demo caller and handback

- Flow: the demo caller (`agent/caller/`) first asks fixed questions to pin down the evidence (the page asks, not AI, no network) → a consent card shows the full text in fixed format → only after the teacher consents does it contact OEW and the Worker for the first time, inviting once → the teacher picks a hypothesis → a confirmation dialog shows the full text → opens `/[locale]/micro-course?from=demo-caller` → the teacher decides on the OEW page whether to save → unit 1, worksheet, prediction → the summary is handed back to the caller, or copied as text.
- The two pages hand over via `postMessage`, accepting only messages from the designated origin and window. Format and checks are in `agent/shared/handoff.js`. Content never goes in the URL.
- The site build also needs `CALLER_ORIGIN` set to match the demo caller's URL.
- Stories live in `content/stories.json`, format in `content/story.schema.json`. This repo is public, so unapproved text must not be committed; missing consent or approval records fail the build. Chinese and English are approved separately; a language without approval skips the story.
- A unit-1 method card (`method-card`) needs at least one source, or the build is blocked.
- Consent boundary (ticket 19): before consent, the browser only requests files from the demo page's own origin, and answering the fixed questions sends no requests at all; `npm run test:consent` records every request into `agent/tests/results/consent-network.json`. On a machine without a browser, run `npm run build` first, then in `agent/tests` run `PREBUILT=1 node consent.node.mjs allow` (or `decline`): it runs the same page code against a fake DOM and records every fetch and module load the page makes. It is not Chrome.
- Browser tests: `npm run test:handback`, `npm run test:story` (in `agent/tests`).

## Call OEW (OPT-04)

Other sites or AIs can call OEW's public capabilities. The current claim is only
"declared + self-tested": capabilities are declared in `actions.agentTools` in
`agent-manifest.json` and run as read actions through the bridge
(`./bridge/action-bridge.html`), writing nothing. Cross-site live calls are not
yet claimed as verified.

- `check_alignment`: input `{ goal, evidence_task, lang }` (optionally `activities`, `attempt`, `accuracy`, `parallel_task`, `scaffold`); returns reminders (each with `id`, field, triggering words and a message), with no score. The rules share their source with the worksheet `checkSheet`; they read textual cues only and can be wrong.
- Other declared capabilities: see `docs/opt-07-agent-capabilities.md`.
- Consent / decline / timeout: the caller shows the full text first; only on consent does it invite once. Declining means zero external requests. On timeout or model unavailability it says so and degrades to fixed rules, never faking an AI reply. The demo caller (`agent/caller/`) implements this path, with zero pre-consent requests recorded by tests.

## My learning

- The page is `/[locale]/pathway`; all rules are in `lib/learning/engine.ts`: pure functions that compute from the browser's records on the spot, store nothing separately, and never go through a model.
- Whether a unit is open depends only on the course JSON `status`. Only `choice` questions with an `answer` count as check questions.
- The number in the menu is the count of reports ready to write; it disappears once submitted.
- Browser test: `cd agent/tests && npm ci && npm run test:learning`.
