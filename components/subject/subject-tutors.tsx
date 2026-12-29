"use client";

import { useState } from "react";
import Link from "next/link";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { pill, pillHover } from "@/components/search/filter-controls";
import { TutorCard } from "@/components/tutor/tutor-card";
import { reach } from "@/components/reach";
import type { Subject, Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

const ranks = [
  { id: "rating", label: "Highest rated" },
  { id: "price", label: "Lowest rate" },
  { id: "lessons", label: "Most lessons taught" },
] as const;

type Rank = (typeof ranks)[number]["id"];

const order: Record<Rank, (a: Tutor, b: Tutor) => number> = {
  // Rating ties on a one-decimal score constantly — eleven of the roster are
  // at 4.9 — so the review count breaks it. Without that the row reshuffles on
  // a re-render and the reader sees a grid that will not sit still.
  rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
  price: (a, b) => a.rate - b.rate || b.rating - a.rating,
  lessons: (a, b) => b.lessons - a.lessons,
};

/** Three is the cap, and the column count follows the result: on this roster a
 *  subject has anywhere from two tutors to eight, and a three-column grid
 *  holding two of them is a row with a hole in it.
 *
 *  Three across starts at `md` rather than at `sm` — at 640 the panel's own
 *  padding leaves 200px a card, which is narrower than a photo lid with a name,
 *  a city line and a rate pill can be read at. Two across can start earlier
 *  because two cards of that width fit where three do not. */
const columns = (n: number) => (n >= 3 ? "md:grid-cols-3" : "sm:grid-cols-2");

export function SubjectTutors({
  subject,
  tutors,
}: {
  subject: Subject;
  tutors: Tutor[];
}) {
  const [rank, setRank] = useState<Rank>("rating");
  const shown = [...tutors].sort(order[rank]).slice(0, 3);

  return (
    <section className={container}>
      {/* The reference's tinted slab, at the container's width rather than
          inside it — the negative margin puts the panel's own padding where the
          gutter was, so the cards sit on the same axis the sections above use. */}
      <div className="-mx-6 rounded-lg bg-accent px-6 py-12 sm:-mx-8 sm:px-8 sm:py-14 lg:px-12">
        <Eyebrow index={2}>Who teaches it</Eyebrow>
        <h2 className="mt-3 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          {subject.name}, taught by {shown.length} of these {subject.tutors}.
        </h2>
        <p className="mt-4 max-w-[56ch] text-base text-muted-foreground">
          In whichever order you find useful. Thirty minutes with any of them
          is free, so meeting two before you choose costs nothing but the
          evening.
        </p>

        {/* The reference sets its pills left and its sort right. One control
            does both jobs here, so it keeps the left edge and the right half of
            the row stays empty — which is what lets the cards start on the same
            line the heading did. */}
        <div className="no-scrollbar mt-8 -mx-6 -my-2 flex gap-2 overflow-x-auto px-6 py-2 sm:mx-0 sm:px-0">
          {ranks.map((r) => {
            const on = rank === r.id;
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={on}
                onClick={() => setRank(r.id)}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center rounded-control border px-4 text-sm whitespace-nowrap press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  reach,
                  on
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card hover:bg-muted",
                )}
              >
                {r.label}
              </button>
            );
          })}
        </div>

        <div className={cn("mt-6 grid gap-5", columns(shown.length))}>
          {shown.map((t) => (
            <TutorCard key={t.slug} tutor={t} surface="raised" />
          ))}
        </div>

        {/* The reference's centred View all, carrying the filter rather than
            standing for it: this is the link the plan's first flow is built on,
            so it leaves for the listing already narrowed to this subject. */}
        <div className="mt-10 flex justify-center">
          <Link
            href={`/tutors?subject=${subject.slug}`}
            className={cn(pill, pillHover("tint"), "font-medium")}
          >
            See all {subject.tutors} {subject.name} tutors
          </Link>
        </div>
      </div>
    </section>
  );
}
