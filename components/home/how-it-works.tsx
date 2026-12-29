"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bookmark02Icon,
  BrowserIcon,
  Calendar03Icon,
  CalendarCheckIn01Icon,
  CreditCardIcon,
  DiscountTag01Icon,
  FavouriteIcon,
  Note04Icon,
  SquareUnlock01Icon,
  Timer01Icon,
  UserGroupIcon,
  Video01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { container } from "@/components/site/container";
import { Ring } from "@/components/site/drawn";
import { Eyebrow } from "@/components/site/eyebrow";
import { tone } from "@/components/site/tone";
import { FaceFill } from "@/components/site/face";
import { rosterSize, steps } from "@/lib/data";
import { cn } from "@/lib/utils";

// One glyph per detail row, in the order the rows are written. Presentation,
// so it stays with the section rather than in lib/data.
const glyphs = [
  [FavouriteIcon, UserGroupIcon, BrowserIcon],
  [Note04Icon, CreditCardIcon, SquareUnlock01Icon],
  [Timer01Icon, Calendar03Icon, DiscountTag01Icon],
] as const;

// Three markers on the photograph, one per step, read as one person's way
// through them: a shortlist, the free intros, then the slot that came out of
// it. Numbers no other section on the page quotes, so nothing here has to
// agree with the trust strip.
//
// None of the three glyphs appears in `glyphs` above: the panel beside the
// photograph is drawing three of those at any moment, and the same mark twice in
// one view reads as a mistake rather than as a rhyme.
// The three nodes on the route, each in its own paper: sage, sky, peach in
// the order the steps run, and the one you are on goes solid in the brand
// hue — the way a route map fills the station you are standing at.
const stepTone = ["sage", "sky", "peach"] as const;

const marks = [
  {
    icon: Bookmark02Icon,
    label: "3 shortlisted",
    place: "top-5 left-5 sm:top-6 sm:left-6",
    only: null,
  },
  {
    icon: Video01Icon,
    label: "2 intros done",
    // Dropped on the stack, where the photograph is short and three markers
    // start covering the person in it.
    place: "top-1/2 right-5 -translate-y-1/2 sm:right-6",
    only: "hidden sm:flex",
  },
  {
    icon: CalendarCheckIn01Icon,
    label: "Tue · 5:00 PM",
    sub: "Held weekly",
    place: "bottom-5 left-5 sm:bottom-6 sm:left-6",
    only: null,
  },
] as const;

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section className={container}>
      <div className="mx-auto max-w-[42rem] text-center">
        <Eyebrow index={4}>How it works</Eyebrow>
        <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl">
          Three steps, and the first one costs <Ring>nothing</Ring>
        </h2>
      </div>

      {/* Wider gaps than a card grid takes, because the gap is where the
          route is drawn: a dashed hairline runs from each step to the next
          across the space between them, so the three read as one journey
          rather than three options. */}
      <div className="mt-12 grid gap-3 md:grid-cols-3 md:gap-8 lg:gap-12">
        {steps.map((s, i) => (
          // Phrasing content only inside the button — the number, the title
          // and the blurb are spans set to `block`, because a <p> or a <div>
          // in here is invalid and the browser reparses the tab around it.
          <button
            key={s.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn(
              // The edge is an outline rather than a border, and that is a
              // layout fix rather than a preference. A border is inside the
              // box: the selected step carries none and the other two do, so
              // pressing one moves its own number, title and blurb a pixel
              // out and the neighbour's a pixel in — three tiles twitching
              // every time the pair below them changes. An outline is drawn
              // outside the box and costs the layout nothing, so the edge can
              // come and go and nothing under it moves.
              "relative flex items-start gap-4 rounded-lg p-6 text-left outline-1 outline-solid transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
              i === active
                ? "bg-primary/5 outline-transparent active:bg-primary/10"
                : "outline-border hover:bg-accent active:bg-muted",
              // The dashed segment to the step before, drawn by the card it
              // arrives at, level with the node's centre — 24px of padding
              // and half a 40px chip.
              i > 0 &&
                "md:before:absolute md:before:top-11 md:before:right-full md:before:w-8 md:before:border-t md:before:border-dashed md:before:border-primary-soft md:before:content-[''] lg:before:w-12",
            )}
          >
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-full text-sm font-medium tabular-nums transition-colors",
                i === active
                  ? "bg-primary text-primary-foreground"
                  : tone[stepTone[i]],
              )}
            >
              {i + 1}
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block text-base font-medium",
                  i === active ? "text-primary-ink" : "text-foreground",
                )}
              >
                {s.title}
              </span>
              <span className="mt-2 block text-sm text-muted-foreground">
                {s.card}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg lg:aspect-square">
          {/* The source is 16:9 and the box is square, so cover scales to the
              box's height and throws the sides away — the frame the browser
              needs is a third wider than the box. `sizes` is that covered
              width, not the box's, or the crop arrives upscaled. */}
          <FaceFill
            hash="QmVMua1pb8dmDSH5ptFAtxKtsyKpoi8unkmnCv3U7ThGWf"
            alt="A woman in glasses working at a laptop, at a desk surrounded by houseplants"
            sizes="(min-width: 1024px) 60rem, 134vw"
            w={2000}
          />

          {marks.map((m) => (
            <div
              key={m.label}
              className={cn(
                // Uneven sides: the left is a circle, which carries its own
                // inset, so an equal 3.5 there reads as a hole. The right is a
                // text edge and takes the full step.
                "absolute flex items-center gap-2.5 rounded-lg bg-card py-2.5 pr-3.5 pl-2.5 shadow-soft-lg",
                m.place,
                m.only,
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/5 text-primary-ink">
                <HugeiconsIcon icon={m.icon} size={15} strokeWidth={1.5} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium whitespace-nowrap">
                  {m.label}
                </span>
                {"sub" in m && (
                  <span className="block text-xs whitespace-nowrap text-muted-foreground">
                    {m.sub}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-2xl tracking-tight sm:text-3xl">{step.title}</h3>
          <p className="mt-4 max-w-[52ch] text-base text-balance text-muted-foreground">
            {step.lede}
          </p>

          {/* No rules at all now. Two rows do not need dividing — the air
              between them already reads as a break, and a line drawn across a
              column that a heading and a button also stand in was the third
              horizontal in a stack of three. The glyph centres on the pair it
              labels rather than hanging off the first line. */}
          <ul className="mt-10">
            {step.rows.map((r, i) => (
              <li key={r.title} className="flex items-center gap-4 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/5 text-primary-ink">
                  <HugeiconsIcon
                    icon={glyphs[active][i]}
                    size={18}
                    strokeWidth={1.5}
                  />
                </span>
                <div>
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.line}</p>
                </div>
              </li>
            ))}
          </ul>

          <Button render={<Link href="/tutors" />} className="mt-10">
            Browse {rosterSize.toLocaleString("en-US")} tutors
          </Button>
        </div>
      </div>
    </section>
  );
}
