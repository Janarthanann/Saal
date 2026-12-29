"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import {
  ActiveChips,
  CompareTray,
  EmptyResults,
  FilterBar,
  SortSelect,
} from "@/components/search/filter-controls";
import { useTutorFilters } from "@/components/search/use-tutor-filters";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { TutorCard } from "@/components/tutor/tutor-card";
import { rosterSize } from "@/lib/data";

// Six. The sitemap asks this section for eight and it got them while the grid
// was two columns of wide rows; at three columns eight is two full rows and a
// row of two, and a grid ending in a hole reads as something having failed to
// load rather than as a preview that stopped — the same reason `DashSaved`
// counts its columns off the result instead of fixing them. Six is the nearest
// count that fills its rows. The roster behind it is twenty-four so that
// /tutors has three pages to turn, and a section that printed all of them
// would be a listing page mounted on the home page with a link to itself
// underneath.
const PREVIEW = 6;

export function TutorResultsRows() {
  const f = useTutorFilters();

  return (
    <section className={container}>
      <div className="mx-auto max-w-[46rem] text-center">
        <Eyebrow index={5}>Search the roster</Eyebrow>
        <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl">
          Judge a tutor before you message them
        </h2>
        <p className="mt-4 text-base text-balance text-muted-foreground">
          Narrow the list to the people who teach your subject at your level, in
          the hours you can meet. Every card carries the rate, the rating and
          the checks that were run.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterBar f={f} className="lg:flex-1" />
        <SortSelect f={f} className="self-start lg:self-auto" />
      </div>

      <div className="mt-5">
        <ActiveChips f={f} />
      </div>

      {f.results.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {f.results.slice(0, PREVIEW).map((t) => (
            <TutorCard
              key={t.slug}
              tutor={t}
              compare={f.compare.includes(t.slug)}
              onCompare={f.toggleCompare}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyResults f={f} />
        </div>
      )}

      <CompareTray f={f} />

      <div className="mt-12 flex justify-center">
        <Link
          href="/tutors"
          className="group inline-flex h-10 items-center gap-1 rounded-lg border border-border px-5 text-sm font-medium press outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          All {rosterSize.toLocaleString("en-US")} tutors
          <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  );
}
