import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { outcomeDays, safetyReplyHours, say } from "@/lib/data";

// A, B, C, D, and the hours are part of the content rather than a flourish: a
// support path with no clock on it is a promise to answer eventually.
//
// Two of the four now read their figure out of `lib/data` rather than carrying
// it as a string. Four hours was written here twice — once in this array and
// once in the heading below it — and a third time inside `team` on /about, so
// one promise had three spellings and two of them were words. /contact would
// have been the fourth.
const steps = [
  {
    title: "You send it",
    when: "Any time",
    body: "The button is on every profile, on every lesson in your dashboard and at the foot of this page. Two sentences is enough to start one.",
  },
  {
    title: "A person reads it",
    when: `Within ${safetyReplyHours} hours`,
    body: "Seven days a week, and never a queue you have to chase. The tutor is not told who reported them.",
  },
  {
    title: "The calendar clears",
    when: "Same hour",
    body: "Anything involving a child, an address or money suspends the account that hour. Everything else pauses while we ask.",
  },
  {
    title: "You hear the outcome",
    when: `Within ${outcomeDays} working days`,
    body: "In writing, naming what we did about it. Lessons you paid for and did not get are refunded before the case closes.",
  },
];

const helps = [
  "The lesson date and the tutor's name",
  "Screenshots of anything said outside Saal",
  "What you want to happen, if you know",
];

export function ReportPath() {
  return (
    <section className={container}>
      {/* Centred over the slab, which is the reference's own arrangement: the
          panel is wide and dense, and a heading set left above it leaves the
          right half of the approach empty. */}
      <div className="mx-auto max-w-[46rem] text-center">
        <Eyebrow index={5}>Reporting</Eyebrow>
        <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
          Tell us, and a person reads it inside {say(safetyReplyHours)} hours
        </h2>
        <p className="mt-4 text-base text-balance text-muted-foreground">
          Every lesson on Saal carries a report button. Four things follow when
          somebody presses one.
        </p>
      </div>

      {/* `p-4` under `sm`, not `p-6`. This slab holds a card which holds a
          badge and a column, and at 320 those three frames plus the page's own
          gutter spent 180px before a word was drawn — the body lines came out
          nineteen characters long. Sixteen pixels back here and twelve more in
          the pill below leave the words 168 instead of 140. The slab keeps its
          `sm:p-10` the moment there is width to spend on it. */}
      <div className="mt-12 rounded-lg bg-accent p-4 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* First in the source and first on a phone, which is the whole
              argument for this half sitting where it sits. A support flow that
              opens on *tell us what happened* and mentions 911 five paragraphs
              down has ordered itself by how it reads rather than by what
              somebody in trouble needs. */}
          <div className="flex min-w-0 flex-col">
            {/* A status chip rather than an outline: a light tint with the
                dark ink of its own hue, which is the shape every status mark on
                this site takes. `destructive` rather than the brand hue because
                the chip is not about Saal, and the pastel-status carve-out is
                what lets a second hue on the page at all. Measured on the slab
                behind it, the ink reads 5.49. The border goes with the change —
                a tint already separates it from the band, and an outline over a
                fill draws the edge twice. */}
            <p className="inline-flex w-fit items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive">
              <HugeiconsIcon icon={Alert02Icon} size={14} strokeWidth={2} />
              If it is an emergency
            </p>
            <h3 className="mt-6 text-2xl tracking-tight">Call 911 first</h3>
            <p className="mt-4 max-w-[46ch] text-sm text-muted-foreground">
              If anyone is in immediate danger, call 911 before you call us.
              Tell us afterwards. We hold the lesson record, the message thread
              and the tutor&rsquo;s file for as long as the police need them.
            </p>

            <div className="mt-8 border-t border-border pt-6">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                What helps
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {helps.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary/5 text-primary-ink">
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={11}
                        strokeWidth={2.5}
                      />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Button
                variant="secondary"
                render={<Link href="/contact" />}
                // Rests a rung above the band so it lifts off it, and
                // darkens to `muted` on hover, which is where every control on
                // a tinted ground in this project goes — see `pillHover` in
                // components/search/filter-controls.tsx.
                className="bg-card hover:bg-muted"
              >
                Report a problem
              </Button>
            </div>
          </div>

          {/* The reference's lettered rows: a dark badge and a line each, on
              white pills over the slab. */}
          <ol className="flex min-w-0 flex-col gap-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-3 rounded-sm bg-card p-4 shadow-soft sm:gap-4 sm:p-5"
              >
                <span
                  aria-hidden
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-medium text-primary-ink"
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {s.when}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
