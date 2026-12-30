# PILOT-001 Execution Record

- Date: 2026-12-12 (Asia/Taipei); work order PILOT-001
- Output: `research/pilot/` (10 Markdown + 2 CSV at PILOT-001 completion)
- Status: **draft-pilot / v0.2-needs-review / NEEDS REVIEW**.
  No gate, source, concept, competency, or unit status upgraded.
  No push, no deployment, website untouched.

## Inputs read

- `research/governance/QA-002-p0-evidence-blockers.md` +
  `QA-002-p0-pilot-verdicts.csv` (24 GO-CONDITIONAL / 8 NO-GO)
- Unit specifications OEW-U-0075/0078/0080/0081
  (`research/curriculum/CURR-002/Unit-Specifications/`)
- MOD-C01 approved material (`docs/modules/backward-design-for-language-teachers.md`,
  `backward-design-module.json`, creator-approved 2026-12-11)
- Studio planner fields (`studio.js` STUDIO_FIELDS)
- `research/PROGRESS.md`, `research/HANDOFF.md`, GOV-001 decisions

## What was produced

Five-step draft course: (1) learn theory — MOD-C01 procedure bridge
plus original lessons for U-0075/0078/0080/0081 only; (2) analyze
real teaching needs — stakeholder/overload/scope worksheets with
synthetic fallback; (3) practice task — Studio UbD planner draft
with alignment map; (4) rubric review — six-dimension provisional
rubric (MOD-C01 four dimensions + alignment + implementation
feasibility), no total score/ranking/cut score; (5) reflect/revise —
keep/adjust/stop with revision comparison. Plus 8 synthetic cases with
provisional answer keys and non-applicability conditions (GO units
only), accessible-format spec, NO-GO practice/accessible skeletons,
per-claim source register, and 32-item content manifest.

## QA-002 condition compliance (self-check; PILOT-002 to verify)

| Condition | How met |
|---|---|
| 8 NO-GO excluded, no writing around | U-0076/0077/0079/0082 lesson+case absent; named only as gaps/blockers; Studio/revision steps explicitly attributed to MOD-C01, not to NO-GO units; manifest marks EXCLUDED |
| Theory only GO units + MOD-C01 | Lessons cover K-0360/0362/0363, K-0376/0378, K-0382–0385, K-0386–0388/0390 only |
| Excluded concepts not formal objectives | K-0359/0361/0374/0375/0377/0389 named as gaps only, not taught or assessed |
| HOLD disclosure | S010 Wiggins & McTighe bibliographic only; S006 DOK secondary-labelled; S016 CAST background; per-claim register |
| No causal/effect claims | Grep scan: all 提升/有效/必然 mentions are negations or flagged overclaims in cases; alignment = consistency, not effectiveness |
| Original writing | No UbD text/diagrams/templates/WHERETO; no OECD/CAST graphics; third parties cited bibliographically with original summaries |
| Synthetic cases labelled; provisional keys | All 8 cases marked 合成虛構; keys provisional with non-applicability conditions; no cut scores |
| Practice synthetic/de-identified, L2 cap | Step 2/3/5 privacy defaults; completion ≠ certification throughout |
| WCAG target not conformance | Stated in README + accessible spec; untested items listed |
| NO-GO practice/accessible = skeleton only | `nogo-practice-accessible-skeletons.md` fields/format only, no content |
| Draft-pilot / NEEDS REVIEW marking | Every file header; acceptance explicitly not passed (B-P1-1) |

## Explicit gaps carried forward

- B-P0-1/B-P0-2 unresolved: per-concept trace repair and core-original
  HOLD decision still block the 8 NO-GO items; course is an incomplete
  COURSE-11 excerpt with prerequisite gaps (U-0078/U-0080 specs assume
  NO-GO prerequisites; bridged via MOD-C01, not verified).
- B-P1-1 expert review not done; license backfill (LIC-001/002) pending per GOV-002; B-P1-3 C-0049
  soft dependency disclosed in step 3; B-P1-4 privacy protocol not
  legally reviewed, withdrawal untested — no real evidence collection;
  B-P1-5 rubric/keys untrialled; B-P1-6 six excluded concepts limit
  completeness.
- B-P2: U-0081 competency mapping is design-assignment (pending);
  Taiwan-local evidence thin (field adaptations are design assumptions);
  durations uncalibrated; zh-only term English names not invented;
  accessibility indirect dependency on R-13-Q5 gap-blocking disclosed.
- No teacher pilot, no expert review, no WCAG test, no deployment.

## Next

PILOT-002 acceptance by a different AI (author ≠ reviewer), then
creator B-P0-2 decision + trace repair, license backfill, expert review and
teacher pilot before any publication or recommendation.

## PILOT-002 addendum (2026-12-12)

Independent acceptance by agy: ACCEPT-WITH-FIXES (Critical 2 /
Major 7 / Minor 6); see `PILOT-002-acceptance.md` and raw output
`PILOT-002-agy-raw-output.md`. The self-check table above was
found overstated in places (excluded-concept leakage via scope
columns and Studio template fields; Biggs/K-0372 misattribution;
register/manifest imprecision). Critical/Major fixes applied
2026-12-12, including new `worked-example.md`; because fixes are
substantial, independent re-review is required before expert
review or teacher pilot. Status remains draft-pilot NEEDS REVIEW.
