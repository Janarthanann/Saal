// The shape of every list on the site. There is no backend and no database:
// each array below lives in a .ts file beside this one and is imported
// directly by the component that reads it.

export type Level =
  "Elementary" | "Middle" | "High" | "AP & Honors" | "College" | "Adult";

export type Mode = "online" | "in-person" | "both";

export type Faculty = "Math" | "Science" | "English & languages" | "Test prep";

export type Subject = {
  slug: string;
  name: string;
  faculty: Faculty;
  tutors: number;
  fromRate: number;
  levels: Level[];
  /** Used on the subject tile and as the lede on /subjects/[slug]. */
  blurb: string;
};

/** The four test-prep subjects carry facts a weekly lesson has no field for:
 *  a score scale, a season and a date. Kept beside `Subject` rather than on it,
 *  because twelve of the sixteen would hold four empty strings. */
export type TestPrep = {
  /** The `Subject` slug this describes. */
  slug: string;
  /** What the score is out of, written the way a US parent reads it. */
  scale: string;
  /** When in the school year it is sat. */
  taken: string;
  /** The next national sitting, as the site prints it. */
  nextDate: string;
};

export type Credential = {
  label: string;
  /** What the check actually proved, in the tutor's own file. */
  proof: string;
};

export type Tutor = {
  slug: string;
  name: string;
  /** Lummi CDN hash. Hotlinked, never downloaded — the host is allowed in
   *  `next.config.ts` under `images.remotePatterns`. */
  face: string;
  /** The still the intro film opens on, and a room rather than a face — the
   *  desk, the lab bench, the shelf of books this tutor works against.
   *
   *  Either CDN's id, told apart by their prefixes: an Unsplash photo id reads
   *  `photo-…`, a Lummi content hash reads `Qm…`. `VideoIntro` dispatches on
   *  that, so the roll can hold frames from both without a second field saying
   *  which is which.
   *
   *  A second portrait was the obvious answer and is the one thing that cannot
   *  be had: `face` is a generated likeness of somebody who does not exist, so
   *  no second frame of them exists either, and any real photograph put beside
   *  it is a different human sitting an inch under their own avatar. The scene
   *  sidesteps that — the card carries where, the circle carries who.
   *
   *  Optional. Where it is missing the poster falls back to `face`, which is
   *  the portrait printed twice, and that is what this field exists to end. */
  film?: string;
  headline: string;
  city: string;
  metro: string;
  mode: Mode;
  rate: number;
  rating: number;
  reviews: number;
  lessons: number;
  /** Hours until a first reply, as the studied sites quote it. */
  replyHours: number;
  subjects: string[];
  levels: Level[];
  languages: string[];
  verified: boolean;
  firstFree: boolean;
  /** Day-parts with open slots this week: morning · afternoon · evening. */
  availability: ("morning" | "afternoon" | "evening")[];
  nextSlot: string;
  about: string;
  credentials: Credential[];
};

export type Metro = {
  slug: string;
  name: string;
  state: string;
  inPerson: number;
  topSubjects: string[];
  /** One real ZIP inside the metro. Placeholders only — a booking form asking
   *  a Chicago parent for their address under an Austin ZIP is the page not
   *  knowing which city it is in. */
  zip: string;
  /** Percent coordinates on the static map, from its top-left corner. */
  x: number;
  y: number;
};

export type ReviewTag =
  "patient" | "explains clearly" | "on time" | "exam-focused";

export type Review = {
  id: string;
  author: string;
  face: string;
  subject: string;
  tutor: string;
  rating: number;
  /** Weeks ago, rendered as a relative timestamp. */
  weeksAgo: number;
  tags: ReviewTag[];
  helpful: number;
  verifiedStudent: boolean;
  body: string;
};

export type RateBand = {
  level: string;
  low: number;
  high: number;
  median: number;
  note: string;
};

export type FaqGroup = "Safety" | "Money" | "Scheduling" | "Lessons";

export type Faq = {
  group: FaqGroup;
  q: string;
  a: string;
};

/** What a guide is filed under. A closed union rather than a free string, for
 *  the reason `FaqGroup` is one: the chip rail on `/blog` is built out of this
 *  field, so a typo would not be a typo — it would be an eighth chip holding
 *  one post. */
export type PostCategory =
  | "Getting started"
  | "Test prep"
  | "Math"
  | "Science"
  | "Reading & writing"
  | "Safety"
  | "Paying for it";

/** Which frame off the blog roll a guide is drawn with.
 *
 *  A key rather than a path, and a closed union for the same reason
 *  `PostCategory` is one: six photographs serve sixteen posts, and a path typed
 *  into a row is a path that can be typed wrong once and go unnoticed until a
 *  card renders a hole. `postCovers` in `lib/data/posts.ts` is keyed by this,
 *  so an image with no entry does not compile. */
export type PostCover =
  | "bookshelves"
  | "grey-desk"
  | "wire-grid"
  | "plant-shelf"
  | "pinboard-desk"
  | "book-spines";

export type Post = {
  slug: string;
  title: string;
  category: PostCategory;
  /** The cover, drawn by the front block on `/blog` and nowhere else — see
   *  `postCovers`. Required rather than optional: the block draws the six
   *  newest, and *newest* is a thing a buyer changes by publishing. */
  cover: PostCover;
  /** Reading time. Written rather than counted, because the body of a post in
   *  this template is one paragraph of stand-in prose and a count off that
   *  would say two minutes for every row. */
  minutes: number;
  /** ISO. The array is not kept in date order — `postsByDate` sorts it, so a
   *  buyer can paste a new post anywhere in the file. */
  date: string;
  /** A `Tutor.slug`, and the whole of what a byline holds here.
   *
   *  The face, the city, the rate and the badge are read off the roster rather
   *  than copied onto the post: an author row that carried its own portrait is
   *  a second population of people, and the one thing this site has spent
   *  thirteen routes establishing is that a face on it means somebody who
   *  cleared five checks. */
  author: string;
  excerpt: string;
};

/** Everything `/subjects/[slug]` says that is not a number. Written per subject
 *  rather than pooled by faculty: the reason a visitor is on one of these pages
 *  is that "Math" was not what they searched for, so a body that would be true
 *  of five subjects is a body that sells none of them.
 *
 *  Nothing countable lives here. Tutor counts, rates and levels are read off the
 *  `Subject` row, so a page cannot quote a figure the index disagrees with. */
export type SubjectPage = {
  /** The `Subject` slug this describes. */
  slug: string;
  /** Under the h1, and longer than the card blurb: what usually goes wrong. */
  lede: string;
  /** What a term of this subject gets through. `tell` is the line that lets a
   *  parent recognise their own child in the row without opening it. */
  topics: { title: string; note: string; tell: string }[];
  /** One line per rate band the subject is taught at, keyed by `RateBand.level`.
   *  Which bands those are is derived from `Subject.levels` — see `bandsFor` —
   *  so a note with no band to sit on is simply never read. */
  atBand: Record<string, string>;
  /** The free half hour, in this subject's own terms rather than the site's. */
  firstLesson: { title: string; note: string }[];
  /** Asked about this subject, not about the marketplace. Three per subject. */
  faqs: { q: string; a: string }[];
};
