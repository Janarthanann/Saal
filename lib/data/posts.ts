import { tutorBySlug } from "./tutors";
import type { Post, PostCategory, PostCover, Tutor } from "./types";

// The resources index. Sixteen guides, and the thing that makes them worth a
// route on a marketplace rather than a content plugin: **every one of them is
// written by somebody on the roster.** `author` is a `Tutor.slug`, so a byline
// here is a person a reader can open, price and book — which is the only reason
// a tutoring site should be publishing at all.
//
// The photography is split, and the split is the point. The **front block** is
// drawn on a roll of six Unsplash interiors bought for it — see `postCovers`
// below. Everything under it is drawn on the author's face, which is the one
// picture this product has twenty-four of and the only one that means anything
// here: a portrait on this site is somebody who cleared five checks. Sixteen
// cards cannot each have a cover — that is sixteen photographs judged as one
// roll — and six can.
//
// Nothing countable is written here. Dates and reading times are the post's
// own; everything else about the person under the title is read off
// `lib/data/tutors.ts`.
export const posts: Post[] = [
  {
    slug: "the-college-essay-draft-nobody-wants-to-write",
    title: "The college essay draft nobody wants to write first",
    category: "Reading & writing",
    cover: "pinboard-desk",
    minutes: 9,
    date: "2026-08-26",
    author: "nadine-brooks",
    excerpt:
      "The one that is only true, with no shape to it. Everything an admissions reader remembers gets cut out of that draft rather than added to a tidier one.",
  },
  {
    slug: "sat-or-act-pick-with-a-timer",
    title: "SAT or ACT: pick with a timer, not a preference",
    category: "Test prep",
    cover: "grey-desk",
    minutes: 8,
    date: "2026-08-19",
    author: "theo-alvarez",
    excerpt:
      "Both are accepted everywhere, so the choice is mechanical rather than strategic. Sit one section of each under time and the gap tells you inside an afternoon.",
  },
  {
    slug: "the-calculus-gap-is-a-pre-calculus-gap",
    title: "The calculus gap is a pre-calculus gap",
    category: "Math",
    cover: "wire-grid",
    minutes: 8,
    date: "2026-08-02",
    author: "wesley-chang",
    excerpt:
      "Almost nobody fails calculus on limits. They fail on trig identities and log rules a year old, and a term of going back costs less than a retake.",
  },
  {
    slug: "stoichiometry-breaks-at-three-steps",
    title: "Stoichiometry breaks at the same three steps, every year",
    category: "Science",
    cover: "plant-shelf",
    minutes: 7,
    date: "2026-07-28",
    author: "nora-haddad",
    excerpt:
      "Mole ratios, the limiting reagent, and the unit that gets dropped on the way through. Fix the arithmetic and the chemistry stops looking like the hard part.",
  },
  {
    slug: "what-a-first-tutoring-session-should-cover",
    title: "What a first tutoring session should cover",
    category: "Getting started",
    cover: "bookshelves",
    minutes: 6,
    date: "2026-07-14",
    author: "ellen-mercer",
    excerpt:
      "Thirty minutes is enough to find out whether a tutor can teach your child. Here is what to watch for, and the two questions worth asking out loud.",
  },
  {
    slug: "what-an-hour-should-cost",
    title: "What an hour should cost, and why the range is so wide",
    category: "Paying for it",
    cover: "book-spines",
    minutes: 8,
    date: "2026-07-02",
    author: "nathan-zhou",
    excerpt:
      "A rate tracks the level being taught far more than it tracks the tutor. A college-calculus hour and a middle-school algebra hour are not the same product.",
  },
  {
    slug: "reading-the-sat-score-report",
    title: "Reading the SAT score report your school will not explain",
    category: "Test prep",
    cover: "grey-desk",
    minutes: 9,
    date: "2026-06-28",
    author: "theo-alvarez",
    excerpt:
      "Section scores hide the thing that matters: which question types cost you time. The subscores are where a study plan actually starts.",
  },
  {
    slug: "when-to-start-algebra-tutoring",
    title: "When to start algebra tutoring, and when to wait",
    category: "Math",
    cover: "wire-grid",
    minutes: 5,
    date: "2026-06-09",
    author: "marisol-reyes",
    excerpt:
      "One bad test is not a signal. Three chapters of falling behind is. The difference shows up in the homework, not in the grade book.",
  },
  {
    slug: "online-or-in-person",
    title: "Online or in person: what the difference is worth",
    category: "Getting started",
    cover: "pinboard-desk",
    minutes: 7,
    date: "2026-05-22",
    author: "nathan-zhou",
    excerpt:
      "Grade outcomes land within a point of each other. Attention does not. Which one a student needs depends on age far more than on subject.",
  },
  {
    slug: "what-a-background-check-does-not-cover",
    title: "What a background check does not cover",
    category: "Safety",
    cover: "book-spines",
    minutes: 6,
    date: "2026-05-06",
    author: "june-hollis",
    excerpt:
      "It reads a record, not a person. Here is what the other four checks are for, and which of the five a parent should actually be asking about.",
  },
  {
    slug: "why-geometry-proofs-break-students",
    title: "Why proofs break students who are fine at algebra",
    category: "Math",
    cover: "plant-shelf",
    minutes: 6,
    date: "2026-04-30",
    author: "marisol-reyes",
    excerpt:
      "Algebra rewards a procedure; a proof asks for an argument. The students who stall are usually the ones nobody has made write one down before.",
  },
  {
    slug: "comprehension-is-not-a-speed-problem",
    title: "Comprehension is not a reading speed problem",
    category: "Reading & writing",
    cover: "bookshelves",
    minutes: 5,
    date: "2026-04-08",
    author: "nadine-brooks",
    excerpt:
      "Slow readers score the same as quick ones on every study worth reading. What separates them is whether they can say what a paragraph just did.",
  },
  {
    slug: "how-many-lessons-a-week",
    title: "How many lessons a week is actually too many",
    category: "Getting started",
    cover: "pinboard-desk",
    minutes: 5,
    date: "2026-03-05",
    author: "ellen-mercer",
    excerpt:
      "Three is where progress stops tracking effort. The ceiling is not the tutor's diary — it is how much a student can still get through on their own.",
  },
  {
    slug: "the-last-six-weeks-before-a-test",
    title: "What the last six weeks before a test are for",
    category: "Test prep",
    cover: "grey-desk",
    minutes: 7,
    date: "2026-02-11",
    author: "theo-alvarez",
    excerpt:
      "Not new material. Six weeks buys timing, the three question types still being lost, and one full sitting on a Saturday morning with a clock running.",
  },
  {
    slug: "what-an-ap-lab-report-is-graded-on",
    title: "What an AP science lab report is actually graded on",
    category: "Science",
    cover: "plant-shelf",
    minutes: 6,
    date: "2026-01-22",
    author: "nora-haddad",
    excerpt:
      "Not the result. Error analysis and the reasoning between the numbers carry the marks, and both get written after the lab is already over.",
  },
  {
    slug: "where-a-first-in-person-lesson-should-happen",
    title: "Where a first in-person lesson should happen",
    category: "Safety",
    cover: "book-spines",
    minutes: 4,
    date: "2025-12-03",
    author: "june-hollis",
    excerpt:
      "A library, a kitchen table with somebody else in the house, a café with a queue. The rule is not about trust — it is about who else can see the room.",
  },
];

