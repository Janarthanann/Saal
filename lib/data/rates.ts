import type { Level, RateBand } from "./types";

// Per fifty-minute lesson. The bands are what /pricing, the home price section
// and the calculator all read, so a rate quoted in one place cannot drift from
// a rate quoted in another.
export const rateBands: RateBand[] = [
  { level: "Elementary", low: 24, high: 38, median: 30, note: "Reading, early math, study habits" },
  { level: "Middle school", low: 28, high: 45, median: 35, note: "Pre-algebra through geometry" },
  { level: "High school", low: 34, high: 58, median: 44, note: "Algebra II, chemistry, essays" },
  { level: "AP & Honors", low: 45, high: 72, median: 56, note: "Graded against the exam rubric" },
  { level: "College & adult", low: 40, high: 80, median: 58, note: "Coursework, statistics, languages" },
  { level: "Test prep", low: 45, high: 85, median: 62, note: "SAT, ACT, ISEE and SSAT" },
];

/** A ten-lesson pack is billed at nine. */
export const packLessons = 10;
export const packPaidLessons = 9;

// A `Level` names what a student is studying; a `RateBand` names what an hour
// of it costs, and the two lists are deliberately not the same length — College
// and Adult are one price. This is the join, written once, because a subject
// page that mapped them itself would be a second opinion about the price list.
const bandForLevel: Record<string, string> = {
  Elementary: "Elementary",
  Middle: "Middle school",
  High: "High school",
  "AP & Honors": "AP & Honors",
  College: "College & adult",
  Adult: "College & adult",
};

/** The bands one subject is bought at, in price order, derived rather than
 *  listed. Each one carries the levels that fell into it, so a link out of a
 *  band can filter the listing by the thing the listing actually filters on —
 *  College and Adult are one price and two filters.
 *
 *  Test prep adds its own band on top of the school levels the test is sat at,
 *  and it carries no levels: an SAT tutor costs more than the high-school
 *  algebra tutor teaching the same student, and a page that hid that would be
 *  quoting the wrong number. */
export function bandsFor(
  levels: Level[],
  testPrep = false,
): { band: RateBand; levels: Level[] }[] {
  const rows = rateBands
    .map((band) => ({
      band,
      levels: levels.filter((l) => bandForLevel[l] === band.level),
    }))
    .filter((r) => r.levels.length > 0);

  const prep = testPrep && rateBands.find((b) => b.level === "Test prep");
  return prep ? [...rows, { band: prep, levels: [] }] : rows;
}

/** What Saal keeps, and it is taken from the tutor's side of the lesson rather
 *  than added to the parent's. Five pages carry *no service fee on the tutor's
 *  rate*, which is a claim about one half of the transaction and silent about
 *  the other — and /pricing is the one page where a reader notices the silence.
 *  So the figure is written down here, once, and /become-a-tutor reads the same
 *  one rather than inventing a second answer. */
export const saalTake = 0.1;

/** What the tutor keeps out of a gross figure, rounded once, here.
 *
 *  `Math.round(gross * (1 - saalTake))` was written out at two call sites, one
 *  of them the earnings calculator on /become-a-tutor, and the closing card on
 *  /contact would have been the third. Two of the two agreed, which is exactly what makes a third copy
 *  affordable to write and impossible to find later: the same shape as
 *  `lessonCost` against `rate ÷ 60`, one file down.
 *
 *  Rounding belongs here rather than where the figure is printed, so a page
 *  showing a week, a month and a year is showing three multiples of one number
 *  a reader can check. */
export const keptOf = (gross: number) => Math.round(gross * (1 - saalTake));

/** The three lengths a year of tutoring is actually bought in, as the US school
 *  calendar runs them. `/pricing` turns a monthly figure into all three, which
 *  is the arithmetic nobody does for a parent before they have already paid for
 *  a month of it. */
export const termWeeks = 15;
export const schoolYearWeeks = 36;
export const sprintLessons = 10;

/** The whole marketplace, end to end. Derived rather than written: the slider
 *  on /pricing and the one on the home page both run this length, and a hand-
 *  typed 24 would go stale the day a band moves. */
export const rateFloor = Math.min(...rateBands.map((b) => b.low));
export const rateCeiling = Math.max(...rateBands.map((b) => b.high));
