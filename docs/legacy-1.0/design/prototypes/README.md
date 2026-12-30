# OEW Phase 4 — High-Fidelity Prototypes (Modern Academic)

Static prototype app. No build step, no production code touched.

## How to view

```bash
cd design/prototypes
python3 -m http.server 8000
# open http://localhost:8000/
```

Opening `index.html` directly from disk also works (hash routing, no fetch).
Google Fonts load from CDN with system fallbacks, so it still renders offline.

## Views (hash routes)

`#home` editorial hero · `#academy` 21 disciplines in 5 areas ·
`#knowledge` search/filter + concept detail + SVG graph slice ·
`#library` Backward Design course + 14 real micro-module titles ·
`#pathways` example case + own case + six modes + 8-stage cycle ·
`#studio` practice tasks, design tools labelled Concept/Planned ·
`#assessment` dimension shortfall bars, no total/rank ·
`#portfolio` local-only record, cloud labelled Concept/Planned ·
`#community` human community labelled Concept/Planned ·
`#assistant` AI support explanation + collapsible prototype panel (BYOK note).

## Content honesty

Real names/titles from `core-disciplines.json`, `micro-modules.json`,
`knowledge-graph.json` (nodes + typed edges subset), `learning-system.json`
(six modes, 8-stage cycle). Example evidence 24/28 and 32% is labelled
illustrative everywhere it appears. No invented statistics, testimonials,
or users. Unbuilt features are labelled Concept/Planned in place.

## Responsive notes

Designed for 390–1920px: single-column stacking under 900px, grouped
navigation collapses to a Menu button under 760px, hero CTAs go full-width,
the cycle thread wraps, the assistant panel is a 400px drawer (full-width
on small screens), the knowledge SVG scrolls inside its own box rather
than overflowing the page. Sticky header, visible focus rings,
`prefers-reduced-motion` respected, ≥44px primary targets.

## Validation performed

`node --check app.js`, HTML parse check, grep for banned fake-claim
patterns (testimonials, user counts, gradient/glass/bento). Screenshots
were unavailable: no headless browser in this VM, so visual QA at
390/768/1280/1920 remains for a machine with a browser.