/** The blog roll: six frames, and the alt text lives with the file rather than
 *  with the row that uses it.
 *
 *  Keyed rather than written into each post as a path, because six of these
 *  serve sixteen guides — a path per row is six copies of one string and six
 *  chances to describe the same photograph differently to a screen reader.
 *
 *  All six are Unsplash, downloaded into `public/photos/` rather than
 *  hotlinked: the licence allows redistribution, which is the whole reason
 *  scene photography ships here and every Lummi portrait does not. */
export const postCovers: Record<PostCover, { src: string; alt: string }> = {
  bookshelves: {
    src: "/photos/bookshelves.jpg",
    alt: "Two full bookshelves, paperbacks upright and stacked flat, with plants, jars and a camera set between them",
  },
  "grey-desk": {
    src: "/photos/grey-desk.jpg",
    alt: "A grey trestle desk carrying an open laptop, over-ear headphones, a small camera and two books",
  },
  "wire-grid": {
    src: "/photos/wire-grid.jpg",
    alt: "A white shelf against a white wall holding a wire grid panel, a large wooden letter A, small copper frames and a grey jug",
  },
  "plant-shelf": {
    src: "/photos/plant-shelf.jpg",
    alt: "A white shelf of trailing houseplants in stone and ceramic pots, a book resting on its side behind them",
  },
  "pinboard-desk": {
    src: "/photos/pinboard-desk.jpg",
    alt: "A wooden desk with a computer and a monstera in a terracotta pot, framed prints and postcards pinned to the wall above it",
  },
  "book-spines": {
    src: "/photos/book-spines.jpg",
    alt: "The edge of a white shelf holding a row of paperbacks, a yellow storage box and a pot of pens",
  },
};

/** Newest first, which is the order every list on `/blog` reads.
 *
 *  Sorted rather than relied on: the array above is written in date order today
 *  and will not be after a buyer adds one, and a "latest" rail that is only
 *  latest by luck is the kind of thing nobody notices until it is wrong. */
