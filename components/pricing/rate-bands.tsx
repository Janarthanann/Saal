"use client";

import Link from "next/link";
import { CheckIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import { at } from "@/components/pricing/bands";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  rateBands,
  rateCeiling,
  rateFloor,
  subjects,
  type RateBand,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// Cheapest first. Grouped by faculty this would be the directory on /subjects
// drawn a second time; sorted by price it answers the question the section is
// in the middle of — where does my subject sit against the bands above.
const byPrice = [...subjects].sort(
  (a, b) => a.fromRate - b.fromRate || a.name.localeCompare(b.name),
);

function Track({ band, lit }: { band: RateBand; lit: boolean }) {
  return (
    // `--secondary` on every row, and it can be again: the chosen row used to
    // drop to `--muted` and take the rail's contrast down with it, and now
    // every card in the rail is the same white. A state that stops moving the
    // ground stops needing a mark that moves with it.
    <span
      aria-hidden
      className="relative block h-1.5 w-full rounded-full bg-secondary"
    >
      <span
        className={cn(
          "absolute inset-y-0 rounded-full transition-colors",
          lit ? "bg-primary" : "bg-primary/30",
        )}
        style={{
          left: `${at(band.low)}%`,
          width: `${at(band.high) - at(band.low)}%`,
        }}
      />
      {/* The median, and it is a vertical mark. Four drawings got here and
          each one ruled something out: a hard rectangle in `--foreground` read
          as a fault in the bar rather than a reading of it, a bead read as a
          slider thumb on a track that does not move, and an asterisk — correct
          about affordance, and still a footnote glyph sitting on a chart.
      
          What is left is the plainest thing that can mark a point on a scale,
          drawn with the two lessons the wrong ones paid for. Rounded ends,
          which is most of the difference between a scale mark and a chip of
          rectangle. And a colour per ground rather than one for both: it
          straddles a solid bar and the row's own surface, so it takes the
          strongest thing available on each — ink where the bar is pale, the
          page's own white where the bar is solid, and there it reads as a
          knock-out punched through it. */}
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors",
          lit ? "bg-card" : "bg-foreground",
        )}
        style={{ left: `${at(band.median)}%` }}
      />
    </span>
  );
}

