import Link from "next/link";
import {
  HangingClockIcon,
  MoneySafeIcon,
  Note04Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { HoverArrow } from "@/components/site/hover-arrow";
import { Money } from "@/components/site/currency";
import { tone } from "@/components/site/tone";
import {
  medianRate,
  metros,
  ratingHistogram,
  rosterSize,
  say,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// The three tiles carry the rule the marketplace set once; the four figures
// below carry the count it adds up to and what that count is made of. That
// split is the reference's — its tiles explain and its numbers total — and it
// is the one reading of this section that does not make the tiles a second
// printing of the row under them.
//
// Three rules and they divide the page's promise three ways: who is allowed to
// speak, what the price is, and what a visitor is signing up to.
//
// The first of the three used to be the five checks — *Five gates, not a badge*
// — and it came out because it was the third printing of one argument. {01}
// stands directly above this section and opens on *Five checks, none of them
// optional* over the hundred-to-eleven funnel; {06} is that funnel again at
// full length, gate by gate, with what each one found. A reader met the same
// number three times in six sections, twice of them back to back. The rule that
// replaced it is the one this page had never said out loud: /pricing's closing
// terms carry *No membership, no minimum, nothing to cancel*, and nothing on
// the home page carried it. It also completes the triad — the other two govern
// the review and the rate, and this one governs the commitment.
//
// All three glyphs are picked for this row rather than inherited, which is a
// change worth naming: the tiles used to borrow the site's own marks — the
// shield every verified badge draws, the star every rating draws — and now
// each one draws the thing its own rule is about instead.
//
// The clock is the commitment tile's, and what it has to say is that time
// passes and nothing is attached to it. A crossed repeat stood here first and
// made the same point by negation; the clock makes it without a slash, which
// matters in a row where nothing else is crossed out. The note is the review
// tile's, because what that rule governs is a thing somebody wrote, not the
// score it added up to — a star would have drawn the 4.8 in the figure row
// below instead of the sentence the tile is about.
//
// The safe is the rate tile's, and it is the second glyph tried there. A
// money-and-shield went in first and had to come out: on this site a shield
// means *verified* — it is what every badge draws, and two of them are on this
// page already — so a shield on the price tile put the section's own removed
// argument back in through a side door, in the one section that had just
// stopped making it. The safe carries the same idea, a figure that cannot be
// got at, without borrowing a mark that is spoken for.
const tiles = [
  {
    icon: HangingClockIcon,
    // Seventeen characters, and the count is the reason: the tile is drawn at
    // a width where twenty-three still sets on one line — *A review costs a
    // lesson* proves it — and twenty-six does not. A two-line title on the one
    // tile standing alone on its row, beside two that hold to one, is a
    // ragged group. The phrase is /pricing's own, off the same terms list the
    // rule came from.
    title: "Nothing to cancel",
    // Three lines, and it is the last word that buys them rather than the
    // length. The body sets at 14px in a 216px column; at 92 characters this
    // read *renews behind it* and wrapped to four, because `behind` is wide
    // enough to push `it.` onto a line of its own — an orphan under a tile
    // whose two neighbours stop at three lines, and this is the one tile
    // standing alone on its row, so the extra line has nothing to hide behind.
    // `after` is a character shorter and two narrower, and the line closes.
    line: "No membership and no minimum. Book a lesson when you want one, and nothing renews after it.",
    // `tone` rather than a pair of classes: a tint on this site is never
    // chosen at a call site, and the ink that may sit on it is the one the map
    // hands over with it.
    skin: tone.sage,
    place: "lg:col-start-3 lg:row-start-1",
  },
  {
    icon: Note04Icon,
    title: "A review costs a lesson",
    line: "Only a student who booked, paid for and turned up can leave one. Nothing else opens the form.",
    // The reference's near-black tile, and the one surface here that is not a
    // tint. The brand hue at full strength, which is the anchor the two pastels
    // are read against — three tints and the group would be wallpaper.
    skin: "bg-primary text-primary-foreground",
    place: "lg:col-start-2 lg:row-start-2",
  },
  {
    icon: MoneySafeIcon,
    title: "The rate is the rate",
    line: "The tutor sets it and keeps all of it. No service fee, no cut, nothing added at checkout.",
    skin: tone.butter,
    place: "lg:col-start-4 lg:row-start-2",
  },
];

// The quarter-round blocks the reference fills its empty cells with, and they
// are the composition rather than decoration on it: three colour tiles on a
// four-column grid leave five holes, and a hole that stays the page colour
// reads as a tile that failed to load.
//
// Two shapes and one of each idea. `bottom-left` is the motif — a square with
// one corner opened to a half-width radius — and the stepped one is the
// reference's own variant on it, a shallow bite out of the top right that
// stops the run of four cells across the top from closing into a bar. The
// radius is a percentage, so it stays a true quarter-circle at every width
// the square takes.
const blocks = [
  {
    place: "lg:col-start-4 lg:row-start-1",
    step: "[clip-path:polygon(0_0,66%_0,66%_17%,100%_17%,100%_100%,0_100%)]",
  },
  { place: "lg:col-start-1 lg:row-start-2", step: null },
  { place: "lg:col-start-3 lg:row-start-2", step: null },
];

/** The reviews behind the 4.8, summed rather than typed. Nine components print
 *  this number and every one of them types it; reviews.ts already warns that the
 *  histogram and the copy have to be re-added by hand when a row changes. They
 *  cannot disagree here. */
const reviewCount = ratingHistogram.reduce((n, r) => n + r.count, 0);

// The row the section closes on. Same four figures as the other two versions,
// in the same order, against the same four links — and built on the *page's*
// own results block rather than on the reference's row, which is a number over
// a hairline with a caps caption under it. Three figures set that way already
// stand eight sections below this one, and two rows of large numbers on one
// page have to read as one instrument: the same brand-screened numeral, the
// same caption under it, the same short restatement pinned to the foot, and no
// rule anywhere in it.
//
// `caption` is what the number is *made of*, never the rule that governs it —
// the rule is the tile above, and a section that prints the five checks in a
// tile and again under a figure is a section arguing with itself.
//
// All four are written to two lines and kept under ~66 characters, which is
// what two lines costs in the narrowest column this row ever draws — four
// across a 1200 container. A row where one caption runs to three lines and
// its neighbours stop at two has one column pushing its restatement down
// alone, and `mt-auto` cannot hide it: it aligns the feet, so the gap opens
// above instead. The length is the layout here, not the prose.
const figures = [
  {
    value: rosterSize.toLocaleString("en-US"),
    // No subject count in this line, and that is a finding rather than a
    // choice: `subjects.length` is 16 — twelve academic subjects plus the
    // four test-prep rows — while Subjects two sections down heads itself
    // *Twelve subjects*. Whichever is right, a section cannot print the
    // other one. Metros carries no such split.
    caption: `Live profiles this morning, across ${say(metros.length)} US metros and online.`,
    figure: `${rosterSize.toLocaleString("en-US")} tutors`,
    href: "/trust-and-safety",
  },
  {
    value: "4.8",
    caption: `The weighted mean of ${reviewCount.toLocaleString("en-US")} ratings, five stars down to one.`,
    figure: "4.8 out of 5",
    href: "/tutors",
  },
  {
    value: null,
    caption: "The middle of the roster's rates, for a fifty-minute lesson.",
    figure: null,
    href: "/pricing",
  },
  {
    value: "2 hrs",
    caption:
      "The median wait on a first message. Nine in ten come the same day.",
    figure: "2 hours to a reply",
    href: "/tutors",
  },
];

export function TrustStaggerTiles() {
  return (
    <section className={container}>
      {/* One grid holds the headline, the tiles and the blocks, so the stagger
          is placement rather than four nested wrappers. Below lg the blocks go
          — they fill gaps, and a single column has none — which is also what
          lets the tiles keep DOM order without a second copy of the markup. */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        <div className="md:col-span-3 lg:col-span-2 lg:row-start-1 lg:pr-10">
          {/* The page's h2, unchanged from the twelve above and below it —
              `text-3xl … sm:text-4xl` at the tightened track. The reference sets
              this line, its tile titles and its figure captions in condensed
              caps, and caps was the one thing here that could not be borrowed:
              the kit ships no condensed face, so Geist's caps read as a shout
              rather than as a face, and no other heading on this site is set in
              them. The identity this section keeps is the stagger and the
              blocks, which is the half of the reference that is a shape. */}
          <Eyebrow index={2}>The house rules</Eyebrow>
          <h2 className="mt-3 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Four numbers, and the rule that makes each one true
          </h2>
          <p className="mt-5 max-w-[38ch] text-base text-muted-foreground">
            The rules are what a marketplace decides once. The numbers are what
            they add up to this morning.
          </p>
        </div>

        {tiles.map((t) => (
          <div
            key={t.title}
            className={cn(
              "flex flex-col rounded-lg p-6 lg:aspect-square lg:p-7",
              t.skin,
              t.place,
            )}
          >
            <HugeiconsIcon icon={t.icon} size={30} strokeWidth={1.5} />
            {/* mt-auto rather than a spacer: the reference hangs its icon at
                the top of the tile and its words at the foot, and at lg the
                tile is a square with more height than the words need. */}
            <p className="mt-10 text-base font-medium lg:mt-auto lg:text-lg">
              {t.title}
            </p>
            <p className="mt-3 text-sm opacity-80">{t.line}</p>
          </div>
        ))}

        {blocks.map((b) => (
          <div
            key={b.place}
            aria-hidden
            className={cn(
              "hidden bg-accent lg:block lg:aspect-square lg:rounded-bl-[50%]",
              b.place,
              b.step,
            )}
          />
        ))}
      </div>

      {/* No rules between the columns and none under the numerals. The results
          block sets four figures apart on space alone and it is the stronger
          reading: a hairline under a number turns it into a table cell, and
          this row already has three coloured tiles overhead doing the work of
          separating things. `gap` rather than the results block's per-column
          padding, because that one is a full-bleed band whose first and last
          columns have to meet the container edge, and this one is already
          inside the container. */}
      <div className="mt-12 grid gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
        {figures.map((f) => (
          <Link
            key={f.href + f.caption}
            href={f.href}
            className="group flex flex-col outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {/* aria-hidden and the restatement at the foot carries the number,
                exactly as the results block does it: the dots are a background
                on transparent ink, so the glyph a reader hears and the glyph a
                reader sees are two different objects and only one of them
                should be announced. */}
            <span className="flex items-center gap-2 lg:gap-3">
              <span
                aria-hidden
                className="ghost-digits ghost-digits-brand bg-clip-text text-5xl tracking-tighter text-transparent transition-colors select-none group-hover:text-primary-ink group-active:text-primary-ink/70 motion-reduce:transition-none lg:text-6xl [&_span]:text-inherit"
              >
                {f.value ?? <Money amount={medianRate} />}
              </span>
              {/* The site's own hover mark, third caller, and here it is drawn
                  to the numeral rather than to a tile: `size-5` beside 60px of
                  figure would read as a footnote, so it takes a third of the
                  numeral's own size. In flow rather than absolute — it holds
                  its width at rest, so arriving moves nothing — and the caller
                  places it, which is the whole contract of that component.

                  The travel runs the other way here, and it is overridden at
                  the call site rather than in the component: the two tiles
                  that already draw this mark want it settling *into* a corner
                  it is pinned to, and beside a numeral the same motion reads
                  as the arrow retreating. So this one rests where it belongs
                  and steps out up-right on the hover, the way the CTA's stamp
                  does. */}
              <HoverArrow className="size-6 translate-x-0 translate-y-0 text-primary-ink group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1 lg:size-7" />
            </span>

            <p className="mt-5 text-sm text-balance text-muted-foreground">
              {f.caption}
            </p>
            {/* No underline on hover. The numeral fills its dots in with the
                brand hue and the arrow flies out beside it on the one hover —
                two halves of a single mark, both in the brand, rather than two
                signals — and a rule under this line would put back the
                hairline the row was rebuilt to lose. */}
            {/* `mt-auto` and no `min-h`. The results block floors its columns
                because its three captions are different lengths; these four are
                written to the same two lines, so a floor would only open a gap
                under every caption at once and `pt-8` is the whole distance
                wanted. mt-auto stays for the width where one of them wraps
                anyway — it keeps the four restatements on one line. */}
            <p className="mt-auto pt-8 text-xl tracking-tighter tabular-nums">
              {f.figure ?? <Money amount={medianRate} per="lesson" />}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
