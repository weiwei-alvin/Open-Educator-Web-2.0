import type { Translation } from "@/lib/fallback";
import type { academy as source } from "../zh/academy";

export const academy: Translation<typeof source> = {
  title: "Academy",
  intro:
    "A universal core, a cluster core shared by related subjects, plus the specialization for the subject you teach. This is a knowledge skeleton that shows what the teaching profession is made of, not a fixed order of study.",
  firstCourse: {
    label: "First course",
    syllabusLink: "See the 24-hour backward design syllabus",
    startLink: "Start with the 15-minute taster",
    startLinkEnglishExample: "15-minute taster (English grammar example)",
    englishExampleNote: "Cross-subject method · English grammar example",
  },
  layers: {
    heading: "Three-tier curriculum architecture",
    universal: {
      title: "Universal core",
      summary: "Shared by every teacher: foundations of education, curriculum and instruction, classroom practice, and professionalism and governance.",
    },
    cluster: {
      title: "Cluster core (as needed)",
      summary:
        "Shared by related subjects: language tracks share Second Language Acquisition; humanities (textual and historical source inquiry) and STEM (abstract representation and empirical reasoning) will attach by cluster as subjects launch.",
    },
    subject: {
      title: "Subject specialization",
      summary:
        "Only the content knowledge (CK) and pedagogical content knowledge (PCK) unique to each subject. English and Mandarin tracks are open now; other subjects will open after research and expert review.",
    },
  },
  tracks: {
    label: "Which subject do you teach?",
    byId: {
      english: {
        label: "Teaching English",
        intro:
          "The English track: fifteen universal-core disciplines, one language-cluster discipline (Second Language Acquisition), plus five English specialization disciplines, twenty-one in five domains.",
        status: "All three units of the first course are ready to take. More courses and disciplines will open over time.",
        specializationDomain: "Language Education Specialization",
      },
      mandarin: {
        label: "Teaching Mandarin",
        intro:
          "The Mandarin track: the universal core, the language-cluster discipline (Second Language Acquisition), plus twelve Mandarin specialization disciplines (four of which extend materials, assessment, digital teaching and classroom management), twenty-three in five domains.",
        status: "Mandarin specialization courses will open over time. The first Mandarin case is in preparation.",
        specializationDomain: "Language Education Specialization",
      },
    },
    core: {
      label: "Other subjects (common core)",
      intro:
        "Fifteen universal-core disciplines across foundations, curriculum and instruction, classroom practice, and professionalism and governance, shared by teachers of every subject.",
      status:
        "The cross-subject universal-core course (Backward Design) is open now; cluster cores and specializations for other subjects will open after research and expert review.",
      specializationDomain: "Subject Education Specialization",
      emptySpecialization:
        "Cluster cores and subject specializations for other subjects will open here after research and expert review. You can start with the fifteen universal-core disciplines across the other four domains.",
    },
  },
  catalog: {
    title: "Full course catalog (planning edition)",
    summary: "Five domains, twenty-one disciplines, sixty-three topic modules, and 126 courses. This catalog is a planning edition: only 11.2 Backward Design is open; the rest are marked as planned and not yet available. Course titles below are in Chinese pending translation.",
    pathsTitle: "Five problem-based paths",
    pathsIntro: "Start from the difficulty in front of you and follow a path course by course.",
    browse: "Browse courses in this discipline",
    planned: "Planned",
    open: "Open — see syllabus",
    prerequisite: "Required prerequisite",
    suggested: "Suggested before",
    mandarinNote: "The catalog currently covers the English-teaching track; the Mandarin specialization catalog is in planning, and the common-core courses apply to you as well.",
  },
  domains: {
    foundations: "Foundations of Education",
    specialization: "Subject Education Specialization",
    curriculum: "Curriculum and Instruction",
    practice: "Classroom and Educational Practice",
    profession: "Teacher Professionalism and Educational Governance",
  },
  disciplines: {
    "01": "Foundations of Pedagogy",
    "02": "Educational Psychology",
    "03": "Learning Sciences",
    "04": "Philosophy and Ethics of Education",
    "05": "English Linguistics",
    "06": "Second Language Acquisition",
    "07": "Language Teaching Methodology",
    "08": "Pedagogical Content Knowledge for English Teaching",
    "09": "Teacher Language Proficiency and Classroom Language",
    "10": "Language Testing and Assessment",
    "11": "Curriculum Design",
    "12": "Instructional Design",
    "13": "Materials Design and Resource Development",
    "14": "Educational Assessment",
    "15": "Digital Education and Artificial Intelligence",
    "16": "Classroom Management and Interaction",
    "17": "Differentiated and Inclusive Education",
    "18": "Teaching Practicum and Reflective Practice",
    "19": "Educational Research Methods",
    "20": "Education Policy, Law and Student Rights",
    "21": "Professional Relationships, Careers and Well-being",
    C01: "Chinese Linguistics and Contrastive Analysis",
    C02: "Mandarin Phonetics, Tones and Pronunciation Pedagogy",
    C03: "Chinese Character Structure, Cognition and Literacy",
    C04: "Pedagogical Chinese Grammar and Error Analysis",
    C05: "Chinese Lexicology and TBCL Graded Vocabulary",
    C06: "Teaching the Four Skills in TCSL",
    C07: "TCSL Classroom Discourse and Oral Modeling",
    C08: "Chinese Society, Taiwanese Context and Intercultural Mediation",
    C09: "TCSL Materials Evaluation, Adaptation and Curriculum Design",
    C10: "TBCL Standards, TOCFL and Classroom Assessment",
    C11: "Digital TCSL, Online Teaching and AI Tools",
    C12: "Differentiated TCSL for Diverse and Heritage Classrooms",
    "HUM-01": "Textual, Historical Source Interpretation and Inquiry",
    "STEM-01": "Abstract Representation and Empirical Reasoning",
  },
};
