import type { ReactNode } from "react";
import Link from "next/link";

import { looksLikeEmail } from "@/components/site/fields";
import { account, say, subjects } from "@/lib/data";

// What both auth screens hold and every rule they refuse on, out of the
// components for the reason the application's own state file gives: the
// validation is the part a buyer edits, and hunting it through a form is how a
// template earns a support ticket.
//
// There is no backend and there never will be. What stands in for one is
// `account` in lib/data/lessons.ts — the family `/dashboard` is already built
// around. One address is registered here and one password opens it, so the
// screens can do the thing a login screen is bought for and *refuse*: an
// unknown address, a password that does not match, an address that is already
// taken. A form that only ever succeeds has no error states to sell.

/** How somebody is trying to get in. The password field and the link request
 *  are one form in two states rather than two forms, because they refuse on the
 *  same address and the visitor moves between them mid-attempt — usually at the
 *  moment the password fails. */
export type Entry = "password" | "link";

/** How long a mailed sign-in link is good for. Written once because the form
 *  says it before the link is asked for and the confirmation says it again
 *  after — two sentences about one rule, and the second is where a fifteen
 *  quietly becomes a ten. */
export const linkMinutes = 15;

export type LogIn = {
  email: string;
  password: string;
  remember: boolean;
};

export type LogInErrors = Partial<Record<"email" | "password", ReactNode>>;

/** The login, answered.
 *
 *  The house rule is that every required field in this template ships filled
 *  in, and a login screen is where that rule earns the most: the demo has
 *  exactly one working password, and a reviewer who cannot guess it never sees
 *  the signed-in state the right-hand panel was built for.
 *
 *  It costs the error states nothing. Clear a field, change a character, type
 *  an address nobody here has, and the form refuses exactly as it would have —
 *  which is the half a buyer is looking at. */
export const defaultLogIn: LogIn = {
  email: account.email,
  password: account.password,
  remember: true,
};

export function validateLogIn(form: LogIn, entry: Entry): LogInErrors {
  const errors: LogInErrors = {};
  const email = form.email.trim().toLowerCase();

  if (!email) {
    errors.email = "The address you signed up with.";
  } else if (!looksLikeEmail(email)) {
    errors.email = "That address is missing an @ or a domain.";
  } else if (email !== account.email) {
    // The error worth having on a login screen, and the one most of them skip:
    // a working address that belongs to nobody. It carries the way out with it,
    // because *no account here* and no door to make one is a dead end drawn as
    // a sentence.
    errors.email = (
      <>
        No account here for that address.{" "}
        <Link
          href="/sign-up"
          className="underline underline-offset-4 hover:no-underline"
        >
          Make one
        </Link>
        , or check it for a typo.
      </>
    );
  }

  // A link request asks for an address and nothing else, so the password rules
  // do not run — a form refusing a field it is not showing is a form arguing
  // with itself.
  if (entry === "password") {
    if (!form.password) {
      errors.password = "And the password that goes with it.";
    } else if (form.password !== account.password) {
      errors.password = "That password does not match.";
    }
  }

  return errors;
}

/** Which side of the lesson somebody is signing up for. The whole page turns on
 *  it: the last field, the button, the panel opposite and where the button
 *  goes. */
export type Branch = "learn" | "teach";

export const branches: { value: Branch; title: string; line: string }[] = [
  {
    value: "learn",
    title: "I want lessons",
    line: "For me, or for somebody at my table.",
  },
  {
    value: "teach",
    title: "I want to teach",
    line: "An account now, and an application next.",
  },
];

export type Join = {
  branch: Branch;
  name: string;
  email: string;
  password: string;
  /** A `Subject` slug. One field, and it means two things: what a learner needs
   *  and what a tutor would teach. It is here rather than left to the page
   *  after because it is the only answer the panel opposite can do anything
   *  with, and a sign-up that asks four questions and shows nothing back is
   *  four questions long for no reason. */
  subject: string;
  agreed: boolean;
};

export type JoinErrors = Partial<Record<keyof Join, ReactNode>>;

/** Eight is the floor, and the meter is scored against it rather than beside
 *  it — a strength bar reading *Fair* over a rule that refuses the value is two
 *  opinions about one password. */
export const MIN_PASSWORD = 8;

const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"];

/** What the four segments under the password field are reading.
 *
 *  Length first and character classes second, in that order on purpose: a long
 *  lowercase phrase is a better password than a short one with a symbol bolted
 *  on, and a meter that says otherwise is teaching the visitor the wrong
 *  lesson. Nothing here is a claim about entropy; it is a hint, and the only
 *  thing that actually refuses is the floor. */
export function strength(value: string) {
  if (value.length < MIN_PASSWORD) return { score: 0, label: strengthLabels[0] };

  const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((rule) =>
    rule.test(value),
  ).length;

  let score = 1;
  if (value.length >= 12) score += 1;
  if (classes >= 2) score += 1;
  if (value.length >= 16 && classes >= 3) score += 1;

  return { score, label: strengthLabels[score] };
}

/** The subject list, as the site's dropdown wants it. The faculty rides along
 *  as the hint rather than the tutor count: a number held out beside *what
 *  would you teach* reads as how many people are already doing it, which is
 *  true, discouraging and not what the field is asking. */
export const subjectOptions = subjects.map((s) => ({
  value: s.slug,
  label: s.name,
  hint: s.faculty,
}));

/** The registration, answered — same rule as the login above, and one
 *  deliberate exception.
 *
 *  `agreed` opens **false**. A pre-ticked consent box is right for a demo and
 *  wrong the day a buyer ships it, so it is one boolean, it is named here, and
 *  leaving it alone is the whole edit. It is also the one rule on this form a
 *  visitor can reach without typing anything, which is how the error states get
 *  seen at all.
 *
 *  The name and address are somebody new on purpose. `account` is the address
 *  this site already has, and the form refuses it — so the default cannot be
 *  it, or the page would open refusing itself. */
export const defaultJoin: Join = {
  branch: "learn",
  name: "Tess Moreau",
  email: "tess.moreau@example.com",
  // Long, ordinary and lowercase, which is what the meter above is written to
  // reward. It scores three of four: there is somewhere left for it to go, so
  // the control has something to show a visitor who types into it.
  password: "lessons-on-tuesday",
  // The first subject in the index rather than a typed slug, so a buyer editing
  // lib/data cannot leave this form opening on a subject the site has dropped.
  subject: subjects[0].slug,
  agreed: false,
};

export function validateJoin(form: Join): JoinErrors {
  const errors: JoinErrors = {};
  const email = form.email.trim().toLowerCase();

  if (!form.name.trim()) {
    errors.name = "A name for the account, and for a tutor to greet.";
  }

  if (!email) {
    errors.email = "Lessons, receipts and messages all arrive here.";
  } else if (!looksLikeEmail(email)) {
    errors.email = "That address is missing an @ or a domain.";
  } else if (email === account.email) {
    // The mirror of the login's unknown address, and the same reasoning: the
    // sentence that names the problem also carries the door out of it.
    errors.email = (
      <>
        That address already has an account.{" "}
        <Link
          href="/sign-in"
          className="underline underline-offset-4 hover:no-underline"
        >
          Log in instead
        </Link>
        .
      </>
    );
  }

  if (form.password.length < MIN_PASSWORD) {
    errors.password = `${say(MIN_PASSWORD, true)} characters at least, and a phrase beats a puzzle.`;
  }

  if (!form.agreed) {
    errors.agreed = "We need this one ticked before we can open an account.";
  }

  return errors;
}
