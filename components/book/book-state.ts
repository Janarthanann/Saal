import type { Length } from "@/components/tutor/availability-grid";
import { metroBySlug, type Level, type PlanId, type Tutor } from "@/lib/data";

// Everything the booking page knows, and every rule about when it is allowed to
// move on. Kept out of the components on purpose: a checkout's validation is
// the part a buyer will actually edit, and hunting it through four step panels
// is how a template gets a refund request.
//
// There is no backend here and there never will be, so nothing below talks to a
// server. What it does instead is refuse to advance on an answer a server would
// have rejected, which is the half a visitor can see.

export const steps = [
  { id: "time", label: "Time" },
  { id: "lesson", label: "Lesson" },
  { id: "learner", label: "Learner" },
  { id: "pay", label: "Payment" },
  { id: "done", label: "Done" },
] as const;

export type StepId = (typeof steps)[number]["id"];

/** Where the lesson happens. A tutor who teaches `both` is asked; the other two
 *  are told, because offering a choice the tutor does not take is the dead
 *  control this build is written against. */
export type Place = "online" | "in-person";

export type Learner = {
  who: "child" | "self";
  name: string;
  level: Level | "";
  email: string;
  phone: string;
  place: Place;
  address: string;
  zip: string;
};

export type Card = {
  number: string;
  expiry: string;
  cvc: string;
  name: string;
  zip: string;
};

/** Now, or when the lesson has actually happened. The second is what this
 *  market's largest sites do, and it is the stronger of the two lines this
 *  product has about money — so it is offered rather than described. */
export type PayWhen = "now" | "after";

export type Booking = {
  week: number;
  length: Length;
  slot: string | null;
  plan: PlanId;
  goal: string | null;
  note: string;
  learner: Learner;
  payWhen: PayWhen;
  card: Card;
  policy: boolean;
};

export type Errors = Partial<Record<string, string>>;

/** The learner, answered.
 *
 *  Not empty, and the name says so. This is a template, and the first thing
 *  anyone does with a four-step form is click straight through it to see where
 *  it ends — a stepper that stops on *enter your email* is a demo abandoned two
 *  steps before the screen it was built for. So every required field opens with
 *  a working value and Next is live on first paint.
 *
 *  The validation is untouched by that and still fires: clear a field and the
 *  step refuses exactly as before. A default is what lets somebody reach the
 *  rule, not a way around it.
 *
 *  `phone` stays empty because it is optional, and a form that pre-answers a
 *  question it called optional has said two different things about it. */
export function defaultLearner(tutor: Tutor): Learner {
  return {
    who: "child",
    name: "Maya",
    // The first level this tutor actually teaches rather than a fixed one:
    // "Elementary" on a tutor who takes AP and college is a default that has
    // to be corrected, which is the opposite of the point.
    level: tutor.levels[0] ?? "",
    email: "alex@example.com",
    phone: "",
    // A tutor who only does one of the two has already answered this, so the
    // field opens on their answer rather than on a guess the visitor corrects.
    place: tutor.mode === "in-person" ? "in-person" : "online",
    // Required only for an in-person lesson, and filled for the same reason as
    // the rest — the tutors who teach at a table must click through too.
    address: "1400 Ravenwood Dr",
    zip: metroBySlug(tutor.metro)?.zip ?? "",
  };
}

/** The card, answered. `4242 4242 4242 4242` is the number every payment
 *  processor publishes as its test card and no bank has ever issued, which is
 *  the only kind of card number that belongs in a repository. */
export function defaultCard(tutor: Tutor): Card {
  return {
    number: "4242 4242 4242 4242",
    expiry: "06/28",
    cvc: "123",
    name: "Alex Whitfield",
    zip: metroBySlug(tutor.metro)?.zip ?? "",
  };
}

/** Pre-ticked, and this is the one default a buyer should think about before
 *  shipping. Ticking a *I have read the policy* box on somebody's behalf is
 *  right for a demo that has no policy and wrong for a product that does, so it
 *  is one boolean with its own name rather than a `true` buried in a state
 *  object. Set it to `false` and the last step asks, as it should. */
