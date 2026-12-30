# Skill Readiness — Phase 0 (2026-12-11)

Primary skill this phase: Impeccable. Supporting: repository inspection.

| ID | Skill | Source | Commit | Installed | License | Usable in Muse |
|---|---|---|---|---|---|---|
| S01 | Impeccable | pbakaus/impeccable `workspace/custom-skills/impeccable` | bc91dceb | Yes → `~/workspace/custom-skills/impeccable/` | Apache-2.0 | SKILL.md + reference/ readable; CLI present. Used as design authority for audit/design system/prototype direction. |
| S02 | Interface Design | Dammyjay93/interface-design `.claude/skills/interface-design` | 2f9be320 | Yes → `~/workspace/custom-skills/interface-design/` | MIT | SKILL.md readable; product-UI guidance applied Phase 3/4. |
| S03 | Frontend Design | anthropics/skills `skills/frontend-design` | c82f95bc | Yes → `~/workspace/custom-skills/frontend-design/` | See LICENSE.txt in skill | SKILL.md readable; editorial guidance applied homepage/Academy. |
| S04 | UI UX Pro Max | nextlevelbuilder/ui-ux-pro-max-skill `.claude/skills/ui-ux-pro-max` | 95b29e83 | Yes → `~/workspace/custom-skills/ui-ux-pro-max/` | MIT | SKILL.md + data/references present; advisory only, does not override Modern Academic/colors. |
| S05 | Web Design Guidelines | vercel-labs/agent-skills `skills/web-design-guidelines` | 5a37a632 | Yes → `~/workspace/custom-skills/web-design-guidelines/` | Bundled references; no root LICENSE found | SKILL.md + references/command.md readable; audit checklist applied. |
| S06 | Taste Skill (optional) | Leonxlnx/taste-skill | — | **No** | — | Clone timed out twice in this environment; not installed, not used. Optional per brief; homepage distinctiveness handled via Impeccable/Frontend Design. |

Each installed skill has `SOURCE.md` (repo/commit/path) per workspace convention.

## Environment

- Node v24.22.1, Python 3.12.
- Existing test suite: 112/112 pass (baseline, re-run Phase 1 audit).
- Headless screenshots: system Chromium requires Hatch WebGL domain policy and refuses headless startup; Playwright browser download failed in this VM. Screenshots therefore **not captured** in Phase 0–4; prototypes are static HTML for owner/parent browser capture at 390/768/1024/1440/1920. This is a recorded limitation, not a pass.
- Production files untouched in Phase 0–4; work confined to `design/` + root `DESIGN.md`.

## Skill priority

User brief > OEW education principles > DESIGN.md > page primary skill > supporting skill.
