"use client";

import { useState } from "react";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { reach } from "@/components/reach";
import { decisions } from "@/lib/data";
import { cn } from "@/lib/utils";

// The arc, in one place, because the path the browser draws and the positions
// the four buttons sit at have to be the same curve — two descriptions of one
// shape is the drift rule with geometry instead of figures.
//
// A quadratic Bézier from (0,H) to (W,H) through a control point at H − 2·SAG
// *is* the parabola y = H − SAG·4t(1−t), exactly, so the path below and the
// arithmetic here cannot disagree. The wrapper carries the same aspect ratio as
// the viewBox, which keeps the scaling uniform — and that is what lets the
// tangent angle be computed in viewBox units and used as a CSS rotation without
// a correction term.
const W = 1000;
const H = 180;
const SAG = 150;

const nodes = decisions.map((d, i) => {
  const t = (i + 0.5) / decisions.length;
  const x = t * W;
  const y = H - SAG * 4 * t * (1 - t);
  // dy/dx along the curve. Negative on the left half, where the arc is still
  // climbing, which is the direction a label tilts.
  const slope = (-4 * SAG * (1 - 2 * t)) / W;
  return {
    ...d,
    left: (x / W) * 100,
    top: (y / H) * 100,
    angle: (Math.atan(slope) * 180) / Math.PI,
  };
});

export function FourDecisions() {
  const [open, setOpen] = useState(0);
  const shown = decisions[open];

  return (
    <section className={container}>
      {/* The one inverted band on this page. The reference is dark end to end
          and the style's translation table asks what the darkest thing in it
          was *for*: here it is a section marking a change of subject, which
          lands on a band rather than on a rung. It is drawn at the container's
          width with the radius a container takes. */}
      <div className="slab overflow-hidden rounded-lg bg-foreground px-6 py-14 text-background sm:px-10 sm:py-16 lg:px-16">
        {/* The eyebrow's brand ink is a mid-dark spruce and this ground is
            near-black, so it is overridden here rather than given a `tone` prop
            — one caller, one line, and the component keeps its one job. */}
        <Eyebrow index={2} className="text-background">
          Four decisions
        </Eyebrow>
        <h2 className="mt-5 max-w-[24ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          Every one of them cost us something we would rather have kept
        </h2>
        {/* No muted ink on this ground. The lede steps down in size at full
            strength, which is the rule the palette actually supports. */}
        {/* The last line of a wrapped block runs at least a third of the
            longest, and the first draft closed on *the price.* alone — three
            words under ninety characters. Fixed in the words rather than with
            `text-balance`: the second column is named instead of gestured at,
            which the section needed anyway. */}
        <p className="mt-4 max-w-xl text-sm">
          Three of the four are promises the rest of this site already makes.
          The column that is new is the second one: what each of them costs us
          to keep.
        </p>

        <div className="mt-12 h-px bg-background/20" aria-hidden />

        {/* --- The arc, from md up ------------------------------------------
            Below md the curve has no room: four labels across 340px would
            overlap before they were rotated, and a device written at one width
            and squeezed into another is the geometry with the idea taken out of
            it. The rail underneath is the same four options and the same
            handler — only the drawing changes. */}
        <div
          role="radiogroup"
          aria-label="Four decisions, by year"
          className="relative mx-auto mt-16 hidden aspect-[1000/180] w-full border-b border-background/20 md:block"
          style={{ maxWidth: `${W}px` }}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden
          >
            <path
              d={`M0,${H} Q${W / 2},${H - 2 * SAG} ${W},${H}`}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.25}
              strokeWidth={1.5}
              strokeDasharray="2 8"
              strokeLinecap="round"
            />
          </svg>

          {/* The drop line the reference runs from the open node down to its
              note. It moves with the selection, which is most of what makes the
              arc read as a control rather than as an illustration. */}
          <span
            aria-hidden
            className="absolute w-px border-l border-dashed border-background/30"
            style={{
              left: `${nodes[open].left}%`,
              top: `${nodes[open].top}%`,
              height: `${100 - nodes[open].top}%`,
            }}
          />

          {nodes.map((n, i) => {
            const on = i === open;
            return (
              <span key={n.id}>
                {/* The dot sits exactly on the path and is drawn rather than
                    written, so it takes an alpha the way every other mark on a
                    drawn surface here does — the ban on a second ink level is
                    about type. */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors",
                    on ? "bg-background" : "bg-background/35",
                  )}
                  style={{ left: `${n.left}%`, top: `${n.top}%` }}
                />

                {/* The label is the control, and its box runs from the year
                    down to the dot, so the dot is inside the hit area without
                    being a second target. Rotation is about the bottom edge,
                    which is what keeps that edge pinned to the node while the
                    label tilts to the tangent. */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setOpen(i)}
                  className={cn(
                    "absolute pb-5 tabular-nums transition-all outline-none active:opacity-70 focus-visible:ring-3 focus-visible:ring-background/40",
                    on
                      ? "text-3xl tracking-tighter lg:text-4xl"
                      : "text-xs",
                  )}
                  style={{
                    left: `${n.left}%`,
                    top: `${n.top}%`,
                    transform: `translate(-50%, -100%) rotate(${on ? 0 : n.angle}deg)`,
                    transformOrigin: "bottom center",
                  }}
                >
                  <span className="sr-only">
                    {n.year}: {n.title}
                  </span>
                  <span aria-hidden>{n.year}</span>
                </button>
              </span>
            );
          })}
        </div>

        {/* --- The same four, as a rail, below md --------------------------- */}
        <div
          role="radiogroup"
          aria-label="Four decisions, by year"
          className="mt-10 -my-2 flex gap-2 overflow-x-auto py-2 md:hidden"
        >
          {decisions.map((d, i) => {
            const on = i === open;
            return (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setOpen(i)}
                className={cn(
                  "shrink-0 rounded-control px-4 py-2 text-sm tabular-nums transition-colors outline-none focus-visible:ring-3 focus-visible:ring-background/40",
                  reach,
                  on
                    ? "bg-background text-foreground"
                    : "bg-background/10 hover:bg-background/20",
                )}
              >
                <span className="sr-only">
                  {d.year}: {d.title}
                </span>
                <span aria-hidden>{d.year}</span>
              </button>
            );
          })}
        </div>

        {/* The slab the drop line lands on. The reference centres a title and a
            two-line note under it; the title stays centred, and the note
            becomes the two columns the array is actually for — a decision and
            its price cannot be one paragraph. */}
        <div className="mx-auto mt-12 max-w-[52rem] md:mt-8">
          <p
            aria-live="polite"
            className="text-center text-2xl tracking-tighter text-balance sm:text-3xl"
          >
            {shown.title}
          </p>

          <div className="mt-10 grid gap-8 text-left sm:grid-cols-2 sm:gap-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase">
                What it means for you
              </p>
              <p className="mt-4 text-sm">{shown.forYou}</p>
            </div>
            {/* The column that makes the section worth building. It is drawn
                second and identically rather than smaller: a cost set in a
                footnote is a cost the page is embarrassed by. */}
            <div className="sm:border-l sm:border-background/20 sm:pl-12">
              <p className="text-xs font-medium tracking-widest uppercase">
                What it costs us
              </p>
              <p className="mt-4 text-sm">{shown.costs}</p>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <ArrowCta tone="inverted" href={shown.href} label={shown.link} />
          </div>
        </div>
      </div>
    </section>
  );
}
