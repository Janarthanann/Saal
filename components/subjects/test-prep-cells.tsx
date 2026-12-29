import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar03Icon } from "@hugeicons/core-free-icons";

import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import { subjectBySlug, testPrep } from "@/lib/data";
import { cn } from "@/lib/utils";

// The four tests joined to their `Subject` row, so the count and the rate a
// cell prints are the same two numbers the catalogue above it printed and
// cannot be edited apart from them.
const cells = testPrep.map((t) => ({ ...t, subject: subjectBySlug(t.slug)! }));

export function TestPrepCells() {
  return (
    <section className={container}>
      <Eyebrow index={1}>Test prep</Eyebrow>
      {/* The reference's two-tone headline, read in ink levels rather than in a
          second hue: this palette spends its one vivid colour on the primary
          action, and a coloured half-sentence would spend it on a heading. */}
      <h2 className="mt-4 max-w-[24ch] text-3xl tracking-tighter text-balance sm:text-4xl">
        Test prep is bought against a date, not a school term
      </h2>

      {/* One frame, and every line inside it drawn exactly once: the right edge
          on the left-hand cells, the bottom edge on the top row. No cell holds
          a fill except the focal one, which is the reference's saturated tile
          translated to the one step this palette allows. */}
      <div className="mt-12 grid rounded-lg border border-border md:grid-cols-2">
        {cells.map((c, i) => {
          const focal = i === 0;
          return (
            <div
              key={c.slug}
              className={cn(
                "relative transition-colors",
                // Hover moves one rung, and which rung depends on what the cell
                // is resting on: the page for three of them, its own tint for
                // the focal one.
                focal ? "hover:bg-primary/15" : "hover:bg-accent",
                i < 3 && "border-b border-border",
                "md:border-b-0",
                i < 2 && "md:border-b",
                i % 2 === 0 && "md:border-r md:border-border",
                // The fill has to stop where the frame's corner does, or it
                // squares off a radius the border is still drawing round.
                focal && "rounded-t-lg bg-primary/10 md:rounded-tr-none",
              )}
            >
              <Link
                href={`/subjects/${c.slug}`}
                className={cn(
                  "group flex h-full flex-col rounded-[inherit] p-6 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-8",
                  focal ? "active:bg-primary/10" : "active:bg-muted",
                )}
              >
                {/* Stacked under sm: at 390 the price pill takes half the row and
                    "ISEE & SSAT" wrapped around a chevron centred between its two
                    lines, which reads as a glyph floating loose. */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <h3 className="flex items-center gap-1.5 text-2xl tracking-tight sm:text-3xl">
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full text-primary-ink",
                        focal ? "bg-card" : "bg-primary/5",
                      )}
                    >
                      <HugeiconsIcon
                        icon={subjectGlyph[c.slug as SubjectSlug]}
                        size={18}
                        strokeWidth={1.5}
                      />
                    </span>
                    {c.subject.name}
                    <ChevronRightIcon className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </h3>
                  <span
                    className={cn(
                      "inline-flex w-fit shrink-0 items-center rounded-control px-3 py-1 text-sm text-primary-ink tabular-nums sm:mt-1",
                      focal ? "bg-card" : "bg-primary/10",
                    )}
                  >
                    from&nbsp;
                    <Money amount={c.subject.fromRate} per="hr" />
                  </span>
                </div>

                <p className="mt-5 text-sm text-muted-foreground">{c.scale}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  <span className="tabular-nums">{c.subject.tutors}</span>{" "}
                  tutors prep it · {c.taken}
                </p>

                {focal && (
                  // The one fragment on the section, and it sits on the cell's
                  // own left edge with everything else in it. It broke the
                  // frame by 8px for a while, on the argument that an overlap
                  // is the cheapest depth cue there is — but a card 8px proud
                  // of a rule it is otherwise square with reads as a card that
                  // slipped, not one that was lifted. The cast is the cue.
                  <div className="mt-8 flex items-center gap-3 self-start rounded-lg bg-card p-3 pr-5 shadow-soft-lg">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary-ink">
                      <HugeiconsIcon
                        icon={Calendar03Icon}
                        size={16}
                        strokeWidth={1.5}
                      />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs text-muted-foreground">
                        Next national date
                      </span>
                      <span className="text-sm font-medium tabular-nums">
                        {c.nextDate}
                      </span>
                    </span>
                  </div>
                )}
              </Link>
            </div>
          );
        })}
      </div>

      <p className="mt-6 max-w-[72ch] text-sm text-muted-foreground">
        Every test tutor above has sat the paper they teach and scores practice
        sections against the published rubric.{" "}
        <Link
          href="/tutors?subject=sat"
          className="font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          See who is free before March
        </Link>
        .
      </p>
    </section>
  );
}
