"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

import { ChipRail } from "@/components/site/chip-rail";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { helpGroups, helpQuestions, type FaqGroup } from "@/lib/data";

// "All" first, then the groups biggest pile first — the order `helpGroups`
// already sorted them into, so the rail cannot disagree with the list.
const ALL = "All" as const;
type Filter = typeof ALL | FaqGroup;
const filters: Filter[] = [ALL, ...helpGroups];

export function AnsweredHere() {
  const [filter, setFilter] = useState<Filter>(ALL);
  // Keyed on the question rather than on its index. The rail thins the list
  // under it, so an index picked out of twenty-six rows points at a different
  // question the moment four of them are hidden — the same stale-answer fault
  // the availability grid's length toggle had, one control out. A question that
  // survives the filter stays open; one that does not simply closes.
  const [open, setOpen] = useState<string | null>(null);

  const rows =
    filter === ALL
      ? helpQuestions
      : helpQuestions.filter((q) => q.group === filter);

  return (
    <section className={container}>
      {/* A band rather than the page, and it is the ladder doing a job rather
          than decoration: twenty-six hairline rows on the page ground is the
          longest stretch of undifferentiated white on this site, and a reader
          scrolling it has no way of telling where the list starts and stops.
          `accent` is the tint the style names for a section band — the gutters
          are eaten with a negative margin so the ground runs edge to edge
          inside the container, which is the shape /become-a-tutor's earnings
          band and the home page's closing band already take.

          Nothing under it changes value. The rail is its own white pill and
          the row hairlines are `border`, which sits two and a half rungs below
          the band it is drawn on and reads exactly as it did on the page. */}
      <div className="-mx-6 rounded-lg bg-accent px-6 py-14 sm:-mx-8 sm:px-8 sm:py-16 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <Eyebrow index={1}>Answered already</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Everything we have written down, in one list for once
          </h2>
          <p className="mt-5 max-w-[46ch] text-base text-balance text-muted-foreground">
            Four pages each answer their own reader. This is the one place they
            are all together.
          </p>
        </div>

        {/* The site's rail, fifth use. The reference's active tab is a dark pill
          and so is this one, which is the chrome rather than a coincidence. */}
        <ChipRail
          label="Filter the answers by subject"
          options={filters}
          value={filter}
          onSelect={setFilter}
          className="mt-10"
        />

        {/* The count the reference has no line for, and the reason it needs one:
          a rail with no figure beside it is four chips a reader has to press to
          find out what is behind them. It goes here rather than on the chips —
          a filter option says what it is, and the result line answers how
          many. */}
        <p
          aria-live="polite"
          className="mt-6 text-center text-sm text-muted-foreground"
        >
          <span className="tabular-nums">{rows.length}</span>{" "}
          {filter === ALL ? (
            <>answers, from four pages of this site</>
          ) : (
            <>
              about {filter.toLowerCase()}, of{" "}
              <span className="tabular-nums">{helpQuestions.length}</span> in
              all
            </>
          )}
        </p>

        <div className="mx-auto mt-10 max-w-[52rem] divide-y divide-border border-t border-border">
          {rows.map((row, i) => {
            const on = open === row.q;
            return (
              <div key={`${row.owner.href}-${row.q}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setOpen(on ? null : row.q)}
                    className="group flex w-full items-start gap-4 py-5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-6"
                  >
                    {/* The reference's two-digit ordinal, which turns brand-ink
                      on the open row. It counts the rows on screen rather than
                      the question's place in the array, because the rail
                      re-numbers the list and an ordinal that skips from 04 to
                      09 is an index of something the reader cannot see. */}
                    <span
                      aria-hidden
                      className={`w-7 shrink-0 pt-0.5 text-sm tabular-nums transition-colors ${
                        on ? "text-primary-ink" : "text-muted-foreground"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-base font-medium transition-colors group-hover:text-primary-ink group-active:text-primary-ink/70">
                      {row.q}
                    </span>
                    <ChevronDownIcon
                      aria-hidden
                      className={`mt-1 size-5 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none ${
                        on ? "-rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {/* Indented to the question rather than to the row, which is the
                  reference's own alignment: the ordinal is a margin note and an
                  answer set under it would read as belonging to the number. */}
                {on && (
                  <div className="pb-6 pl-11 sm:pl-13">
                    <p className="max-w-[62ch] text-base text-muted-foreground">
                      {row.a}
                    </p>
                    <p className="mt-4 text-sm">
                      <span className="text-muted-foreground">
                        Answered in context on{" "}
                      </span>
                      <Link
                        href={row.owner.href}
                        className="rounded-sm font-medium text-primary-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {row.owner.label}
                      </Link>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