export function RateBands({
  picked,
  onPick,
}: {
  picked: number;
  onPick: (i: number) => void;
}) {
  return (
    <section className={container}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        {/* The cap is on the heading, not on this column. `ch` is measured in
            the element's own font, so a `max-w-[26ch]` written up here would be
            26 characters of *body* text — about 280px — and the heading inside
            it is set at 36. */}
        <div>
          <Eyebrow index={1}>What a lesson costs</Eyebrow>
          <h2 className="mt-3 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Six bands, and every rate sits inside one.
          </h2>
        </div>
        <p className="max-w-[34ch] text-sm text-balance text-muted-foreground md:text-right">
          One axis, so the overlap shows: four of the six meet around fifty
          rupees.
        </p>
      </div>

      <p className="mt-6 max-w-[62ch] text-base text-muted-foreground">
        Tutors price themselves inside these ranges, and the ranges are the same
        in every subject. Pick the year you are buying for; everything below
        re-prices around it.
      </p>

      {/* The selector `/subjects/[slug]` draws for the same job, and the same
          job is the argument for the same shape: a sunken rail holding cards,
          rather than one card holding ruled rows. Two rungs between the rail
          and the cards, so nothing here is outlined — the chosen one is simply
          the card that has left the rail. */}
      <div
        role="radiogroup"
        aria-label="Rate band"
        className="mt-10 flex flex-col gap-3 rounded-lg bg-accent p-3 sm:gap-4 sm:p-4"
      >
        {rateBands.map((band, i) => {
          const lit = i === picked;
          return (
            <button
              key={band.level}
              type="button"
              role="radio"
              aria-checked={lit}
              onClick={() => onPick(i)}
              className={cn(
                "grid w-full cursor-pointer grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-4 rounded-md bg-card p-5 text-left transition-shadow outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto_auto]",
                // One cue and one only, and it is the cast: the chosen card has
                // left the rail, the rest are lying on it. Clicking the option
                // already chosen is meant to do nothing, so that card does not
                // move under the pointer either.
                lit ? "shadow-soft active:bg-muted" : "hover:shadow-soft active:bg-muted",
              )}
            >
              <span className="min-w-0">
                <span className="block text-base font-medium">
                  {band.level}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {band.note}
                </span>
              </span>

              <Track band={band} lit={lit} />

              <span className="text-sm tabular-nums lg:text-right">
                <span className="font-medium">
                  <Money amount={band.low} /> – <Money amount={band.high} />
                </span>
                <span className="mt-1 block text-muted-foreground">
                  most at <Money amount={band.median} />
                </span>
              </span>

              {/* The subject page's filled check against its plain ring. The
                  unchosen state is a ring rather than a disc, so the two differ
                  in shape as well as in fill and the row still reads as chosen
                  with the colour off. */}
              <span
                aria-hidden
                className={cn(
                  "hidden size-6 shrink-0 place-items-center rounded-full border transition-colors lg:grid",
                  lit
                    ? "border-foreground bg-foreground text-background"
                    : "border-border",
                )}
              >
                {lit && <CheckIcon className="size-3.5" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* The axis, named once under the six rows rather than per row. Without
          it the segments are six bars of arbitrary length; with it they are six
          readings off one ruler. */}
      <div className="mt-3 flex justify-between text-xs text-muted-foreground tabular-nums">
        <span>
          <Money amount={rateFloor} /> — the lowest rate anyone teaches for
        </span>
        <span>
          <Money amount={rateCeiling} /> — the highest
        </span>
      </div>

      <div className="mt-14 sm:mt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="max-w-[26ch] text-xl tracking-tight text-balance">
            And the same question asked by subject
          </h3>
          <Link
            href="/subjects"
            className="group press inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
          >
            All sixteen subjects
            <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>

        {/* Two figures out of two populations, and a reader has no way to tell
            them apart on sight — the bands above are what the site charges at
            each level, and these are what one named person charges today. Both
            are right and one sentence is what stops them reading as a
            contradiction. */}
        <p className="mt-4 max-w-[68ch] text-sm text-balance text-muted-foreground">
          A band is a range; a figure below is a person — the least anyone asks
          to teach that subject, at any level. So Spanish opens at{" "}
          <Money
            amount={subjects.find((s) => s.slug === "spanish")?.fromRate ?? 26}
          />{" "}
          while its band starts higher.
        </p>

        {/* One ruled grid, not sixteen boxes, and now a framed one: the four
            outer lines belong to the wrapper, which is what lets them curve.
            Every internal line is still drawn exactly once by a cell's
            `border-r border-b`, and the `-mr-px -mb-px` slides the last
            column's and last row's copies of those out under the clip, where
            the frame draws them instead. A square block sitting between the
            rail above it and the page's other `rounded-lg` containers was the
            one shape here that had not been given a corner.

            Two columns and four, never three: the frame closes the bottom
            edge, so a row that only fills part of its width stops being a
            ragged end and becomes a hole inside a box. Sixteen divides by
            both. */}
        <div className="mt-6 overflow-hidden rounded-lg border border-border">
          <ul className="-mr-px -mb-px grid grid-cols-2 lg:grid-cols-4">
            {byPrice.map((s) => (
              <li key={s.slug} className="border-r border-b border-border">
                <Link
                  href={`/subjects/${s.slug}`}
                  className="flex h-full items-baseline justify-between gap-3 p-5 transition-colors sm:p-6 outline-none hover:bg-accent active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
                >
                  <span className="min-w-0 text-sm font-medium">{s.name}</span>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                    <Money amount={s.fromRate} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
