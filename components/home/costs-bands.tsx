"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  Calendar03Icon,
  CreditCardIcon,
  RefreshIcon,
  Timer01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Slider } from "@/components/ui/slider";
import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Money } from "@/components/site/currency";
import {
  packLessons,
  packPaidLessons,
  rateBands,
  rateCeiling,
  rateFloor,
  type Level,
} from "@/lib/data";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

// The band's own name is what a parent calls the year; the filter on /tutors
// takes the shorter word. Test prep is a subject rather than a level, so its
// row links to the unfiltered list.
const toLevel: Record<string, Level | undefined> = {
  Elementary: "Elementary",
  "Middle school": "Middle",
  "High school": "High",
  "AP & Honors": "AP & Honors",
  "College & adult": "College",
  "Test prep": undefined,
};

const terms = [
  { icon: CreditCardIcon, text: "No service fee on the tutor's rate" },
  { icon: Timer01Icon, text: "The first thirty minutes are free" },
  {
    icon: RefreshIcon,
    text: `${packLessons} lessons billed as ${packPaidLessons}`,
  },
  { icon: Calendar03Icon, text: "Move or cancel free, 12 hrs ahead" },
];

const perWeek = [1, 2, 3, 4] as const;

// The slider runs the length of the marketplace rather than of one band — a
// track that stopped at the band's own ends could never leave it, and the rows
// on the left would have nothing to follow. Both ends come off `lib/data` now:
// /pricing draws the same span under six rows, and two hand-derived copies of
// one number are two numbers waiting for a band to move.

// Which row a dragged rate belongs to. Nearest median, not "the band whose
// range contains it": the ranges overlap four deep around fifty rupees, so
// containment has no single answer there. The medians climb, so the regions
// come out contiguous and in order — dragging right never sends the selection
// back up the list — and every rate still lands inside the range its own row
// prints, which is the number the reader is checking it against.
function bandAt(rate: number) {
  let best = 0;
  for (let i = 1; i < rateBands.length; i++) {
    const closer =
      Math.abs(rateBands[i].median - rate) <
      Math.abs(rateBands[best].median - rate);
    if (closer) best = i;
  }
  return best;
}

