"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { ShieldEnergyIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { FaceFill } from "@/components/site/face";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import { reach } from "@/components/reach";
import { subjectBySlug, type Level } from "@/lib/data";
import { cn } from "@/lib/utils";

// Three ways a visitor arrives who knows the problem and not the subject's
// name. Each one lands on real slugs, so every chip and the button under the
// photograph are links into a list that exists.
//
// `open` and `when` are this section's own numbers and nothing else on the site
// quotes them — a subset of the subject's roster, free at one named hour. They
// are deliberately far below the catalogue's counts, which is what a single
// day-part does to a list of four hundred.
const starts: {
  n: string;
  title: string;
  line: string;
  subjects: SubjectSlug[];
  level: Level;
  open: number;
  when: string;
}[] = [
  {
    n: "01",
    title: "A grade slipped this term",
    line: "Start with the subject on the report card rather than the whole course. One hour a week, and most families stop at the exam.",
    subjects: ["algebra", "chemistry", "english-writing"],
    level: "High",
    open: 31,
    when: "Tuesday evening",
  },
  {
    n: "02",
    title: "There is a test with a date on it",
    line: "Count back from the date. Ten weeks is a course and four is a rescue, so the calendar decides the plan before the score does.",
    subjects: ["sat", "act", "ap-exams"],
    level: "High",
    open: 24,
    when: "Saturday morning",
  },
  {
    n: "03",
    title: "It is for work, not for school",
    line: "Adults book one evening a week and move it more often than teenagers do, which is why none of this is a term-long contract.",
    subjects: ["spanish", "statistics", "english-writing"],
    level: "Adult",
    open: 18,
    when: "Thursday evening",
  },
];

export function WhereToStart() {
  const [open, setOpen] = useState(0);
  const active = starts[open];
  const lead = subjectBySlug(active.subjects[0])!;

  return (
    <section className={container}>
      {/* The reference's two-part header: the eyebrow alone at the left, the
          heading and its lede in the right half, on the same axis the columns
          below take. */}
      <div className="flex flex-col gap-6 md:flex-row md:gap-12">
        <div className="md:w-1/2">
          <Eyebrow index={2}>Where to start</Eyebrow>
        </div>
        <div className="md:w-1/2">
          <h2 className="max-w-[24ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            You know what went wrong. We will name the subject.
          </h2>
          <p className="mt-4 max-w-[52ch] text-base text-muted-foreground">
            Nobody searches for &ldquo;pre-calculus&rdquo; first. They search
            for a term that went badly, or a date in May. Pick whichever of
            these is you.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-start md:gap-12">
        <div className="flex flex-col gap-3 md:w-1/2">
          {starts.map((s, i) => {
            const on = i === open;
            return (
              <button
                key={s.n}
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(i)}
                className={cn(
                  "rounded-lg p-5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6",
                  on ? "bg-accent active:bg-muted" : "hover:bg-accent/60 active:bg-accent",
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-6 items-center rounded-control px-2.5 text-xs font-medium tabular-nums transition-colors",
                    on
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10 text-primary-ink",
                  )}
                >
                  {s.n}
                </span>
                <span className="mt-3 block text-base font-medium">
                  {s.title}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {s.line}
                </span>
                <span className="mt-4 flex flex-wrap gap-1.5">
                  {s.subjects.map((slug) => (
                    <span
                      key={slug}
                      className="inline-flex h-7 items-center gap-1.5 rounded-control bg-card px-3 text-xs whitespace-nowrap shadow-soft"
                    >
                      <HugeiconsIcon
                        icon={subjectGlyph[slug]}
                        size={13}
                        strokeWidth={1.5}
                        className="text-primary-ink"
                      />
                      {subjectBySlug(slug)!.name}
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative md:w-1/2">
          {/* overflow-hidden on the frame that clips the photograph, never on
              the wrapper — the two fragments have to break this edge. */}
          {/* Square, not the 4/5 it was drawn at. The photograph is 16:9 and
              `object-cover` keeps the full height, so the frame's ratio decides
              how much width survives: 4/5 kept 45% of it and cut both plants
              off the edges, which is most of what makes the picture worth
              using. 1:1 keeps 56%. It leaves the column 73px shorter than the
              one beside it, and the card overhanging its foot spends that. */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-accent">
            {/* The same frame the home page's How it works hotlinks, at the
                same hash — one photograph, described once, so the two cannot
                drift into two different captions for one picture. */}
            <FaceFill
              hash="QmVMua1pb8dmDSH5ptFAtxKtsyKpoi8unkmnCv3U7ThGWf"
              alt="A woman in glasses working at a laptop, at a desk surrounded by houseplants"
              sizes="(min-width: 768px) 45vw, 100vw"
              w={1200}
            />
          </div>

          {/* A mark, small and pinned high, so the two fragments differ in kind
              and in scale rather than being one card drawn twice. */}
          <div className="absolute top-5 right-5 inline-flex items-center gap-2 rounded-control bg-card py-2 pr-4 pl-2 shadow-soft-lg sm:top-6 sm:right-6">
            <span className="grid size-7 place-items-center rounded-full bg-primary/10 text-primary-ink">
              <HugeiconsIcon
                icon={ShieldEnergyIcon}
                size={14}
                strokeWidth={1.5}
              />
            </span>
            <span className="text-xs font-medium">
              Five checks, every tutor
            </span>
          </div>

          {/* The state: what picking that situation actually resolves to. It
              straddles the photograph's lower-left edge, and it is a real
              link — a card on a picture that cannot be clicked is a screenshot
              of a product rather than the product. */}
          <div className="absolute right-5 bottom-5 left-5 rounded-lg bg-card p-4 shadow-soft-lg sm:right-auto sm:-bottom-6 sm:-left-6 sm:w-[19rem]">
            <p className="text-xs text-muted-foreground">Picking this means</p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary-ink">
                <HugeiconsIcon
                  icon={subjectGlyph[active.subjects[0]]}
                  size={14}
                  strokeWidth={1.5}
                />
              </span>
              {lead.name} · {active.level}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground tabular-nums">
                {active.open}
              </span>{" "}
              tutors free on {active.when}.
            </p>
            <Link
              href={`/tutors?subject=${lead.slug}&level=${encodeURIComponent(active.level)}`}
              className={cn(
                "group press mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline",
                reach,
              )}
            >
              See those tutors
              <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
