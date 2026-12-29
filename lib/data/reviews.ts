import { subjectBySlug } from "./subjects";
import type { Review, Tutor } from "./types";

// The eight people who write the reviews on this site, held once. Every review
// below and every one the profile pool produces is one of them, so a face and
// the name under it cannot come apart the way they would if each entry carried
// its own copy of both.
export const reviewers = [
  {
    author: "Danielle W.",
    face: "QmatXEpwDszdb2muBqFPVXmY9aZ5aZbPVK5SpsnzGXAcw1",
  },
  {
    author: "Marcus T.",
    face: "QmPpHhFvJ2voEhMa5CMoVjoSa1vaxdgbdr5LzHEd4wpcwh",
  },
  {
    author: "Hannah K.",
    face: "QmSppuLpQn1dZtM45v9eU2h194zqw5kjAMYxRVePFjocN7",
  },
  {
    author: "Priyanka S.",
    face: "QmarGN11dpamb199AvoUbFxiYcmcuPDF7KRWq1JXfEyq9a",
  },
  {
    author: "Gregory L.",
    face: "Qmeaoqp3VYfAx9Ef1oszkzwgb9UQexy7QwSoQCbucjicn6",
  },
  {
    author: "Amara O.",
    face: "QmPiv7a55s9g73JWBU4YaXZ6cnR3irDp8nnFnAUU2oTHMC",
  },
  { author: "Ben R.", face: "QmUo6CipYBpdt3hsQQcB84KSHbezqG8Qt2T9MMvuhj3KBK" },
  {
    author: "Sofia M.",
    face: "QmUrCKYbSAfN9St7mnfcahz32YnuUsGufhXmGfvpZL1xr1",
  },
] as const;

// Tagged, because the tag filter on the reviews section has to filter
// something. Bodies name one situation and one number each, which is what
// separates a review from a marketing line with a face on it.
export const reviews: Review[] = [
  {
    id: "r1",
    ...reviewers[0],
    subject: "Algebra II",
    tutor: "Marisol Reyes",
    rating: 5,
    weeksAgo: 1,
    tags: ["patient"],
    helpful: 34,
    verifiedStudent: true,
    body: "My son went in at a D and finished the semester at a B minus. Marisol never once made him feel behind, which is the part I had given up on.",
  },
  {
    id: "r2",
    ...reviewers[1],
    subject: "SAT",
    tutor: "Theo Alvarez",
    rating: 5,
    weeksAgo: 2,
    tags: ["exam-focused", "explains clearly"],
    helpful: 51,
    verifiedStudent: true,
    body: "Went 1280 to 1440 over eleven weeks. Theo made me redo the same four question types until I stopped guessing, and I got back forty minutes of the test.",
  },
  {
    id: "r3",
    ...reviewers[2],
    subject: "AP Physics C",
    tutor: "Mateo Solano",
    rating: 5,
    weeksAgo: 3,
    tags: ["explains clearly", "exam-focused"],
    helpful: 28,
    verifiedStudent: true,
    body: "Mateo graded my free-response the way a reader would and showed me where the points actually sit. I lost eight marks on my mock to notation alone.",
  },
  {
    id: "r4",
    ...reviewers[3],
    subject: "College Statistics",
    tutor: "Nathan Zhou",
    rating: 4,
    weeksAgo: 3,
    tags: ["patient", "on time"],
    helpful: 19,
    verifiedStudent: true,
    body: "I came back to school at 34 and had not touched math since 2011. Nathan started at the mean and worked up. Eight sessions later I passed the midterm.",
  },
  {
    id: "r5",
    ...reviewers[4],
    subject: "Reading, grade 4",
    tutor: "Ellen Mercer",
    rating: 5,
    weeksAgo: 5,
    tags: ["patient", "on time"],
    helpful: 42,
    verifiedStudent: true,
    body: "Ellen sends a note after every lesson saying what they read and what to practise. My daughter moved two reading levels between October and February.",
  },
  {
    id: "r6",
    ...reviewers[5],
    subject: "College essays",
    tutor: "Nadine Brooks",
    rating: 5,
    weeksAgo: 6,
    tags: ["explains clearly"],
    helpful: 37,
    verifiedStudent: true,
    body: "Nadine cut my first draft in half and the essay that came out sounded more like me, not less. Two of the three schools asked about it at interview.",
  },
  {
    id: "r7",
    ...reviewers[6],
    subject: "AP Biology",
    tutor: "June Hollis",
    rating: 4,
    weeksAgo: 8,
    tags: ["explains clearly", "on time"],
    helpful: 15,
    verifiedStudent: true,
    body: "June draws the whole process before naming anything, which is how I finally held on to the Krebs cycle. Scored a 4 after two years of Cs in the class.",
  },
  {
    id: "r8",
    ...reviewers[7],
    subject: "Chemistry",
    tutor: "Nora Haddad",
    rating: 5,
    weeksAgo: 9,
    tags: ["patient", "exam-focused"],
    helpful: 23,
    verifiedStudent: true,
    body: "Stoichiometry broke my daughter for a full semester. Nora found the three steps she was skipping in the first half hour, and that half hour was free.",
  },
];

