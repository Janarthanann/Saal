// The support desk: what a message can be about, who reads it, and the hours
// the office is open. `/contact` is the only route that draws any of it.
//
// It is the second data file whose subject is the company rather than the
// marketplace, and it exists beside company.ts rather than inside it because
// the two answer different questions — company.ts says who decided this
// product and what each decision cost, and this says who picks up the phone.
// It imports `team` from there and never the other way round.

import { firstLessonFaqs, pricingFaqs, safetyFaqs, tutorFaqs } from "./faqs";
import { safetyReplyHours, team } from "./company";
import type { Faq, FaqGroup } from "./types";

// ---------------------------------------------------------------------------
// Everything we have already answered
// ---------------------------------------------------------------------------

/** One question, and the route that owns the answer.
 *
 *  `owner` is the addition. Four pages each mount six or eight of these scoped
 *  to themselves, so a question read here is a question lifted out of the page
 *  that gives it its context — and a reader who wants the rest of that context
 *  has nowhere to go unless the row says where it came from. */
export type HelpQuestion = Faq & {
  owner: { href: string; label: string };
};

/** All twenty-six, in one list, which exists nowhere else on the site — and
 *  two of them exist *only* here, because the home page's FAQ was cut from
 *  eight rows to six and `firstLessonFaqs` is what caught them.
 *
 *  This is the whole argument for the section that draws it. `FaqPaperTray` shows
 *  a page's own questions and that is right on a page that is selling
 *  something; nobody browsing `/pricing` wants six answers about background
 *  checks. But somebody who has opened the contact page has a question that the
 *  page they were on did not answer, and the one thing that helps them is every
 *  answer we have, in one place, filtered by what it is about rather than by
 *  which page it happens to live on. */
export const helpQuestions: HelpQuestion[] = [
  ...firstLessonFaqs.map((q) => ({
    ...q,
    owner: { href: "/", label: "Booking a first lesson" },
  })),
  ...pricingFaqs.map((q) => ({
    ...q,
    owner: { href: "/pricing", label: "What it costs" },
  })),
  ...safetyFaqs.map((q) => ({
    ...q,
    owner: { href: "/trust-and-safety", label: "Trust & safety" },
  })),
  ...tutorFaqs.map((q) => ({
    ...q,
    owner: { href: "/become-a-tutor", label: "Teaching with Saal" },
  })),
];

/** The groups that are actually in the list, biggest pile first.
 *
 *  Derived rather than typed, and sorted rather than left in the order the
 *  arrays happen to be concatenated in. A rail whose first chip holds three
 *  rows and whose last holds eleven is a rail that has been ordered by
 *  something the reader cannot see. Ties keep first-appearance order, which is
 *  what a stable sort gives for nothing. */
export const helpGroups: FaqGroup[] = [
  ...new Set(helpQuestions.map((q) => q.group)),
].sort(
  (a, b) =>
    helpQuestions.filter((q) => q.group === b).length -
    helpQuestions.filter((q) => q.group === a).length,
);

// ---------------------------------------------------------------------------
// The six desks
// ---------------------------------------------------------------------------

/** One thing a message can be about, and the person it reaches.
 *
 *  `person` is a `Person.id` in `team`, so the name, the role and the city on
 *  the card cannot drift from the six rows `/about` draws. What does *not* come
 *  from `team` is the sentence: `Person.answers` is written from that person's
 *  side of the desk — *what a tutor is owed, and why a payout looks short* — and
 *  printing it under a parent asking about a refund is the house rule about a
 *  sentence built around a data label, one surface out. A person routes the
 *  message; the sentence about what happens to it belongs to the message. */
export type Topic = {
  id: string;
  /** What the reader picks. Written as the thing they have, not as a
   *  department: nobody arrives knowing they have a *billing enquiry*. */
  label: string;
  /** A `Person.id` in `team`. */
  person: string;
  /** What happens to a message under this topic, once.
   *
   *  No pronouns in any of the six, and that is a rule rather than a style. The
   *  sentence is written about a *desk*, the desk is bound to a `Person.id`,
   *  and the day somebody reorders `team` or renames a role the sentence still
   *  has to read — which a *she* in it would not. `team` itself carries none
   *  either, so this is the file matching it rather than inventing a fact about
   *  six people that nothing else on the site states. */
  reads: string;
  /** The first reply, as it is promised on this topic rather than at the median
   *  the head of the page prints. */
  wait: string;
};

export const topics: Topic[] = [
  {
    id: "money",
    label: "A charge, a refund or a receipt",
    person: "tutors",
    reads:
      "One lesson has two sides of the same ledger — what you were charged for it, and what the tutor was owed. Both are this desk, which is why a refund and a payout sit in one queue here.",
    wait: "Same working day",
  },
  {
    id: "lesson",
    label: "Something that happened in a lesson",
    person: "safety-desk",
    reads:
      "It goes to the safety desk ahead of everything else in the queue, seven days a week. The tutor is never told who wrote it.",
    wait: `Inside ${safetyReplyHours} hours, any day`,
  },
  {
    id: "tutor",
    label: "A tutor's checks, or an application",
    person: "trust",
    reads:
      "The five checks are run from this desk and answered for from it — including for the eighty-nine in a hundred we turn down, who are owed a reason as much as anybody.",
    wait: "Same working day",
  },
  {
    id: "site",
    label: "Something on the site that looks wrong",
    person: "product",
    reads:
      "A price that did not add up, a filter that emptied, a page that would not load. Say which browser if you know it; a screenshot is worth more than a description.",
    wait: "Two working days",
  },
  {
    id: "school",
    label: "Teaching to a school's own sequence",
    person: "schools",
    reads:
      "Send the syllabus with it. Every state's standards are on file, and yours is read against them before a reply goes out — which is why this desk is the slowest of the six.",
    wait: "Two working days",
  },
  {
    id: "again",
    label: "Something we have already answered once",
    person: "founder",
    reads:
      "The one queue that skips the desks above. If an answer did not settle it, this is the person who can change the rule rather than restate it.",
    wait: "Within a week, by one person",
  },
];

