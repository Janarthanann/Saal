"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { say, team } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ThePeople() {
  const [open, setOpen] = useState(0);
  const who = team[open];

  return (
    <section className={container}>
      {/* The reference opens on a dashed rule with its label under it. The rule
          is kept and the label is the site's own eyebrow. */}
      <div className="border-t border-dashed border-border pt-6" />
      <Eyebrow index={4}>The people</Eyebrow>

      {/* Three children, placed rather than nested, so the phone reads
          intro → rows → card and the desktop still gets the reference's
          diagonal: copy top-left, rows down the right, the card at the foot of
          the left column. A nested left column would put the quote above the
          rows on a phone, which is a card answering a question nobody has been
          given the controls to ask yet. */}
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 className="max-w-[26ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            The {say(team.length)} you are most likely to need
          </h2>
          <p className="mt-5 max-w-xl text-base text-muted-foreground">
            Every photograph on this site is a tutor who cleared five checks, so
            there are none of us here. What matters is not our faces but who
            picks up when a lesson goes wrong, and how fast.
          </p>
          <Link
            href="/trust-and-safety"
            className="group/link press mt-8 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            How a report is handled
            <ArrowUpRightIcon className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>

        {/* The rows. A radiogroup rather than an accordion for the reason the
            syllabus rows on /subjects/[slug] already record: the open row
            cannot be closed, because the card beside it has to be showing
            somebody, so a control that says *press me to collapse this* would
            be doing nothing. Clicking the row you already picked is meant to do
            nothing, and that is what a radio means. */}
        <div
          role="radiogroup"
          aria-label={`The ${team.length} people you can reach`}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          {team.map((p, i) => {
            const on = i === open;
            return (
              // The separator lives on the wrapper, not on the button, and that
              // is what lets the button carry a radius. A `rounded-sm` drawn on
              // an element that also owns its own `border-b` curves that rule
              // up at both ends by the radius, which reads as a rendering fault
              // rather than as a rounded row — so the hairline stays straight
              // out here and the fill rounds inside it.
              //
              // Both rules touching a hovered row then go, because a hovered row
              // is one object and a hairline running into its rounded shoulders
              // reads as the fill being clipped by something. Its own rule is
              // the first `:has()`; the rule that reads as its *top* edge
              // belongs to the row above, which is the second — `:has(+ …)` is
              // how a row asks about the one after it, since CSS has no way to
              // look backwards. `border-transparent` rather than `border-0`, or
              // the row under the pointer would shift by a pixel as it lit.
              <div
                key={p.id}
                className={cn(
                  "relative",
                  !on && "border-b border-border",
                  "has-[button:hover]:border-transparent",
                  "[&:has(+div_button:hover)]:border-transparent",
                )}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setOpen(i)}
                  className={cn(
                    "flex w-full items-baseline justify-between gap-4 rounded-sm px-4 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    // No `reach`: the shortest of these rows is 64px, so the
                    // drawn control already is the hit area.
                    on
                      ? "bg-foreground py-6 text-background active:bg-foreground/85"
                      : "py-5 hover:bg-muted active:bg-secondary",
                  )}
                >
                  <span
                    className={cn(
                      "min-w-0 tracking-tight",
                      on ? "text-xl sm:text-2xl" : "text-base",
                    )}
                  >
                    {p.name}
                  </span>
                  {/* The reference sets the role with a leading slash and no
                      space, which is what makes the two halves of the row read
                      as one line rather than as two columns. */}
                  <span
                    className={cn(
                      "shrink-0 text-sm",
                      on ? "" : "text-muted-foreground",
                    )}
                  >
                    /{p.role}
                  </span>
                </button>
              </div>
            );
          })}

          {/* The reference's oversized closing line, under the rows, set at the
              foot of the column so the section resolves downward. */}
          <p className="mt-14 text-right text-3xl tracking-tighter text-balance sm:text-4xl">
            You get a person.{" "}
            <span className="text-muted-foreground">Not a ticket number.</span>
          </p>
        </div>

        {/* The card the portrait used to overlap. It holds what the row cannot:
            where they sit, what lands on their desk, and one line in their own
            voice — which is the only part of a team section a reader has any
            use for once the photograph has gone. */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-end">
          <div className="rounded-lg border border-border bg-card p-8 sm:p-10">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Answers
            </p>
            <p className="mt-4 text-base">{who.answers}</p>

            <blockquote className="mt-8 border-t border-border pt-8">
              <p className="text-xl tracking-tight text-balance sm:text-2xl">
                “{who.quote}”
              </p>
              <footer className="mt-6 text-sm text-muted-foreground">
                {/* The style's split-weight line: one size, two weights, two
                    ink levels. */}
                <span className="font-medium text-foreground">{who.name}</span>
                {" · "}
                {who.role}, {who.city}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