/** The five-star histogram the section draws, at the marketplace's own scale. */
// The five buckets have two jobs and both are arithmetic: they sum to the
// 21,504 the heroes and the trust strip quote, and their weighted average is
// the 4.8 printed above them — 103,094 / 21,504 = 4.79. Change one row and
// re-run both sums, or the section starts arguing with the rest of the page.
export const ratingHistogram = [
  { stars: 5, count: 18100 },
  { stars: 4, count: 2700 },
  { stars: 3, count: 480 },
  { stars: 2, count: 130 },
  { stars: 1, count: 94 },
];

export const reviewTags = [
  "patient",
  "explains clearly",
  "on time",
  "exam-focused",
] as const;

// ─── One tutor's profile ────────────────────────────────────────────────────

// The array above is the marketplace's own reviews and carries one per named
// tutor, which is a rail on the home page and an empty profile on
// /tutors/[slug]. A profile needs a page of them, so the rest are written here
// as a pool and stamped with the tutor reading them.
//
// Two rules the pool cannot break. No body names its tutor: one that said
// "Marisol" would be wrong on twenty-three of the twenty-four profiles it can
// land on. And no body names a subject either — the stamp does that, and a
// review about balancing equations printed under "Calculus" is the same fault
// one surface out.
type Topic = "math" | "science" | "writing" | "reading" | "language" | "test";

// Finer than `Faculty`, and that is the point: English & languages holds a
// grade-four reading tutor and a Spanish tutor, and one body cannot be true of
// both. Every subject slug in subjects.ts appears exactly once here.
const topicOf: Record<string, Topic> = {
  algebra: "math",
  geometry: "math",
  "pre-calculus": "math",
  calculus: "math",
  statistics: "math",
  biology: "science",
  chemistry: "science",
  physics: "science",
  "english-writing": "writing",
  reading: "reading",
  spanish: "language",
  french: "language",
  sat: "test",
  act: "test",
  "ap-exams": "test",
  "isee-ssat": "test",
};

type PoolReview = {
  /** Index into `reviewers`, so a face and a name stay together. */
  by: number;
  rating: number;
  tags: Review["tags"];
  helpful: number;
  body: string;
};

