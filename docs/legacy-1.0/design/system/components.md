# Components

Specs only — implementation in a later phase consumes `tokens.css`
semantics. Every component defines: default / hover / focus-visible /
active / disabled / loading / error where applicable. Minimum target
44×44px for primary controls (24px absolute floor per WCAG 2.2 AA for
dense inline controls, with ≥8px spacing). One primary action per view.

## Buttons

| Variant | Ground | Label | Border | Use |
|---|---|---|---|---|
| Primary | `--oew-action` → hover `--oew-action-hover` | `--oew-on-action`, Sans 600 | none | The one main next step |
| Secondary | `--oew-surface` | `--oew-link` | 1px `--oew-border-strong` | Alternative actions |
| Quiet | transparent → hover `--oew-surface-quiet` | `--oew-link` | none | Low-emphasis, in-card |
| Destructive | `--oew-error` | White (dark: `--oew-bg`) | none | Delete-all etc., always with confirm |

Radius `--oew-radius-md` (not pill), padding 0.625rem 1.25rem, min-height
44px. Disabled: 55% opacity + `aria-disabled` pattern where the reason
must be discoverable; never color-only. Loading: label stays, spinner
replaces leading icon, `aria-busy`. Verb-first labels; the same action
keeps the same name through its flow ("Save reflection" → "Saved").

## Links

Prose: `--oew-link`, underlined (offset 0.15em), hover `--oew-link-hover`
+ 2px underline. Nav links: no underline at rest, underline + weight on
hover/current; current page also `aria-current="page"` — never color alone.

## Cards — three types, visibly distinct (Phase 1 defect fix)

- **Entry card** (Academy discipline, pathway mode): White surface, 1px
  `--oew-border`, radius-lg, serif title, one-line description, whole card
  is one link with a single accessible name; hover raises border to
  `--oew-graphic` + `--oew-shadow-sm`. No fake buttons inside.
- **Task card** (workspace step, practice task): White surface, left
  knowledge-link node rail, Sans title, status chip, explicit primary/
  secondary buttons. Current step: Pine node ring + "Current step" text.
- **Reading surface** (course/module): no card box at all — prose on Mist
  at `--oew-measure`, serif headings, table of contents rail on wide
  screens. Boxing long reading in cards is prohibited.

## Navigation

Sticky top bar: wordmark, eight areas in presentation order (Academy,
Knowledge, Library, Pathways, Studio, Assessment, Portfolio, Community),
language toggle, theme toggle. Active area underlined + `aria-current`.
Mobile: menu button (labelled) → full-height panel, focus-trapped,
Esc closes, focus returns to trigger. Skip link first in DOM. Breadcrumb
on nested pages (area → discipline → course).

## Step rail (knowledge-link motif)

Growth-cycle steps as linked nodes: completed = filled Pine node + check
+ label; current = ringed node (Gold center) + bold label +
`aria-current="step"`; upcoming = hollow node + muted label. Completed
steps are buttons (revisit); upcoming are not focusable. Horizontal on
wide, vertical on narrow. Line segments in `--oew-graphic` on White
(3.07:1) — on Mist the line is decorative and step state is carried by
node fill + text, never the line alone.

## Forms

Visible label above every field (placeholder is never the label), helper
text below label, error below field in `--oew-error` + icon + text, error
summary at top on submit with links to fields. Inputs: White surface,
1px `--oew-border-strong`, radius-sm, min-height 44px, padding 0.625rem
0.75rem; focus uses the global double ring. Textareas for evidence/
reflection show a character/word guidance line, not a hard limit unless
real. JSON paste (assessment validation) is an advanced disclosure, not a
primary form.

## Chips, badges, status

Chip: pill radius, Small Sans 600, Pale Sage fill + Pine text for
categories; status chips use status fill + status text + icon. Selected
chip: Pine fill + White label + check icon (not color alone). Dimension
badges (shortfall/progress): label + direction word ("growing", "needs
attention") — no scores, no ranks, no red for shortfall.

## Tables and data

Header row Sans 600 on `--oew-surface-quiet`; row hairlines `--oew-border`;
numeric columns right-aligned, tabular figures, Mono for IDs. Responsive:
stack to labelled rows under 640px rather than horizontal scroll where
feasible; otherwise scroll region is focusable with an accessible name.

## Dialogs, menus, toasts

Dialog: White surface, radius-lg, `--oew-shadow-lg`, labelled by its
heading, focus trap, Esc/backdrop dismiss (except destructive confirm),
focus returns to invoker. Consent dialogs (peer sharing, save) show the
exact payload preview before the confirm button. Toast/status: inline
near the action first choice; toast only for background completion,
`role="status"`, no auto-dismiss for errors.

## Empty, loading, error states

Empty: one knowledge-link illustration (two unlinked nodes), one sentence
on what belongs here, one primary action. Loading: skeleton in Pale Sage
matching final layout (no layout shift), `aria-busy`, no spinner-only
screens. Error: what happened, what was preserved, retry/next step.
Example/demo data is always labelled as example where it appears.
