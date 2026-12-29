"use client";

import { useEffect, useState } from "react";

import { Slider } from "@/components/ui/slider";
import { Money } from "@/components/site/currency";
import {
  lessonCost,
  lessonLengths,
  lessonMinutes,
  packLessons,
  packPaidLessons,
  rateCeiling,
  rateFloor,
} from "@/lib/data";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

const perWeek = [1, 2, 3, 4] as const;

/** Where the two toggles rest. Exported because a section printing a figure of
 *  its own beside this panel has to be able to print the right one before the
 *  panel has reported anything — a first paint showing zero and correcting
 *  itself is a number the reader watched change for no reason. */
export const defaultWeek = 2;
export const defaultLength = 60;

/** What the calculator currently reads, for a section that has to print a
 *  figure of its own beside it. */
export type RateReading = {
  rate: number;
  length: number;
  week: number;
  perLesson: number;
  lessons: number;
  monthly: number;
};

/** One reading, worked out once. The panel calls it on every change and a
 *  caller calls it for the first render; two copies of this arithmetic is the
 *  fault the panel itself was just fixed for. */
export function readingFor(
  rate: number,
  length = defaultLength,
  week = defaultWeek,
): RateReading {
  const perLesson = lessonCost(rate, length);
  // Four weeks rather than 4.33: the line under the figure names the lesson
  // count, and a total that does not divide by the count it prints is the one
  // number a buyer will check and disbelieve.
  const lessons = week * 4;
  return { rate, length, week, perLesson, lessons, monthly: perLesson * lessons };
}

// Lessons a week × length × the tutor's rate, to a monthly figure. Reused on
// /pricing, /subjects/[slug] and, with the take-home line swapped in, on
// /become-a-tutor.
export function RateCalculator({
  /** What the slider opens on. A profile hands in its own tutor's rate: a
   *  calculator that opens at the site median on a page printing ₹58 is the
   *  page disagreeing with itself in one screenful. */
  startRate = 44,
  className,
  onChange,
}: {
  startRate?: number;
  className?: string;
  /** Reports every reading back to the section around it. /pricing prints a
   *  school year beside this panel, and a second copy of the arithmetic up
   *  there is a second answer waiting to disagree with the one down here. */
  onChange?: (reading: RateReading) => void;
}) {
  const [week, setWeek] = useState<number>(defaultWeek);
  const [length, setLength] = useState<number>(defaultLength);
  const [rate, setRate] = useState(startRate);

  // Through `lessonCost`, not by dividing by sixty. A rate on this site buys a
  // fifty-minute lesson — `lessonMinutes` says so in one place and the checkout
  // multiplies with it — so an hour is charged at 60/50 of the rate, and this
  // panel had been quoting a fifth under what /book/[slug] would take. Two
  // implementations of one piece of arithmetic is the defect no page can show
  // you: both look right, and only a reader who reaches the card finds out.
  const { perLesson, lessons, monthly } = readingFor(rate, length, week);
  const packSaving = perLesson * (packLessons - packPaidLessons);

  useEffect(() => {
    onChange?.({ rate, length, week, perLesson, lessons, monthly });
    // `onChange` is left out on purpose: a caller passing an inline arrow would
    // otherwise re-fire this on every render of the page above it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, length, week, perLesson, lessons, monthly]);

  const seg =
    `h-9 flex-1 rounded-md text-sm font-medium tabular-nums press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`;

  return (
    <div className={cn("flex flex-col", className)}>
      <div>
        <p className="text-sm font-medium">Lessons a week</p>
        <div
          role="radiogroup"
          aria-label="Lessons a week"
          className="mt-2 flex gap-1 rounded-lg bg-accent p-1"
        >
          {perWeek.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={week === n}
              onClick={() => setWeek(n)}
              className={cn(
                seg,
                week === n
                  ? "bg-card text-foreground shadow-soft active:shadow-none"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium">Lesson length</p>
        <div
          role="radiogroup"
          aria-label="Lesson length"
          className="mt-2 flex gap-1 rounded-lg bg-accent p-1"
        >
          {lessonLengths.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={length === l}
              onClick={() => setLength(l)}
              className={cn(
                seg,
                length === l
                  ? "bg-card text-foreground shadow-soft active:shadow-none"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l} min
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-medium">Your tutor&rsquo;s rate</p>
          <p className="text-sm tabular-nums">
            <Money amount={rate} per="hr" />
          </p>
        </div>
        <Slider
          thumbLabel="Your tutor's rate"
          className="mt-4"
          min={rateFloor}
          max={rateCeiling}
          step={1}
          value={[rate]}
          onValueChange={(v) => setRate((v as number[])[0])}
        />
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <p className="text-4xl tracking-tighter tabular-nums">
          <Money amount={monthly} per="mo" />
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {lessons} lessons a month, at <Money amount={perLesson} /> each — a{" "}
          {length}-minute lesson against a rate quoted for {lessonMinutes}. A
          ten-lesson pack takes <Money amount={packSaving} /> off that.
        </p>
      </div>
    </div>
  );
}