// Five per topic, and the tags are dealt rather than sprinkled: the rotation
// below gives every one of the five tags exactly two of the ten slots, so no
// tag on a profile's filter can empty the grid under it.
const pool: Record<Topic, PoolReview[]> = {
  math: [
    {
      by: 0,
      rating: 5,
      tags: ["patient", "explains clearly"],
      helpful: 26,
      body: "My daughter had stopped putting her hand up in class. Six weeks in she is the one explaining the homework at the kitchen table, and her quiz average went from 68 to 84.",
    },
    {
      by: 1,
      rating: 5,
      tags: ["exam-focused", "on time"],
      helpful: 31,
      body: "We started four weeks out and worked backward from the review packet. The final came back a 91 against a 74 on the midterm.",
    },
    {
      by: 2,
      rating: 4,
      tags: ["patient"],
      helpful: 18,
      body: "My son argues with every adult in the building and did not argue here. He asked for a second lesson a week, which I did not see coming.",
    },
    {
      by: 3,
      rating: 5,
      tags: ["explains clearly", "exam-focused"],
      helpful: 22,
      body: "Word problems were where I lost every point. We write out what the question asks before touching a number, and I picked up eleven marks on the retake.",
    },
    {
      by: 4,
      rating: 5,
      tags: ["on time"],
      helpful: 14,
      body: "Never once late, and the notes land in my inbox the same evening. My son's teacher asked what had changed in November.",
    },
  ],
  science: [
    {
      by: 7,
      rating: 5,
      tags: ["patient", "explains clearly"],
      helpful: 29,
      body: "The problem sets were where it fell apart every week. Two lessons on the same three steps, and her lab grade went up a letter.",
    },
    {
      by: 6,
      rating: 5,
      tags: ["exam-focused", "on time"],
      helpful: 33,
      body: "I walked into the AP with four full free-response sets behind me and finished with twenty minutes to spare. A 5 in May after a 3 on the mock.",
    },
    {
      by: 2,
      rating: 4,
      tags: ["patient"],
      helpful: 16,
      body: "My daughter needs a question asked three ways before it lands. Nobody rushed her, and the lessons still ended on the hour.",
    },
    {
      by: 1,
      rating: 5,
      tags: ["explains clearly", "exam-focused"],
      helpful: 21,
      body: "Homework at eleven at night was going nowhere. Two shorter lessons a week got the problem sets done before dinner, and he stopped skipping the write-ups.",
    },
    {
      by: 4,
      rating: 5,
      tags: ["on time"],
      helpful: 12,
      body: "The whole unit was memorised and not understood. Drawing the process before naming any of it is what made it stick, and the test came back an 89.",
    },
  ],
  writing: [
    {
      by: 5,
      rating: 5,
      tags: ["patient", "explains clearly"],
      helpful: 28,
      body: "My daughter writes fast and edits nothing. She reads a paragraph out loud now before she keeps it, and her grade moved from a C+ to a B+.",
    },
    {
      by: 3,
      rating: 5,
      tags: ["exam-focused", "on time"],
      helpful: 24,
      body: "The timed essay was the part I kept failing. We built one outline I could write in four minutes, and the exam essay came back a 22 out of 24.",
    },
    {
      by: 6,
      rating: 4,
      tags: ["patient"],
      helpful: 13,
      body: "My son will not be told he is wrong by anyone under forty. He takes the notes here, and the college essay was finished a week early.",
    },
    {
      by: 7,
      rating: 5,
      tags: ["explains clearly", "exam-focused"],
      helpful: 19,
      body: "Every paragraph used to open with the same three words. Two lessons on openings alone, and her teacher wrote much stronger voice on the next one.",
    },
    {
      by: 0,
      rating: 5,
      tags: ["on time"],
      helpful: 15,
      body: "Two of the three schools asked about her essay at interview. We started it in July, which is the part I would tell any other parent.",
    },
  ],
  reading: [
    {
      by: 4,
      rating: 5,
      tags: ["patient", "explains clearly"],
      helpful: 27,
      body: "Reading out loud was the part she dreaded. Four months of Tuesday lessons later she gets through a page without stopping and asks for the next book.",
    },
    {
      by: 0,
      rating: 5,
      tags: ["exam-focused", "on time"],
      helpful: 20,
      body: "He was a full grade behind on the fall benchmark and tested back on level in March. The note after each lesson said exactly what to practise that week.",
    },
    {
      by: 2,
      rating: 4,
      tags: ["patient"],
      helpful: 12,
      body: "My daughter shuts the book the moment she misses a word. Nobody made a thing of it here, and she has stopped hiding the ones she cannot read.",
    },
    {
      by: 5,
      rating: 5,
      tags: ["explains clearly", "exam-focused"],
      helpful: 18,
      body: "The words were never the wall, the questions after them were. Two months of finding the answer inside the paragraph and she moved two levels.",
    },
    {
      by: 1,
      rating: 5,
      tags: ["on time"],
      helpful: 11,
      body: "Every lesson starts on the minute, ends with a book, and he reads it. That last part is what I could not get on my own.",
    },
  ],
  language: [
    {
      by: 3,
      rating: 5,
      tags: ["patient", "explains clearly"],
      helpful: 23,
      body: "I could read it and could not say a word of it. We spent the first month on speaking alone, and I ordered dinner in it in June.",
    },
    {
      by: 7,
      rating: 5,
      tags: ["exam-focused", "on time"],
      helpful: 26,
      body: "I needed the credit for a transfer and had eight weeks to get it. We drilled the twelve tenses the exam asks for, and I passed at 84.",
    },
    {
      by: 5,
      rating: 4,
      tags: ["patient"],
      helpful: 14,
      body: "My son is fifteen and will not repeat a word in front of his class. He repeats them here, and his oral grade went up two bands.",
    },
    {
      by: 6,
      rating: 5,
      tags: ["explains clearly", "exam-focused"],
      helpful: 17,
      body: "Verb tables never stuck until they were tied to sentences I would actually say. A 92 on the oral, up from a 71 in October.",
    },
    {
      by: 2,
      rating: 5,
      tags: ["on time"],
      helpful: 10,
      body: "Thirty minutes twice a week for a year, and not one of them was moved. My daughter talks to her grandmother now without me in the room.",
    },
  ],
  test: [
    {
      by: 6,
      rating: 5,
      tags: ["patient", "explains clearly"],
      helpful: 44,
      body: "The score sat still through two attempts on my own. Working the four question types I kept missing, over and over, moved it a full band on the third try.",
    },
    {
      by: 0,
      rating: 5,
      tags: ["exam-focused", "on time"],
      helpful: 35,
      body: "Four practice papers, each one scored and walked through inside the same week. My daughter came out of the last one in the top 10%.",
    },
    {
      by: 2,
      rating: 4,
      tags: ["patient"],
      helpful: 19,
      body: "My son shuts down the moment he is timed. Starting untimed and adding the clock back one section at a time is what got him through a full paper.",
    },
    {
      by: 7,
      rating: 5,
      tags: ["explains clearly", "exam-focused"],
      helpful: 27,
      body: "We graded my own answers against the rubric until I could see where the points sit. I lost eight marks to notation in February and none in May.",
    },
    {
      by: 5,
      rating: 5,
      tags: ["on time"],
      helpful: 15,
      body: "Six weeks of Saturday mornings and not one of them moved. Her practice score rose in five of the six.",
    },
  ],
};

