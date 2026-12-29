"use client";

import { TutorSearch } from "@/components/search/tutor-search";
import { container } from "@/components/site/container";
import { subjects } from "@/lib/data";
import type { Level } from "@/lib/data";
import { RATE_MAX, RATE_MIN, type Filters } from "@/components/search/filter-params";
import type { useTutorFilters } from "@/components/search/use-tutor-filters";

type F = ReturnType<typeof useTutorFilters>;

// The three budget caps the panel offers, read back the other way: a rate
// ceiling of 60 reopens the panel on "Up to ₹60/hr", and any other ceiling is
// a range the panel has no option for and shows as "Any rate". The panel is a
// coarse control on purpose, so the loss is by design rather than a rounding
// bug — the rail's slider is where a ceiling of 63 is set and read.
const budgetFromRate = (rate: [number, number]) => {
  if (rate[1] === RATE_MAX) return "any";
  return [40, 60, 80].includes(rate[1]) ? String(rate[1]) : "over";
};

const rateFromBudget = (budget: string): [number, number] => {
  if (budget === "any") return [RATE_MIN, RATE_MAX];
  if (budget === "over") return [80, RATE_MAX];
  return [RATE_MIN, Number(budget)];
};

export function ListingHead({ f }: { f: F }) {
  const subject = f.subjects.length === 1 ? f.subjects[0] : "";

  return (
    <section className={container}>
      <div className="max-w-[46rem]">
        <h1 className="text-4xl tracking-tighter text-balance sm:text-5xl">
          Tutors taking students this week
        </h1>
        <p className="mt-5 max-w-xl text-base text-muted-foreground">
          Every rate is for a fifty-minute lesson, and the first thirty minutes
          are free. Narrow the list by subject, by level and by the hours you
          can sit down.
        </p>
      </div>

      {/* mt-10 rather than the mt-24 a header block usually takes: the panel
          finishes the sentence the lede started, so the two are one order of
          information rather than two. */}
      <TutorSearch
        icons
        className="mt-10"
        defaults={{
          query: f.q || subjects.find((s) => s.slug === subject)?.name || "",
          level: f.levels.length === 1 ? f.levels[0] : "any",
          mode: f.mode === "any" ? "either" : f.mode,
          time: f.parts.length === 1 ? f.parts[0] : "any",
          budget: budgetFromRate(f.rate),
        }}
        // Submitting replaces the search rather than adding to it, which is
        // what a search box does everywhere else: the rail refines, this asks
        // again. Whatever the panel does not carry — language, rating, metro,
        // the verified switch — is left standing.
        onApply={({ query, level, mode, time, budget }) => {
          const hit = subjects.find(
            (s) => s.name.toLowerCase() === query.toLowerCase(),
          );
          const next: Partial<Filters> = {
            q: hit ? "" : query,
            subjects: hit ? [hit.slug] : [],
            levels: level === "any" ? [] : [level as Level],
            parts: time === "any" ? [] : [time as Filters["parts"][number]],
            mode: mode === "either" ? "any" : (mode as Filters["mode"]),
            rate: rateFromBudget(budget),
          };
          f.applySearch(next);
        }}
      />

    </section>
  );
}
