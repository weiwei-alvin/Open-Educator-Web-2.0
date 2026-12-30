# OEW Design — Phase 2 Brand & Design System

Modern Academic redesign system for Open Educator Web. This folder is
documentation plus one token stylesheet; it does not change production pages.
A later phase wires `system/tokens.css` into the site and the assistant
runtime variables (fixing the current green/blue split found in Phase 1).

## Map

| File | Contents |
|---|---|
| [`../DESIGN.md`](../DESIGN.md) | Canonical one-page summary; read first |
| [`brand/brand-identity.md`](brand/brand-identity.md) | Positioning, voice, knowledge-link motif, logo/wordmark spec, imagery, iconography, anti-AI-slop rules |
| [`brand/color-system.md`](brand/color-system.md) | Approved palette, computed WCAG contrast table, semantic status colors, dark mode, forbidden combinations |
| [`brand/typography.md`](brand/typography.md) | Type stacks, fluid scale, CJK rules, measure and rhythm |
| [`system/tokens.md`](system/tokens.md) | Token tiers and naming; how to consume and extend |
| [`system/tokens.css`](system/tokens.css) | The tokens themselves (light + dark, motion, focus) |
| [`system/components.md`](system/components.md) | Component specs and states |
| [`system/spacing-layout.md`](system/spacing-layout.md) | Spacing scale, containers, grid, breakpoints |
| [`system/accessibility.md`](system/accessibility.md) | WCAG 2.2 AA requirements and acceptance checks |
| [`baseline-report.md`](baseline-report.md) | Phase 1 evidence (current state) |
| [`audits/design-audit.md`](audits/design-audit.md) | Phase 1 P0/P1/P2 audit |

## Status and authority

- Palette and typography: **approved** (2026-12-11 brief). Do not substitute.
- Semantic status colors, dark-mode values, spacing/component specs:
  **proposed by this phase**, derived to pass WCAG 2.2 AA against the
  approved palette; confirm before production wiring.
- Product constraints inherited from Phase 1 audit: service not vision
  board; no ranking; teacher confirms diagnosis; AI as support layer;
  hold-scaling (Backward Design reference implementation first).

## How to use

1. Components reference semantic tokens (`--oew-text`, `--oew-surface`, …),
   never primitive hex.
2. New color need → check `brand/color-system.md` contrast table first;
   if the pair is not listed, compute it (WCAG relative luminance) and add
   the row before using it.
3. New component → spec it in `system/components.md` with all states
   (default/hover/focus/active/disabled/loading/error) before building.
4. Any visual change ships with: keyboard walk, 390px + 1280px check,
   light + dark check, reduced-motion check (`system/accessibility.md`).

## Change process

Edit the spec and `tokens.css` in the same commit. Palette/type changes
require creator approval. Keep this folder free of internal planning
language that must not leak into public copy — specs may name it only to
prohibit it.