/** Weeks ago by position rather than by entry, so every profile reads newest
 *  first however the pool has been rotated under it. */
const ages = [1, 2, 4, 7, 9];

/** A small stable number off the slug. Two algebra tutors draw the same five
 *  bodies otherwise, in the same order, which reads as one review set with two
 *  names on it. */
const rotation = (slug: string) =>
  [...slug].reduce((n, c) => n + c.charCodeAt(0), 0);

/** The reviews shown on one tutor's profile. */
export function reviewsFor(tutor: Tutor): Review[] {
  const topic = topicOf[tutor.subjects[0]] ?? "math";
  const set = pool[topic];
  const start = rotation(tutor.slug) % set.length;

  // Only the subjects that belong to the pool being read. A physics tutor who
  // also teaches calculus draws science bodies, and stamping one of them
  // "Calculus" would print a review about a lab grade under a maths heading.
  const named = tutor.subjects.filter((s) => topicOf[s] === topic);

  return set.map((_, i) => {
    const r = set[(start + i) % set.length];
    const slug = named[i % named.length] ?? tutor.subjects[0];
    return {
      id: `${tutor.slug}-${i + 1}`,
      ...reviewers[r.by],
      subject: subjectBySlug(slug)?.name ?? slug,
      tutor: tutor.name,
      // A four-star card under a 5.0 average is the histogram below it saying
      // nobody has ever left four. The average is the figure the card has to
      // agree with, so it wins.
      rating: tutor.rating >= 4.95 ? 5 : r.rating,
      weeksAgo: ages[i],
      tags: r.tags,
      helpful: r.helpful,
      verifiedStudent: true,
      body: r.body,
    };
  });
}

/** One tutor's five-star breakdown, solved rather than written: the buckets sum
 *  to the review count on their card and their weighted average is the rating
 *  printed above them. Both are checked by the same arithmetic that produced
 *  them, which is what stops a profile arguing with itself the way the
 *  marketplace histogram did before it was pinned. */
export function histogramFor(rating: number, count: number) {
  // The low three scale with the distance from a clean five, so a 5.0 tutor
  // gets none of them and a 4.5 gets a visible tail.
  const gap = 5 - rating;
  const c1 = Math.round(count * gap * 0.02);
  const c2 = Math.round(count * gap * 0.03);
  const c3 = Math.round(count * gap * 0.08);

  // What is left has to carry the remaining points across four and five, and
  // there is exactly one split that does: c5 = points - 4 × rest.
  const rest = count - c1 - c2 - c3;
  const points = Math.round(rating * count) - 3 * c3 - 2 * c2 - c1;
  const c5 = Math.min(Math.max(points - 4 * rest, 0), rest);
  const c4 = rest - c5;

  return [
    { stars: 5, count: c5 },
    { stars: 4, count: c4 },
    { stars: 3, count: c3 },
    { stars: 2, count: c2 },
    { stars: 1, count: c1 },
  ];
}
