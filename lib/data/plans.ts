import { packLessons, packPaidLessons } from "./rates";

// The four ways to buy a tutor's hour, and the arithmetic underneath them.
//
// Three pages draw these four and they all draw them from here: the profile's
// price list, the plan step of the checkout, and the four cards on /pricing.
//
// It took a while to get to one list. The profile had listed the same four
// since the head landed there, in a `lessonTypes()` of its own with its own
// titles, its own blurbs and its own arithmetic — `tutor.rate * packPaidLessons`
// for the pack against this file's ten lessons less the one in ten. The two
// agreed at ₹414 and would have stopped agreeing at the first edit to either,
// which is the whole of why a second price list is worse than a wrong one: it
// is right until nobody is looking.
//
// So the rule this file exists to hold is that a plan is claimed once. A page
// may draw the claim any way it likes — /pricing at 4xl on a card, the checkout
// and the profile as an inline `PlanPrice` — but it may not restate it.

/** What one rate buys. Three shipped pages say it out loud — *every rate is for
 *  a fifty-minute lesson* — while `availability-grid` books 30, 60 or 90. That
 *  is two clocks, and this is the number that turns the second into the first.
 *  Written once, here, because a second copy of it is a second price list. */
export const lessonMinutes = 50;

/** The free half hour. Minutes rather than a product: the summary on the
 *  profile has always read *first thirty minutes free · any lesson after that
 *  ₹46/hr*, which is a discount described in two lines, and the receipt on the
 *  booking page is those two lines with the subtraction actually done. */
export const freeMinutes = 30;

/** How long a paid lesson stays refundable after it ends.
 *
 *  Promoted out of prose the moment a second section needed it. It had been
 *  typed into `close-inline`'s trust line and nowhere else, which is fine while
 *  one page says it; the home page's second composition says it too, and two
 *  hand-typed copies of a policy number is how a site ends up quoting itself
 *  two different windows. The same route the acceptance rate took, and for the
 *  same reason. */
export const refundHours = 24;

/** A slot of `minutes` at this tutor's rate, pro rata against the lesson the
 *  rate is quoted for.
 *
 *  Rounded here rather than at the point it is printed. `<Money>` rounds
 *  anything over ten to whole rupees, so a receipt built on unrounded figures
 *  prints rows that do not add up to their own total — ₹55 less ₹28 under a
 *  line reading ₹28. Rounding at the source means every row is the number it
 *  looks like. */
export function lessonCost(rate: number, minutes: number) {
  return Math.round((rate * minutes) / lessonMinutes);
}

/** The three lengths a lesson is booked at. Written here rather than in the
 *  grid that first drew them, because `lib/data` may not import from a client
 *  component and a booked lesson has a length whether or not a grid is on
 *  screen. Four surfaces drew this list privately — the availability grid, the
 *  rate calculator, /pricing's pay-ways toggle and now the lessons array — and
 *  four copies of one list is how one of them ends up offering 45 minutes. */
export const lessonLengths = [30, 60, 90] as const;
export type Length = (typeof lessonLengths)[number];

export type PlanId = "first" | "single" | "weekly" | "pack";

/** One row of the receipt. A negative `amount` is a deduction and draws itself as
 *  one; nothing else distinguishes them. */
export type ReceiptLine = { label: string; amount: number };

export type Plan = {
  id: PlanId;
  title: string;
  /** Under the title on the plan tile. One sentence, and it has to say what is
   *  different about this plan rather than what is good about tutoring. */
  line: string;
  /** What the tile prints on its right, as a label rather than a figure — the
   *  figures all live in `lines` so that only one of them can be wrong. */
  unit: (minutes: number) => string;
  /** The length this plan is quoted at where nobody has picked one.
   *
   *  `/book` and `/pricing` both hand these plans a length the visitor chose,
   *  and the figures move with it. A price *list* has no such length — the
   *  profile's four rows are read before any slot is picked — so each plan
   *  carries the length its headline price is honestly quoted at. Three of them
   *  are a fifty-minute lesson because that is what a rate means here; the
   *  first is thirty, because thirty is the whole of what is free and quoting
   *  it at fifty would print a first lesson costing money. */
  quotedAt: number;
  /** The receipt, in order. The charged-today total is their sum, never a
   *  fifth number written beside them. */
  lines: (rate: number, minutes: number) => ReceiptLine[];
  /** What is taken after today, where anything is. */
  after?: (rate: number, minutes: number) => { amount: number; per: string };
};

