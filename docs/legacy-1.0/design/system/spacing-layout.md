# Spacing & Layout

## Spacing scale

4px base, tokenized as `--oew-space-1…9` (0.25–6rem; see tokens.css).
Use steps, not arbitrary values: related items 2–3, component padding 4–5,
card gaps 5, section gaps 7–8, page top/bottom 8–9. Whitespace groups
before borders do; add a hairline only when space alone is ambiguous.

## Containers and measure

| Context | Width | Notes |
|---|---|---|
| Prose / course reading | `--oew-measure` 44rem | 65–75 chars; TOC rail outside measure on ≥1024px |
| App / workspace | `--oew-container` 72rem | Step rail + content; content column ≥36rem |
| Wide (graph, tables, Academy grid) | `--oew-container-wide` 80rem | Only where content needs it |
| Page gutter | 1rem mobile, 1.5rem ≥640px, 2rem ≥1024px | Plus safe-area insets |

Wide/narrow rhythm is deliberate (Phase 1: everything shared one 960px
column). Reading stays narrow even inside wide pages.

## Grid

12-column fluid grid, 1.5rem gutters ≥1024px, 1rem below. Card grids:
`repeat(auto-fill, minmax(16rem, 1fr))` entry cards; task lists are
single-column (sequence matters). Knowledge graph: canvas/list pair —
list is the accessible equivalent, not a fallback afterthought.

## Breakpoints

| Name | Min width | Changes |
|---|---|---|
| Base | 0 | Single column, menu button, vertical step rail, stacked tables |
| sm | 640px | Two-column card grids, horizontal meta rows |
| md | 768px | Horizontal step rail, side-by-side form pairs |
| lg | 1024px | Sticky area nav fully expanded, TOC rail, graph split view |
| xl | 1280px | Wide container, larger section spacing |

Mobile-first; no fixed pixel container widths; no horizontal page scroll
at 320px; zoom to 200% without loss (WCAG reflow).

## Page anatomy

Skip link → sticky header (wordmark, areas, language/theme) → breadcrumb
(if nested) → H1 + one-sentence purpose → primary content → related next
step (knowledge link to the connected course/practice) → footer (license,
export/privacy, language). One H1 per page; heading levels never skip.
Nav order always equals presentation order (Phase 1 P0-1).

## Density

Operate surfaces: comfortable density default; compact only for data
tables with a density toggle. Touch targets ≥44px regardless of density.
Lists of >12 items (Library, Knowledge nodes) get search/filter/grouping
and progressive disclosure — never an ungrouped wall (Phase 1 P0-5).