export const policyPreTicked = true;

// --- Formatters, run as the field is typed -------------------------------
// Both of these rewrite the value the visitor is halfway through typing, which
// is only tolerable because both only ever *add* separators — a caret at the
// end stays at the end, and nothing a person typed is ever removed.

/** 4242424242424242 → 4242 4242 4242 4242, capped at sixteen digits. */
export function formatCard(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})(?=.)/g, "$1 ");
}

/** 0628 → 06/28, and a lone 6 becomes 06 as soon as a second digit follows. */
export function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export const formatDigits = (value: string, max: number) =>
  value.replace(/\D/g, "").slice(0, max);

// --- Field rules ----------------------------------------------------------

// Deliberately loose. A tight address-spec regex rejects real email addresses,
// and the job here is to catch the typo a visitor can see once it is pointed
// at — a missing @, a missing dot — not to be a mail server.
const emailLooksReal = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Ten digits, however they were punctuated. US numbers only, which is the
 *  market this demo data is written for. */
const phoneLooksReal = (v: string) => v.replace(/\D/g, "").length === 10;

/** Not Luhn. A test card fails Luhn and a buyer demoing this page will type
 *  one, so the rule is the length — which is the thing a visitor mistyping
 *  their own card actually gets wrong. */
const cardLooksReal = (v: string) => v.replace(/\D/g, "").length === 16;

function expiryLooksReal(v: string) {
  const [mm, yy] = v.split("/");
  if (!mm || !yy || yy.length !== 2) return false;
  const month = Number(mm);
  // The site's calendar is June 2026 and the whole demo lives there, so an
  // expiry is checked against that rather than against the buyer's clock —
  // which would start rejecting cards the moment 2026 is behind us.
  return month >= 1 && month <= 12 && Number(yy) >= 26;
}

// --- Step rules -----------------------------------------------------------

/** What is wrong with the step the visitor is on, as a map of field name to
 *  the sentence shown under it. Empty means the step may close.
 *
 *  `paid` rather than the plan: whether a card is asked for is decided by
 *  whether anything is being charged today, and the free half hour at half an
 *  hour long charges nothing. */
export function checkStep(step: StepId, b: Booking, paid: boolean): Errors {
  const e: Errors = {};

  if (step === "time" && !b.slot) {
    e.slot = "Pick a time before carrying on.";
  }

  if (step === "lesson" && !b.goal) {
    e.goal = "Say what the lesson is for — the tutor reads this first.";
  }

  if (step === "learner") {
    if (!b.learner.name.trim()) {
      e.name =
        b.learner.who === "child"
          ? "Your child's first name, so the tutor can open with it."
          : "A first name, so the tutor can open with it.";
    }
    if (!b.learner.level) e.level = "Pick the grade the lessons are for.";
    if (!b.learner.email.trim()) e.email = "An email address for the booking.";
    else if (!emailLooksReal(b.learner.email))
      e.email = "That address is missing an @ or a domain.";
    if (b.learner.phone && !phoneLooksReal(b.learner.phone))
      e.phone = "A US number is ten digits.";
    if (b.learner.place === "in-person") {
      if (!b.learner.address.trim())
        e.address = "Where the tutor is coming to.";
      if (b.learner.zip.length !== 5) e.zip = "Five digits.";
    }
  }

  if (step === "pay") {
    if (paid) {
      if (!cardLooksReal(b.card.number)) e.cardNumber = "Sixteen digits.";
      if (!expiryLooksReal(b.card.expiry)) e.cardExpiry = "MM / YY.";
      if (b.card.cvc.length < 3) e.cardCvc = "Three digits, four on Amex.";
      if (!b.card.name.trim()) e.cardName = "The name printed on the card.";
      if (b.card.zip.length !== 5) e.cardZip = "Five digits.";
    }
    if (!b.policy)
      e.policy = "Tick this to confirm you have read how changes work.";
  }

  return e;
}
