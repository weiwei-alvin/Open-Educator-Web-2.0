# Typography

Serif carries ideas, sans carries work, mono carries data. Two families
plus mono; each clearly distinct, none decorative.

## Stacks

```css
--oew-font-display: "Source Serif 4", "Noto Serif TC", "Songti TC", Georgia, serif;
--oew-font-ui: "Source Sans 3", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
--oew-font-mono: "IBM Plex Mono", "Noto Sans TC", ui-monospace, SFMono-Regular, monospace;
```

- Self-host or subset webfonts (Latin + needed 繁中 glyphs); `font-display:
  swap`; preload only the two primary weights per family. System fallbacks
  must look acceptable alone — layout may not depend on webfont metrics.
- Weights: Serif 400/600/700; Sans 400/600/700; Mono 400/600. No light
  weights for text (contrast and CJK stroke density).

## Scale (fluid, rem-based; root 16px)

| Role | Size | Line-height | Family/weight | Notes |
|---|---|---|---|---|
| Display (hero) | `clamp(2.5rem, 6vw, 4rem)` | 1.08 | Serif 600 | One per page max |
| H1 | `clamp(2rem, 4.5vw, 3rem)` | 1.15 | Serif 600 | |
| H2 | `clamp(1.5rem, 3vw, 2rem)` | 1.2 | Serif 600 | Section heads |
| H3 | `1.25rem` | 1.3 | Serif 600 or Sans 700 | Serif in Read, Sans in Operate |
| H4 | `1.0625rem` | 1.35 | Sans 700 | |
| Body | `1rem` (17px in long Read text: `1.0625rem`) | 1.6 | Sans 400 | Minimum body size; never below 14px anywhere |
| Small/meta | `0.875rem` | 1.5 | Sans 400/600 | Muted color permitted (AA) |
| Caption | `0.8125rem` | 1.45 | Sans 400 | Figures/tables only |
| Data/code | `0.875rem` | 1.55 | Mono 400 | IDs, JSON, values in tables |

Headings: `text-wrap: balance`; body: `text-wrap: pretty` where supported.
Letter-spacing: 0 for body/CJK; −0.01em for large serif display only.
No ALL-CAPS labels as a system; caps only for true acronyms (CEFR, JLPT).

## Measure and rhythm

- Reading measure 65–75 characters (`--oew-measure: 44rem` max for prose).
- Paragraph spacing 0.75em; heading space-before ≥ 1.5× space-after, so
  headings bind to what follows.
- Lists: real markers, hanging indent; knowledge-link motif is not a bullet.

## CJK （繁中） rules

- `lang="zh-Hant"` on every Chinese passage when page language is English
  (and vice versa) — screen-reader pronunciation and line-breaking depend
  on it (Phase 1 defect P1-5).
- Line-height for 繁中 body ≥1.7; never justify CJK text; `word-break:
  normal`, allow breaks after punctuation per browser defaults.
- Mixed EN/繁中： half-width space around Latin words inside Chinese
  sentences; full-width punctuation in Chinese sentences.
- Serif TC for display headings, Sans TC for UI — mirroring the Latin roles
  so the toggle changes language, not hierarchy.
- Numerals: tabular figures (`font-variant-numeric: tabular-nums`) in
  tables, progress, and assessment dimensions.

## Usage rules

- Links in prose: Deep Pine + underline (never color alone); underline
  offset 0.15em, thickness 1px, 2px on hover.
- Emphasis: weight or serif italic for Latin; for 繁中 use weight — no
  synthetic oblique on CJK.
- No single-word italic/color headline accents; no eyebrow labels as
  decoration (a real category/section label in Small Sans 600, sentence
  case, is allowed when it carries information).
- Buttons/labels: Sans 600, sentence case, verb-first.
