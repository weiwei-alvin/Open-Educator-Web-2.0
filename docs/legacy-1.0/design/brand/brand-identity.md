# Brand Identity — Open Educator Web

## Positioning

Open Educator Web helps a self-directed language teacher complete one
evidence-based growth cycle: classroom evidence → a diagnosis they confirm
or reject → a short course → a classroom experiment → reflection. Tagline:
*Empowering every educator to become a better educator.*

The brand should feel like a **modern academic press crossed with a
teacher's well-kept notebook**: scholarly without being forbidding,
practical without being a SaaS dashboard. Deep Pine and serif display type
carry the scholarship; Mist paper, generous margins, and plain sans UI
carry the daily work.

## Personality and voice

- Plain verbs, sentence case, no filler. Name things by what the teacher
  does ("Save this reflection"), not by system internals.
- Errors explain what happened and the next step; they do not apologize
  vaguely or blame the teacher.
- English primary, Traditional Chinese toggle; 繁中 passages carry
  `lang="zh-Hant"`. Bilingual labels only where the term itself is taught.
- Never: ranking language, total scores, "AI-powered" as a selling point,
  internal terms (SSOT, MVP, P0, approval status, system numbers).

## The knowledge-link motif (signature device)

One memorable element, used with discipline; everything else stays quiet.

- **Form:** two small filled nodes joined by a straight hairline, echoing
  the knowledge graph's typed relations (concept → course → practice).
  Node = 6–8px circle in Deep Pine (Gold for the single focal node);
  line = 1px Sage on light, `--oew-border-strong` on dark.
- **Uses:** progress through a growth cycle (steps as linked nodes, current
  node ringed), concept→course links in Knowledge, pathway sequences,
  section dividers on Persuade surfaces, empty-state illustration.
- **Rules:** the motif must encode a real relation or sequence. Never
  scatter decorative nodes, never animate it idly, never use it as a
  generic bullet. If removing it loses no information, remove it.
- **Logo/wordmark (spec, asset pending):** wordmark "Open Educator Web" in
  Source Serif 4 Semibold, Deep Pine on Mist / Mist on Deep Pine; mark is
  three nodes in a shallow arc (evidence–concept–practice) with the middle
  node Gold. Clear space = height of the "O"; minimum width 120px digital.
  Favicon: the three-node mark alone on Deep Pine, legible at 16px (test
  before shipping; simplify to two nodes if it muddies).

## Imagery

- Real classroom-adjacent photography or none. No stock "happy teacher at
  whiteboard" clichés, no AI-generated people, no abstract gradient art.
- Diagrams are drawn from real content (the actual graph, the actual
  cycle) in palette colors with text alternatives.
- Screenshots of the product beat illustration on Persuade surfaces.

## Iconography

- Single-weight line icons, 1.5px stroke, round caps, 20/24px grid,
  `currentColor`. One icon set only; no emoji as icons, ever.
- Icons accompany labels; icon-only controls require an accessible name
  and a tooltip, and are reserved for universally understood actions
  (close, search, menu).
- Status icons pair shape + label, never color alone (see color-system).

## Anti-AI-slop rules (binding)

These are the defaults of generated design; OEW does not use them:

1. No purple/blue gradients, gradient text, or gradient washes as decoration.
2. No identical rounded-card walls: entry cards, task cards, and reading
   surfaces are visually distinct (see components.md).
3. No tracked-out ALL-CAPS eyebrow above every heading; no "WORD — fragment"
   labels; no middle-dot meta strings as decoration.
4. No single italic/colored word accent inside headlines.
5. No monospace for small labels; mono is for data, IDs, and code only.
6. No "→" appended to every link/button; arrows only where direction is
   the meaning (next step in a sequence).
7. No numbered markers (01/02/03) unless the content is truly a sequence.
8. No glassmorphism, no soft-grey shadow under every element, no
   near-black tinted background standing in for a color decision.
9. No fade-and-slide-up entrance on every section; motion answers actions
   (see tokens.css motion rules).
10. No warm-cream + terracotta palette drift; Mist/Pine/Gold is the palette.
11. No placeholder lorem or invented statistics, testimonials, or logos.
12. No hero big-number + small-label + gradient-accent template.

## Application sketch

Home hero (Persuade): Mist ground, serif headline in Ink, one Deep Pine
primary action (try the example case), one quiet secondary (start with
your own evidence), knowledge-link line connecting evidence→diagnosis→
course→practice beneath — real sequence, not decoration. Workspace
(Operate): White surfaces on Mist, sans UI, linked-node step rail.
Reading (Read): 44rem measure, serif headings, sans body, Gold used at
most once per view (focal node or rule).
