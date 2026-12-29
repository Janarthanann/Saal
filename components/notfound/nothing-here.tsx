import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BalanceScaleIcon,
  Book02Icon,
  Location01Icon,
  UserSearch01Icon,
} from "@hugeicons/core-free-icons";

import { TutorSearch } from "@/components/search/tutor-search";
import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { HoverArrow } from "@/components/site/hover-arrow";
import { siteMap } from "@/components/site/nav";

/** A glyph per destination, and this file adds nothing else to the row.
 *
 *  The four cards below are `siteMap[0]` — the header's *Find a tutor* column,
 *  which is exactly the set somebody who has landed on a 404 wants, and whose
 *  four notes are already written to one line at a column's width. Re-typing
 *  those labels here would be the fourth drawing of one list, which is the
 *  drift this project has already paid for twice: two footer rows pointing at a
 *  destination named a column away, and a second price list that was right
 *  until somebody edited either half.
 *
 *  Keyed by `href` rather than by index so reordering the column cannot hand a
 *  row somebody else's icon, and a destination with no glyph simply draws none
 *  rather than throwing. */
const glyphs: Record<string, typeof UserSearch01Icon> = {
  "/tutors": UserSearch01Icon,
  "/subjects": Book02Icon,
  "/near-you": Location01Icon,
  "/compare": BalanceScaleIcon,
};

const doors = siteMap[0].links;

export function NothingHere() {
  return (
    <section className={container}>
      {/* No `overflow-hidden`. The panel below is meant to break this edge, and
          a clip on the wrapper is how an overlap gets cut off exactly where it
          was drawn to escape. */}
      <div className="slab rounded-lg bg-foreground px-6 pt-14 pb-28 text-background sm:px-10 sm:pt-20 sm:pb-32 lg:px-16">
        <div className="max-w-[38rem]">
          {/* An inverted band has one ink level and no second one, so anything
              sitting back from the headline steps down in *size* at full
              strength rather than reaching for a `/70` — measured, that alpha
              runs under the contrast floor on this ground. */}
          <p className="text-xs font-medium tracking-widest uppercase">
            404 · Page not found
          </p>
          {/* Oversized, which is the reference's own weighting: its headline
              is the largest thing on the page and everything under it is set at
              a size that stays out of its way. On an inverted band that is not
              a preference — size is the only lever the ground leaves, since
              there is no second ink to step down to. */}
          <h1 className="mt-6 text-4xl tracking-tighter text-balance sm:text-5xl lg:text-6xl">
            That page is gone.
          </h1>
          {/* The one sentence, and it is written for the way somebody actually
              arrives here: a marketplace's most likely missing page is a
              profile whose slug has moved, so the useful thing to say is that
              the tutor has not moved with it. */}
          <p className="mt-5 max-w-[54ch] text-sm">
            Whoever you were looking for probably is not. Every tutor who has
            cleared the checks is still on the roster — start again below, or go
            back and take the long way round.
          </p>
          <div className="mt-9">
            <ArrowCta href="/" label="Back to the home page" tone="inverted" />
          </div>
        </div>
      </div>

      {/* The reference's card straddling the band's foot. The negative margin
          is a little over half the panel's height, so the split reads as
          deliberate at every width rather than as a card that failed to clear.

          The inset is the overlap. Built once at the container's full width,
          on the reasoning that a band, a panel and a card row starting at three
          different x is the toolbar-over-a-table fault — and it took the
          composition with it: a panel exactly as wide as the band covers the
          band's foot completely, so the dark simply ends where the white
          begins and the two read as the stacked boxes the overlap exists to
          prevent. An overlap is only an overlap where the thing underneath
          still shows. The reference holds its card in from one edge and runs it
          past the other; this holds it in from both, which is the same reading
          without a bleed. It keeps a reveal at every width rather than only
          above `sm` — a device written at one breakpoint and dropped at the
          next is the geometry with the idea taken out of it, and 16px against a
          327px column is the same proportion 32 is against 1200. */}
      <div className="relative z-10 mx-4 -mt-16 sm:mx-8 sm:-mt-20 lg:mx-12">
        <TutorSearch icons />
      </div>

      <div className="mt-14">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Or start somewhere that exists
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {doors.map((d) => {
            const glyph = glyphs[d.href];
            return (
              <li key={d.href}>
                <Link
                  href={d.href}
                  className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors outline-none hover:bg-accent active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {/* The chip and the mark on one row rather than the mark
                      pinned to the corner: at `p-6` an absolute `top-6` sits
                      eight pixels above a `size-9` chip's centre, and closing
                      that with a literal offset is a magic number where a flex
                      row is free. */}
                  <div className="flex items-center justify-between">
                    {glyph ? (
                      <span
                        aria-hidden
                        className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary-ink"
                      >
                        <HugeiconsIcon
                          icon={glyph}
                          size={18}
                          strokeWidth={1.5}
                        />
                      </span>
                    ) : (
                      // Holds the row's height so a destination with no glyph
                      // does not draw a card eight pixels shorter than the
                      // three beside it.
                      <span aria-hidden className="size-9" />
                    )}
                    <HoverArrow />
                  </div>
                  <p className="mt-6 font-medium transition-colors group-hover:text-primary-ink">
                    {d.label}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {d.note}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
