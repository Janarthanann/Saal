// The company, as against the marketplace. Everything a route needs in order to
// say who runs Saal, when the product's four load-bearing decisions were taken,
// and what each one costs the business rather than what it gives a reader.
//
// It is the last data file to arrive and the only one whose subject is not a
// tutor, a subject, a lesson or a price — which is exactly why two figures that
// had been living in a component's copy had to move into it on the way.

import { say } from "./lessons";
import { rosterSize } from "./tutors";

/** What the site calls itself, and where it lives. The two values a crawler
 *  reads that are not written by a page: `siteName` goes into every `og:site_name`
 *  and the end of every `<title>`, and `siteUrl` is what turns a canonical, a
 *  sitemap entry and an `og:url` from a path into an address.
 *
 *  **A buyer changes `siteUrl` first, and nothing else works until they do.**
 *  It is `.example.com` on purpose rather than a plausible-looking domain:
 *  `example.com` is reserved by the IANA and can never be registered, so a
 *  template that ships with this in it cannot be pointing a canonical or a
 *  sitemap at somebody else's live site — which is what a placeholder that
 *  looks real does the day the buyer forgets to change it.
 *
 *  Not an environment variable, though this is the one value in the product
 *  that would be one in a live app. The architecture line this template is
 *  built on says no environment keys, and a buyer who opens `lib/data` to
 *  replace the tutors finds this in the same folder. */
export const siteName = "Saal";
export const siteUrl = "https://saal.example.com";

/** The year the first lesson was booked. Two sections print it and one derives
 *  a span from it, so it is not typed three times. */
export const founded = 2019;

/** Everybody who works at Saal. The number is small on purpose and the head
 *  leads with it: a marketplace's staff is not its supply, and a reader who has
 *  just come off a page about 2,180 tutors needs telling. */
export const staff = 19;

/** Where a reader is, so the page can say how long ago something was without a
 *  second date written into copy. A live product reads the clock; a template
 *  cannot, because a page that says *seven years* today says *eight* next
 *  January and nothing in the file changes to explain it. */
export const thisYear = 2026;

/** How long the *support desk's* first reply takes, at the median, inside
 *  office hours. Named for the desk rather than called `replyHours`, because
 *  `Tutor.replyHours` already means how fast a tutor answers a family — two
 *  clocks, two populations, and a bare `replyHours` in a component's imports
 *  would not say which one had arrived. It was a string — *usually inside two hours*, written into the
 *  contact panel of `faq-paper-tray.tsx`, which four routes mount — and it moved
 *  here the moment a second page had to print it a second way. Same shape as
 *  `rosterSize` and the three results figures above: a figure a second page
 *  wants is a figure that was never data. */
export const supportReplyHours = 2;

/** The one desk that does not wait for the office to open. Written into
 *  `report-path.tsx` twice and into `team` once before this existed — three
 *  strings for one promise, which is the duplicate a grep never finds because
 *  two of them spelled the number as a word. */
export const safetyReplyHours = 4;

/** What the safety desk's own promise closes on: an outcome in writing. Days,
 *  and working ones, which is the distinction the sentence has to keep. */
export const outcomeDays = 5;

// ---------------------------------------------------------------------------
// The four decisions
// ---------------------------------------------------------------------------

/** One product decision, dated, and priced from the business's side.
 *
 *  `costs` is the field that makes this array worth having. Three of the four
 *  decisions are claims other routes already make — no packages, five checks,
 *  no fee on the family's price — and a page restating them is a page repeating
 *  itself. The same decision with its price beside it is a page saying
 *  something new, which is the shape `/trust-and-safety` used on
 *  `acceptanceRate` and `/become-a-tutor` used on `saalTake`. */
