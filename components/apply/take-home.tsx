"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Slider } from "@/components/ui/slider";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { dayParts } from "@/components/search/filter-params";
import { reach } from "@/components/reach";
import {
  lessonCost,
  lessonMinutes,
  medianRate,
  rateCeiling,
  rateFloor,
  keptOf,
  saalTake,
  schoolYearWeeks,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Every cell in the week, as `day-part`. The grid is 7 × 3 at every width —
 *  days down, the three day-parts across — rather than the other way round.
 *  Transposed for a phone it would have to be re-emitted in a different DOM
 *  order to keep 40px of hit area on the short axis, and a control that is two
 *  different grids at two widths is two controls to keep in step. Down the page
 *  also happens to be how a week is read. */
const cells = days.flatMap((d) => dayParts.map((p) => `${d}-${p.id}`));

/** A full week, and therefore the plot's scale. Nothing derives a limit from it
 *  — a tutor teaching every slot of every day is not a claim this page makes —
 *  but the bars need a fixed maximum to grow against, or filling the grid moves
 *  the axis instead of the bars and the picture never changes. */
const fullWeek = cells.length;

const presets: { label: string; pick: (cell: string) => boolean }[] = [
  {
    label: "Weekday evenings",
    pick: (c) =>
      !c.startsWith("Sat") && !c.startsWith("Sun") && c.endsWith("evening"),
  },
  {
    label: "Weekends",
    pick: (c) => c.startsWith("Sat") || c.startsWith("Sun"),
  },
];

/** What the section opens on: every weekday, morning to evening, and a Saturday
 *  either side of lunch. Seventeen lessons — the week of somebody doing this
 *  full time rather than a few evenings around a day job. It also opens the
 *  grid nearly lit, which a scattered handful of cells does not: a block with
 *  the weekend cut out of its corner reads as a week at a glance, and the only
 *  thing left to do to make it yours is switch hours off. The home page's band
 *  already answers five, ten, fifteen and twenty hours in the abstract, and an
 *  abstraction is what this control exists to replace. */
const opening = new Set(
  cells.filter((c) => !c.startsWith("Sun") && c !== "Sat-evening"),
);

export function TakeHome() {
  const [rate, setRate] = useState(medianRate);
  const [picked, setPicked] = useState<Set<string>>(opening);

  // Through `lessonCost`, never `rate × hours`. A rate on this site buys
  // `lessonMinutes`, and the one place that arithmetic is written is
  // lib/data/plans.ts — the home page's band multiplied its own way for eight
  // pages and was quoting a fifth under the checkout the whole time.
  const perLesson = lessonCost(rate, lessonMinutes);
  const lessons = picked.size;
  const gross = perLesson * lessons;
  // Through `keptOf`, never `gross * (1 - saalTake)`. Two call sites wrote the
  // same sum out by hand and /contact's closing card was about to be the third,
  // so it moved to lib/data/rates.ts beside the share it is derived from.
  const kept = keptOf(gross);
  const ceiling = perLesson * fullWeek;

  const toggle = (cell: string) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (!next.delete(cell)) next.add(cell);
      return next;
    });

  const width = (amount: number) => `${(amount / ceiling) * 100}%`;

  return (
    <section className={container}>
      {/* The reference's header row: heading left, one control top-right. Its
          control is a Get Started pill and this is a link, because the page's
          own ask is at the foot and a second pill on the way down would be the
          section interrupting itself to sell. */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[46rem]">
          <Eyebrow index={1}>What you take home</Eyebrow>
          <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
            Switch on the hours you could teach. The money follows the week, not
            the other way round.
          </h2>
        </div>
        <Link
          href="/pricing"
          className="group press inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          What a family pays
          <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-16">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setPicked(new Set(cells.filter(p.pick)))}
                className={cn(
                  reach,
                  "inline-flex h-9 items-center rounded-lg border border-border bg-card px-3.5 text-sm press outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                )}
              >
                {p.label}
              </button>
            ))}
            {lessons > 0 && (
              <button
                type="button"
                onClick={() => setPicked(new Set())}
                className={cn(
                  reach,
                  "inline-flex h-9 items-center rounded-lg px-2 text-sm text-muted-foreground press outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                )}
              >
                Clear
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-[3rem_repeat(3,minmax(0,1fr))] gap-1.5">
            <span aria-hidden />
            {dayParts.map((p) => (
              <p
                key={p.id}
                aria-hidden
                className="pb-1 text-center text-xs text-muted-foreground"
              >
                {p.label}
              </p>
            ))}

            {days.map((d) => (
              <div key={d} className="contents">
                <p
                  aria-hidden
                  className="flex items-center text-xs text-muted-foreground"
                >
                  {d}
                </p>
                {dayParts.map((p) => {
                  const cell = `${d}-${p.id}`;
                  const on = picked.has(cell);
                  return (
                    <button
                      key={cell}
                      type="button"
                      // A cell is on or off and the others are unaffected, so it
                      // is a checkbox rather than one of the site's radiogroups.
                      role="checkbox"
                      aria-checked={on}
                      aria-label={`${d}, ${p.label.toLowerCase()}`}
                      onClick={() => toggle(cell)}
                      className={cn(
                        "grid h-10 place-items-center rounded-sm border press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        on
                          ? "border-primary-ink bg-primary/10 text-primary-ink hover:bg-primary/15"
                          : "border-border bg-card text-transparent hover:bg-accent",
                      )}
                    >
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={14}
                        strokeWidth={2.5}
                        aria-hidden
                      />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium">Your rate</p>
              <p className="text-sm tabular-nums">
                <Money amount={rate} per="lesson" />
              </p>
            </div>
            <Slider
              className="mt-4"
              min={rateFloor}
              max={rateCeiling}
              step={1}
              value={[rate]}
              onValueChange={(v) => setRate((v as number[])[0])}
              thumbLabel="Your rate"
            />
            <p className="mt-4 text-xs text-muted-foreground">
              A rate here buys one {lessonMinutes}-minute lesson, so it is the
              lesson that is priced rather than the hour. The slider runs the
              whole marketplace, floor to ceiling.
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <p className="max-w-[16ch] text-sm text-muted-foreground">
            What you take home in a month, on this week
          </p>
          {/* Above the plot rather than beside it, which is the reference's own
              order read down a column instead of across a row. The figure is
              the answer and the bars are the working. */}
          <p className="mt-4 text-6xl tracking-tighter tabular-nums sm:text-7xl">
            <Money amount={kept * 4} />
          </p>
          {/* `text-pretty` because the sentence is built out of a figure that
              moves: at one lesson it is shorter than at twenty-one, and the
              column it sets in is 622px at 1440 and 440 at `lg`. Written to
              land two full lines at the widest of those, it was still free to
              drop a three-word orphan at any of the others — which is the one
              wrapping fault a fixed measure cannot answer, because the text is
              not fixed. */}
          <p className="mt-4 text-sm text-pretty text-muted-foreground">
            {lessons === 0 ? (
              <>
                Nothing yet. Switch on an hour you could teach and the plot
                below fills in.
              </>
            ) : (
              <>
                {lessons} {lessons === 1 ? "lesson" : "lessons"} a week at{" "}
                <Money amount={perLesson} />, on four weeks, with Saal&rsquo;s{" "}
                {Math.round(saalTake * 100)}% already taken off. A free first
                half hour is not counted here — nobody is paid for one, and you
                cap how many of them you take.
              </>
            )}
          </p>

          <div className="mt-12">
            {/* The dashed quarter grid the reference rules its plot with, and
                it is drawn behind both bars rather than under each — one plot,
                one scale, or the two lengths are not comparable. */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 flex justify-between"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="w-px border-l border-dashed border-border"
                  />
                ))}
              </div>

              <div className="relative">
                <p className="text-sm">What families pay</p>
                <div
                  className="mt-2 h-10 rounded-sm bg-foreground/10 transition-[width] duration-answer ease-answer motion-reduce:transition-none"
                  style={{ width: width(gross) }}
                />
                <p className="mt-8 text-sm font-medium">What you keep</p>
                {/* The second bar is drawn at the *first* bar's length and
                    filled to nine tenths of itself, rather than drawn short.
                    Two bars whose lengths differ by a tenth are two bars a
                    reader cannot tell apart — measured on the week this opens
                    on, 38% of the plot against 34% — and the whole of what this
                    section has to show is that tenth. Ending them level puts
                    the cut where it can actually be read: a tail in the same
                    grey as the bar above, lining up with it. */}
                <div
                  className="mt-2 h-10 rounded-sm bg-foreground/10 transition-[width] duration-answer ease-answer motion-reduce:transition-none"
                  style={{ width: width(gross) }}
                >
                  <div
                    className="h-full rounded-sm bg-primary transition-[width] duration-answer ease-answer motion-reduce:transition-none"
                    style={{ width: gross ? `${(kept / gross) * 100}%` : "0%" }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap justify-between gap-x-6 border-t border-border pt-3 text-xs text-muted-foreground">
              <span>
                The grey tail is Saal&rsquo;s {Math.round(saalTake * 100)}% —{" "}
                <Money amount={gross - kept} /> of this week
              </span>
              <span className="tabular-nums">
                <Money amount={ceiling} /> if you taught every slot
              </span>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
            <div>
              <dt className="text-sm text-muted-foreground">A week</dt>
              <dd className="mt-1.5 text-xl tracking-tight tabular-nums">
                <Money amount={kept} />
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">
                A school year, {schoolYearWeeks} weeks
              </dt>
              <dd className="mt-1.5 text-xl tracking-tight tabular-nums">
                <Money amount={kept * schoolYearWeeks} />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
