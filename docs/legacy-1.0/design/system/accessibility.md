# Accessibility — WCAG 2.2 AA Floor

Target is WCAG 2.2 AA across the public site and workspace, verified per
release, not aspirational. Contrast evidence: `../brand/color-system.md`.

## Contrast and color

- Body text ≥4.5:1, large text and essential graphics ≥3:1 — use only
  pairs listed in color-system.md; compute and record any new pair.
- Sage/Gold never carry body text on light grounds; Border never solely
  defines a control; status/shortfall/progress never by color alone
  (icon + label + position).
- Both themes pass independently; test dark for white-island regressions.

## Keyboard and focus

- Everything operable by keyboard in logical order; no keyboard traps
  except modal dialogs (with Esc exit and focus return).
- `:focus-visible` double ring from tokens.css on every interactive
  element; focus never obscured by the sticky header
  (`scroll-margin-top` on anchored sections).
- Skip link to main content; anchor jumps move focus to the target
  heading (`tabindex="-1"`), not just scroll.
- Step rail: completed steps focusable, current announced via
  `aria-current="step"`, upcoming not focusable.
- Knowledge graph: full list equivalent with same actions as the canvas.

## Targets and pointer

- Primary targets ≥44×44px; dense inline controls ≥24×24px with ≥8px
  spacing (WCAG 2.2 AA minimum). No hover-only functionality; drag
  actions have a click/keyboard alternative.

## Structure and language

- Landmarks (header/nav/main/footer), one H1, unskipped heading levels,
  lists marked up as lists, tables with header cells and captions.
- `lang` correct at page level and on every 繁中/English passage switch;
  language toggle updates `<html lang>` and persists.
- Accessible names on all controls; icon-only controls labelled;
  decorative motif/icons `aria-hidden="true"`.
- Form labels visible and programmatically associated; errors described
  in text, linked from a summary, `aria-describedby` wired.
- Live regions: status/toast `role="status"`; errors `role="alert"` only
  when immediate; chat/agent output announced politely, not per token.

## Motion and media

- `prefers-reduced-motion` collapses token durations; no parallax, no
  auto-playing animation, nothing flashes >3×/second.
- Images: meaningful alt or empty alt if decorative; diagrams ship with a
  text equivalent describing the relations shown.
- Video (demo): captions + transcript; audio content has transcripts.

## Cognitive and content

- Plain language, consistent names for the same action, predictable nav
  order matching presentation order.
- Diagnosis presented as a confirmable hypothesis; assessment shows
  dimensions vs own baseline — no ranking, no total score, by design.
- Time limits: none on reading/reflection; autosave state is visible;
  destructive actions confirm and state what is deleted.

## Acceptance checks (per visual change)

1. Keyboard-only walk of the changed flow; focus visible at every stop.
2. 390px and 1280px layouts; 200% zoom; no horizontal scroll, no overlap.
3. Light + dark screenshots; contrast spot-check of any new pair.
4. Reduced-motion on; screen-reader pass (names, headings, live regions)
   for new components; `lang` attributes on mixed-language content.
5. Automated axe/Lighthouse run clean of new violations (necessary, not
   sufficient — manual checks above decide).
