import type { Translation } from "@/lib/fallback";
import type { academy as source } from "../zh/academy";

export const academy: Translation<typeof source> = {
  title: "Academy",
  intro:
    "Twenty-one disciplines in five domains. This is a knowledge skeleton that shows what the teaching profession is made of, not a fixed order of study.",
  courseStatus: "The first course is being prepared, and the other disciplines will open over time. For now, this page shows the full structure.",
  firstCourse: {
    label: "First course",
    title: "Teaching the Present Perfect with Backward Design",
  },
  domains: {
    foundations: "Foundations of Education",
    language: "Language Education Specialization",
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
  },
};
