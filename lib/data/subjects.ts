import type { Subject, TestPrep } from "./types";

// Twelve academic subjects and four tests. Counts and starting rates sit inside
// the $20–65 band the studied US marketplaces quote, so nothing on the page
// argues with a buyer who has just come from one of them.
export const subjects: Subject[] = [
  {
    slug: "algebra",
    name: "Algebra",
    faculty: "Math",
    tutors: 412,
    fromRate: 28,
    levels: ["Middle", "High", "College"],
    blurb: "Linear systems, quadratics and the word problems that hide them.",
  },
  {
    slug: "geometry",
    name: "Geometry",
    faculty: "Math",
    tutors: 268,
    fromRate: 28,
    levels: ["Middle", "High"],
    blurb: "Proofs, circles and the coordinate plane, drawn rather than told.",
  },
  {
    slug: "pre-calculus",
    name: "Pre-calculus",
    faculty: "Math",
    tutors: 231,
    fromRate: 34,
    levels: ["High", "AP & Honors", "College"],
    blurb: "Functions, identities and the unit circle calculus takes as given.",
  },
  {
    slug: "calculus",
    name: "Calculus",
    faculty: "Math",
    tutors: 197,
    fromRate: 38,
    levels: ["High", "AP & Honors", "College"],
    blurb: "Limits through integrals, at the pace an AP exam sets.",
  },
  {
    slug: "statistics",
    name: "Statistics",
    faculty: "Math",
    tutors: 164,
    fromRate: 36,
    levels: ["High", "AP & Honors", "College", "Adult"],
    blurb: "Distributions, inference and the software your course grades on.",
  },
  {
    slug: "biology",
    name: "Biology",
    faculty: "Science",
    tutors: 221,
    fromRate: 32,
    levels: ["Middle", "High", "AP & Honors", "College"],
    blurb: "Cells, genetics and the diagrams a test asks you to label.",
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    faculty: "Science",
    tutors: 186,
    fromRate: 34,
    levels: ["High", "AP & Honors", "College"],
    blurb: "Stoichiometry, bonding and lab reports that get read closely.",
  },
  {
    slug: "physics",
    name: "Physics",
    faculty: "Science",
    tutors: 143,
    fromRate: 38,
    levels: ["High", "AP & Honors", "College"],
    blurb: "Mechanics and circuits, worked on paper before the formula sheet.",
  },
  {
    slug: "english-writing",
    name: "English & Writing",
    faculty: "English & languages",
    tutors: 356,
    fromRate: 26,
    levels: ["Elementary", "Middle", "High", "College", "Adult"],
    blurb: "Essays, close reading and a college application that sounds human.",
  },
  {
    slug: "reading",
    name: "Reading",
    faculty: "English & languages",
    tutors: 240,
    fromRate: 24,
    levels: ["Elementary", "Middle"],
    blurb: "Decoding, fluency and comprehension for grades 2 through 8.",
  },
  {
    slug: "spanish",
    name: "Spanish",
    faculty: "English & languages",
    tutors: 178,
    fromRate: 26,
    levels: ["Middle", "High", "College", "Adult"],
    blurb: "Conversation first, then the grammar your class is graded on.",
  },
  {
    slug: "french",
    name: "French",
    faculty: "English & languages",
    tutors: 124,
    fromRate: 30,
    levels: ["Middle", "High", "College", "Adult"],
    blurb: "Pronunciation, tenses and the oral exam half the grade rides on.",
  },
  {
    slug: "sat",
    name: "SAT",
    faculty: "Test prep",
    tutors: 204,
    fromRate: 45,
    levels: ["High"],
    blurb: "Full-length practice, timed, reviewed question by question.",
  },
  {
    slug: "act",
    name: "ACT",
    faculty: "Test prep",
    tutors: 171,
    fromRate: 45,
    levels: ["High"],
    blurb: "Pacing drills for the science section and the last ten math items.",
  },
  {
    slug: "ap-exams",
    name: "AP Exams",
    faculty: "Test prep",
    tutors: 158,
    fromRate: 48,
    levels: ["AP & Honors"],
    blurb: "Free-response scoring rubrics, applied to your own writing.",
  },
  {
    slug: "isee-ssat",
    name: "ISEE & SSAT",
    faculty: "Test prep",
    tutors: 96,
    fromRate: 50,
    levels: ["Elementary", "Middle"],
    blurb: "Vocabulary, quantitative comparison and the essay readers keep.",
  },
];

export const subjectBySlug = (slug: string) =>
  subjects.find((s) => s.slug === slug);

// The four tests, with the facts a weekly lesson has no field for. Ordered by
// how many tutors prep them, which is the order the cells are drawn in.
//
// Dates are written without a year on purpose: a template that ships a full
// date is a template that reads as out of date the following spring, and a
// buyer replacing this array replaces four strings rather than a calendar.
export const testPrep: TestPrep[] = [
  {
    slug: "sat",
    scale: "Scored 400 to 1600",
    taken: "Sat from sophomore spring, most often twice",
    nextDate: "March 14",
  },
  {
    slug: "act",
    scale: "Scored 1 to 36",
    taken: "Sat through junior year, four dates to choose from",
    nextDate: "April 11",
  },
  {
    slug: "ap-exams",
    scale: "Scored 1 to 5",
    taken: "Sat in the first two weeks of May",
    nextDate: "May 4",
  },
  {
    slug: "isee-ssat",
    scale: "Scored as a percentile against the applicant pool",
    taken: "Sat in the fall before a school application closes",
    nextDate: "November 15",
  },
];

export const testPrepBySlug = (slug: string) =>
  testPrep.find((t) => t.slug === slug);
