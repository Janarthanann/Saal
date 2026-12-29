import { lessonCost, type Length } from "./plans";
import { tutorBySlug } from "./tutors";

// One family's lessons, which is the whole of what `/dashboard` holds. There is
// no account and no backend: this array is the demo's signed-in state, and the
// page reads it the way every other page reads the roster.
//
// Two arrays rather than one with a `status` field. A lesson still to come
// carries a slot label, a move count and three live controls; a lesson that
// happened carries a date, the tutor's note and a rating. Keying one array on a
// discriminator would put six fields on every row that only half of them can
// answer — and the house rule about branching on the *shape* of a row rather
// than its identity is exactly the fault that invites.

/** The account this demo is signed in as. A parent buying for a child and an
 *  adult learner buying for herself are the two audiences the brief names, and
 *  they are the same person here — which is what lets one page show both
 *  without inventing a second visitor. */
export const account = {
  name: "Erin Ortiz",
  /** How the page addresses her once she is through the door. Held rather than
   *  cut off `name` at the first space: a first name is a fact about a person,
   *  and taking it with string surgery is the same fault as deriving a label
   *  out of a sentence somebody wrote for a different purpose. */
  first: "Erin",
  /** The address this demo signs in with, and the one `/sign-up` refuses as
   *  already taken. `example.com` is the domain reserved for exactly this, so
   *  nothing here can reach a real inbox. */
  email: "erin.ortiz@example.com",
  /** The password `/sign-in` accepts. A demo has to be able to *fail*, or the
   *  error states the page was built for are unreachable — so the one right
   *  answer lives here, the field opens holding it, and anything else is
   *  refused. There is no backend: this is a string compared to a string, and
   *  it is the first thing a buyer deletes. */
  password: "saal-demo-2026",
  city: "Austin",
  since: "May",
};

export type Learner = {
  id: string;
  name: string;
  /** Printed on the chip beside a lesson, so a row says who it is for without
   *  the reader holding two names in their head. */
  note: string;
  /** The signed-in one. A flag rather than a name of "You", which is what this
   *  was first: every surface then tested `name === "You"` to decide how to
   *  address the row, and the spreadsheet the record exports wrote a column of
   *  learners reading *You* — a file that is opened outside the page it came
   *  from, where *you* names nobody. The name is the name; whether to say *you*
   *  instead is a question about the surface, and `learnerLabel` answers it. */
  self?: boolean;
};

export const learners: Learner[] = [
  { id: "miles", name: "Miles", note: "Grade 9" },
  { id: "erin", name: "Erin", note: "Adult", self: true },
];

export const learnerById = (id: string) =>
  learners.find((l) => l.id === id) ?? learners[0];

/** How a page addresses a learner: by name, unless it is the person reading. */
export const learnerLabel = (l: Learner) => (l.self ? "You" : l.name);

/** How a lesson is taken. Narrower than the roster's `Mode`, which is what a
 *  tutor *offers* — a booked lesson is one or the other and never both. */
export type Taken = "online" | "in-person";

export type UpcomingLesson = {
  id: string;
  /** Slugs into the roster and the subject index. Nothing about a tutor is
   *  written here: the name, the face, the rate and the reply time are read
   *  off `tutors`, so a lesson cannot quote a rate the profile disagrees with. */
  tutor: string;
  subject: string;
  learner: string;
  minutes: Length;
  taken: Taken;
  /** The slot, as a day in June and a clock time.
   *
   *  Not the roster's `nextSlot` vocabulary, which was the first thing tried:
   *  *Today, Tomorrow, Monday…Friday* names seven days and the availability
   *  grid this page reschedules against offers twenty-one, so two thirds of
   *  the slots a visitor can move a lesson to have no label in it. A date is
   *  the one field that can say every slot the grid draws, and the sentence a
   *  row prints — *Today*, *Tuesday*, *Tuesday June 16* — is derived from it
   *  by `whenLabel` rather than stored beside it. */
  date: number;
  time: string;
  /** Times this lesson has already been moved. Two are free and the third is
   *  charged, which is what `steps.ts` and the FAQ both promise and what no
   *  page has drawn until this one. */
  moves: number;
  /** The free half hour. A first lesson is charged nothing whatever else the
   *  row says, and it is where the site's opening claim finally lands. */
  first?: boolean;
};