/** The person a topic reaches. `team[0]` behind it rather than a throw: a buyer
 *  editing `team` should get a working page and a wrong name, not a blank one. */
export const deskFor = (topic: Topic) =>
  team.find((p) => p.id === topic.person) ?? team[0];

/** Two letters for the chip that stands where a portrait would.
 *
 *  There is no portrait field on `Person` and there is not going to be: every
 *  photographed person on this site is a tutor who cleared five checks, and a
 *  staff headshot in the same rounded frame would be read as roster. This page
 *  is the one that would have broken that rule, because a form naming the
 *  person reading your message wants a face beside the name. */
export const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

// ---------------------------------------------------------------------------
// The hours
// ---------------------------------------------------------------------------

/** One day of the week the office is open, as two hours on a 24-hour clock.
 *
 *  Numbers rather than a printed range, because the section that draws this
 *  draws it: seven columns against one 24-hour track, where the covered band is
 *  the thing being read and the printed range is the label under it. A
 *  `"8am – 8pm"` string could not be drawn, and a drawn figure and a written
 *  one would be the same claim in two places. */
export type SupportDay = {
  day: string;
  /** The column head, which has three letters of room and not nine. */
  short: string;
  open: number;
  close: number;
};

export const supportWeek: SupportDay[] = [
  { day: "Monday", short: "Mon", open: 8, close: 20 },
  { day: "Tuesday", short: "Tue", open: 8, close: 20 },
  { day: "Wednesday", short: "Wed", open: 8, close: 20 },
  { day: "Thursday", short: "Thu", open: 8, close: 20 },
  { day: "Friday", short: "Fri", open: 8, close: 20 },
  { day: "Saturday", short: "Sat", open: 9, close: 17 },
  { day: "Sunday", short: "Sun", open: 10, close: 16 },
];

/** Named on the page, because a support window with no zone on it is a support
 *  window that is wrong for four fifths of the country. */
export const supportZone = "Eastern time";

/** Hours a week, summed rather than counted by hand. The one figure on this
 *  page that a reader could check with a calculator, which is exactly the class
 *  of figure `/near-you` found sitting wrong in `lib/data` for eight pages. */
export const supportHoursAWeek = supportWeek.reduce(
  (sum, d) => sum + (d.close - d.open),
  0,
);

/** How an hour is written wherever it is written, so the column label and any
 *  sentence quoting it cannot disagree about whether it is 8am or 08:00.
 *
 *  `hourLabel` rather than `clock`, which is what it was called for an hour:
 *  `lib/data/index.ts` is one flat namespace over thirteen files and a name
 *  that general is a name the fourteenth file cannot have. */
export const hourLabel = (hour: number) => {
  const suffix = hour < 12 ? "am" : "pm";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}${suffix}`;
};

export const dayHours = (d: SupportDay) =>
  `${hourLabel(d.open)}–${hourLabel(d.close)}`;

/** The two things that do not wait for the office to open, which is the half of
 *  a support-hours section that a reader in trouble is actually looking for.
 *
 *  Both lines are written to two of `text-sm` beside a 32px mark, in a tile
 *  that runs the full width of that section's right-hand column. Built first at
 *  half that width — the reference draws a pair of small certification badges
 *  side by side — where two sentences set five and six lines deep in a 208px
 *  box and read as a tile crammed rather than a tile filled. The reference's
 *  badges hold a logo and one word; these hold a promise with a clock on it,
 *  which is a different capacity and therefore a different shape.
 *
 *  `href` is null on the second because there is nowhere on this site to send
 *  somebody who should be dialling 911, and a link there would be the page
 *  putting itself in front of that call. */
export type AlwaysOnId = "safety" | "emergency";

export const alwaysOn: {
  id: AlwaysOnId;
  title: string;
  /** Which of the two marks the tile wears. A field rather than a branch on
   *  `href`, because *has somewhere to link* and *is the alarming one* are two
   *  facts that happen to agree across two rows — the second row shaped like
   *  the first is the branch that goes wrong, and on a list of two the wait for
   *  it is short. */
  tone: "brand" | "alert";
  line: string;
  href: string | null;
  link?: string;
}[] = [
  {
    id: "safety",
    title: "The safety desk",
    tone: "brand",
    line: `Every day of the year, including the ones the grid leaves empty. Read inside ${safetyReplyHours} hours.`,
    href: "/trust-and-safety",
    link: "What happens to a report",
  },
  {
    id: "emergency",
    title: "If anyone is in danger",
    tone: "alert",
    line: "Call 911 first, then tell us. We hold the lesson record for as long as the police need it.",
    href: null,
  },
];
