"use client";

import { planNotes } from "@/components/pricing/plan-notes";
import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { reach } from "@/components/reach";
import {
  chargedToday,
  lessonLengths,
  lessonMinutes,
  plans,
  type RateBand,
} from "@/lib/data";
import { cn } from "@/lib/utils";


// The reference's three reassurance items, at the foot. Deliberately not the
// four terms the closing section carries: those are about undoing a booking,
// and these are about when the money actually moves — the one thing four price
// columns have no room to say.
const mechanics = [
  "Charged the morning after a lesson",
  "No card held on file",
  "Packs never expire",
];

export function PayWays({
  band,
  link,
  length,
  onLength,
}: {
  band: RateBand;
  link: { href: string; label: string };
  length: number;
  onLength: (m: number) => void;
}) {
  const rate = band.median;
  const notes = planNotes(rate, length);

  return (
    <section className={container}>
      <div className="flex flex-col items-center text-center">
        <Eyebrow index={2}>What you actually pay</Eyebrow>
        <h2 className="mt-3 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          Four ways to buy one person&rsquo;s hour.
        </h2>
        <p className="mt-5 max-w-[46ch] text-base text-muted-foreground">
          At{" "}
          <span className="font-medium text-foreground">
            <Money amount={rate} />
          </span>
          , what most {band.level.toLowerCase()} tutors charge. A rate buys{" "}
          {lessonMinutes} minutes; longer lessons are pro rata against that.
        </p>

        {/* The reference's billing toggle sits exactly here, between the copy
            and the row it changes. */}
        <div
          role="radiogroup"
          aria-label="Lesson length"
          className="mt-8 flex gap-1 rounded-lg bg-accent p-1"
        >
          {lessonLengths.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={length === l}
              onClick={() => onLength(l)}
              className={cn(
                `h-9 w-24 cursor-pointer rounded-md text-sm font-medium tabular-nums press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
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

      <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const { lines, total } = chargedToday(plan, rate, length);
          const marked = plan.id === "pack";

          return (
            <div
              key={plan.id}
              className={cn(
                // One card, one cue: a hairline where it rests, and the marked
                // one swaps that hairline for the brand hue rather than adding
                // a shadow next to it.
                "flex min-w-0 flex-col rounded-lg bg-card p-6",
                marked ? "border-2 border-primary-ink" : "border border-border",
              )}
            >
              {/* The badge takes a row of its own rather than the title's.
                  Beside the title it left `A 10-lesson pack` 126px of a word
                  that wants 140, and a title with nowhere to go breaks where it
                  can: `A 10-` on one line and the compound finished on the
                  next, which put that column's price a line below the three
                  beside it. Four receipts read as one row only if their figures
                  share a baseline.

                  Reserved in all four cards, empty in three, which is the same
                  move `min-h` makes under the price two elements down — the
                  height is the row's, so it cannot be paid for by whichever
                  card happens to be tallest. */}
              <div className="flex h-6 items-center">
                {marked && (
                  <span className="rounded-control bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-ink">
                    Best value
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg tracking-tight">{plan.title}</h3>

              <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <span className="text-4xl tracking-tighter tabular-nums">
                  {total === 0 ? "Nothing" : <Money amount={total} />}
                </span>
                <span className="text-xs tracking-widest text-muted-foreground uppercase">
                  {plan.unit(length)}
                </span>
              </p>

              <p className="mt-4 min-h-[3.25rem] text-sm text-muted-foreground">
                {plan.line}
              </p>

              <dl className="mt-5 flex flex-col gap-2.5 border-t border-border py-4">
                {lines.map((l) => (
                  <div
                    key={l.label}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <dt className="min-w-0 text-sm text-muted-foreground">
                      {l.label}
                    </dt>
                    <dd className="shrink-0 text-sm tabular-nums">
                      {l.amount < 0 ? (
                        <>
                          &minus;
                          <Money amount={-l.amount} />
                        </>
                      ) : (
                        <Money amount={l.amount} />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Ranked by a rule rather than by a size. Shrinking the line
                  was the other way to separate it and it cost more than it
                  bought: the size drop is only legible next to the receipt it
                  is being compared against, and it made the one sentence in
                  the card carrying a condition the hardest thing in the card
                  to read.

                  A second hairline costs nothing — the card is a receipt, and
                  a receipt is exactly the object that draws one rule under its
                  heading and another above its closing line. `mt-auto` keeps
                  the four sentences on one baseline; the `py-4` above pays for
                  the case where the tallest card leaves the rule nothing to
                  sit in. */}
              <p className="mt-auto border-t border-border pt-4 text-sm text-muted-foreground tabular-nums">
                {notes[plan.id]}
              </p>
            </div>
          );
        })}
      </div>

      {/* The reference's footnote line and its reassurance row, in that order.
          The one action on the section sits between them, because a row of four
          cards with no way out of it is a section that has stopped. */}
      <div className="mt-10 flex flex-col items-center gap-8 text-center">
        <p className="max-w-[44ch] text-base text-balance text-muted-foreground">
          These are the checkout&rsquo;s own figures. A column says what the
          receipt will say.
        </p>

        <ArrowCta href={link.href} label={link.label} />

        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {mechanics.map((m) => (
            <li
              key={m}
              className="text-xs font-medium tracking-widest text-muted-foreground uppercase"
            >
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
