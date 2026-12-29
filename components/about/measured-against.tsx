"use client";

import { useState, type CSSProperties } from "react";

import { ChipRail } from "@/components/site/chip-rail";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  controlGroup,
  controlLabel,
  exclusions,
  resultWeeks,
  results,
  say,
  showResult,
  treatedLabel,
} from "@/lib/data";
import { cn } from "@/lib/utils";

/** A round number to end an axis on, from the largest bar it has to hold.
 *
 *  Derived rather than written into the data beside each result, because an
 *  `axisMax` typed next to a `value` is a second opinion about the same bar:
 *  edit the value and the axis it was chosen for goes stale silently, which is
 *  the drift rule with a chart attached. Four intervals, and the step is the
 *  nearest of 1, 2, 2.5 or 5 above a quarter of the range. */
function axisTop(largest: number) {
  const wanted = (largest * 1.25) / 4;
  const mag = 10 ** Math.floor(Math.log10(wanted));
  const n = wanted / mag;
  const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
  return step * 4;
}

// The hatch on the comparison bar. Not a rung and not a fill: the whole reading
// is *this is the group we did nothing to*, and a solid surface says the
// opposite however pale it is drawn. An alpha of the ink rather than a step of
// the ladder, for the reason the band rail on /pricing already records — the
// card it rests on and the page behind it are one rung apart, and a rung picked
// for either disappears against the other.
const hatch = {
  backgroundImage:
    "repeating-linear-gradient(-45deg, color-mix(in srgb, var(--foreground) 22%, transparent) 0 1.5px, transparent 1.5px 7px)",
};

export function MeasuredAgainst() {
  const [open, setOpen] = useState(0);
  const r = results[open];
  const top = axisTop(Math.max(r.value, r.against));
  const gained = r.value - r.against;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * top);

  return (
    <section className={container}>
      {/* The reference's header row: the heading at the left, the paragraph
          away at the right rather than under it. */}
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow index={3}>Measured against</Eyebrow>
          <h2 className="mt-5 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            A result is a difference, so we publish the other half of it
          </h2>
        </div>
        <p className="max-w-xl text-base text-muted-foreground lg:pt-14">
          The home page prints what our students moved. Plenty of that is a term
          of school, so every result sits beside {controlGroup}. Only the gap
          belongs to a tutor.
        </p>
      </div>

      {/* The site's own rail rather than a fourth drawing of one. Hand-rolled
          here first, and the chips came out resting on `bg-card` — which is a
          1.02 whisper against the page, so on the screenshot they were three
          labels floating with no control under them. The rail solves that the
          way it always has: the chips rest on a white pill of their own, and
          6px of it around each is what makes a `bg-accent` hover legible. */}
      <ChipRail
        label="Which published result"
        align="start"
        className="mt-14"
        options={results.map((o) => o.figure)}
        value={r.figure}
        onSelect={(figure) =>
          setOpen(results.findIndex((o) => o.figure === figure))
        }
      />

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,34fr)_minmax(0,66fr)] lg:gap-16">
        {/* The reference's oversized figure, and it is deliberately not the one
            the home page leads with. The headline number is the tutored group's
            own movement; this is what is left once the comparison group is
            taken off it, and the two pages therefore print two numbers about
            one study. That is the derived-against-derived fault unless the page
            says which is which, so the label under the figure does. */}
        <div>
          <p className="text-sm text-muted-foreground">
            What {say(resultWeeks)} weeks of lessons added
          </p>
          <p className="mt-4 text-6xl tracking-tighter tabular-nums sm:text-7xl">
            {gained > 0 && "+"}
            {showResult(gained, r)}
          </p>
          <p className="mt-6 max-w-[36ch] text-sm text-muted-foreground">
            {r.figure} against {showResult(r.against, r)} for the comparison
            group, over the same {say(resultWeeks)} weeks. From{" "}
            {r.students.toLocaleString("en-US")} students.
          </p>
        </div>

        {/* The chart. Two bars ending on one axis, the top one hatched and the
            bottom one filled — which is the whole comparison, because two
            lengths a reader has to measure against each other is not one. */}
        <div>
          <Bar
            label={controlLabel}
            value={r.against}
            top={top}
            text={showResult(r.against, r)}
            style={hatch}
            fill="border border-border"
          />
          <Bar
            label={treatedLabel}
            value={r.value}
            top={top}
            text={showResult(r.value, r)}
            className="mt-10"
            fill="bg-primary text-primary-foreground"
          />

          {/* The axis. Dashed gridlines behind the bars in the reference; here
              they sit under them, because a dash crossing a hatched bar reads
              as a third texture. */}
          <div className="mt-6 border-t border-border pt-3" aria-hidden>
            <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
              {ticks.map((t) => (
                <span key={t}>{showResult(t, r)}</span>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              {r.unit}
            </p>
          </div>
        </div>
      </div>

      {/* What the measurement throws away. Three lines on one ruled row, at the
          foot, because a reader wanting them is a reader who has already looked
          at the bars and gone looking for the catch.

          One heading over the row rather than the same label on each cell: three
          identical eyebrows reading *Not counted* is a label repeated, not a
          column head, and it spends the densest chrome on the page on saying one
          thing three times. */}
      <div className="mt-16 sm:mt-20">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Not counted, in either group
        </p>
        <ul className="mt-6 grid divide-y divide-border border-t border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {exclusions.map((line) => (
            <li key={line} className="py-8 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <p className="text-sm">{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// One bar, its label above it and its figure inside the end. Extracted because
// there are two of them and they differ only in fill — the second use is a
// component, and hand-rolling the pair is how the two stop agreeing about their
// own height.
function Bar({
  label,
  value,
  top,
  text,
  fill,
  className,
  style,
}: {
  label: string;
  value: number;
  top: number;
  text: string;
  /** The bar itself. Separate from `className`, which is the row — one prop for
   *  both put the second bar's `mt-10` inside its own box, where it pushed the
   *  fill down and closed the gap the margin was there to open. */
  fill?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className}>
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-3 h-12">
        <div
          style={{ width: `${(value / top) * 100}%`, ...style }}
          className={cn(
            "flex h-full min-w-[4.5rem] items-center justify-end rounded-control px-5 text-sm tabular-nums",
            fill,
          )}
        >
          {text}
        </div>
      </div>
    </div>
  );
}
