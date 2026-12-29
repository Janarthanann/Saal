"use client";

import { useState } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { checkGlyphs } from "@/components/tutor/check-glyphs";
import { acceptanceRate, applicants, gates } from "@/lib/data";
import { cn } from "@/lib/utils";

// One mark per applicant, in the order the gates stop them: the first block is
// everybody the ID check turned away, the last is the eleven still teaching. So
// reading the grid left to right and top to bottom is reading the pipeline, and
// the shaded block walks down it as the rail is worked through.
//
// Built once at module scope rather than per render — it depends on nothing but
// the data, and the array is a hundred long.
const marks: (number | "through")[] = gates.flatMap((g, i) =>
  Array.from({ length: g.stopped }, () => i as number),
);
marks.push(...Array.from({ length: acceptanceRate }, () => "through" as const));

// A mark is one of three things and each is a fill, never an outline: a ring at
// this size draws two edges and a hole, and a hundred of them is a texture
// rather than a count. The pale one is an alpha of the ink rather than a rung —
// the card it sits on and the page behind it are one step apart, and a rung
// picked for either disappears against the other.
const tones = {
  past: "bg-foreground/10",
  open: "bg-primary/40",
  through: "bg-primary",
};

export function TheHundred() {
  const [open, setOpen] = useState(0);
  const gate = gates[open];

  return (
    <section className={container}>
      <div className="max-w-[46rem]">
        <Eyebrow index={1}>The hundred</Eyebrow>
        <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
          One mark, one applicant, shaded by the gate that stopped them
        </h2>
        {/* The second sentence went. It said *open a gate to read what it looks
            at*, which is the section narrating a control the reader is already
            looking at — the rail opens on its first row, its chevrons turn, and
            the grid redraws under the pointer. What survives is the one fact
            that has to arrive before the drawing makes sense: the order. */}
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          The checks run in order, so somebody who fails the degree check never
          sits the subject test.
        </p>
      </div>

      {/* One card holding the selector and the thing it opens, the way the
          profile's check rail does. Two loose columns would say the rail and
          the grid are two sections; they are one control, and the card is what
          says so. `overflow-hidden` so the rail's own hairlines stop at the
          radius rather than crossing it. */}
      <div className="mt-12 grid overflow-hidden rounded-lg border border-border bg-card lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]">
        {/* The rail. `role=radiogroup` rather than an accordion, and the house
            rule behind it is the syllabus rows on /subjects/[slug]: the open
            gate cannot be closed, because the grid beside it has to be shaded
            by something. A control whose current option does nothing when
            pressed is honest as a radio and a dead button as a disclosure, so
            the chevron points the same way in both states. */}
        <div
          role="radiogroup"
          aria-label="The five checks"
          className="min-w-0 p-5 sm:p-8"
        >
          {gates.map((g, i) => {
            const on = i === open;
            return (
              <div
                key={g.id}
                className="border-b border-border last:border-b-0"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setOpen(i)}
                  // No `reach`: the row is 80px tall, so the hit area is the
                  // control. `reach` is for the 36px chips.
                  //
                  // The hover lives on a named group rather than on the button.
                  // Every child here sets its own ink — the chip, the name, the
                  // count, the chevron — so a `hover:text-foreground` on the
                  // parent is inherited by nothing and does nothing, which is
                  // what it had been doing.
                  className="group/gate flex w-full items-center gap-4 py-5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {/* The glyph and the name step up together, and the ink is
                      the only thing that moves: the chip keeps `accent` so the
                      row's two surfaces stay where the ladder put them, and a
                      hover that changes ink alone is the quietest one this
                      style has. */}
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full transition-colors",
                      on
                        ? "bg-primary/10 text-primary-ink group-active/gate:bg-primary/15"
                        : "bg-accent text-muted-foreground group-hover/gate:text-foreground group-active/gate:bg-muted",
                    )}
                  >
                    <HugeiconsIcon
                      icon={checkGlyphs[i]}
                      size={18}
                      strokeWidth={1.5}
                    />
                  </span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 text-base transition-colors",
                      on
                        ? "font-medium"
                        : "text-muted-foreground group-hover/gate:text-foreground",
                    )}
                  >
                    {g.name}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 text-sm tabular-nums",
                      on ? "text-primary-ink" : "text-muted-foreground",
                    )}
                  >
                    &minus;{g.stopped}
                  </span>
                  <ChevronRightIcon
                    aria-hidden
                    className={cn(
                      "size-4 shrink-0 transition-transform motion-reduce:transition-none",
                      on ? "rotate-90 text-primary-ink" : "text-muted-foreground",
                    )}
                  />
                </button>

                {on && (
                  <div className="pb-6">
                    <p className="max-w-[52ch] text-sm text-muted-foreground">
                      {g.proves}
                    </p>

                    <dl className="mt-5 divide-y divide-border border-t border-border text-sm">
                      {[
                        ["Method", g.detail],
                        ["Run by", g.who],
                        ["Turnaround", g.takes],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-6"
                        >
                          <dt className="shrink-0 text-muted-foreground sm:w-28">
                            {label}
                          </dt>
                          <dd className="min-w-0">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    {/* The reference's progress rule, carrying what the grid
                        beside it cannot: the grid is cumulative over all five,
                        this is one gate on its own. The outer bar is who
                        reached it, the inner one is who left it. */}
                    <div className="mt-6">
                      <div className="h-2 rounded-lg bg-foreground/10">
                        <div
                          className="h-full rounded-lg bg-primary/40"
                          style={{ width: `${g.entering}%` }}
                        >
                          <div
                            className="h-full rounded-lg bg-primary"
                            style={{
                              width: `${(g.remaining / g.entering) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                      <p className="mt-2.5 text-xs text-muted-foreground tabular-nums">
                        <span className="font-medium text-foreground">
                          {g.entering} reached this check
                        </span>
                        , {g.remaining} came out of it
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* The tile, on the same card as the rail and divided from it by one
            hairline — under the rail on a phone, beside it from lg. The
            ten-across grid holds at every width: a mark is a fraction of the
            column rather than a fixed size, so the hundred stay square and stay
            a ten-by-ten from 375 up. */}
        <div className="border-t border-border p-5 sm:p-8 lg:border-t-0 lg:border-l">
          <div
            role="img"
            aria-label={`A hundred applicants: ${gate.name} stopped ${gate.stopped} of them, and ${acceptanceRate} cleared all five and teach on Saal.`}
            className="grid grid-cols-10 gap-1.5 sm:gap-2"
          >
            {marks.map((m, i) => (
              <span
                key={i}
                aria-hidden
                className={cn(
                  "aspect-square rounded-[16px] transition-colors duration-answer motion-reduce:transition-none",
                  m === "through"
                    ? tones.through
                    : m === open
                      ? tones.open
                      : tones.past,
                )}
              />
            ))}
          </div>

          {/* Named first and made the subject of the sentence: `31 of 100
              stopped at Subject test` needs a definite article the check names
              cannot all take, and every one of the five reads straight as an
              actor. */}
          <p className="mt-6 text-sm">
            <span className="font-medium">{gate.name}</span>{" "}
            <span className="text-muted-foreground tabular-nums">
              stopped {gate.stopped} of {applicants}
            </span>
          </p>

          {/* Under the grid rather than over it, because a legend is looked up
              once a reader has met a mark and wondered what it means. Two
              entries: the pale marks are everybody the other four gates
              stopped, and a third row saying so would be the section explaining
              its own background. */}
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            {[
              [tones.open, `Stopped here`],
              [tones.through, `Teaching on Saal today`],
            ].map(([tone, label]) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className={cn("size-2.5 rounded-[3px]", tone)}
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
