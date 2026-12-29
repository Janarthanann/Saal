"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon } from "@heroicons/react/24/outline";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { RateCalculator } from "@/components/pricing/rate-calculator";
import { bandsFor, type Subject, type SubjectPage } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SubjectCost({
  subject,
  atBand,
}: {
  subject: Subject;
  atBand: SubjectPage["atBand"];
}) {
  const testPrep = subject.faculty === "Test prep";
  const rows = bandsFor(subject.levels, testPrep);
  // The bands run in price order, which puts Test prep last — and it is the
  // band a visitor on an SAT page is actually buying, so on those four the
  // panel opens on it rather than on the school year underneath it. Opening on
  // High school there would answer a question about algebra homework.
  const [open, setOpen] = useState(testPrep ? rows.length - 1 : 0);
  const { band, levels } = rows[open];

  const query = new URLSearchParams({ subject: subject.slug });
  if (levels.length) query.set("level", levels.join(","));

  return (
    <section className={container}>
      {/* The head is inside the left column rather than across the top, so
          the panel opposite opens level with the eyebrow instead of starting
          two hundred pixels down a column of its own. */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div className="lg:w-[42%] lg:shrink-0">
          {/* The reference's header row is down to its left half. The short
              line of reassurance that stood out at the right — *no service fee
              on top, ever* — left 421px of nothing between itself and a
              heading half its height, which is a row held apart rather than a
              row balanced. Its claim was the only place on this page that said
              Saal adds nothing, so it moved into the lede below rather than
              off the page, reading as part of the sentence that sets up the
              bands instead of as a caption pinned to the far margin. */}
          <Eyebrow index={3}>What it costs</Eyebrow>
          {/* The measure is on the heading, not on the block around it. `ch` is
              the width of a `0` in the element's *own* font, so up on a wrapper
              it is read in the body's 16px while the line inside runs at 36 —
              a 20ch cap came out 212px, nine characters of this heading rather
              than twenty. It still caps inside the column, where the sentence
              would otherwise set as one long line. */}
          <h2 className="mt-3 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Priced by level, not by subject.
          </h2>

          {/* The 576px cap is kept and no longer binds: the column is narrower
              than that at every width, so the measure is now the column's. It
              stays because it is the paragraph's own limit rather than the
              layout's, and a column that widens later should not widen this.

              `text-balance` earns its place for the same reason it did across
              the full width — the sentence's joints are the fee claim, the
              bands and the figure, and balancing lands the breaks on them. */}
          <p className="mt-6 max-w-xl text-base text-balance text-muted-foreground">
            Tutors set their own rate and Saal adds nothing on top of it. These
            are the bands they set it inside, the same in every subject, and the
            lowest anyone charges to teach {subject.name} is{" "}
            <Money amount={subject.fromRate} per="hr" />.
          </p>

          {/* The reference's cream container with its rows inside it, read down
              the ladder: a sunken rail holding cards. Two rungs apart, so
              nothing here is outlined. */}
          <div
            role="radiogroup"
            aria-label="Level"
            className="mt-10 flex flex-col gap-2 rounded-lg bg-accent p-2"
          >
            {rows.map((r, i) => {
              const on = i === open;
              return (
                <button
                  key={r.band.level}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setOpen(i)}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-md bg-card p-4 text-left transition-shadow outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    on ? "shadow-soft active:bg-muted" : "hover:shadow-soft active:bg-muted",
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium">
                      {r.band.level}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground tabular-nums">
                      <Money amount={r.band.low} /> to{" "}
                      <Money amount={r.band.high} per="hr" />
                    </span>
                  </span>
                  {/* The reference's filled check against its grey dots. The
                      unselected state is a ring rather than a disc, so the two
                      differ in shape as well as in fill and the row still reads
                      as chosen with the colour off. */}
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full border transition-colors",
                      on
                        ? "border-foreground bg-foreground text-background"
                        : "border-border",
                    )}
                  >
                    {on && <CheckIcon aria-hidden className="size-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* The reference's note under the selector, in the same slot and
              doing the same job: the one term that applies whichever row is
              lit. It is the cancellation window rather than the free half
              hour — that claim is made three times two sections down, and a
              page that repeats its best term four times stops being believed
              on any of them. */}
          <p className="mt-6 text-sm text-muted-foreground">
            Move or cancel any lesson up to twelve hours ahead at no charge, and
            the card is charged the morning after a lesson happens.{" "}
            <Link
              href="/pricing"
              className="font-medium text-primary-ink underline-offset-4 hover:underline"
            >
              Packages and refunds
            </Link>
            .
          </p>
        </div>

        <div className="min-w-0 flex-1 rounded-lg border border-border bg-card p-6 sm:p-8">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {band.level}
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="text-4xl tracking-tighter tabular-nums sm:text-5xl">
              <Money amount={band.median} per="hr" />
            </p>
            <p className="text-sm text-muted-foreground">
              what most tutors charge here
            </p>
          </div>
          <p className="mt-4 max-w-[52ch] text-sm text-muted-foreground">
            {atBand[band.level] ?? band.note}
          </p>

          {/* Remounted on the band, not re-rendered: the calculator holds its
              own rate in state and opens on `startRate`, so without the key it
              would keep the first band's number after the row under it changed
              — one panel disagreeing with the row that opened it. */}
          <RateCalculator
            key={band.level}
            startRate={band.median}
            className="mt-6 border-t border-border pt-6"
          />

          <div className="mt-8">
            <ArrowCta
              href={`/tutors?${query}`}
              label="See tutors at this level"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
