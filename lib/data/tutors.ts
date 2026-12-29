import type { Level, Tutor } from "./types";

// Twenty-four tutors, and every field on the card comes from here. Faces are
// Lummi content hashes rather than files, for the licence reason written at the
// top of `components/site/face.tsx`: a generated face is referenced and never
// shipped.
//
// The roster is one page of a marketplace that claims 2,180, so it is cast
// rather than sampled: every subject, every metro, every level, every language
// and all three modes appear at least once, because a filter that can only
// return nobody is a filter a buyer will read as broken. Four tutors carry
// `verified: false` for the same reason - the badge is the yearly background
// re-run, and their credential line says which date it opened, so the rail's
// verified switch has something to hide.
export const tutors: Tutor[] = [
  {
    slug: "nora-haddad",
    name: "Nora Haddad",
    face: "QmR5iNWWaKp7uarMZaFo9VhXYVtMGZnyJ5yB3t2RuWB82h",
    film: "photo-1761095596584-34731de3e568",
    headline: "Chemistry, honors through college general",
    city: "Chicago",
    metro: "chicago",
    mode: "both",
    rate: 46,
    rating: 4.9,
    reviews: 138,
    lessons: 970,
    replyHours: 1,
    subjects: ["chemistry", "biology", "ap-exams"],
    levels: ["High", "AP & Honors", "College"],
    languages: ["English", "German"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Today, 6:00 PM",
    about:
      "Six years as a lab instructor at UIC. Stoichiometry breaks for most students at the same three steps, and we work those three until the arithmetic stops being the hard part.",
    credentials: [
      { label: "Photo ID", proof: "Illinois license, name matched" },
      { label: "Degree", proof: "PhD Chemistry, UIC, confirmed 2025" },
      {
        label: "Background check",
        proof: "National, clear, re-run February 2026",
      },
      {
        label: "Subject test",
        proof: "General Chemistry, scored 97 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "marisol-reyes",
    name: "Marisol Reyes",
    face: "QmTzbyRQQ2t4tKE3vGNrdrjhsAx9HC1dmD4YFrgpHQL5vn",
    film: "photo-1643576780112-d390f5de9241",
    headline: "Algebra and geometry, grades 7 to 12",
    city: "Austin",
    metro: "austin",
    mode: "both",
    rate: 42,
    rating: 4.9,
    reviews: 214,
    lessons: 1830,
    replyHours: 2,
    subjects: ["algebra", "geometry", "spanish", "sat"],
    levels: ["Middle", "High"],
    languages: ["English", "Spanish"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Tomorrow, 4:30 PM",
    about:
      "Eleven years teaching high-school math in Austin ISD, now tutoring full time. I start by watching you work a problem, because where you stop tells me more than a diagnostic ever has.",
    credentials: [
      { label: "Photo ID", proof: "Texas license, name matched" },
      // No "UT Austin" here: the panel that draws this line names the
      // university and its registrar directly above it, and the line's job
      // is the finding — the same shape as the four beside it.
      { label: "Degree", proof: "BS Mathematics, confirmed 2024" },
      {
        label: "Background check",
        proof: "National, clear, re-run March 2026",
      },
      {
        label: "Subject test",
        proof: "Algebra II, scored 96 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "mateo-solano",
    name: "Mateo Solano",
    face: "Qmb6kZTMmEZkdXuWFHVzJhgW9Z6FEkDDic86Vsj9eQsea3",
    film: "QmerqWbgnaNFYzHUS6YGVFza3quFmx9jGfiw5UwdX9RYb4",
    headline: "AP Physics and Calculus AB/BC",
    city: "Denver",
    metro: "denver",
    mode: "online",
    rate: 58,
    rating: 4.8,
    reviews: 167,
    lessons: 1240,
    replyHours: 4,
    subjects: ["physics", "calculus", "pre-calculus", "ap-exams"],
    levels: ["High", "AP & Honors", "College"],
    // The roster's only Japanese, and `allLanguages` in filter-params.ts
    // lists it — drop it here and that chip filters the list down to
    // nobody. The Spanish beside it came with the face and the name.
    languages: ["English", "Spanish", "Japanese"],
    verified: true,
    firstFree: true,
    availability: ["morning", "evening"],
    nextSlot: "Thursday, 7:00 PM",
    about:
      "I taught AP Physics C for nine years and graded free-response for the College Board for three of them. You will write answers the way a reader scores them, starting in week one.",
    credentials: [
      { label: "Photo ID", proof: "Colorado license, name matched" },
      { label: "Degree", proof: "MS Physics, CU Boulder, confirmed 2023" },
      {
        label: "Background check",
        proof: "National, clear, re-run January 2026",
      },
      {
        label: "Subject test",
        proof: "Calculus BC, scored 98 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "cole-whitman",
    name: "Cole Whitman",
    face: "QmdCwtZnozDnE3SLojVnupc8i9v2P7PTrQ1qruQg6njKNA",
    film: "photo-1617529497832-5ad49d9b5928",
    headline: "ISEE and SSAT, upper and middle level",
    city: "Brooklyn",
    metro: "new-york",
    mode: "both",
    rate: 78,
    rating: 4.8,
    reviews: 302,
    lessons: 2110,
    replyHours: 2,
    subjects: ["isee-ssat", "reading"],
    levels: ["Elementary", "Middle"],
    languages: ["English"],
    verified: true,
    firstFree: true,
    availability: ["afternoon"],
    nextSlot: "Tomorrow, 4:00 PM",
    about:
      "Eleven admissions seasons in Brooklyn and Manhattan. A ten-year-old can sit ninety minutes of practice a week and no more, so the plan starts in September rather than in January.",
    credentials: [
      { label: "Photo ID", proof: "New York license, name matched" },
      { label: "Degree", proof: "BA History, NYU, confirmed 2016" },
      {
        label: "Background check",
        proof: "National, clear, re-run February 2026",
      },
      {
        label: "Subject test",
        proof: "ISEE upper level, scored 99 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "nadine-brooks",
    name: "Nadine Brooks",
    face: "Qmbh1hoUNyxShaD98xNjYRxBxniJG51GRmWXN5aRgeUDGX",
    film: "photo-1524995997946-a1c2e315a42f",
    headline: "Essays, close reading and college applications",
    city: "Brooklyn",
    metro: "new-york",
    mode: "both",
    rate: 48,
    rating: 5.0,
    reviews: 121,
    lessons: 760,
    replyHours: 2,
    subjects: ["english-writing", "reading", "french"],
    levels: ["Middle", "High", "College", "Adult"],
    languages: ["English", "French"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Wednesday, 5:00 PM",
    about:
      "Ten years marking essays for a Brooklyn high school. We cut a draft down before we add anything to it, and most students find their argument in what is left.",
    credentials: [
      { label: "Photo ID", proof: "New York license, name matched" },
      { label: "Degree", proof: "MA English, NYU, confirmed 2023" },
      { label: "Background check", proof: "National, clear, re-run May 2026" },
      {
        label: "Subject test",
        proof: "Composition, scored 95 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "nathan-zhou",
    name: "Nathan Zhou",
    face: "QmQ3zVKqNNpbRt6S9RfGw7kBDUYdmSmXRfeaRKtXwVnkou",
    film: "photo-1509228627152-72ae9ae6848d",
    headline: "Statistics, plus the R and Excel your course grades",
    city: "Seattle",
    metro: "seattle",
    mode: "online",
    rate: 52,
    rating: 4.7,
    reviews: 96,
    lessons: 640,
    replyHours: 5,
    subjects: ["statistics", "calculus"],
    levels: ["High", "AP & Honors", "College", "Adult"],
    languages: ["English", "Mandarin"],
    verified: true,
    firstFree: true,
    availability: ["morning", "evening"],
    nextSlot: "Friday, 8:00 AM",
    about:
      "I work with undergraduates and career changers who need inference to make sense before the software will. Bring the dataset your class gave you and we will use that.",
    credentials: [
      { label: "Photo ID", proof: "Washington license, name matched" },
      { label: "Degree", proof: "MS Statistics, UW, confirmed 2024" },
      {
        label: "Background check",
        proof: "National, clear, re-run March 2026",
      },
      {
        label: "Subject test",
        proof: "Inference, scored 94 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "june-hollis",
    name: "June Hollis",
    face: "QmezpeXenneqtzz52N75GwnSxM1t98uXAmvUqiYTdy7vhn",
    film: "photo-1538898780761-268f71f67675",
    headline: "Biology and AP Bio, diagrams first",
    city: "Boston",
    metro: "boston",
    mode: "both",
    rate: 44,
    rating: 4.9,
    reviews: 154,
    lessons: 1090,
    replyHours: 2,
    subjects: ["biology", "chemistry"],
    levels: ["Middle", "High", "AP & Honors"],
    languages: ["English", "French"],
    verified: true,
    firstFree: true,
    availability: ["afternoon"],
    nextSlot: "Tomorrow, 3:15 PM",
    about:
      "Seven years in a Cambridge classroom and two writing state test items. We draw the process before naming it, because a labelled diagram is what the exam actually asks for.",
    credentials: [
      { label: "Photo ID", proof: "Massachusetts license, name matched" },
      { label: "Degree", proof: "BS Biology, Tufts, confirmed 2024" },
      { label: "Background check", proof: "National, clear, re-run June 2026" },
      {
        label: "Subject test",
        proof: "AP Biology, scored 96 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "ellen-mercer",
    name: "Ellen Mercer",
    face: "QmdBRMVzceXqW5K9iZtF6EANeTGn9bM5DdNzUSQpf2y3Bf",
    film: "photo-1555116505-38ab61800975",
    headline: "Reading and study habits, grades 2 to 8",
    city: "Philadelphia",
    metro: "philadelphia",
    mode: "in-person",
    rate: 38,
    rating: 4.9,
    reviews: 188,
    lessons: 1470,
    replyHours: 3,
    subjects: ["reading", "english-writing", "isee-ssat"],
    levels: ["Elementary", "Middle"],
    languages: ["English"],
    verified: true,
    firstFree: true,
    availability: ["morning", "afternoon"],
    nextSlot: "Monday, 4:00 PM",
    about:
      "Twenty-two years as a reading specialist in Philadelphia public schools. Parents get a note after every lesson saying what we read and what to practise before the next one.",
    credentials: [
      { label: "Photo ID", proof: "Pennsylvania license, name matched" },
      { label: "Degree", proof: "MEd Literacy, Temple, confirmed 2022" },
      {
        label: "Background check",
        proof: "National, clear, re-run February 2026",
      },
      {
        label: "Subject test",
        proof: "Reading diagnosis, scored 98 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "priya-raghunathan",
    name: "Priya Raghunathan",
    face: "QmcmdKR7HYEBaZUwsYR1SSfURuAn6p1W7PGXadeXtU96uC",
    film: "photo-1543286386-713bdd548da4",
    headline: "Statistics, AP through college intro",
    city: "Atlanta",
    metro: "atlanta",
    mode: "online",
    rate: 54,
    rating: 4.8,
    reviews: 127,
    lessons: 880,
    replyHours: 3,
    subjects: ["statistics", "ap-exams"],
    levels: ["High", "AP & Honors", "College"],
    languages: ["English"],
    verified: true,
    firstFree: true,
    availability: ["morning", "evening"],
    nextSlot: "Thursday, 8:30 AM",
    about:
      "Nine years reading hospital data before I taught it. Most students can run the test and cannot say what it answered, so we start at the question and work back to the formula.",
    credentials: [
      { label: "Photo ID", proof: "Georgia license, name matched" },
      { label: "Degree", proof: "MS Biostatistics, Emory, confirmed 2023" },
      {
        label: "Background check",
        proof: "National, clear, re-run January 2026",
      },
      {
        label: "Subject test",
        proof: "AP Statistics, scored 95 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "meredith-yun",
    name: "Meredith Yun",
    face: "QmUPvAu8GGFhnxjjx3vdYH3iyWL7GfGUiVs4Q3JfvwVAGL",
    film: "photo-1750337684539-0c58aa348a8b",
    headline: "Geometry and Algebra II, grades 8 to 11",
    city: "Dallas",
    metro: "dallas",
    mode: "both",
    rate: 40,
    rating: 4.9,
    reviews: 176,
    lessons: 1240,
    replyHours: 2,
    subjects: ["geometry", "algebra"],
    levels: ["Middle", "High"],
    languages: ["English", "Mandarin"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Tomorrow, 4:00 PM",
    about:
      "Proofs are where geometry loses people, and it is almost never the geometry. We write the first two lines together until the student can see which theorem the diagram is asking for.",
    credentials: [
      { label: "Photo ID", proof: "Texas license, name matched" },
      { label: "Degree", proof: "BS Mathematics, SMU, confirmed 2021" },
      {
        label: "Background check",
        proof: "National, clear, re-run December 2025",
      },
      { label: "Subject test", proof: "Geometry, scored 99 by a senior tutor" },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "wendy-novak",
    name: "Wendy Novak",
    face: "QmSyiMKfrcYzfLvRhD4PfmZrdByNqKA4dDYhN9nshypnGf",
    film: "photo-1531668720450-39cf1563fab9",
    headline: "Reading and early math, grades 2 to 6",
    city: "Chicago",
    metro: "chicago",
    mode: "in-person",
    rate: 28,
    rating: 4.9,
    reviews: 204,
    lessons: 1610,
    replyHours: 2,
    subjects: ["reading", "english-writing"],
    levels: ["Elementary", "Middle"],
    languages: ["English"],
    verified: true,
    firstFree: true,
    availability: ["morning", "afternoon"],
    nextSlot: "Monday, 3:30 PM",
    about:
      "Fourteen years in a second-grade classroom on the South Side. A child who reads badly at eight is usually decoding fine and holding nothing, so I test which of the two it is in the first half hour.",
    credentials: [
      { label: "Photo ID", proof: "Illinois license, name matched" },
      {
        label: "Degree",
        proof: "BEd Elementary Education, DePaul, confirmed 2020",
      },
      {
        label: "Background check",
        proof: "National, clear, re-run March 2026",
      },
      {
        label: "Subject test",
        proof: "Early literacy, scored 97 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "sylvia-pruitt",
    name: "Sylvia Pruitt",
    face: "QmYepZLA6hidpRQfBbez4jxzBMkYYSZw5yYoESVvNFjwM7",
    film: "photo-1467951591042-f388365db261",
    headline: "AP English Literature and the college essay",
    city: "Boston",
    metro: "boston",
    mode: "both",
    rate: 62,
    rating: 5.0,
    reviews: 89,
    lessons: 540,
    replyHours: 4,
    subjects: ["english-writing", "ap-exams"],
    levels: ["High", "AP & Honors", "Adult"],
    languages: ["English", "French"],
    verified: true,
    firstFree: true,
    availability: ["morning", "afternoon"],
    nextSlot: "Friday, 10:30 AM",
    about:
      "I read essays for a liberal arts admissions office for six years. The draft that works is rarely the impressive one, and I will tell a seventeen-year-old that in the first session.",
    credentials: [
      { label: "Photo ID", proof: "Massachusetts license, name matched" },
      { label: "Degree", proof: "MA English, Boston College, confirmed 2019" },
      {
        label: "Background check",
        proof: "National, clear, re-run January 2026",
      },
      {
        label: "Subject test",
        proof: "AP Literature essay, scored 96 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "dana-whitfield",
    name: "Dana Whitfield",
    face: "QmW9LwXm36xFxFfijsectpZEbKC757zPHp5fdDzCXZRgzR",
    film: "photo-1628863353691-0071c8c1874c",
    headline: "Chemistry, honors and AP, exam term only",
    city: "Seattle",
    metro: "seattle",
    mode: "online",
    rate: 58,
    rating: 4.7,
    reviews: 112,
    lessons: 760,
    replyHours: 5,
    subjects: ["chemistry", "ap-exams"],
    levels: ["High", "AP & Honors"],
    languages: ["English"],
    verified: false,
    firstFree: true,
    availability: ["evening"],
    nextSlot: "Wednesday, 6:30 PM",
    about:
      "Twelve years teaching honors chemistry at a Seattle high school. I take students from January to the May exam and nothing outside that window, because the syllabus only fits if we start on time.",
    credentials: [
      { label: "Photo ID", proof: "Washington license, name matched" },
      { label: "Degree", proof: "MS Chemistry, UW, confirmed 2018" },
      {
        label: "Background check",
        proof: "National, yearly re-run opened 12 February 2026",
      },
      {
        label: "Subject test",
        proof: "AP Chemistry, scored 94 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "camille-doucet",
    name: "Camille Doucet",
    face: "QmSrg9Y3vam63mMs3AAa8PS4tWtKbduEEJ4n2eayYKBrT8",
    film: "photo-1516661113161-f17f883f6d91",
    headline: "French, first year through AP",
    city: "Miami",
    metro: "miami",
    mode: "both",
    rate: 44,
    rating: 4.8,
    reviews: 98,
    lessons: 690,
    replyHours: 3,
    subjects: ["french"],
    levels: ["Middle", "High", "AP & Honors", "Adult"],
    languages: ["English", "French"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Tomorrow, 5:30 PM",
    about:
      "Raised in Montreal, teaching in Miami since 2017. The whole lesson runs in French from week three, and I tell parents that week three feels worse than week two before it feels better.",
    credentials: [
      { label: "Photo ID", proof: "Florida license, name matched" },
      {
        label: "Degree",
        proof: "BA French Literature, McGill, confirmed 2017",
      },
      {
        label: "Background check",
        proof: "National, clear, re-run February 2026",
      },
      {
        label: "Subject test",
        proof: "AP French, scored 98 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "iris-delgado",
    name: "Iris Delgado",
    face: "QmfN3RqABKffonu1bP8Y1jc99ueVs4Chxe1PNqZRr7DFyy",
    film: "photo-1518133910546-b6c2fb7d79e3",
    headline: "Pre-algebra and Algebra I, grades 6 to 9",
    city: "Phoenix",
    metro: "phoenix",
    mode: "in-person",
    rate: 30,
    rating: 4.6,
    reviews: 74,
    lessons: 430,
    replyHours: 6,
    subjects: ["algebra"],
    levels: ["Elementary", "Middle"],
    languages: ["English", "Spanish"],
    verified: true,
    firstFree: true,
    availability: ["morning", "afternoon"],
    nextSlot: "Monday, 9:00 AM",
    about:
      "I teach at kitchen tables across the east valley and bring the worksheets with me. Negative numbers and fractions account for most of what looks like an algebra problem in ninth grade.",
    credentials: [
      { label: "Photo ID", proof: "Arizona license, name matched" },
      { label: "Degree", proof: "BA Mathematics, ASU, confirmed 2022" },
      {
        label: "Background check",
        proof: "National, clear, re-run March 2026",
      },
      {
        label: "Subject test",
        proof: "Algebra I, scored 93 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "rosa-ibarra",
    name: "Rosa Ibarra",
    face: "QmeUqyfGUM9AkpFqmxdnZ2ZASvUNK9LVMsiAjUW8w4EKKZ",
    film: "photo-1783286925012-f20b6a63ed4d",
    headline: "Spanish, conversation and AP Language",
    city: "Los Angeles",
    metro: "los-angeles",
    mode: "both",
    rate: 38,
    rating: 4.9,
    reviews: 231,
    lessons: 1720,
    replyHours: 1,
    subjects: ["spanish", "ap-exams"],
    levels: ["Middle", "High", "AP & Honors", "Adult"],
    languages: ["English", "Spanish"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Today, 5:00 PM",
    about:
      "Half my students are heritage speakers who were never taught to write the language they grew up hearing. That is a different problem from a first-year class and it gets a different plan.",
    credentials: [
      { label: "Photo ID", proof: "California license, name matched" },
      { label: "Degree", proof: "MA Spanish, UCLA, confirmed 2020" },
      {
        label: "Background check",
        proof: "National, clear, re-run January 2026",
      },
      {
        label: "Subject test",
        proof: "AP Spanish Language, scored 99 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "desmond-whitaker",
    name: "Desmond Whitaker",
    face: "QmcSNzJMT6PrgYsDUVTHYRUZ6kGiQRKmrXfvLjRgh7tkXM",
    film: "photo-1587136527278-47b852bb3ef4",
    headline: "ACT math and science, twelve-week runs",
    city: "Atlanta",
    metro: "atlanta",
    mode: "both",
    rate: 50,
    rating: 4.8,
    reviews: 187,
    lessons: 1320,
    replyHours: 2,
    subjects: ["act", "sat", "geometry"],
    levels: ["High"],
    languages: ["English"],
    verified: true,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Tomorrow, 6:00 PM",
    about:
      "The ACT science section is a reading test with graphs on it, and students lose it on the clock rather than on the content. We time every passage from the second lesson on.",
    credentials: [
      { label: "Photo ID", proof: "Georgia license, name matched" },
      { label: "Degree", proof: "BS Physics, Georgia Tech, confirmed 2021" },
      {
        label: "Background check",
        proof: "National, clear, re-run February 2026",
      },
      {
        label: "Subject test",
        proof: "ACT composite 35, re-sat under supervision",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "wesley-chang",
    name: "Wesley Chang",
    face: "QmYB17MbRUxcVo5BAuFRCDjMCSYQF1MwqoNeZWQ8vkhGHk",
    film: "photo-1605116959031-6e2d13a2ee56",
    headline: "Calculus AB, BC and first-year college calc",
    city: "New York",
    metro: "new-york",
    mode: "online",
    rate: 66,
    rating: 4.9,
    reviews: 143,
    lessons: 1010,
    replyHours: 3,
    subjects: ["calculus", "pre-calculus"],
    levels: ["AP & Honors", "College", "Adult"],
    languages: ["English", "Mandarin"],
    verified: true,
    firstFree: true,
    availability: ["morning", "evening"],
    nextSlot: "Thursday, 7:30 PM",
    about:
      "Five years as a teaching assistant at Columbia, where the same four limits ended most first-year office hours. We work those four before we touch anything on the syllabus.",
    credentials: [
      { label: "Photo ID", proof: "New York license, name matched" },
      {
        label: "Degree",
        proof: "PhD Applied Mathematics, Columbia, confirmed 2025",
      },
      {
        label: "Background check",
        proof: "National, clear, re-run December 2025",
      },
      {
        label: "Subject test",
        proof: "Calculus BC, scored 100 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "marcus-bell",
    name: "Marcus Bell",
    face: "QmbyU48C4q7pWGug7zna2tS49pKJp8pod3pAZLssjTiHB5",
    film: "photo-1481627834876-b7833e8f5570",
    headline: "SAT reading and writing, 600s to 700s",
    city: "Philadelphia",
    metro: "philadelphia",
    mode: "both",
    rate: 48,
    rating: 4.7,
    reviews: 118,
    lessons: 820,
    replyHours: 4,
    subjects: ["sat", "english-writing"],
    levels: ["High"],
    languages: ["English"],
    verified: false,
    firstFree: true,
    availability: ["afternoon", "evening"],
    nextSlot: "Thursday, 4:30 PM",
    about:
      "A student stuck in the 600s is usually losing the same eight questions every time. We mark them by type for two tests before we change anything about how they read.",
    credentials: [
      { label: "Photo ID", proof: "Pennsylvania license, name matched" },
      { label: "Degree", proof: "BA English, Rutgers, confirmed 2023" },
      {
        label: "Background check",
        proof: "National, yearly re-run opened 27 February 2026",
      },
      {
        label: "Subject test",
        proof: "SAT verbal 780, re-sat under supervision",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "owen-trainor",
    name: "Owen Trainor",
    face: "QmR4NpkYL8gVwUm8JS6C1EPERn9XvpNgh6qNWwmgix2M7y",
    film: "photo-1453733190371-0a9bedd82893",
    headline: "Physics, honors through AP C",
    city: "Denver",
    metro: "denver",
    mode: "online",
    rate: 60,
    rating: 4.8,
    reviews: 134,
    lessons: 940,
    replyHours: 3,
    subjects: ["physics", "ap-exams"],
    levels: ["High", "AP & Honors", "College"],
    languages: ["English"],
    verified: true,
    firstFree: true,
    availability: ["morning", "evening"],
    nextSlot: "Friday, 7:30 AM",
    about:
      "Every problem starts with a drawing and a list of what is known, and no equation goes on the page until both exist. Students who resist that for a month stop losing marks on setup.",
    credentials: [
      { label: "Photo ID", proof: "Colorado license, name matched" },
      {
        label: "Degree",
        proof: "MS Physics, Colorado School of Mines, confirmed 2022",
      },
      {
        label: "Background check",
        proof: "National, clear, re-run January 2026",
      },
      {
        label: "Subject test",
        proof: "AP Physics C, scored 97 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "julian-ferreira",
    name: "Julian Ferreira",
    face: "QmNr6w3WPNhcVpYYssWPWxJVQQibam5Y3xwv2MFCf8NCNt",
    film: "photo-1547816999-c46b2f07478a",
    headline: "Biology and AP Biology, evenings only",
    city: "Austin",
    metro: "austin",
    mode: "both",
    rate: 46,
    rating: 4.6,
    reviews: 67,
    lessons: 380,
    replyHours: 5,
    subjects: ["biology", "ap-exams"],
    levels: ["High", "AP & Honors"],
    languages: ["English", "Spanish"],
    verified: false,
    firstFree: true,
    availability: ["evening"],
    nextSlot: "Wednesday, 7:00 PM",
    about:
      "I run a research lab by day and teach after six. Biology is a memory subject for one term and a systems subject after that, and the switch is where most grades slip.",
    credentials: [
      { label: "Photo ID", proof: "Texas license, name matched" },
      {
        label: "Degree",
        proof: "PhD Molecular Biology, UT Austin, confirmed 2024",
      },
      {
        label: "Background check",
        proof: "National, yearly re-run opened 3 March 2026",
      },
      {
        label: "Subject test",
        proof: "AP Biology, scored 96 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "theo-alvarez",
    name: "Theo Alvarez",
    face: "QmTy3ZRWak2d74GnJZgMUH3rntaUCD7jaCNmf22UDtWqvp",
    film: "photo-1488190211105-8b0e65b80b4e",
    headline: "SAT and ACT, with a score report to read",
    city: "Los Angeles",
    metro: "los-angeles",
    mode: "both",
    rate: 55,
    rating: 4.9,
    reviews: 156,
    lessons: 1140,
    replyHours: 3,
    subjects: ["sat", "act", "algebra"],
    levels: ["High"],
    languages: ["English", "Spanish"],
    verified: true,
    firstFree: true,
    availability: ["morning", "afternoon", "evening"],
    nextSlot: "Tomorrow, 10:00 AM",
    about:
      "I sit two official tests a year so my pacing advice matches the test students take. Sessions run on your own score report, not on a generic curriculum.",
    credentials: [
      { label: "Photo ID", proof: "California license, name matched" },
      { label: "Degree", proof: "BA Economics, UCLA, confirmed 2024" },
      {
        label: "Background check",
        proof: "National, clear, re-run April 2026",
      },
      { label: "Subject test", proof: "SAT Math, scored 99 by a senior tutor" },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "peter-lindqvist",
    name: "Peter Lindqvist",
    face: "QmfHgqvCKtaorucDt75fmuJUEgBrqLVLyrwbJuM7FKLPco",
    film: "photo-1758876569703-ea9b21463691",
    headline: "College writing and graduate applications",
    city: "Chicago",
    metro: "chicago",
    mode: "both",
    rate: 72,
    rating: 4.9,
    reviews: 96,
    lessons: 610,
    replyHours: 6,
    subjects: ["english-writing"],
    levels: ["College", "Adult"],
    languages: ["English", "German"],
    verified: true,
    firstFree: true,
    availability: ["morning", "afternoon"],
    nextSlot: "Monday, 11:00 AM",
    about:
      "Twenty-six years teaching composition at Loyola, retired from the department and not from the work. Bring a draft and a deadline; I return line edits inside two days.",
    credentials: [
      { label: "Photo ID", proof: "Illinois license, name matched" },
      {
        label: "Degree",
        proof: "PhD Comparative Literature, Northwestern, confirmed 2015",
      },
      {
        label: "Background check",
        proof: "National, clear, re-run November 2025",
      },
      {
        label: "Subject test",
        proof: "Academic writing, scored 100 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
  {
    slug: "aditya-menon",
    name: "Aditya Menon",
    face: "QmNZUULSPnxyMavQtbT17uRRumTKGMrkJHw9bqFyJSjUYe",
    film: "photo-1457904375453-3e1fc2fc76f4",
    headline: "Algebra II and pre-calculus, retakes welcome",
    city: "Dallas",
    metro: "dallas",
    mode: "online",
    rate: 36,
    rating: 4.5,
    reviews: 52,
    lessons: 290,
    replyHours: 8,
    subjects: ["algebra", "pre-calculus"],
    levels: ["High", "College"],
    languages: ["English"],
    verified: false,
    firstFree: true,
    availability: ["morning", "afternoon"],
    nextSlot: "Tuesday, 8:00 AM",
    about:
      "Most of my students are repeating a course they failed once, and they arrive expecting to be told they are behind. We open with what they already got right on the last exam.",
    credentials: [
      { label: "Photo ID", proof: "Texas license, name matched" },
      { label: "Degree", proof: "BS Engineering, UT Dallas, confirmed 2024" },
      {
        label: "Background check",
        proof: "National, yearly re-run opened 19 February 2026",
      },
      {
        label: "Subject test",
        proof: "Pre-calculus, scored 92 by a senior tutor",
      },
      { label: "First lessons", proof: "Three reviewed, no notes raised" },
    ],
  },
];

/** A tutor's portrait, square and cropped to the face, as a URL.
 *
 *  Lummi is an imgix CDN and `fit=facearea` is what makes a 40px avatar a face
 *  rather than a torso with a speck on it. The string lived only in
 *  `components/site/face.tsx` until the structured data on a profile wanted the
 *  same crop at 512 — and a CDN query typed in two places is two opinions about
 *  what a portrait is the first time one of them is tuned.
 *
 *  `FaceFill` keeps its own URL and should: it asks for the whole frame with no
 *  crop at all, which is a different picture of the same person. */
export const faceUrl = (hash: string, px: number) =>
  `https://assets.lummi.ai/assets/${hash}?auto=format&fit=facearea&facepad=2.5&w=${px}&h=${px}`;

export const tutorBySlug = (slug: string) =>
  tutors.find((t) => t.slug === slug);

// The labels `nextSlot` is written in, in the order they fall. The demo's today
// is a Saturday, and that is read off the roster rather than decided: the field
// says Today, Tomorrow, and then Monday through Friday, and Saturday is the
// only day of the week on which those seven labels name seven different days.
const slotDays = [
  "Today",
  "Tomorrow",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

/** `nextSlot` as minutes from the start of today, so two tutors' next free
 *  slots can be put in order.
 *
 *  Derived rather than stored beside the string. A page that prints "Tomorrow,
 *  4:00 PM" and a page that ranks it are reading one fact, and a second field
 *  holding the same fact as a number is the field that goes stale first. */
export function slotRank(slot: string) {
  const [day, time] = slot.split(", ");
  const rank = slotDays.indexOf(day);
  const clock = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(time ?? "");
  // A label this list has no row for sorts last rather than first: an unknown
  // time is not a soon one.
  if (rank < 0 || !clock) return Number.POSITIVE_INFINITY;

  const hour = (Number(clock[1]) % 12) + (clock[3] === "PM" ? 12 : 0);
  return rank * 24 * 60 + hour * 60 + Number(clock[2]);
}

/** `mode` as a reader sees it. Beside the roster rather than inside the card
 *  that first drew it: the compare table is the second surface to print these
 *  three words, and two copies of a label is how one of them ends up saying
 *  "Either". */
export const modeLabel = {
  online: "Online",
  "in-person": "In person",
  both: "Online or in person",
} as const;

/** A level where it is read on its own — a chip, a heading, a filter row.
 *
 *  The six values on `Level` are filter tokens, sized to fit a checkbox: `High`
 *  is what a query string carries, not what a person calls it. Anywhere the
 *  word has to stand by itself it comes through here instead. */
export const levelLabel: Record<Level, string> = {
  Elementary: "Elementary",
  Middle: "Middle school",
  High: "High school",
  "AP & Honors": "AP & Honors",
  College: "College",
  Adult: "Adults",
};

// The ladder, lowest first — and `AP & Honors` is deliberately not on it. It is
// a rigour band running alongside high school and college rather than a rung
// between them, so a range that swallowed it would claim a span the tutor never
// listed, and a range that ended on it would read *middle school through AP*.
// It is carried as a note on the end of the phrase instead.
type Grade = Exclude<Level, "AP & Honors">;

const gradeLadder: Grade[] = [
  "Elementary",
  "Middle",
  "High",
  "College",
  "Adult",
];

const inSentence: Record<Grade, string> = {
  Elementary: "elementary school",
  Middle: "middle school",
  High: "high school",
  College: "college",
  Adult: "adults",
};

// *middle school and high school* says school twice for nobody's benefit. Two
// names ending in the same word keep it once, which is how the pair is spoken.
function joinTwo(a: string, b: string) {
  const tail = " school";
  return a.endsWith(tail) && b.endsWith(tail)
    ? `${a.slice(0, -tail.length)} and ${b}`
    : `${a} and ${b}`;
}

/** The levels one tutor takes, written as a phrase rather than joined.
 *
 *  A joined list is fine at four entries and falls apart at one: the profile
 *  rail printing `High` under a name and a headline sets a single orphan word
 *  in the middle of a column of prose, and it is not even the word a parent
 *  would say out loud. So the span is written instead — one grade names itself,
 *  two are joined, three or more become the range they already are — and the
 *  honours band is appended as a note, because it is the thing the line is
 *  scanned for.
 *
 *  The chips in *Subjects and levels* further down the page still carry the
 *  exact list, each one a link into the filtered roster. This is the reading of
 *  that list, not a second copy of it. */
export function levelPhrase(levels: Level[]): string {
  const grades = gradeLadder.filter((l) => levels.includes(l));
  const ap = levels.includes("AP & Honors");

  if (!grades.length) return "AP and honors classes";

  const span =
    grades.length === 1
      ? inSentence[grades[0]]
      : grades.length === 2
        ? joinTwo(inSentence[grades[0]], inSentence[grades[1]])
        : `${inSentence[grades[0]]} through ${inSentence[grades[grades.length - 1]]}`;

  return ap ? `${span}, AP and honors` : span;
}

/** What the middle tutor on the roster charges.
 *
 *  Derived rather than typed, and it was typed twice before this: one section
 *  printed *the median on the platform is ₹48/hr* and opened its slider on 48,
 *  both by hand, against twenty-four rates that happen
 *  to have 48 in the twelfth and thirteenth places. The figure was right and
 *  would have stopped being right the first time somebody edited a rate — the
 *  same fault as a review count written in copy beside a histogram that sums to
 *  something else. `/become-a-tutor` is the second page to open a control on
 *  it, which is the point at which a second copy becomes a second claim. */
export const medianRate = (() => {
  const sorted = tutors.map((t) => t.rate).sort((a, b) => a - b);
  const mid = sorted.length / 2;
  return sorted.length % 2
    ? sorted[Math.floor(mid)]
    : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
})();

/** The whole marketplace, as against the twenty-four cast above.
 *
 *  Written into five components before this — the hero, the trust strip, *How
 *  it works*, the results rows and `/tutors`' close — and named in a comment in
 *  `metros.ts` as one of the two fixed points the twelve metro counts were
 *  balanced against, which is a fixed point nothing could import. `/about` was
 *  going to be the sixth copy, and a figure a sixth page wants is a figure that
 *  was never data. Formatted at the call site with `toLocaleString`, the way
 *  every other four-digit count on the site already is. */
export const rosterSize = 2180;
