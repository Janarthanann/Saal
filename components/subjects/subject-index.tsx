"use client";

import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Select as SelectPrimitive } from "@base-ui/react/select";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
} from "@/components/ui/select";
import { pill, pillHover } from "@/components/search/filter-controls";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { SubjectCard } from "@/components/subjects/subject-card";
import {
  sortOptions,
  type SortKey,
  type SubjectIndexState,
} from "@/components/subjects/use-subject-index";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

/** One faculty, as a facet. The count is what is left after the field and the
 *  level and before this pill itself — the only count a facet can print without
 *  lying, since a pill promising five over a list showing two is the same defect
 *  as a filter option quoting a site-wide total. */
function FacultyPill({
  on,
  onClick,
  label,
  count,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      // A facet at zero is not a filter, it is a way into an empty page. The
      // empty state is still reachable — a word the catalogue has never heard
      // gets you there — so nothing is lost by closing this door.
      disabled={count === 0 && !on}
      onClick={onClick}
      className={cn(
        `inline-flex h-9 shrink-0 items-center gap-2 rounded-control border px-4 text-sm whitespace-nowrap press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
        on
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-card hover:bg-accent",
        // Lower ink rather than lower opacity, which would take the border and
        // the count down with it and read as a rendering fault.
        count === 0 && !on && "pointer-events-none text-muted-foreground",
      )}
    >
      {label}
      <span
        className={cn("text-xs tabular-nums", on ? "" : "text-muted-foreground")}
      >
        {count}
      </span>
    </button>
  );
}

export function SubjectIndex({ s }: { s: SubjectIndexState }) {
  const from = s.shown.length
    ? Math.min(...s.shown.map((x) => x.fromRate))
    : null;

  return (
    <section className={container}>
      <h2 className="sr-only">The subject index</h2>

      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
        {/* The reference's narrow identity column, carrying chrome instead: one
            control, and the card that floats off its foot. Sticky from lg,
            where the rows beside it run long enough for a rail to be worth
            keeping on screen. */}
        <div className="lg:sticky lg:top-24 lg:w-[17.5rem] lg:shrink-0">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            The index
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Twelve academic subjects. Test prep is counted separately below,
            because a test is bought against a date rather than a school term.
          </p>

          <Select
            items={sortOptions as unknown as { value: string; label: string }[]}
            value={s.sort}
            onValueChange={(v) => s.setSort((v ?? "az") as SortKey)}
            modal={false}
          >
            <SelectPrimitive.Trigger
              className={cn(
                pill,
                pillHover("page"),
                "mt-6 w-full cursor-pointer justify-between",
              )}
            >
              <span className="truncate text-left">
                {sortOptions.find((o) => o.value === s.sort)?.label}
              </span>
              <SelectPrimitive.Icon
                render={
                  <ChevronDownIcon className="pointer-events-none size-4 shrink-0 text-muted-foreground" />
                }
              />
            </SelectPrimitive.Trigger>
            <SelectContent
              align="start"
              className="w-auto rounded-md min-w-[max(var(--anchor-width),12rem)]"
            >
              <SelectGroup className="p-2">
                <SelectLabel>Sort by</SelectLabel>
                {sortOptions.map((o) => (
                  <SelectItem
                    key={o.value}
                    value={o.value}
                    className="h-9 rounded-[12px]"
                  >
                    {o.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          {/* The reference's floating price card, and it floats on its cast
              rather than on an offset: shifted 16px left of the label, the note
              and the sort above it, it read as a box that had slipped rather
              than as one lifted off the column. It says what the filters have
              left rather than what the platform holds, and it is where the way
              out of a filter lives. */}
          <div
            className="mt-6 rounded-lg bg-card p-4 shadow-soft-lg"
            aria-live="polite"
          >
            <p className="text-sm">
              <span className="font-medium tabular-nums">{s.shown.length}</span>{" "}
              <span className="text-muted-foreground">
                {s.shown.length === 1 ? "subject" : "subjects"} shown
              </span>
            </p>
            {from !== null && (
              <p className="mt-1 text-sm text-muted-foreground">
                Rates start at{" "}
                <span className="text-foreground tabular-nums">
                  <Money amount={from} per="hr" />
                </span>
              </p>
            )}
            {s.dirty && (
              <button
                type="button"
                onClick={s.clear}
                className={cn(
                  "mt-3 text-sm font-medium text-primary-ink underline-offset-4 hover:underline",
                  reach,
                )}
              >
                Clear the filters
              </button>
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          {/* The facets sit at the top of the list they count rather than up in
              the head: the number on a pill only means anything next to the
              rows it is promising. The margin is on this wrapper and the
              `-my-2 py-2` on the scroller, because a 40px hit area on a 36px
              pill hangs 2px past the bottom and `overflow-x-auto` will not
              leave the other axis visible. */}
          <div className="mb-8">
            <div className="no-scrollbar -mx-6 -my-2 flex gap-2 overflow-x-auto px-6 py-2 sm:mx-0 sm:px-0">
              <FacultyPill
                on={s.faculty === "all"}
                onClick={() => s.setFaculty("all")}
                label="All subjects"
                count={s.facultyCounts.reduce((n, f) => n + f.count, 0)}
              />
              {s.facultyCounts.map((f) => (
                <FacultyPill
                  key={f.faculty}
                  on={s.faculty === f.faculty}
                  onClick={() => s.setFaculty(f.faculty)}
                  label={f.faculty}
                  count={f.count}
                />
              ))}
            </div>
          </div>

          {s.groups.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-8 text-center sm:p-12">
              <p className="text-base font-medium">Nothing under that</p>
              <p className="mx-auto mt-2 max-w-[54ch] text-sm text-balance text-muted-foreground">
                Saal covers twelve academic subjects and four tests, but{" "}
                {s.emptiedBy.join(", and ")}. Clear the filters to see them all,
                or start from the tutors and narrow down from there.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={s.clear}
                  className="inline-flex h-10 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background press outline-none hover:bg-foreground/90 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Clear the filters
                </button>
                <Link
                  href="/tutors"
                  className={cn(pill, pillHover("page"), "font-medium")}
                >
                  Browse all tutors
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-12">
              {s.groups.map((g) => {
                const low = Math.min(...g.items.map((x) => x.fromRate));
                return (
                  <div key={g.faculty}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-4">
                      <h3 className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                        {g.faculty}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {g.items.length}{" "}
                        {g.items.length === 1 ? "subject" : "subjects"} · from{" "}
                        <Money amount={low} per="hr" />
                      </p>
                    </div>
                    {/* Two across rather than three. The rail and its gap take
                        328px off the container, leaving 808 — three columns
                        there would draw the card at 253 wide, where five level
                        chips wrap to three rows and the blurb runs to four. At
                        two it is 392, within a few pixels of what the card was
                        drawn at.

                        gap-6 against the gap-12 between faculties: space around
                        a group exceeds space within it, and at 2:1 the two
                        readings of the grid — five Math cards, then three
                        Science ones — stay separate without a rule between
                        them. */}
                    <div className="mt-5 grid gap-6 sm:grid-cols-2">
                      {g.items.map((x) => (
                        <SubjectCard
                          key={x.slug}
                          subject={x}
                          litLevel={s.litLevel}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