export const plans: Plan[] = [
  {
    id: "first",
    title: "A first lesson",
    // One line, read at three different lengths — thirty minutes on the
    // profile, whatever the visitor picked in the checkout, sixty on /pricing's
    // slider — so it states the rule rather than describing a half-hour lesson,
    // which would be wrong the moment somebody books ninety. The old wording
    // (*the first thirty minutes are free; anything past them is at the usual
    // rate*) said only what the figure beside it already said; the second
    // sentence here is the one fact none of the three pages prints elsewhere.
    //
    // Two lines at /pricing's card width, which is where these are ruled
    // against each other: three lines drops that card's receipt below the other
    // three, and a sentence is cheaper to cut than a row of cards is to re-space.
    line: "The first half hour of any lesson is free. No card to hold it.",
    unit: (m) => `${m} min`,
    quotedAt: freeMinutes,
    lines: (rate, minutes) => [
      { label: `A ${minutes}-minute lesson`, amount: lessonCost(rate, minutes) },
      {
        label: "First thirty minutes",
        // Never more than the lesson itself, or a half-hour booking would come
        // back owing the tutor money.
        amount: -lessonCost(rate, Math.min(freeMinutes, minutes)),
      },
    ],
  },
  {
    id: "single",
    title: "One lesson",
    // Opened on its own title before — *One lesson, booked around the week* —
    // and a blurb whose first two words are the heading above it has spent them.
    line: "Booked around the week. Nothing repeats, nothing renews.",
    unit: (m) => `${m} min`,
    quotedAt: lessonMinutes,
    lines: (rate, minutes) => [
      { label: `A ${minutes}-minute lesson`, amount: lessonCost(rate, minutes) },
    ],
  },
  {
    id: "weekly",
    title: "A weekly slot",
    line: "The same hour every week, held until you give it up. Skip any week.",
    unit: (m) => `${m} min, weekly`,
    quotedAt: lessonMinutes,
    lines: (rate, minutes) => [
      { label: "This week's lesson", amount: lessonCost(rate, minutes) },
    ],
    after: (rate, minutes) => ({ amount: lessonCost(rate, minutes), per: "wk" }),
  },
  {
    id: "pack",
    title: `A ${packLessons}-lesson pack`,
    line: `Paid once, used whenever. ${packLessons} lessons for the price of ${packPaidLessons}.`,
    unit: () => `${packLessons} lessons`,
    quotedAt: lessonMinutes,
    lines: (rate, minutes) => [
      {
        label: `${packLessons} lessons at ${minutes} minutes`,
        amount: lessonCost(rate, minutes) * packLessons,
      },
      {
        label: `One lesson in every ${packLessons}`,
        amount: -lessonCost(rate, minutes) * (packLessons - packPaidLessons),
      },
    ],
  },
];

export const planById = (id: PlanId) =>
  plans.find((p) => p.id === id) ?? plans[0];

/** The one promo code the demo honours, and what it takes off. A code field
 *  that accepts anything is a field that has not been built; a code field that
 *  accepts nothing is a dead control. One working code and a real error state
 *  is the whole of it. */
export const promoCode = "FIRST10";
export const promoOff = 0.1;

/** Charged today: the plan's own rows, then the code if one is on.
 *
 *  The discount is derived from the rounded subtotal rather than applied to
 *  each row, so the receipt's last three lines are always subtotal, minus
 *  discount, equals total — with no paisa hiding in the rounding. */
export function chargedToday(
  plan: Plan,
  rate: number,
  minutes: number,
  promo = false,
) {
  const lines = plan.lines(rate, minutes);
  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const total = promo ? Math.round(subtotal * (1 - promoOff)) : subtotal;

  return { lines, subtotal, discount: subtotal - total, total };
}
