# OEW Design Decisions — Phase 4 Prototypes

Date: 2026-12-11 (Asia/Taipei). Scope: `design/prototypes/` only.
Direction: Modern Academic per `DESIGN.md`; tokens from
`design/system/tokens.css`; structure per `design/information-architecture.md`
and `design/patterns/*.md`.

## Skills applied

- **Impeccable** (Persuade/Read/Operate): homepage hero, Library, Portfolio —
  editorial hierarchy, one primary action per view, restraint over spectacle.
- **Interface Design**: Knowledge, Pathways, Studio, Assessment, Community,
  AI support — task-first surfaces, honest states, evidence thread signature.
- **Frontend Design**: Academy — discipline map as an editorial index.

## Decisions

1. **Editorial index, not card walls.** Disciplines, modules, modes, and
   tasks are ruled list rows with serif titles. Cards appear only for the
   example-case note, task panels, and concept detail — where containment
   means something. No gradients, glass, bento, pill spam, cards-in-cards,
   or emoji icons (anti-AI-slop rules, brand-identity).
2. **Knowledge link as signature.** Node–line–node wordmark mark, the
   8-stage cycle thread (gold/sage line through nodes), and a real SVG
   graph slice (typed edges from `knowledge-graph.json` around Transfer).
   The list remains the keyboard-accessible equivalent of the graph.
3. **Grouped navigation.** Explore / Develop / Connect & Reflect with group
   labels visible on desktop, sticky header, `aria-current` on the active
   area, Menu button under 760px. AI support is a header button opening a
   drawer — a support layer, not a ninth destination.
4. **Honest states in place.** Studio design tools, Community human
   features, and Portfolio cloud sync carry `Concept · Planned` labels
   where they would live, with the working alternative beside them.
   DISC-01/DISC-04 show "courses in preparation" with a concepts route.
   Example evidence (24/28, 32%) is labelled illustrative at every use.
5. **Assessment without scores.** Dimension bars show baseline marker vs
   latest evidence with a written shortfall/progress account; no total,
   no rank, no red/green verdict. Words carry the meaning; bars assist.
6. **Type & colour.** Source Serif 4 / Noto Serif TC for ideas, Source
   Sans 3 / Noto Sans TC for work, IBM Plex Mono only for IDs. Deep Pine
   actions, Mist ground, Pale Sage quiet fills, Gold rules/accents only —
   Sage and Gold never carry body text (contrast rules in DESIGN.md).
7. **Prototype form.** Vanilla HTML/CSS/JS, hash views, no build, no fetch —
   opens from disk. Data is a curated real subset, cited in `app.js`;
   production wiring is a later phase decision.
8. **Accessibility floor.** Skip link, labelled controls, live regions for
   search counts and prototype replies, Esc closes the drawer with focus
   return, `prefers-reduced-motion`, ≥44px targets, `lang="zh-Hant"` on
   Traditional Chinese passages.

## Open / not decided here

Visual QA screenshots (no headless browser in VM), dark-mode rendering of
the prototype (tokens exist; prototype is light-only), full 48-node graph
layout, language toggle behaviour, and production routing form.