export type PastLesson = {
  id: string;
  tutor: string;
  subject: string;
  learner: string;
  minutes: Length;
  taken: Taken;
  /** Whole days back from the demo's today. One number, and the date, the
   *  weekday and the "three weeks ago" phrase are all derived from it. */
  daysAgo: number;
  /** What the tutor wrote after the lesson. It is the only thing on this site
   *  that answers *did the money do anything*, which is the question a parent
   *  buying a grade actually has, and no figure anywhere else can answer it. */
  note: string;
  /** What the family gave it, where they have. Two rows are unrated on purpose
   *  — an empty star row is a control, and a page of finished business has
   *  nothing left to press. */
  rated?: number;
  first?: boolean;
};

/** The demo's now, as minutes from the start of today.
 *
 *  Read off what the site already says rather than decided here. The roster's
 *  `nextSlot` labels run Today, Tomorrow, Monday…Friday, which name seven
 *  different days only on a Saturday, and `availability-grid` opens on Monday
 *  June 8 — so today is Saturday June 6. The clock is set at 5:48 PM because
 *  that puts the first lesson in the list twelve minutes out, and a lesson
 *  about to start is the one state a dashboard exists to draw. Every other
 *  page here would show the same thing at any hour; this is the page where the
 *  demo's clock is a design decision. */
export const nowMinutes = 17 * 60 + 48;

/** Saturday June 6, the day every date on this page is measured from. */
export const todayDate = 6;

/** Minutes before a lesson that the room opens. */
export const joinOpens = 15;

/** And the sentence that says so, written once because the head's card and the
 *  rows under it both have to print it and two copies of one rule is how one of
 *  them ends up saying ten. */
export const roomOpens = `The room opens ${joinOpens} minutes before a lesson starts.`;

/** The window, and the number of moves inside it that cost nothing. Four
 *  surfaces state these — the FAQ, `steps.ts`, the checkout's policy tick and
 *  the confirmation's four facts — and this is the first one to *compute*
 *  against them, which is the point at which a figure written in copy and the
 *  same figure in code start being able to drift. Written here once. */
export const cancelHours = 12;
export const freeMoves = 2;

export const upcoming: UpcomingLesson[] = [
  {
    id: "u1",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 60,
    taken: "online",
    date: 6,
    time: "6:00 PM",
    moves: 0,
  },
  {
    id: "u2",
    tutor: "rosa-ibarra",
    subject: "spanish",
    learner: "erin",
    minutes: 30,
    taken: "online",
    date: 6,
    time: "8:00 PM",
    moves: 0,
    first: true,
  },
  {
    id: "u3",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 60,
    taken: "in-person",
    date: 9,
    time: "5:00 PM",
    // Twice already, so this is the row where the third move is charged and
    // the section's copy has something true to point at.
    moves: 2,
  },
  {
    id: "u4",
    tutor: "nadine-brooks",
    subject: "english-writing",
    learner: "miles",
    minutes: 60,
    taken: "online",
    date: 11,
    time: "4:30 PM",
    moves: 1,
  },
];

export const past: PastLesson[] = [
  {
    id: "p1",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 60,
    taken: "in-person",
    daysAgo: 4,
    note: "Factoring by grouping. He gets there unaided now — what slows him is checking the signs, so we did ten of those and nothing else.",
    rated: 5,
  },
  {
    id: "p2",
    tutor: "nadine-brooks",
    subject: "english-writing",
    learner: "miles",
    minutes: 60,
    taken: "online",
    daysAgo: 9,
    note: "The Gatsby paragraph, twice. The first draft explained the quote and the second argued with it, which is the whole of the difference.",
    rated: 5,
  },
  {
    id: "p3",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 60,
    taken: "in-person",
    daysAgo: 11,
    note: "Quadratics off the graph rather than out of the formula. He saw why the vertex sits between the roots and stopped guessing at it.",
  },
  {
    id: "p4",
    tutor: "nadine-brooks",
    subject: "english-writing",
    learner: "miles",
    minutes: 60,
    taken: "online",
    daysAgo: 16,
    note: "Thesis sentences. He writes a topic where a claim belongs, so we spent the hour turning six topics into six claims.",
    rated: 4,
  },
  {
    id: "p5",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 60,
    taken: "in-person",
    daysAgo: 18,
    note: "Systems by substitution. Two of six wrong and both of them arithmetic rather than method, which is the good kind of wrong.",
    rated: 5,
  },
  {
    id: "p6",
    tutor: "nadine-brooks",
    subject: "english-writing",
    learner: "miles",
    minutes: 60,
    taken: "online",
    daysAgo: 23,
    note: "Read the narrative aloud, which found four run-ons he had read straight past three times on the page.",
  },
  {
    id: "p7",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 60,
    taken: "in-person",
    daysAgo: 25,
    note: "Slope from two points, then from a table. Ten minutes back in seventh-grade ratios and the rest of the hour went quickly.",
    rated: 5,
  },
  {
    id: "p8",
    tutor: "marisol-reyes",
    subject: "algebra",
    learner: "miles",
    minutes: 30,
    taken: "in-person",
    daysAgo: 32,
    note: "One problem off his last test. He can do the algebra; he reads the question too fast. Worth a weekly slot if you want one.",
    rated: 5,
    first: true,
  },
];

