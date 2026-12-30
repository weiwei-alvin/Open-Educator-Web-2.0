# Accessibility Audit — Phase 7 (2026-12-11)

Target WCAG 2.2 AA. Verified by code inspection + computed contrast
(design/brand/color-system.md); not a full manual audit.

- Contrast: Ink/Mist 13.22:1, Deep Pine/Mist 9.02:1, White/Deep Pine
  9.79:1, Muted/Mist 5.99:1 — AA body text. Sage/Gold restricted to
  large/graphic use; never body text. Status colors always paired with
  text labels (tags, blocked notes), never color alone.
- Focus: double-ring :focus-visible from tokens.css on all interactive
  elements; skip-to-content link; sticky header scroll-margin on sections.
- Keyboard: native links/buttons/inputs/selects/radios throughout finder,
  quiz (fieldset/legend + radio groups), workspace, knowledge explorer;
  menu button exposes aria-expanded/aria-controls; nav aria-current.
- Targets: primary buttons, quiz options, list buttons ≥44px.
- Motion: prefers-reduced-motion disables smooth scroll/transitions.
- Language: lang="zh-Hant" on Chinese headings/labels; page lang="en".
- Live regions: finder result count (role=status), quiz result and
  knowledge detail (aria-live=polite), workspace status (role=status).
- Dark mode: semantic token remap in tokens.css (prefers-color-scheme).

## Not verified
Screen-reader pass, 200% zoom reflow, and real-device touch behavior —
no browser/device available in this VM. Do not claim full AA conformance
until those are done.