export type Decision = {
  id: string;
  year: number;
  /** The decision, in the company's own voice, as a sentence that could be
   *  minuted. Short: it is set at display size on the open node. */
  title: string;
  /** What it means for the person reading. One line. */
  forYou: string;
  /** What it costs us, and it has to be a real cost rather than a humblebrag —
   *  a figure the business would rather not print. */
  costs: string;
  /** The route that shows the decision working, so the section is four doors
   *  as well as four claims. */
  href: string;
  /** The label on that door. */
  link: string;
};

export const decisions: Decision[] = [
  {
    id: "no-packages",
    year: 2019,
    title: "Nothing is sold in a package.",
    forYou:
      "You buy one lesson at a time and stop after any of them. No term to see out, no balance to use up.",
    costs:
      "An agency's whole up-front invoice. We are paid fifty minutes at a time, by people free to stop.",
    href: "/pricing",
    link: "What a lesson costs",
  },
  {
    id: "five-checks",
    year: 2020,
    title: "Five checks, run in order, before a profile is live.",
    forYou:
      "Every tutor you can see cleared all five. The badge on a card opens the list rather than standing in for it.",
    costs:
      "Eighty-nine of every hundred who apply. Most would have taught well somewhere with three checks.",
    href: "/trust-and-safety",
    link: "How each check is run",
  },
  {
    id: "in-person",
    year: 2022,
    title: "Lessons happen at the student's own table.",
    forYou:
      "A tutor who drives to you, on the same badge and the same cancellation terms as an online lesson.",
    costs:
      "Growth one metro at a time. An online-only rival opens in fifty states at once; we have twelve.",
    href: "/near-you",
    link: "Where tutors travel",
  },
  {
    id: "published-cut",
    year: 2024,
    title: "Our cut is published, and it comes off our side.",
    forYou:
      "The rate on the profile is the rate you pay. Nothing is added at the checkout and nothing is added to it later.",
    costs:
      "A margin any competitor can read, and no room to widen it quietly once it is published.",
    href: "/pricing",
    link: "Where the money goes",
  },
];

// ---------------------------------------------------------------------------
// Results, and what they are measured against
// ---------------------------------------------------------------------------

/** One published result: the figure, the students it came from, and the same
 *  measure taken on students who did not tutor.
 *
 *  These three were string literals inside `components/home/results-columns.tsx`
 *  — `ghost: "1.4"`, `figure: "+120 points"`, the sample sizes written into the
 *  captions — which was fine for exactly as long as one page drew them. `/about`
 *  is the second, and the house rule it would have broken is the oldest one
 *  here: a figure written in copy and the same figure derived from data will
 *  drift. So the home page reads this array now, and this file is where a buyer
 *  edits a claim once.
 *
 *  `against` is the addition rather than the move. A result with nothing
 *  standing beside it is not a result, and the home page has one line of room
 *  to say so where `/about` has a section. */
export type Result = {
  id: string;
  /** The numeral drawn oversized, composed below from `value` rather than typed
   *  beside it — 1.4 written twice is 1.4 waiting to be edited once. */
  ghost: string;
  /** The figure as it is quoted, unit included. Prose, so it stays written. */
  figure: string;
  /** How the bare number is set: how many places, and what rides after it. The
   *  three results are a decimal, a whole number and a percentage, and the one
   *  section that draws them side by side has to write all three. */
  decimals: number;
  suffix: string;
  /** The sentence under it, ending in the students it came from. Composed
   *  below rather than typed, because the count in it is `students`. */
  caption: string;
  /** The measurement, as a number, for the one section that draws it. */
  value: number;
  /** The same measurement on students who did not tutor. */
  against: number;
  /** How the two are labelled where they are drawn side by side. */
  unit: string;
  students: number;
};

/** How long a result is measured over, in weeks. Three components print it, two
 *  of them in words. */
export const resultWeeks = 12;