// Today is Saturday June 6, so the calendar only has to walk back three months
// to cover the record. `new Date()` is refused here for the reason
// `availability-grid` refuses it: a demo whose dates move with the buyer's
// machine is a demo that disagrees with its own screenshots.
const calendar = [
  { name: "June", days: 30 },
  { name: "May", days: 31 },
  { name: "April", days: 30 },
];

/** A date `daysAgo` before today, as a US reader writes it: *May 26*. */
export function dateBack(daysAgo: number) {
  let month = 0;
  let date = todayDate - daysAgo;
  while (date < 1 && month < calendar.length - 1) {
    month += 1;
    date += calendar[month].days;
  }
  return `${calendar[month].name} ${date}`;
}

// Backwards from Saturday, because that is the direction the record is read in.
const backwards = ["Sat", "Fri", "Thu", "Wed", "Tue", "Mon", "Sun"];

/** The weekday `daysAgo` before today, abbreviated. */
export const weekdayBack = (daysAgo: number) => backwards[daysAgo % 7];

/** A clock time on the site's own 12-hour labels, as minutes from midnight. */
export function clockMinutes(time: string) {
  const parsed = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(time);
  if (!parsed) return 0;
  const hour = (Number(parsed[1]) % 12) + (parsed[3] === "PM" ? 12 : 0);
  return hour * 60 + Number(parsed[2]);
}

/** Minutes between now and a slot. Negative means it has started. */
export const minutesUntil = (date: number, time: string) =>
  (date - todayDate) * 24 * 60 + clockMinutes(time) - nowMinutes;

// Today is a Saturday, so the week reads forward from there.
const weekdays = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

/** How a row says when it is.
 *
 *  Four shapes rather than one, because *Tuesday* is the clearest thing to call
 *  a day three days out and the worst thing to call one seventeen days out —
 *  by then a reader wants the date. The cut is a week, which is as far ahead as
 *  a weekday name is unambiguous. */
export function whenLabel(date: number, time: string) {
  const ahead = date - todayDate;
  if (ahead === 0) return `Today, ${time}`;
  if (ahead === 1) return `Tomorrow, ${time}`;
  if (ahead < 7) return `${weekdays[ahead % 7]}, ${time}`;
  return `${weekdays[ahead % 7]} June ${date}, ${time}`;
}

/** A gap in minutes, said the way a person says it. Rounded down at every step
 *  on purpose: a lesson 59 minutes out is *in an hour*, and a page that
 *  rounded up would say *in 2 hours* about something starting inside the one. */
export function inWords(minutes: number) {
  if (minutes < 1) return "now";
  if (minutes < 60) return `in ${minutes} min`;
  if (minutes < 120) return "in an hour";
  if (minutes < 24 * 60) return `in ${Math.floor(minutes / 60)} hours`;
  const days = Math.floor(minutes / (24 * 60));
  return days === 1 ? "tomorrow" : `in ${days} days`;
}

/** A small count, in words.
 *
 *  The site's own voice: *Six a tutor asks*, *Five procedures produced that
 *  badge*, *Three tutors, on the part nobody warns you about*. A lede opening
 *  on a numeral reads as a readout dropped into prose, and this page has four
 *  ledes that all open on a count. Past twelve it stays a figure, which is
 *  where English stops spelling them too — and the stat strip in the head keeps
 *  its numerals either way, because a readout is meant to look like one. */
const counted = [
  "no",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
];

export function say(n: number, capital = false) {
  const word = counted[n] ?? String(n);
  return capital ? word[0].toUpperCase() + word.slice(1) : word;
}

/** A count of occasions. English has words for the first two and stops, and
 *  *moved two times already* is the sentence that made this worth a function. */
export function times(n: number) {
  if (n === 1) return "once";
  if (n === 2) return "twice";
  return `${say(n)} times`;
}

/** A gap in days, read the other way round. */
export function agoWords(daysAgo: number) {
  if (daysAgo < 7) return `${daysAgo} days ago`;
  const weeks = Math.floor(daysAgo / 7);
  return weeks === 1 ? "a week ago" : `${weeks} weeks ago`;
}