export const postsByDate: Post[] = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

/** The one drawn large, and it is the newest rather than a flagged row.
 *
 *  A `featured: true` field is a field a buyer has to remember to move, and a
 *  resources index with two of them — or none — is a page that breaks on the
 *  first edit somebody makes to it. */
export const featuredPost: Post = postsByDate[0];

/** What the top of `/blog` draws: the featured one and the five beside it. */
export const frontPosts: Post[] = postsByDate.slice(0, 6);

/** What the shelf lists when no chip is picked — everything the section above
 *  it has not already drawn.
 *
 *  Two sections reading one array is how a page ends up printing the same post
 *  twice, seven hundred pixels apart, with the second copy looking like a bug.
 *  Sliced from the same sorted list rather than filtered by slug, so the two
 *  halves cannot overlap and cannot leave a gap between them either.
 *
 *  A *filtered* shelf is the whole category, front six included: a reader who
 *  has pressed **Math** is looking for a subject rather than for news, and a
 *  filter that quietly withheld the newest match would be the broken one. */
export const shelfPosts: Post[] = postsByDate.slice(frontPosts.length);

/** The categories actually in use, biggest pile first.
 *
 *  Derived and sorted, the shape `helpGroups` uses: a rail whose first chip
 *  holds one post and whose last holds three has been ordered by something the
 *  reader cannot see. Ties keep first-appearance order, which a stable sort
 *  gives for nothing. */
export const postCategories: PostCategory[] = [
  ...new Set(postsByDate.map((p) => p.category)),
].sort(
  (a, b) =>
    posts.filter((p) => p.category === b).length -
    posts.filter((p) => p.category === a).length,
);

/** Every tutor with a byline, most guides first.
 *
 *  A `Tutor` rather than a slug, because everything the author row draws — the
 *  face, the city, the rate, the badge — is the roster's, and resolving it at
 *  every call site is how one of those call sites ends up with a hard-coded
 *  name. Anything that fails to resolve is dropped rather than rendered as a
 *  hole: a byline pointing at a tutor a buyer deleted is a bug in their data,
 *  and this page's job is to not crash on it. */
export const postAuthors: { tutor: Tutor; guides: number }[] = [
  ...new Set(posts.map((p) => p.author)),
]
  .map((slug) => ({
    tutor: tutorBySlug(slug),
    guides: posts.filter((p) => p.author === slug).length,
  }))
  .filter((a): a is { tutor: Tutor; guides: number } => Boolean(a.tutor))
  .sort((a, b) => b.guides - a.guides);

/** Three more to read after one, same category first.
 *
 *  Category then date, and the fallback matters as much as the rule: a guide in
 *  a category holding only one post would otherwise close on an empty row, and
 *  *Paying for it* holds exactly one. So the same-category matches go first and
 *  the newest of everything else fills the rest — the list is always the length
 *  it says it is. */
export const relatedPosts = (post: Post, count = 3): Post[] => {
  const rest = postsByDate.filter((p) => p.slug !== post.slug);
  return [
    ...rest.filter((p) => p.category === post.category),
    ...rest.filter((p) => p.category !== post.category),
  ].slice(0, count);
};

/** The byline as a `Tutor`, or nothing. Used wherever a single post is drawn. */
export const authorOf = (post: Post) => tutorBySlug(post.author);

/** Six frames against sixteen guides, and the one arrangement that has to hold:
 *  the posts the front block draws are on screen together, so no two of them
 *  may share a cover. Everything below repeats freely — the shelf draws no
 *  covers at all, so a twin is never beside its twin.
 *
 *  Checked at module load in development, because the order this depends on is
 *  a *date* sort: publishing one post reshuffles which six are on screen, and
 *  the failure it causes is two identical photographs side by side, which is
 *  the kind of thing that ships. Not thrown in production — a repeated
 *  photograph is a blemish, not a reason to take the site down. */
if (process.env.NODE_ENV === "development") {
  // Two windows, not one. The front block draws six, and the shelf — when a
  // version of it draws covers — opens on its own first six. Six frames is
  // exactly enough for either window and not enough for both plus the ten
  // below; what has to hold is that no *screenful* repeats.
  for (const [what, window] of [
    ["newest", frontPosts],
    ["shelf", shelfPosts.slice(0, 6)],
  ] as const) {
    const seen = window.map((p) => p.cover);
    if (new Set(seen).size !== seen.length) {
      throw new Error(
        `lib/data/posts.ts: the first ${seen.length} ${what} guides must hold ${seen.length} different covers — got ${seen.join(", ")}`,
      );
    }
  }
}

/** The date as `/blog` prints it — one function, so the featured tile, the
 *  compact rows and the card grid cannot disagree about a format. */
export const postDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
