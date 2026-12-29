import type { ReactNode } from "react";

import { Money } from "@/components/site/currency";
import { looksLikeEmail } from "@/components/site/fields";
import { rateBands, subjects, type Mode, type RateBand } from "@/lib/data";

// Everything the application form holds, and every rule it refuses on. Kept out
// of the component for the same reason the checkout's is: the validation is the
// part a buyer will actually edit, and hunting it through a 300-line form is
// how a template earns a support ticket.
//
// There is no backend here and there never will be. What the form does instead
// is refuse on the answers a real review team would refuse on — a rate outside
// the band for the level, a teaching record under the floor, an address with no
// domain — which is the half a visitor can see.

export type YearsId = "under-2" | "2-3" | "4-6" | "7-10" | "10-plus";

export const yearsOptions: { value: YearsId; label: string }[] = [
  { value: "under-2", label: "Under two years" },
  { value: "2-3", label: "Two to three years" },
  { value: "4-6", label: "Four to six years" },
  { value: "7-10", label: "Seven to ten years" },
  { value: "10-plus", label: "More than ten years" },
];

export const modeOptions: { value: Mode; label: string; line: string }[] = [
  {
    value: "online",
    label: "Online only",
    line: "Every lesson on video, so the catchment is the country rather than the county.",
  },
  {
    value: "in-person",
    label: "In person only",
    line: "At a kitchen table or a library. Where a lesson may happen is our rule rather than yours.",
  },
  {
    value: "both",
    label: "Either, lesson by lesson",
    line: "What most tutors here offer. The family picks the place when they book the slot.",
  },
];

/** Long enough that the answer has to be about teaching rather than a job
 *  title, short enough that nobody is writing a covering letter into a demo. */
export const MIN_ABOUT = 90;

export type Application = {
  name: string;
  email: string;
  /** Optional, and therefore the one field that opens empty. */
  phone: string;
  /** A `Subject` slug. */
  subject: string;
  /** A `RateBand.level`, which is what a rate is judged against. */
  band: string;
  mode: Mode;
  /** As typed, so the field can hold something that is not a number and the
   *  rule below can say so. */
  rate: string;
  years: YearsId;
  about: string;
  rightToWork: boolean;
};

export type Errors = Partial<Record<keyof Application, ReactNode>>;

export const bandByLevel = (level: string): RateBand =>
  rateBands.find((b) => b.level === level) ?? rateBands[0];

/** The application, answered.
 *
 *  Not empty, and the name says so. The first thing anybody does with a form in
 *  a template is press the button to see where it goes, and a form that stops
 *  on *enter your email* is a demo abandoned one field before the screen it was
 *  built for. Every required field opens with a working value and Send is live
 *  on first paint.
 *
 *  None of that weakens the rules below: clear a field and the form refuses
 *  exactly as it would have. A default is what lets somebody reach a rule, not
 *  a way around one.
 *
 *  Two fields are deliberately not answered the same way. `phone` is optional,
 *  and a form that pre-fills a question it called optional has said two
 *  different things about it. And `rightToWork` is pre-ticked because this is a
 *  demo, which is wrong the day a buyer ships it — it is one boolean, it is
 *  named here, and flipping it is the whole edit.
 */
export const defaultApplication: Application = {
  name: "Alex Bhatt",
  email: "alex.bhatt@example.com",
  phone: "",
  // The first subject in the index rather than a typed slug, so a buyer editing
  // lib/data cannot leave this form opening on a subject the site dropped.
  subject: subjects[0].slug,
  band: rateBands[2].level,
  mode: "both",
  // Inside the band it opens on, because a default that fails its own
  // validation is a form arguing with itself on first paint.
  rate: String(rateBands[2].median),
  years: "4-6",
  about:
    "I teach the algebra most students get lost in — the step where a letter starts standing in for a number. We work from the last graded test rather than from a syllabus.",
  rightToWork: true,
};

/** `currencyRate` is the footer control's multiplier, and the rate field is the
 *  one place on this site where money is *typed* rather than printed. Every
 *  other figure holds rupees in state and converts on the way to the screen; this
 *  one arrives already converted, in whatever currency the visitor is reading
 *  in, so it is divided back before it is held against a band written in rupees.
 *
 *  Without it the field and the box beside it disagree the moment the control
 *  is touched: the band reads €31 to €53 and a typed 55 is accepted, because 55
 *  was quietly being read as rupees. Nothing on the screen looks wrong. */
export function validate(a: Application, currencyRate = 1): Errors {
  const errors: Errors = {};
  const band = bandByLevel(a.band);
  const rate = Number(a.rate) / currencyRate;

  if (!a.name.trim()) errors.name = "A name to put on the application.";

  if (!a.email.trim()) {
    errors.email = "Everything about an application arrives by email.";
  } else if (!looksLikeEmail(a.email)) {
    errors.email = "That address is missing an @ or a domain.";
  }

  if (!a.rate.trim() || Number.isNaN(rate)) {
    errors.rate = "A rate, as a whole number. The symbol is in the box.";
  } else if (rate < band.low || rate > band.high) {
    // A ReactNode rather than a sentence with a `₹` typed into it: every price
    // on this site renders through <Money> so the footer's currency control can
    // move it, and an error message is not exempt from that.
    errors.rate = (
      <>
        {band.level} runs <Money amount={band.low} /> to <Money amount={band.high} />.
        Set a rate inside the band, or pick the level you actually teach.
      </>
    );
  }

  if (a.years === "under-2") {
    errors.years =
      "Two years is the floor, and it is the one thing on this form nobody can waive.";
  }

  if (a.about.trim().length < MIN_ABOUT) {
    errors.about =
      "A couple of sentences about the teaching, not a job title. This is the part a senior tutor reads.";
  }

  if (!a.rightToWork) {
    errors.rightToWork = "We can only pay tutors who can work in the US.";
  }

  return errors;
}

/** A reference somebody could quote back at us, derived from the address the
 *  application was sent from rather than drawn at random — `Math.random()` in a
 *  render is a number the server and the browser disagree about, and a demo
 *  that reloads into a different reference is a demo that looks broken. */
export function reference(email: string) {
  let hash = 0;
  for (const ch of email.trim().toLowerCase()) {
    hash = (hash * 31 + ch.charCodeAt(0)) % 100000;
  }
  return `SA-${String(hash).padStart(5, "0")}`;
}
