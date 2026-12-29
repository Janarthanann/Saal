import { looksLikeEmail } from "@/components/site/fields";
import { topics, tutors } from "@/lib/data";

// Everything the contact form holds, and every rule it refuses on. Out of the
// component for the same reason the checkout's and the application's are: the
// validation is the part a buyer will actually edit, and hunting it through a
// panel of markup is how a template earns a support ticket.
//
// There is no backend and there never will be. What the form does instead is
// refuse on what a real desk would bounce — an address with no domain, a phone
// number that is not one, two sentences that say nothing a person could act on
// — which is the half a visitor can see.

/** The value of `tutor` when the message is not about anybody in particular,
 *  which is most of them. A string rather than an empty one because the site's
 *  dropdown needs a value for the option that means *none*: a select whose
 *  first row sets the field to `""` reads to the control as nothing selected,
 *  and the trigger goes blank instead of saying so. */
export const NO_TUTOR = "none";

/** Long enough that the desk has something to act on, short enough that nobody
 *  is writing an essay into a demo. */
export const MIN_MESSAGE = 60;

export type Message = {
  name: string;
  email: string;
  /** Optional, and therefore the one field that opens empty. */
  phone: string;
  /** A `Topic.id`. Always set — this is the field the panel opposite reads. */
  topic: string;
  /** A tutor's slug, or `NO_TUTOR`. */
  tutor: string;
  body: string;
  copyMe: boolean;
};

export type Errors = Partial<Record<keyof Message, string>>;

/** The message, answered.
 *
 *  The first thing anybody does with a form in a template is press the button
 *  to see where it goes, and a form that stops on *enter your email* is a demo
 *  abandoned one field before the screen it was built for. Every required field
 *  opens with a working value and Send is live on first paint.
 *
 *  None of that weakens the rules below: clear a field and the form refuses
 *  exactly as it would have. A default is what lets somebody reach a rule.
 *
 *  `phone` stays empty because it is optional and a form that pre-fills a
 *  question it called optional has said two things about it. `copyMe` is
 *  ticked, which is right in both a demo and a shipped product — it is the
 *  reader's own copy of their own message, not a subscription.
 */
export const defaultMessage: Message = {
  name: "Alex Bhatt",
  email: "alex.bhatt@example.com",
  phone: "",
  // The first topic rather than a typed id, so a buyer reordering `topics`
  // cannot leave the form opening on one that has been deleted.
  topic: topics[0].id,
  tutor: NO_TUTOR,
  body: "We booked a first lesson last Tuesday and the receipt shows two charges on the same card, four minutes apart. Only one lesson happened. Which one should I be expecting back?",
  copyMe: true,
};

export function validate(m: Message): Errors {
  const errors: Errors = {};

  if (!m.name.trim()) errors.name = "A name for the reply to open with.";

  // `looksLikeEmail` rather than a regex here. Three forms on this site now ask
  // for an address, and three regexes would be three slightly different
  // opinions about whether `a@b` is one. The *message* stays local, because
  // what a refusal says is written in the voice of the page it is on.
  if (!m.email.trim()) {
    errors.email = "The answer comes back by email, so we need one.";
  } else if (!looksLikeEmail(m.email)) {
    errors.email = "That address is missing an @ or a domain.";
  }

  // A rule on an optional field, which is the pair that trips a form: nothing
  // is wrong with leaving it blank, and something is wrong with leaving it half
  // typed. Ten digits, US, with whatever a person puts between them.
  if (m.phone.trim() && m.phone.replace(/\D/g, "").length !== 10) {
    errors.phone = "Ten digits, or leave it empty and we will write instead.";
  }

  if (m.body.trim().length < MIN_MESSAGE) {
    errors.body =
      "A couple of sentences. What happened, and what you want to happen — a desk cannot act on a subject line.";
  }

  return errors;
}

/** The site's dropdown wants `{ value, label, hint }`, and the roster is
 *  twenty-four names long, so each one carries the subject it is best known for
 *  as its hint — a list of twenty-four names with nothing beside them is a list
 *  somebody has to already know the answer to. */
export const tutorOptions = [
  { value: NO_TUTOR, label: "Not about one tutor" },
  ...tutors.map((t) => ({
    value: t.slug,
    label: t.name,
    hint: t.subjects[0],
  })),
];

/** A reference somebody could quote back at us, derived from the address the
 *  message was sent from rather than drawn at random — `Math.random()` in a
 *  render is a number the server and the browser disagree about, and a demo
 *  that reloads into a different reference is a demo that looks broken.
 *
 *  The same shape as the application's, and deliberately not the same function:
 *  a person holding both would be quoting one code at two desks. */
export function reference(email: string) {
  let hash = 0;
  for (const ch of email.trim().toLowerCase()) {
    hash = (hash * 37 + ch.charCodeAt(0)) % 100000;
  }
  return `SM-${String(hash).padStart(5, "0")}`;
}