export function CostsBands() {
  // The rate is the state and the row is read off it, rather than the other
  // way round: the slider and the six rows are two ways of naming one number,
  // and holding both would let them disagree.
  //
  // It opens on the high school median — the band the most lessons are booked
  // in, and the one a visitor most often arrived to price.
  const [rate, setRate] = useState(rateBands[2].median);
  const [week, setWeek] = useState(2);

  const picked = bandAt(rate);
  const band = rateBands[picked];
  const lessons = week * 4;
  const monthly = rate * lessons;
  const level = toLevel[band.level];

  return (
    <section className={container}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-8">
        <div className="min-w-0">
          {/* One ink. The second half used to be set in muted, which is the
              two-tone heading every SaaS page opens with — and here it also
              spent the page's only third ink level on a clause that is not
              subordinate: the year you are in is the whole argument of the
              section. Every other heading on this page is one colour and
              earns its emphasis from a drawn mark or from nothing at all. */}
          <Eyebrow index={9}>Rates by level</Eyebrow>
          <h2 className="mt-3 max-w-[16ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            What a tutor costs, by the year you are in
          </h2>

          <div
            role="radiogroup"
            aria-label="Rate band"
            className="mt-8 flex flex-col gap-1.5 rounded-lg bg-accent p-1.5"
          >
            {rateBands.map((b, i) => (
              <button
                key={b.level}
                type="button"
                role="radio"
                aria-checked={i === picked}
                onClick={() => setRate(b.median)}
                className={cn(
                  "flex items-center gap-3 rounded-sm px-4 py-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  i === picked
                    ? "bg-card shadow-soft active:shadow-none"
                    : "hover:bg-card/60 active:bg-muted",
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium">{b.level}</span>
                    {i === 2 && (
                      <span className="rounded-lg bg-primary/5 px-2 py-0.5 text-xs font-medium text-primary-ink">
                        Most booked
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                    <Money amount={b.low} /> – <Money amount={b.high} /> a lesson
                  </span>
                </span>
                {/* The reference's radio: filled when chosen, a plain well
                    when not. */}
                <span
                  aria-hidden
                  className={cn(
                    "size-5 shrink-0 rounded-full transition-colors",
                    i === picked ? "border-[6px] border-primary-ink" : "bg-muted",
                  )}
                />
              </button>
            ))}
          </div>

          {/* Passive, and it is the hue that made it so: "Saal takes nothing
              on top" put this marketplace's name on the actor beside a panel
              now painted in this marketplace's colour, which is the design
              arguing with the sentence. Naming no actor leaves the fact — the
              displayed rate is the whole bill — and takes the claim of
              authorship off a number the tutor sets. */}
          <p className="mt-6 max-w-[46ch] text-sm text-muted-foreground">
            Every band is what the whole marketplace charges today, per
            fifty-minute lesson.{" "}
            <span className="font-medium text-primary-ink">
              Nothing is added on top
            </span>
            , so the figure on a profile is the figure you pay.
          </p>

          <Link
            href="/pricing"
            className="group press mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
          >
            The full price page
            <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>

        {/* The detail panel. Set apart because it is the answer and the column
            beside it is the question, and set in the brand hue rather than in
            the page's own ink.

            That trade is paid for in ink levels. On near-black the panel ran
            four — white at 100, 80, 70 and 60 reading 17.8, 11.6, 9.1 and 7.0
            against their ground. The green is a mid-tone, so the same four
            read 5.99, 4.49, 3.85 and 3.26, and everything below 85% is under
            the 4.5 floor. So the panel keeps two: full white for the two
            figures, and 85 for every word around them. What used to be three
            steps of grey is now one step plus the type scale — 48px, 30px,
            14px, 12px — which is the honest way to rank text on a ground this
            light anyway. */}
        <div className="flex min-w-0 flex-col justify-between gap-8 rounded-lg bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              {/* The word changes with the number under it. Left at
                  "Median", the line would go on claiming a figure the reader
                  had just dragged away from. */}
              <p className="text-xs tracking-widest text-primary-foreground/85 uppercase">
                {rate === band.median ? "Median" : "Your rate"},{" "}
                {band.level.toLowerCase()}
              </p>
              <p className="mt-5 flex items-baseline gap-1.5">
                <Money
                  amount={rate}
                  className="text-5xl tracking-tighter tabular-nums"
                />
                <span className="text-sm text-primary-foreground/85">
                  per 50 min
                </span>
              </p>
            </div>
            <ArrowCta
              tone="inverted"
              href={
                level ? `/tutors?level=${encodeURIComponent(level)}` : "/tutors"
              }
              label="See these tutors"
            />
          </div>

          {/* The rate, picked. The ui slider ships light-ground tokens —
              --muted for the track, --primary for the fill — and neither has a
              reading on the brand green, so the three parts are recoloured through
              its data-slot hooks rather than by keeping a second slider. */}
          <div>
            <Slider
              thumbLabel="Rate per lesson"
              min={rateFloor}
              max={rateCeiling}
              step={1}
              value={[rate]}
              onValueChange={(v) => setRate((v as number[])[0])}
              className="[&_[data-slot=slider-range]]:bg-primary-foreground/90 [&_[data-slot=slider-thumb]]:border-transparent [&_[data-slot=slider-thumb]]:bg-primary-foreground [&_[data-slot=slider-thumb]]:ring-primary-foreground/40 [&_[data-slot=slider-track]]:bg-primary-foreground/25"
            />
            <div className="mt-3 flex justify-between text-xs text-primary-foreground/85 tabular-nums">
              <span>
                <Money amount={rateFloor} /> lowest
              </span>
              <span>
                <Money amount={rateCeiling} /> highest
              </span>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/85">
              {band.note}
            </p>
          </div>

          <div className="border-t border-primary-foreground/20 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm">Lessons a week</p>
              <div
                role="radiogroup"
                aria-label="Lessons a week"
                // No track. On the near-black panel this rail had one — a
                // white wash at 10% — and on the green it cannot: any white
                // laid over this ground lifts it, and the unselected numbers
                // are white too. Measured, a /15 track puts them at 3.61:1 and
                // even a /10 track at full white only reaches 4.81, while on
                // the bare green /85 reads 4.84. So the panel is the track, the
                // way it is in the checks rail on a tutor's profile, and the
                // chosen number is the one thing raised out of it.
                className="flex gap-1 rounded-lg p-1"
              >
                {perWeek.map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={week === n}
                    onClick={() => setWeek(n)}
                    className={cn(
                      `h-9 w-11 rounded-md text-sm font-medium tabular-nums press outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground/40 ${reach}`,
                      week === n
                        ? "bg-primary-foreground text-primary"
                        : "text-primary-foreground/85 hover:text-primary-foreground",
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            {/* The unit is written here rather than passed to <Money>: its
                `per` renders in --muted-foreground, which is a light-ground
                ink and has no business on this panel. */}
            <p className="mt-5 flex items-baseline gap-1.5">
              <Money
                amount={monthly}
                className="text-3xl tracking-tighter tabular-nums"
              />
              <span className="text-sm text-primary-foreground/85">
                a month
              </span>
            </p>
            <p className="mt-2 text-sm text-primary-foreground/85 tabular-nums">
              {lessons} lessons a month at this rate. A {packLessons}-lesson
              pack takes <Money amount={rate} /> off it.
            </p>
          </div>

          <ul className="grid gap-3 border-t border-primary-foreground/20 pt-6 sm:grid-cols-2">
            {terms.map((t) => (
              <li key={t.text} className="flex items-start gap-2.5">
                <HugeiconsIcon
                  icon={t.icon}
                  size={16}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-primary-foreground/85"
                />
                <span className="text-sm text-primary-foreground/85">
                  {t.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
