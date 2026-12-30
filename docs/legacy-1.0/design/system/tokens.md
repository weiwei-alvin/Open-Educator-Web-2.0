# Design Tokens

Source of truth: [`tokens.css`](tokens.css). This file explains the tiers,
naming, and extension rules. Values and contrast evidence live in
`../brand/color-system.md` and `../brand/typography.md`.

## Tiers

1. **Primitive** (`--oew-pine-700`, `--oew-mist`, …): raw approved values.
   Referenced only inside `tokens.css` semantic mappings. Components never
   use primitives directly.
2. **Semantic** (`--oew-text`, `--oew-surface`, `--oew-action`, …): role
   names components consume. Dark mode remaps semantics; components do not
   change.
3. **Component** (`--oew-btn-bg`, …): only where a component genuinely
   diverges from semantics; define in the component's own stylesheet,
   defaulting to semantic tokens.

## Naming

`--oew-<role>[-<variant>][-<state>]`, lowercase kebab. Roles: `bg`,
`surface`, `surface-quiet`, `text`, `text-muted`, `heading`, `link`,
`action` (primary), `action-hover`, `on-action`, `accent` (gold),
`graphic` (sage), `border`, `border-strong`, `focus`, `success`,
`warning`, `error`, `info` (+ `-fill` pale variants), `space-*`,
`radius-*`, `shadow-*`, `font-*`, `text-*` (sizes), `duration-*`,
`ease-*`, `measure`, `container`.

## Rules

- No raw hex/rgb in component CSS; no primitive tokens in components.
- New semantic token requires: a role the existing set cannot express,
  light + dark values, computed contrast rows in color-system.md.
- Spacing/radius/motion tokens are theme-invariant; only color remaps.
- Assistant runtime variables (`--ns-*` in Phase 1) must alias OEW
  semantics when wired, ending the green/blue split — the runtime never
  introduces its own palette.
- Token renames are breaking changes: update spec, CSS, and consumers in
  one commit; keep a deprecated alias for one release if external embeds
  (peer site, bridge) consume them.

## Motion tokens (summary; values in tokens.css)

Durations: instant 80ms (state flips), fast 140ms (hover/focus),
base 220ms (expand/collapse, panel), slow 360ms (page-level reveal, rare).
Easing: standard `cubic-bezier(0.2, 0, 0, 1)`; exit `cubic-bezier(0.4, 0, 1, 1)`.
Motion answers the user's action and shows what changed (step advance
along the knowledge-link rail, panel opening from its trigger). No idle
loops, no per-section entrance choreography, no animating width/height
where transform/opacity suffices. `prefers-reduced-motion: reduce`
collapses durations to ~0 and removes transforms (tokens.css handles it).
