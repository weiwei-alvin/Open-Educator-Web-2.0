# Open Educator Web Curriculum Map

Status: creator-approved 2026-12-11. Framework: fifteen domains D01–D15.

## Layers

- **Foundation** (foundation): 教育與語言教學基礎知識 Domains: D01, D02, D03, D04.
- **Core Professional Competencies** (core): 語言教師核心專業能力 Domains: D05, D06, D07, D08, D10.
- **Applied Teaching Practice** (applied): 教學設計、課堂實踐及評量 Domains: D09, D11, D12, D13, D14.
- **Specialization** (specialization): 依任教語言、學習者族群及教學場域分流 Domains: D08, D12, D13, D04.
- **Advanced Professional Development** (advanced): 行動研究、教學創新、師培及專業領導 Domains: D15, D14, D10.

## Domains

- D01 語言學知識 (`d01-linguistic-knowledge`) — layers: foundation
- D02 第二語言習得 (`d02-second-language-acquisition`) — layers: foundation
- D03 教育心理與學習科學 (`d03-learning-sciences`) — layers: foundation
- D04 教師語言能力 (`d04-teacher-language-proficiency`) — layers: foundation, specialization
- D05 課程設計 (`d05-curriculum-design`) — layers: core
- D06 教學設計 (`d06-instructional-design`) — layers: core
- D07 語言教學法 (`d07-language-teaching-methodology`) — layers: core
- D08 語言技能教學 (`d08-language-skills-pedagogy`) — layers: core, specialization
- D09 教材設計與資源運用 (`d09-materials-and-resources`) — layers: applied
- D10 評量與回饋 (`d10-assessment-and-feedback`) — layers: core, advanced
- D11 課堂管理 (`d11-classroom-management`) — layers: applied
- D12 差異化與融合教育 (`d12-differentiation-and-inclusion`) — layers: applied, specialization
- D13 跨文化與多語教育 (`d13-intercultural-and-multilingual-education`) — layers: applied, specialization
- D14 數位科技與 AI 教學 (`d14-digital-and-ai-pedagogy`) — layers: applied, advanced
- D15 教師專業發展 (`d15-professional-development`) — layers: advanced

## Module sequence

- MOD-F01 How language learning develops — foundation, domains D01, D02, D03, prerequisites none, status planned
- MOD-F02 Teacher language for learning — foundation, domains D04, D01, prerequisites MOD-F01, status planned
- MOD-C01 Backward Design for Language Teachers — core, domains D05, D06, D10, prerequisites MOD-F01, status pilot **[P0]**
- MOD-C02 From recognition to usable grammar — core, domains D02, D07, D08, prerequisites MOD-C01, status planned
- MOD-C03 Formative assessment and feedback that changes teaching — core, domains D10, D12, prerequisites MOD-C01, status planned
- MOD-A01 Designing participation and classroom routines — applied, domains D11, D06, D12, prerequisites MOD-C01, status planned
- MOD-A02 Materials, digital resources, and AI with evidence — applied, domains D09, D14, prerequisites MOD-C03, status planned
- MOD-A03 Inclusive multilingual classrooms — applied, domains D12, D13, prerequisites MOD-A01, status planned
- MOD-S01 Writing pedagogy specialization — specialization, domains D08, D10, prerequisites MOD-C02, MOD-C03, status planned
- MOD-S02 Speaking and pronunciation specialization — specialization, domains D08, D04, prerequisites MOD-F02, status planned
- MOD-AD01 Classroom inquiry and professional portfolio — advanced, domains D15, D10, prerequisites MOD-C03, status planned
- MOD-AD02 Mentoring and leading professional learning — advanced, domains D15, D14, prerequisites MOD-AD01, status planned

## P0 path

MOD-F01 -> MOD-C01 -> MOD-C02 -> MOD-C03

Diagnosis shortfall (grammar selected-response vs free-writing gap) -> Backward Design micro-module (MOD-C01) -> authentic practice task -> feedback/reflection -> dimension-level progress view. No teacher ranking.

Machine-readable source: `curriculum-map.json`. Pilot module: `backward-design-module.json`.

## L3 module index for 21 core disciplines

`curriculum-module-index.json` provides one stable L3 outline record per L2 discipline. Entries link existing knowledge nodes, discipline prerequisites, D01–D15 mappings and related existing L4 courses. They represent a planning index only: pending outlines are not eligible for recommendation, and course production remains on hold pending the pilot expansion gate. `schemas/curriculum-module-index.schema.json` defines the record shape; run `node scripts/validate-curriculum-module-index.mjs` to validate links against the current discipline, graph and course data.