/** An ordinal, in words as far as English keeps a word for one.
 *
 *  The head's card says which lesson with this tutor the next one is, and
 *  *your 6th lesson* in a sentence that otherwise spells its counts is the
 *  numeral standing out as a readout. Past twelve it is a figure again, with
 *  the suffix rule written out rather than a bare `th` — a template whose
 *  roster grows would otherwise print a 21th. */
const ordinals = [
  "",
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
  "sixth",
  "seventh",
  "eighth",
  "ninth",
  "tenth",
  "eleventh",
  "twelfth",
];

export function ordinal(n: number) {
  if (ordinals[n]) return ordinals[n];
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}

/** What this family has already done with one tutor: how many lessons, and the
 *  note from the last of them.
 *
 *  Read off `past` rather than stored on the booking, so the head's card and
 *  the record eight hundred pixels below it cannot disagree about a count the
 *  reader can sit and tally. */
export function historyWith(slug: string) {
  const theirs = past
    .filter((p) => p.tutor === slug)
    .sort((a, b) => a.daysAgo - b.daysAgo);
  return { taken: theirs.length, last: theirs[0] };
}

/** The moment a lesson stops being free to cancel: `cancelHours` before it.
 *
 *  Returned as the same two fields a lesson stores, so `whenLabel` says it in
 *  the same four shapes every other time on this page is said in. The rollover
 *  is the half worth writing down — a nine o'clock lesson's deadline is nine
 *  the evening before, and a deadline printed on the wrong day is worse than
 *  no deadline at all. */
export function moveDeadline(date: number, time: string) {
  const at = clockMinutes(time) - cancelHours * 60;
  const back = at < 0 ? 1 : 0;
  const minutes = at < 0 ? at + 24 * 60 : at;
  const hour24 = Math.floor(minutes / 60);
  const hour = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const clock = `${hour}:${String(minutes % 60).padStart(2, "0")} ${hour24 < 12 ? "AM" : "PM"}`;
  return { date: date - back, time: clock };
}

/** Everything the controls on an upcoming row have to know, in one place.
 *
 *  Derived from `when` and `moves` rather than stored beside them: a row that
 *  carried its own `canCancel` would go stale the moment a visitor moved it,
 *  and the whole point of this page is that moving it is something they can do. */
export function lessonState(lesson: UpcomingLesson) {
  const until = minutesUntil(lesson.date, lesson.time);
  const rate = tutorBySlug(lesson.tutor)?.rate ?? 0;
  const cost = lesson.first ? 0 : lessonCost(rate, lesson.minutes);

  return {
    until,
    /** The room is open. */
    joinable: until <= joinOpens,
    /** It has begun. */
    running: until <= 0,
    /** Outside the window, so nothing is charged for cancelling. */
    freeToCancel: until >= cancelHours * 60,
    /** Inside the free moves, so nothing is charged for a new slot. */
    freeToMove: lesson.moves < freeMoves,
    cost,
    /** What the tutor keeps on a late cancellation: half, because they held
     *  the slot. Rounded here so the figure a dialog prints is the figure a
     *  receipt would add up. */
    halfRate: Math.round(cost / 2),
  };
}

/** The record as three figures. Derived rather than written, because a page
 *  that prints *eight lessons* over a list of nine is the drift the house rule
 *  is about — and this is the first page on the site that multiplies a rate by
 *  a history rather than by a single booking. */
export const record = {
  lessons: past.length,
  hours: past.reduce((sum, p) => sum + p.minutes, 0) / 60,
  paid: past.reduce((sum, p) => {
    if (p.first) return sum;
    return sum + lessonCost(tutorBySlug(p.tutor)?.rate ?? 0, p.minutes);
  }, 0),
  /** The day the family started, so the figures above have a span to sit in. */
  since: dateBack(Math.max(...past.map((p) => p.daysAgo))),
};

/** The tutor this family has taken the most lessons from, and how many.
 *
 *  Derived because the closing band names them by name and quotes the count in
 *  the same sentence, and a page that typed either would be a page arguing with
 *  the eight rows printed six hundred pixels above it. */
export const mostSeen = (() => {
  const counts = new Map<string, number>();
  for (const p of past) counts.set(p.tutor, (counts.get(p.tutor) ?? 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return top ? { tutor: tutorBySlug(top[0]), lessons: top[1] } : null;
})();

/** The tutors this family already works with, most recently seen first. Read
 *  off the two arrays rather than listed again — a third list of the same three
 *  names is the second price list one surface out. */
export const yourTutors = [
  ...new Set([...upcoming, ...past].map((l) => l.tutor)),
]
  .map(tutorBySlug)
  .filter((t) => t !== undefined);
