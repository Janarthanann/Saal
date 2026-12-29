"use client";

import {
  ActiveChips,
  CompareTray,
  EmptyResults,
  FilterBar,
  SortSelect,
} from "@/components/search/filter-controls";
import { Pagination } from "@/components/search/pagination";
import { PER_PAGE } from "@/components/search/filter-params";
import type { useTutorFilters } from "@/components/search/use-tutor-filters";
import { container } from "@/components/site/container";
import { LevelRail } from "@/components/subjects/level-rail";
import { TutorCard } from "@/components/tutor/tutor-card";
import { TutorCardSkeleton } from "@/components/tutor/tutor-card-skeleton";
import type { Level } from "@/lib/data";

type F = ReturnType<typeof useTutorFilters>;

/** The listing: no rail. Level runs across the top as a tab bar, the rest of
 *  the filters sit under it as the bar the home page's tutor row draws, and the
 *  cards run three across between two rules.
 *
 *  Level is the axis that earns the tabs. It is the one filter a parent answers
 *  before they answer anything else, it is single-select by nature, and seven
 *  chips fit one line — which is what makes a tab bar a tab bar rather than a
 *  filter rail laid on its side. */
export function ResultsTabs({ f }: { f: F }) {
  const total = f.results.length;
  const from = (f.page - 1) * PER_PAGE + 1;
  const to = Math.min(f.page * PER_PAGE, total);

  // Tabs are single-select and the filter behind them is not, so the lit tab is
  // derived rather than held: pick two levels in the dialog and no tab lights,
  // which is the truth rather than a tab pretending to be the whole state.
  const active =
    f.levels.length === 0
      ? "All levels"
      : f.levels.length === 1
        ? f.levels[0]
        : null;

  return (
    <section className={container}>
      {/* The one heading on this site that is not drawn, and it is the shape of
          the page that makes it so. Everywhere else `TutorCard` is used it
          stands under a section that already has an h2, so its name is an h3
          one rung down. Here the cards *are* the page, sitting straight under
          the h1, and a screen reader walking the outline went h1 → h3 with
          nothing at the level between.

          Drawn, it would say the h1's sentence again — the page is the listing,
          and a visible *The roster* over the roster is a line a sighted reader
          has already read. So the level is supplied and the words are not, and
          it takes the site's own noun for this list rather than inventing one:
          the home page's {05} eyebrow reads *Search the roster*. */}
      <h2 className="sr-only">The roster</h2>

      {/* A rule at each end rather than a ground. The two are the same job —
          say where the section starts and stops — and the ground was the more
          expensive way to do it here: it had to bleed past the container to
          look deliberate, which pushed its own content in by `lg:px-12` and
          left the filter bar sitting inboard of the h1 above it. Ruled, the
          whole page reads on one column. The padding is the band's old inset,
          kept, so the rules land where its edges were. */}
      <div className="border-y border-border py-12 sm:py-14">
        <LevelRail
          value={active}
          onSelect={(l) => f.setLevels(l === "All levels" ? [] : [l as Level])}
        />

        {/* The tab bar answers level and nothing else, so the row under it is
            the rest of the filters: one door into the dialog holding all eight,
            a rule, then the three worth keeping in reach. Same bar the home
            page's tutor row draws, and now on the same ground it draws it on. */}
        <div
          id="results"
          className="mt-10 flex scroll-mt-24 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6"
        >
          <FilterBar f={f} className="lg:flex-1" />
          <SortSelect f={f} className="self-start lg:self-auto" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-medium text-foreground tabular-nums">
              {total}
            </span>{" "}
            {total === 1 ? "tutor" : "tutors"}
            {total > PER_PAGE && (
              <span className="tabular-nums">
                {" "}
                · showing {from} to {to}
              </span>
            )}
          </p>
          {f.active.length > 0 && <ActiveChips f={f} />}
        </div>

        {total === 0 ? (
          <div className="mt-8">
            <EmptyResults f={f} />
          </div>
        ) : (
          <>
            {/* A hairline, not a cast. Nine raised cards on one page is nine
                shadows, and the two rules already say where the list begins and
                ends — the card edge only has to say where one card stops and
                the next starts.

                Three across, the width this card is drawn at everywhere else on
                the site, and it is why `PER_PAGE` is a multiple of three: the
                page and the grid were settled together, so no page of the
                unfiltered roster ends on a part-row. */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {f.busy
                ? Array.from({ length: f.shown.length }, (_, i) => (
                    <TutorCardSkeleton key={i} />
                  ))
                : f.shown.map((t) => (
                    <TutorCard
                      key={t.slug}
                      tutor={t}
                      compare={f.compare.includes(t.slug)}
                      onCompare={f.toggleCompare}
                    />
                  ))}
            </div>

            <Pagination
              className="mt-12"
              page={f.page}
              pageCount={f.pageCount}
              onPage={f.setPage}
            />
          </>
        )}

        <CompareTray f={f} />
      </div>
    </section>
  );
}