// A caption carries the sample size and `students` holds it, which is the drift
// this file was opened to end, one scope in: a sentence reading `3,180` beside a
// `students: 3180` is the same fault as a review count in copy above a histogram
// that sums to something else, and it survives exactly until somebody edits one
// of the two. So the sentence takes the count as an argument and the count is
// written once.
type RawResult = Omit<Result, "caption" | "ghost"> & {
  line: (students: string) => string;
};

const raw: RawResult[] = [
  {
    id: "levels",
    decimals: 1,
    suffix: "",
    figure: "1.4 levels",
    line: (n) =>
      `Grade levels moved in ${say(resultWeeks)} weeks, from ${n} students at one lesson a week.`,
    value: 1.4,
    against: 0.5,
    unit: `grade levels in ${say(resultWeeks)} weeks`,
    students: 3180,
  },
  {
    id: "sat",
    decimals: 0,
    suffix: "",
    figure: "+120 points",
    line: (n) =>
      `SAT points, from ${n} students who sat the official test before and after.`,
    value: 120,
    against: 40,
    unit: "SAT points between two official sittings",
    students: 1024,
  },
  {
    id: "grades",
    decimals: 0,
    suffix: "%",
    figure: "78%",
    line: (n) =>
      `Course grades up a whole letter in one term, from ${n} students, graded by their school.`,
    value: 78,
    against: 31,
    unit: "of students up a whole letter grade",
    students: 4610,
  },
];

export const results: Result[] = raw.map(({ line, ...r }) => ({
  ...r,
  ghost: r.value.toFixed(r.decimals),
  caption: line(r.students.toLocaleString("en-US")),
}));

/** One of these numbers, written the way its own row writes them. The three
 *  results are on three scales and a section drawing them against each other
 *  needs a single function for it, or the bar labels and the oversized figure
 *  end up formatted by two different rules. */
export const showResult = (n: number, r: Result) =>
  `${n.toFixed(r.decimals)}${r.suffix}`;

/** What the measurement throws away, written as the exclusions rather than as a
 *  method.
 *
 *  A method paragraph is read by nobody and a list of what a number *does not*
 *  count is read by the one reader this page is for — the parent who has
 *  already been shown a results claim by two other marketplaces this week. */
export const exclusions = [
  "A student who took fewer than eight of the twelve lessons is dropped, however well or badly they did.",
  "The free half hour is not a lesson. Nobody enters the measurement until they have paid.",
  "Nobody is counted twice. A student who tutors two subjects appears once, under the first.",
];

/** The comparison group, named in one line because a bar with no definition
 *  under it is a bar somebody is entitled to disbelieve.
 *
 *  It used to carry the whole definition — same schools, same tests, no tutoring
 *  in those twelve weeks — and it was doing that inside a lede that ran to five
 *  lines because of it. The precision did not need cutting, only moving: the
 *  sentence names the group and the *bar label* carries what was controlled
 *  for, which is where a reader is looking when they want to know. */
export const controlGroup = "untutored classmates at the same schools";

/** The same group as a bar label, written rather than cut out of the sentence
 *  above. A component reaching into a string with `split(",")[0]` is a second
 *  copy of the label that nothing can grep for, and it breaks the day somebody
 *  rewrites the line for a reason that has nothing to do with the chart. */
export const controlLabel = "No tutoring — same schools, same tests";
export const treatedLabel = "With a Saal tutor, once a week";

/** Tutors cleared and live, at four points, ending on the roster the rest of the
 *  site claims. Four because the closing band draws four stepped columns; the
 *  last one is `rosterSize` rather than a number typed to match it, which is
 *  the whole reason this array can be trusted next to the head's own figure. */
export const growth = [
  { year: 2020, tutors: 180 },
  { year: 2022, tutors: 640 },
  { year: 2024, tutors: 1420 },
  { year: thisYear, tutors: rosterSize },
];

// ---------------------------------------------------------------------------
// The people
// ---------------------------------------------------------------------------

