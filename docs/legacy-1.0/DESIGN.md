# Open Educator Web — Design System (Modern Academic)

Status: Phase 2 brand/design system, implemented in production Phase 5–7
(2026-12-11, prototype approved by creator). Production imports
`design/system/tokens.css` plus `site.css` / `workspace.css` /
`assistant.css`; QA records in `design/qa/`.
Full system: [`design/README.md`](design/README.md).

## Direction in one line

A modern academic press for practising teachers: quiet paper (Mist), deep
institutional green (Deep Pine), a serif voice for ideas, a sans voice for
work, and one memorable device — the **knowledge link** (node–line–node)
that shows how evidence, concepts, courses, and practice connect.

Modes (Impeccable): **Read** for courses/Library/Knowledge, **Operate** for
workspace/Studio/Portfolio/Assessment, **Persuade** only on the home hero.
Ambition on Read/Operate surfaces is precision and restraint, not spectacle.

## Approved palette

Harmonised 2026-12-11 toward the creator's proposal (學院綠 #244D40,
象牙白 #F6F5EF, 鼠尾草綠 #E5EBE2, 古典金 #B49A68, 墨黑 #252C28);
contrast recomputed — white on Academy Green 9.50:1, Ink on Pale Sage
11.78:1, Gold restricted to large/graphic use (2.48:1 on Mist,
3.51:1 on Academy Green). Typography unchanged: Source Serif 4 /
Source Sans 3 / Noto Serif TC / Noto Sans TC.

| Token | Hex | Role |
|---|---|---|
| Deep Pine | `#244D40` | Primary brand, headings, primary buttons, links |
| Hover Pine | `#183A31` | Primary hover/active |
| Mist | `#F6F5EF` | Page background |
| White | `#FFFFFF` | Raised surfaces, cards, inputs |
| Pale Sage | `#E5EBE2` | Quiet fills, selected/quiet panels |
| Sage | `#789B89` | Decorative/large/graphic only — never body text |
| Gold | `#B49A68` | Sparing accent, rules, large display, focus companion — never body text |
| Ink | `#252C28` | Body text |
| Muted | `#53615C` | Secondary text, essential boundaries |
| Border | `#D5DDD7` | Decorative hairlines only |

Contrast is computed, not asserted — see
[`design/brand/color-system.md`](design/brand/color-system.md). Headline
results: Ink on Mist 13.08:1, Academy Green on Mist 8.70:1, Muted on Mist
5.95:1 (all AA for body text); Sage on Mist and Gold on Mist 2.48:1
fail body text and are restricted accordingly.

## Typography

- Display/headings: **Source Serif 4**, **Noto Serif TC** fallback for 繁中.
- UI/body: **Source Sans 3**, **Noto Sans TC** fallback.
- Data/code/IDs only: **IBM Plex Mono**. Mono is never a decorative label
  style. Details and scale: [`design/brand/typography.md`](design/brand/typography.md).

## Non-negotiables

1. The public site is a usable service for teachers, not a blueprint wall:
   no internal language (SSOT, MVP/P0, approval status, system numbers) in
   public UI copy.
2. No teacher ranking, no total score. Shortfalls and progress are shown as
   dimensions against the teacher's own baseline.
3. Diagnosis is a hypothesis the teacher confirms or rejects; AI is a
   support layer, and the core course path works without AI.
4. WCAG 2.2 AA is the floor: visible focus, ≥44px primary targets, keyboard
   parity, `prefers-reduced-motion`, correct `lang` for 繁中 passages.
5. Semantic tokens only in components — no raw hex outside `tokens.css`.
6. Anti-AI-slop rules in [`design/brand/brand-identity.md`](design/brand/brand-identity.md)
   are binding (no gradient washes, no identical card walls, no eyebrow
   labels over every heading, no emoji icons).

## Where things live

- Brand: `design/brand/` — identity, color, typography.
- System: `design/system/` — tokens (`.md` + `.css`), components,
  spacing/layout, accessibility.
- Baseline evidence: `design/baseline-report.md`, `design/audits/design-audit.md`.
