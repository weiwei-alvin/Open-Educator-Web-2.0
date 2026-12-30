# RS-001 P0 Assessment Package

This isolated package supports the RS-001 P0 construct: **evidence-informed pedagogical decision-making**. It is designed for integration after the product refactor; it does not modify the shared UI, framework, demo, or resource files.

## Files

| File | Purpose |
|---|---|
| `case-a.md` | Baseline and revised-decision case: third-person singular `-s` recognised in selected-response tasks but omitted in free writing |
| `case-b.md` | Independent transfer case: regular past-simple `-ed` recognised in selected-response tasks but omitted in narrative writing |
| `decision-rubric.md` | Six-dimension, four-level rubric with provisional RS-001 weights |
| `assessment.js` | Pure validation, scoring, shortfall, DQG, ITG, and dimension-progress helpers |

Tests live in `tests/assessment.test.mjs`.

## Intended flow

1. **Case A baseline:** teacher responds independently without AI assistance.
2. **Guided professional learning:** provide only approved, licence-cleared evidence and learning supports.
3. **Case A revision:** teacher revises the decision and marks what changed and why.
4. **Case B transfer:** teacher responds independently to the parallel case without access to the Case A revision.
5. **Progress view:** show dimension levels, shortfalls, next focus, dimension-level change, DQG, and ITG.

The teacher must be able to see capability shortfalls and amount of progress. The package must not produce teacher ranking, certification, or performance-management outputs.

## Integration notes

Import the pure helpers from `assessment/assessment.js`:

```js
import {
  ASSESSMENT_DIMENSIONS,
  compareCaseDecisions,
  identifyShortfalls,
  scoreCaseDecision,
  validateDimensionLevels,
} from "./assessment/assessment.js";
```

Expected dimension-level input:

```js
{
  evidenceUse: 2,
  diagnosisQuality: 2,
  theoryResearchLink: 1,
  strategyAppropriateness: 2,
  verificationDesign: 1,
  reflectionAdjustment: 2
}
```

Integration requirements:

- Keep the reasoning-space sections of Case A/B hidden until responses are locked.
- Store the administration condition with every score: `baseline`, `revised`, or `transfer`.
- Lead the UI with dimension scores, shortfalls, next focus, and dimension-level progress.
- Label DQG/ITG as research case-decision change, not teacher quality or rank.
- Do not expose a percentile, rank, certification, or performance-rating field.
- Keep raw teacher responses separate from scores so scoring can be audited and recalibrated.
- Do not collect student names, school/class identifiers, recordings, images, or identifiable student work for this assessment.
- Only licence-cleared framework descriptors and evidence-pack content may enter public JSON, agent instructions, or submission materials. Unverified source text stays in the internal research layer.

## Validation limitations

This package is a draft assessment design, not a validated measurement instrument.

- **Expert review pending:** SLA, language-assessment, teacher-education, and Taiwan classroom experts have not yet reviewed construct coverage, case realism, or rubric descriptors.
- **Difficulty calibration pending:** Case A and Case B are structurally parallel, but target-form salience, spelling, topic familiarity, and context effects may make one case harder. Pilot response data and expert judgement are required before treating gains as comparable.
- **Human scoring calibration pending:** scorer training, double scoring, inter-rater agreement, adjudication rules, and AI-versus-human score comparison have not been completed.
- **Weights are provisional:** the 20/20/15/20/15/10 weights come from RS-001 planning, not empirical validation. Sensitivity analysis should test whether conclusions change under plausible alternative weights.
- **Causal limits:** DQG may reflect guided support, repeated exposure, response practice, or scorer drift. ITG may reflect transfer, case difficulty differences, intervening learning, or familiarity with the task format. A single pre/post sequence does not prove intervention causality.
- **Classroom validity limits:** better case decisions do not by themselves prove better classroom teaching or improved student learning. Those outcomes require separate observation and learner-evidence studies.
- **Aggregate-evidence limits:** illustrative aggregate rates can hide subgroup patterns and coding ambiguity. Real pilot data must preserve denominators, obligatory-context rules, and de-identification procedures.
- **Fairness and context limits:** language background, teaching assignment, curriculum, class size, and available preparation time may affect responses. Do not compare teachers across materially different contexts as if scores were interchangeable.

## Acceptance gaps before research claims

- Expert content review of both cases and the rubric.
- Pilot administration with language teachers and response-time/clarity checks.
- Case-difficulty and prompt-equivalence review.
- Human scorer calibration and reliability analysis.
- Documented handling of missing, ambiguous, or AI-assisted responses.
- Ethics/privacy review for storing teacher responses and progress records.
- Sensitivity analysis for provisional weights and level-to-score conversion.