/** One person at Saal.
 *
 *  No portrait field, and its absence is the design rather than a gap. Every
 *  photographed person on this site is a tutor who cleared five checks — that
 *  is what a face means here, established over twelve routes — so six staff
 *  headshots in the same rounded frames would be read as roster, and the one
 *  thing this page has to establish is that the company and the supply are two
 *  different populations.
 *
 *  `answers` is what the row is for. A name and a job title is a directory;
 *  what somebody actually picks up is the only part of a team section a reader
 *  has any use for. */
export type Person = {
  id: string;
  name: string;
  role: string;
  city: string;
  /** What lands on this person's desk, in the reader's terms rather than the
   *  org chart's. */
  answers: string;
  /** One line in their own voice, opened when their row is selected. It is the
   *  payload of the section, so it says something a job title cannot. */
  quote: string;
};

export const team: Person[] = [
  {
    id: "founder",
    name: "Priya Raghunathan",
    role: "Founder",
    city: "Austin",
    answers: "Anything a tutor or a family has already raised twice.",
    quote:
      "Every year somebody proposes we sell a term up front, because it would double what we book in September. It is the same invoice my family got, and the answer has been no every time.",
  },
  {
    id: "trust",
    name: "Marcus Bell",
    role: "Head of trust",
    city: "Chicago",
    answers: "Every application, and every report about a lesson that happened.",
    quote:
      "I turn down about nine people a day, and roughly one a week writes back to ask which check they failed. I tell them. It is the least a person is owed for sending us their transcript.",
  },
  {
    id: "safety-desk",
    name: "Dana Okonkwo",
    role: "Safety desk",
    city: "Chicago",
    answers: `The report form, seven days a week, in under ${say(safetyReplyHours)} hours.`,
    quote:
      "Most of what reaches me is not an incident, it is a parent who felt something was off and would rather say it than sit on it. That is exactly the message I want.",
  },
  {
    id: "tutors",
    name: "Sofia Vargas",
    role: "Tutor community",
    city: "Los Angeles",
    answers: "What a tutor is owed, when, and why a payout looks short.",
    quote:
      "Tutors here are not staff and I am not their manager. I am the person who makes sure the terms they agreed to in March are the terms they are still on in November.",
  },
  {
    id: "product",
    name: "Ellis Nakamura",
    role: "Product",
    city: "Remote",
    answers: "Why the site does something surprising, and whether it will stop.",
    quote:
      "The best feature we shipped last year was making the cancellation window twelve hours instead of twenty-four. It cost us bookings. It is the reason people book at all.",
  },
  {
    id: "schools",
    name: "Ruth Adeyemi",
    role: "Schools & districts",
    city: "Atlanta",
    answers: "Whether a tutor can teach to your district's own sequence.",
    quote:
      "Every state standard is on file, and a tutor who has not read the syllabus you sent is not teaching your child's course. That is a smaller promise than it sounds and almost nobody makes it.",
  },
];

/** The press row's marks. Placeholder wordmarks from logoipsum, which is what
 *  the style calls for and what a template may legally ship — a real
 *  publication's mark in a file a buyer redistributes is a trademark problem
 *  they inherit from us.
 *
 *  They carry no names on purpose. A fictional mark with a fictional
 *  publication typed under it is two inventions where one will do, and the
 *  sentence beside the row already says what the row is.
 *
 *  `ratio` is each file's own viewBox, because the style sizes a logo row by
 *  *height* with the width left to follow — five marks drawn into one fixed box
 *  is five marks at five different optical weights, which is the row looking
 *  ragged for a reason nothing in the CSS explains. */
export const pressMarks = [
  { src: "/logos/1.svg", ratio: 169 / 40 },
  { src: "/logos/3.svg", ratio: 257 / 45 },
  { src: "/logos/5.svg", ratio: 240 / 49 },
  { src: "/logos/7.svg", ratio: 218 / 40 },
  { src: "/logos/9.svg", ratio: 186 / 41 },
];
