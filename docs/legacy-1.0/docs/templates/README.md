# L4–L6 course design template

`l4-l6-course-template.schema.json` is the JSON Schema Draft 2020-12 contract for one L4 course design package with linked L5 units and L6 knowledge nodes. `l4-l6-course-template.example.json` is a small, illustrative instance; its `EXAMPLE-*` IDs and `draft` statuses are deliberately not production content.

The contract requires explicit objectives, prerequisite choices and a diagnostic entry, concepts, literature and source-use status, sequenced learning activities, guided and independent practice, evidence, dimension-level formative rubric, unfamiliar-context transfer, accessibility supports and alternatives, licensing, and human review status. L5 units link back to an L4 course and reference outcomes, prerequisite/concept nodes, activities, and evidence. L6 nodes link to an L5 parent and record definitions, prerequisite IDs, sources, and human status.

Validate the example using a Draft 2020-12 JSON Schema implementation; the regression test uses Python `jsonschema` to check the schema, validate the example, and confirm an incomplete accessibility declaration fails. The independent ID-link test checks course, unit, node, activity, and literature references.

Schema validity checks structure only. It does not establish factual accuracy, source rights, accessibility conformance, course quality, creator approval, teacher outcomes, or release permission. Use the human status register for those decisions. Do not infer approval from a schema-valid file.

## Requirement review

| Requirement | Schema contract | Example/test coverage | MOD-C01 reader coverage |
|---|---|---|---|
| Objectives, diagnosis and prerequisites | `course.learningOutcomes`, `course.diagnosticEntry`, `course.prerequisites`; L5 `objectiveIds`, `prerequisiteNodeIds` | Example includes outcome and alternative prerequisite; schema test rejects missing required fields | Existing outcomes and prerequisite knowledge shown as entry check |
| Concepts and literature | `course.concepts`, `course.literature` with source-use and human status; L6 definition and `sourceIds` | Example links concept to source; cross-reference test checks IDs | Existing theory, concepts and citations shown; citation terms and pending status remain visible |
| Activities and practice | Ordered `course.activities`; explicit `practice.guided`, `practice.independent`, `practice.scaffoldFade` | Example includes diagnosis, model, guided, transfer activities | Existing theory, case, guided and independent activities shown in sequence |
| Evidence, rubric and transfer | Baseline/task/follow-up/privacy/decision rules; dimension levels marked formative; independent unfamiliar-context task | Example carries comparison rules, rubric dimensions and parallel transfer | Existing authentic task, rubric, improvement plan, transfer goals and reflection shown |
| Accessibility and licensing | Required `accessibility` formats/supports/alternatives; authorship, third-party use and release status | Schema test rejects missing accessibility; example supplies all fields | Reader shows actual course licensing/reference terms; it makes no new conformance claim |
| Human status | Required course/unit/node and literature statuses | Example labels all content `draft`; schema validates enum | Reader displays the status and version present in source data |

The course reader presents an instructional sequence based on fields already present in `backward-design-module.json`. Gaps in that source remain gaps; this interface update does not revise the approved course or turn illustrative case data into verified classroom outcomes.
