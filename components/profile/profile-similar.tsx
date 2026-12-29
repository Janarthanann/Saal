"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { Eyebrow } from "@/components/site/eyebrow";
import { pageFrame, type Frame } from "@/components/profile/frame";
import { TutorCard } from "@/components/tutor/tutor-card";
import type { SimilarGroup } from "@/components/profile/similar";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

export function ProfileSimilar({
  first,
  groups,
  frame = pageFrame,
}: {
  /** The tutor's first name, so the heading names who is being replaced. */
  first: string;
  groups: SimilarGroup[];
  frame?: Frame;
}) {
  const [open, setOpen] = useState(0);

  if (groups.length === 0) return null;

  const group = groups[Math.min(open, groups.length - 1)];
  const n = group.tutors.length;

  return (
    <section className={frame.wrap}>
      <div
        className={cn(
          "flex flex-col gap-8",
          frame.split && "lg:flex-row lg:items-end lg:justify-between",
        )}
      >
        <div className="max-w-[46rem]">
          <Eyebrow index={6}>Also worth a first lesson</Eyebrow>
          <h2 className={cn("mt-5", frame.heading)}>
            Who students book when {first} is full
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            Ranked against {first} on whichever line you are choosing by, and
            every one of them opens with the same free half hour. Save two or
            three and read them side by side.
          </p>
        </div>

        {/* The segmented rail rather than the listing page's white pill bar:
            that one sits on a tinted band, and on the page ground a card-white
            pill is 1.02 against what is behind it, which is nothing. */}
        <div className="no-scrollbar -mx-6 -my-2 flex overflow-x-auto px-6 py-2 sm:mx-0 sm:px-0">
          <div
            role="radiogroup"
            aria-label="Similar tutors by"
            className="flex shrink-0 gap-1 rounded-lg bg-accent p-1"
          >
            {groups.map((g, i) => (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={i === open}
                onClick={() => setOpen(i)}
                className={cn(
                  `h-9 shrink-0 rounded-md px-3.5 text-sm font-medium whitespace-nowrap press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
                  i === open
                    ? "bg-card text-foreground shadow-soft active:shadow-none"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* The columns follow the count rather than the other way round. The
          city tab is a filter and can come back with two names in it, and two
          cards in a four-column grid read as a row that failed to load. */}
      <ul
        className={cn(
          "mt-10 grid gap-4 sm:grid-cols-2",
          frame.split &&
            (n >= 4
              ? "lg:grid-cols-4"
              : n === 3
                ? "lg:grid-cols-3"
                : "lg:max-w-[42rem] lg:grid-cols-2"),
        )}
      >
        {group.tutors.map((t) => (
          <li key={t.slug} className="flex">
            <TutorCard tutor={t} className="w-full" />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link
          href={group.href}
          className="group press inline-flex items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          {group.linkLabel}
          <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
        <Link
          href="/compare"
          className="press text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Compare the ones you saved
        </Link>
      </div>
    </section>
  );
}
