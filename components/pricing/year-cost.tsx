"use client";

import { useState } from "react";

import {
  RateCalculator,
  readingFor,
  type RateReading,
} from "@/components/pricing/rate-calculator";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  packLessons,
  packPaidLessons,
  schoolYearWeeks,
  sprintLessons,
  termWeeks,
  type RateBand,
} from "@/lib/data";

export function YearCost({ band }: { band: RateBand }) {
  // Seeded rather than left empty. The panel reports on its first effect, so a
  // null start would paint a zero and correct it a frame later — and the seed
  // and the panel share one function, so the two cannot open on different
  // numbers. Remounted on the band by a key upstairs, which is what resets both.
  const [r, setR] = useState<RateReading>(() => readingFor(band.median));

  const year = r.perLesson * r.week * schoolYearWeeks;
  const term = r.perLesson * r.week * termWeeks;
  const sprint = r.perLesson * sprintLessons;
  // How many whole packs a year of this holds, and what the tenth free lesson
  // in each is worth. Floor, not round: a saving quoted on a pack the year does
  // not reach is a discount nobody can take.
  const packs = Math.floor((r.week * schoolYearWeeks) / packLessons);
  const packOff = r.perLesson * packs * (packLessons - packPaidLessons);

  const parts = [
    {
      label: `A term, ${termWeeks} weeks`,
      amount: term,
      note: `${r.week * termWeeks} lessons`,
    },
    {
      label: `${sprintLessons} lessons before an exam`,
      amount: sprint,
      note: "however you space them",
    },
  ];

  return (
    <section className={container}>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="min-w-0">
          <Eyebrow index={3}>A year of it</Eyebrow>

          <h2 className="mt-3 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            The number nobody quotes you.
          </h2>
          <p className="mt-4 max-w-[44ch] text-base text-muted-foreground">
            Sold by the lesson and paid by the month, so nobody writes this
            figure down until it has already happened.
          </p>

          <p className="mt-10 text-5xl tracking-tighter tabular-nums sm:text-6xl">
            <Money amount={year} />
          </p>
          {/* Long enough to read as the figure's caption rather than as two
              stubs under it, and the words added are the ones that make 36
              legible: it is a school year and not a calendar one, which is the
              single assumption the whole section rests on. */}
          <p className="mt-4 max-w-[52ch] text-sm text-balance text-muted-foreground tabular-nums">
            {schoolYearWeeks} teaching weeks, a school year with the holidays
            out: {r.week * schoolYearWeeks} lessons at{" "}
            <Money amount={r.perLesson} /> each, {r.week} a week of {r.length}{" "}
            minutes.
          </p>

          {/* The reference's three-segment bar, doing arithmetic instead of
              paging: the track is the year the figure above names, and each
              segment is a shorter commitment measured against it. */}
          <dl className="mt-10 flex flex-col gap-5 border-t border-border pt-8">
            {parts.map((p) => (
              <div key={p.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm font-medium">{p.label}</dt>
                  <dd className="shrink-0 text-sm tabular-nums">
                    <Money amount={p.amount} />
                    <span className="text-muted-foreground"> · {p.note}</span>
                  </dd>
                </div>
                <div
                  aria-hidden
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
                >
                  <div
                    className="h-full rounded-full bg-primary/60"
                    style={{
                      width: `${Math.min(100, (p.amount / year) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </dl>

          {/* The saving had been stated as a fact about a year and never as
              something the reader has to do: seven packs is seven decisions,
              and a figure quoted without the condition attached to it is the
              class of arithmetic this page exists to stop. */}
          <p className="mt-8 max-w-[52ch] text-sm text-balance text-muted-foreground tabular-nums">
            The one lever is the pack: {packLessons} billed as {packPaidLessons}
            , and a year holds {packs} of them. Take every one and{" "}
            <Money amount={packOff} /> comes off.
          </p>
        </div>

        {/* The frame the reference draws around its portrait, kept as a plain
            card: the thing inside it is a control, and a control ringed by two
            sets of rules is a control competing with its own frame. */}
        <div className="min-w-0 rounded-lg border border-border bg-card p-6 sm:p-8">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Your own three numbers
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Opened on {band.level.toLowerCase()}. Move any of them and the year
            follows.
          </p>
          <RateCalculator
            startRate={band.median}
            onChange={setR}
            className="mt-6 border-t border-border pt-6"
          />
        </div>
      </div>
    </section>
  );
}
