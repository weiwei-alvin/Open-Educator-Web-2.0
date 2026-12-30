# Color System

Approved palette (2026-12-11) plus proposed semantic status and dark-mode
values derived from it. Contrast ratios computed with the WCAG 2.x relative
luminance formula (Python, 2026-12-11). AA thresholds: body text ≥4.5:1,
large text (≥24px, or ≥18.66px bold) and essential non-text graphics ≥3:1.

## Approved palette and roles

| Name | Hex | Role | Usage share guide |
|---|---|---|---|
| Mist | `#F5F6F2` | Page background ("paper") | ~60% |
| White | `#FFFFFF` | Raised surface: cards, inputs, dialogs | ~25% |
| Ink | `#232C29` | Body text | text |
| Deep Pine | `#214B40` | Primary brand, headings, primary actions, links | ~10% |
| Hover Pine | `#183A31` | Primary hover/active | state only |
| Pale Sage | `#E8EFEB` | Quiet fill: selected rows, quiet panels, code ground | ~4% |
| Sage | `#789B89` | Graphic accent: knowledge-link lines, chart series, large display | <1% |
| Gold | `#A07C43` | Focal accent: one node/rule/large mark per view | <1% |
| Muted | `#53615C` | Secondary text; essential boundaries (input borders) | text/border |
| Border | `#D5DDD7` | Decorative hairlines, dividers, card edges | hairline |

## Computed contrast — approved pairs

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| Ink `#232C29` | Mist `#F5F6F2` | 13.22:1 | AAA body |
| Ink | White | 14.35:1 | AAA body |
| Ink | Pale Sage `#E8EFEB` | 12.28:1 | AAA body |
| Muted `#53615C` | Mist | 5.99:1 | AA body |
| Muted | White | 6.50:1 | AA body |
| Muted | Pale Sage | 5.56:1 | AA body |
| Deep Pine `#214B40` | Mist | 9.02:1 | AAA body; links/headings |
| Deep Pine | White | 9.79:1 | AAA body |
| Deep Pine | Pale Sage | 8.38:1 | AAA body |
| White | Deep Pine | 9.79:1 | AAA; primary button label |
| White | Hover Pine `#183A31` | 12.44:1 | AAA; primary hover label |
| Sage `#789B89` | White | 3.07:1 | Large/graphic only |
| Sage | Mist | 2.83:1 | **Fails even 3:1** — decorative only, never essential |
| Sage | Ink | 4.68:1 | AA body on dark grounds (rare) |
| Sage | Deep Pine | 3.19:1 | Large/graphic on Pine |
| White | Sage | 3.07:1 | Large only; never button label |
| Gold `#A07C43` | Mist | 3.54:1 | Large text/graphic only |
| Gold | White | 3.85:1 | Large text/graphic only |
| Gold | Ink | 3.73:1 | Large/graphic on dark |
| Gold | Deep Pine | 2.54:1 | **Forbidden** for text/essential graphics |
| White | Gold | 3.85:1 | Large only; never button label |
| Border `#D5DDD7` | Mist | 1.28:1 | Decorative hairline only |
| Border | White | 1.39:1 | Decorative hairline only |

Rules that follow from the numbers:

- Body text is Ink or Muted; links/headings may be Deep Pine. Sage and
  Gold never carry body text, labels, or essential icons on light grounds.
- Essential boundaries (input borders, focus, selected state) must reach
  3:1 against adjacent colors: use Muted for input borders, Deep Pine for
  focus/selection. Border `#D5DDD7` alone never defines a control.
- Focus indicator: 2px Deep Pine outline + 2px Mist/White offset (double
  ring stays visible on Pine surfaces, where the offset ring shows).
- Charts: Deep Pine, Sage, Gold, Muted series on White; direct labels, not
  color-only legends; no red/green-only encoding.

## Semantic status tokens (proposed)

Status always pairs color + icon + text label; never color alone. Values
chosen to pass AA on White and on their pale fills.

| Status | Text/icon | Pale fill | Text on White | Text on fill | White on solid |
|---|---|---|---|---|---|
| Success | `#2E6B4E` | `#E3EFE7` | 6.31:1 | 5.34:1 | 6.31:1 |
| Warning | `#7C4D0E` | `#F7ECD8` | 7.18:1 | 6.14:1 | 7.18:1 |
| Error | `#9E3428` | `#F8E6E2` | 7.06:1 | 5.85:1 | 7.06:1 |
| Info | `#2E5A78` | `#E4EDF3` | 7.37:1 | 6.21:1 | 7.37:1 |

Success text on Mist is 5.81:1 (AA). Ink on success fill is 12.14:1 when
body copy sits inside a status panel. "Shortfall" in assessment views is
**not** error-red: use Warning or Muted with a dimension label — a gap is
information, not failure. Progress uses Deep Pine/Success.

## Dark mode (proposed tokens)

Dark is a pine-night theme, not inverted light and not near-black grey.
Activated by `prefers-color-scheme` with a manual override
(`[data-theme="dark"]` / `[data-theme="light"]`).

| Role | Hex | Key contrast |
|---|---|---|
| Background | `#121A17` | — |
| Surface | `#1A2420` | — |
| Text | `#EEF2EF` | 15.67:1 on bg, 14.11:1 on surface |
| Muted text | `#B7C2BC` | 9.66:1 on bg, 8.70:1 on surface |
| Primary (text/links) | `#A9CDBB` | 10.23:1 on bg, 9.21:1 on surface |
| On-primary label | `#12211B` | 9.64:1 on primary |
| Gold accent | `#C9A86A` | 7.84:1 on bg, 7.06:1 on surface (body-safe here) |
| Border (decorative) | `#3A4A43` | 1.89:1 on bg — hairline only, same rule as light |
| Success / Warning / Error / Info text | `#8FC7A6` / `#E3B96E` / `#E89A8C` / `#9CC3DE` | 9.18 / 9.64 / 7.95 / 9.51 :1 on bg |

Essential boundaries in dark use Muted text color or Primary, mirroring
the light rule. Images and diagrams get a surface-colored frame; no
pure-white islands (the Phase 1 assistant-chat defect).

## Forbidden combinations

Gold text on Deep Pine; Sage or Gold body text on Mist/White; White text
on Sage/Gold buttons; Border as the only control boundary; status meaning
by color alone; any new pair not in this table without computing it first.


## Harmonisation decision (2026-12-11)

Creator proposed 學院綠 `#244D40`, 象牙白 `#F6F5EF`, 鼠尾草綠
`#E5EBE2`, 古典金 `#B49A68`, 墨黑 `#252C28` (proposal, not measured
from the site). Tokens harmonised to these values; recomputed contrast:
Ink/Mist 13.08:1, White/Academy Green 9.50:1, Academy Green/Mist
8.70:1, Muted/Mist 5.95:1, Ink/Pale Sage 11.78:1 — all AA for body
text. Gold/Mist 2.48:1 and Gold/Academy Green 3.51:1 remain
large/graphic-only. Sage unchanged as graphic-only.
