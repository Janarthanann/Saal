import { redirect } from "next/navigation";

import { bookHref } from "@/components/site/nav";

// `/book` with nobody named. Kept as a URL rather than as the way in.
//
// `/book/[slug]` is the one dynamic route with nothing above it. Every other
// one has an index a visitor arrives through — `/subjects` above the subject
// pages, `/tutors` above the profiles — and a booking index would only be
// `/tutors` again, a second listing whose cards linked to checkouts instead of
// to people. So the flow is reached from a tutor's own panel, from a `/compare`
// column, from the four prices on a profile, and from the header.
//
// The header used to come through here, and the redirect it paid for was
// legible as a stutter — see `bookHref` in components/site/nav.ts, which is now
// what the nav points at and what this route sends anyone typing `/book` to.
// One constant, so the typed URL and the clicked link cannot disagree.
//
// A live product deletes this and the nav item beside it: somebody who has
// signed in and chosen a tutor is sent to theirs, not to ours.
export default function Page() {
  // `replace` — the default outside a Server Action, and the right one here.
  // Pushed, this route would sit in the history between the page a visitor came
  // from and the checkout, and Back would bounce them straight forward again.
  //
  // 307 rather than the 308 `permanentRedirect` would send: a browser caches a
  // permanent redirect for good, and this is a demo target the buyer repoints.
  redirect(bookHref);
}
