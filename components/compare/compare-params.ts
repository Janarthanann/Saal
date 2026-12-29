import { tutorBySlug } from "@/lib/data";
import type { RawParams } from "@/components/search/filter-params";

// The columns, carried in the URL. No "use client" here on purpose, the same
// split filter-params.ts is built on: /compare reads its search params on the
// server and hands the parsed list to the browser as a prop, so this module has
// to be importable from both sides. A client module's exports arrive at a
// server component as references it may not call.

/** Three columns, and the ceiling is the table rather than a preference: a
 *  fourth column takes the row labels off the screen at every width the site is
 *  read at. The tray on /tutors holds the same number for the same reason. */
export const MAX_COLUMNS = 3;

/** What the table opens on when nothing has been asked for.
 *
 *  A comparison page whose first screen is an empty state is a page that shows
 *  a buyer nothing, and this one is reached from the footer and the nav as
 *  often as from a shortlist. So the demo is the default: arriving at
 *  `/compare` with no `?t=` puts three tutors in the table, and the first thing
 *  anyone sees is the thing the page does.
 *
 *  These three rather than the first three off the roster. Six of the eleven
 *  rows carry a mark for the column that wins them, and a demo where one tutor
 *  takes all six is a table with nothing to decide: every combination of three
 *  was scored, and this is one of two that mark all six rows with no column
 *  taking more than three. Theo wins rating, soonest slot and open hours,
 *  Desmond wins lessons taught and reply time, Marcus wins the rate — so the
 *  cheapest column is not the best-rated one, which is the whole argument for
 *  putting a table here rather than a sorted list.
 *
 *  In rate order, cheapest first, because that is the order a shortlist arrives
 *  in and it lays the table's tension out left to right. Marcus is one of the
 *  four tutors whose background check is inside its yearly re-run, and he is
 *  here on purpose: with three cleared badges the checks row draws three
 *  identical cells and reads as a row that does not do anything. */
export const DEMO_COLUMNS = ["marcus-bell", "desmond-whitaker", "theo-alvarez"];

/** The columns a URL is asking for.
 *
 *  Everything questionable is dropped rather than refused. `?t=` is a link
 *  people paste and edit, so a slug that no longer names a tutor, a repeat, and
 *  a fourth name all have to leave a table that still works — a compare page
 *  that 404s on a stale link is a shortlist somebody has lost. */
export function columnsFromParams(params: RawParams): string[] {
  const raw = Array.isArray(params.t) ? params.t[0] : params.t;

  // No `t` at all and a `t` that is there but empty are two different asks.
  // Absent is a visitor who has not picked anybody — the front door — and it
  // gets the demo. Present and empty is a table somebody has just cleared, and
  // re-seeding that would be the Clear button undoing itself on the next
  // reload. `compareHref` is what writes the empty one.
  if (raw === undefined) return DEMO_COLUMNS.filter((s) => tutorBySlug(s));

  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((slug, i, all) => slug && all.indexOf(slug) === i)
    .filter((slug) => tutorBySlug(slug) !== undefined)
    .slice(0, MAX_COLUMNS);
}

/** The link into the table, written once. The tray on /tutors and the page's
 *  own address bar are the same URL, and two places building it by hand is how
 *  one of them ends up with a `?tutors=` nobody reads. */
export function compareHref(slugs: string[]) {
  // An empty list keeps the key and drops the value, rather than dropping both:
  // a bare /compare is the front door and now means "show me the demo", so a
  // table cleared down to nothing has to say so in the URL to still be empty
  // after a refresh.
  return slugs.length ? `/compare?t=${slugs.join(",")}` : "/compare?t=";
}
