"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { Money } from "@/components/site/currency";

import { metroBySlug, subjectBySlug, tutors, type Level, type Tutor } from "@/lib/data";
import {
  dayParts,
  defaultFilters,
  filtersToQuery,
  matches,
  PER_PAGE,
  RATE_MAX,
  RATE_MIN,
  type DayPart,
  type Filters,
  type SortKey,
} from "./filter-params";

// One filter state, three layouts. The home page's tutor row, the rail on
// /tutors and the dialog behind both differ in how the controls are drawn,
// never in what the controls do — so the logic lives here and each surface
// imports it rather than keeping its own copy that would drift on the first fix.
//
// What a tutor is measured against lives one file over, in filter-params.ts,
// because /tutors parses the same vocabulary out of its URL on the server.

export {
  allLanguages,
  allLevels,
  dayParts,
  PER_PAGE,
  RATE_MAX,
  RATE_MIN,
  sorts,
  type DayPart,
  type Filters,
  type SortKey,
} from "./filter-params";

function toggle<T>(set: T[], value: T): T[] {
  return set.includes(value) ? set.filter((v) => v !== value) : [...set, value];
}

export function useTutorFilters({
  initial,
  initialPage = 1,
  /** Write the state back into the address bar as it changes. On /tutors this
   *  is what makes a filtered list a link somebody can send; the home page's
   *  section leaves it off, because a marketing page that rewrites its own URL
   *  as you tick a box is a page that hijacked the back button. */
  syncUrl = false,
}: { initial?: Filters; initialPage?: number; syncUrl?: boolean } = {}) {
  const start = initial ?? defaultFilters;

  const [q, setQ] = useState(start.q);
  const [rate, setRate] = useState<[number, number]>(start.rate);
  const [mode, setMode] = useState<Filters["mode"]>(start.mode);
  const [metro, setMetro] = useState(start.metro);
  const [parts, setParts] = useState<DayPart[]>(start.parts);
  const [levels, setLevels] = useState<Level[]>(start.levels);
  const [subjects, setSubjects] = useState<string[]>(start.subjects);
  const [languages, setLanguages] = useState<string[]>(start.languages);
  const [verifiedOnly, setVerifiedOnly] = useState(start.verifiedOnly);
  const [minRating, setMinRating] = useState(start.minRating);
  const [sort, setSort] = useState<SortKey>(start.sort);
  const [compare, setCompare] = useState<string[]>([]);

  const filters: Filters = useMemo(
    () => ({
      q,
      rate,
      mode,
      metro,
      parts,
      levels,
      subjects,
      languages,
      verifiedOnly,
      minRating,
      sort,
    }),
    [q, rate, mode, metro, parts, levels, subjects, languages, verifiedOnly, minRating, sort],
  );

  const results = useMemo(() => {
    const kept = tutors.filter((t) => matches(t, filters));

    const order: Record<SortKey, (a: Tutor, b: Tutor) => number> = {
      best: (a, b) => b.rating * b.reviews - a.rating * a.reviews,
      price: (a, b) => a.rate - b.rate,
      rating: (a, b) => b.rating - a.rating,
      lessons: (a, b) => b.lessons - a.lessons,
    };
    return [...kept].sort(order[filters.sort]);
  }, [filters]);

  // Named one by one so the empty state can say which filter emptied it rather
  // than apologising in general terms.
  const active: { id: string; label: ReactNode; clear: () => void }[] = [];
  if (q)
    active.push({
      id: "q",
      label: `“${q}”`,
      clear: () => setQ(""),
    });
  if (rate[0] !== RATE_MIN || rate[1] !== RATE_MAX)
    active.push({
      id: "rate",
      label: (
        <>
          <Money amount={rate[0]} /> to <Money amount={rate[1]} /> an hour
        </>
      ),
      clear: () => setRate([RATE_MIN, RATE_MAX]),
    });
  if (mode !== "any")
    active.push({
      id: "mode",
      label: mode === "online" ? "Online" : "In person",
      clear: () => setMode("any"),
    });
  if (metro !== "any")
    active.push({
      id: "metro",
      label: metroBySlug(metro)?.name ?? metro,
      clear: () => setMetro("any"),
    });
  parts.forEach((p) =>
    active.push({
      id: `part-${p}`,
      label: dayParts.find((d) => d.id === p)!.label,
      clear: () => setParts((v) => v.filter((x) => x !== p)),
    }),
  );
  levels.forEach((l) =>
    active.push({
      id: `level-${l}`,
      label: l,
      clear: () => setLevels((v) => v.filter((x) => x !== l)),
    }),
  );
  subjects.forEach((s) =>
    active.push({
      id: `subject-${s}`,
      // The name, not the slug the URL uses: a chip reading "english-writing"
      // is the database talking.
      label: subjectBySlug(s)?.name ?? s,
      clear: () => setSubjects((v) => v.filter((x) => x !== s)),
    }),
  );
  languages.forEach((l) =>
    active.push({
      id: `lang-${l}`,
      label: `Speaks ${l}`,
      clear: () => setLanguages((v) => v.filter((x) => x !== l)),
    }),
  );
  if (verifiedOnly)
    active.push({
      id: "verified",
      label: "Verified only",
      clear: () => setVerifiedOnly(false),
    });
  if (minRating > 0)
    active.push({
      id: "rating",
      label: `${minRating.toFixed(1)} and above`,
      clear: () => setMinRating(0),
    });

  const clearAll = () => {
    setQ("");
    setRate([RATE_MIN, RATE_MAX]);
    setMode("any");
    setMetro("any");
    setParts([]);
    setLevels([]);
    setSubjects([]);
    setLanguages([]);
    setVerifiedOnly(false);
    setMinRating(0);
  };

  /** Everything the search panel owns, set in one go, so submitting it does not
   *  fire five state updates the URL effect then has to coalesce. */
  const applySearch = (next: Partial<Filters>) => {
    if (next.q !== undefined) setQ(next.q);
    if (next.subjects) setSubjects(next.subjects);
    if (next.levels) setLevels(next.levels);
    if (next.parts) setParts(next.parts);
    if (next.mode) setMode(next.mode);
    if (next.rate) setRate(next.rate);
  };

  // Paging is the browser's, not the filter's, but it resets here: a filter
  // that leaves you on page 3 of a one-page result is a blank screen with
  // working controls.
  const [page, setPage] = useState(initialPage);
  const pageCount = Math.max(1, Math.ceil(results.length / PER_PAGE));
  // Clamped rather than reset: a hand-typed ?page=9 on a two-page result lands
  // on the last page instead of on nothing.
  const safePage = Math.min(page, pageCount);
  const shown = results.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  // Keyed on the identity of the result set rather than on a first-run flag.
  // A flag is set on the first pass and cleared by the second one React's
  // development double-invoke runs, which sent every visitor arriving on
  // ?page=3 back to page 1 with the URL still saying 3.
  const seenResults = useRef(results);
  useEffect(() => {
    if (seenResults.current === results) return;
    seenResults.current = results;
    setPage(1);
  }, [results]);

  // The re-run. No backend to wait for, so the wait is drawn rather than
  // measured: 320ms of skeleton cards is what the same list would cost against
  // a real search index, and a grid that swaps instantly reads as a table
  // filter rather than as a marketplace.
  const [busy, setBusy] = useState(false);
  const seenPage = useRef<[unknown, number]>([results, safePage]);
  useEffect(() => {
    const [wasResults, wasPage] = seenPage.current;
    if (wasResults === results && wasPage === safePage) return;
    seenPage.current = [results, safePage];
    setBusy(true);
    const t = setTimeout(() => setBusy(false), 320);
    return () => clearTimeout(t);
  }, [results, safePage]);

  // replaceState rather than router.replace: the page reads its params on the
  // server, and a push would re-render the whole route on every tick of a
  // slider. The address bar has to be right when it is copied, which is what
  // this costs and all it costs.
  useEffect(() => {
    if (!syncUrl) return;
    const query = filtersToQuery(filters, safePage);
    window.history.replaceState(null, "", query ? `?${query}` : location.pathname);
  }, [syncUrl, filters, safePage]);

  return {
    filters,
    q,
    setQ,
    rate,
    setRate,
    mode,
    setMode,
    metro,
    setMetro,
    parts,
    setParts,
    togglePart: (p: DayPart) => setParts((v) => toggle(v, p)),
    levels,
    setLevels,
    toggleLevel: (l: Level) => setLevels((v) => toggle(v, l)),
    subjects,
    setSubjects,
    toggleSubject: (s: string) => setSubjects((v) => toggle(v, s)),
    languages,
    setLanguages,
    toggleLanguage: (l: string) => setLanguages((v) => toggle(v, l)),
    verifiedOnly,
    setVerifiedOnly,
    minRating,
    setMinRating,
    sort,
    setSort,
    results,
    shown,
    page: safePage,
    setPage,
    pageCount,
    busy,
    active,
    clearAll,
    applySearch,
    // Three is the ceiling — a fourth column will not fit the compare table —
    // but a fourth pick is not refused. It lands and the oldest one leaves,
    // because a control that does nothing when you click it reads as broken
    // rather than as full, and the tray names who is in it, so what left is
    // legible the moment it happens.
    compare,
    toggleCompare: (slug: string) =>
      setCompare((v) =>
        v.includes(slug) ? v.filter((x) => x !== slug) : [...v, slug].slice(-3),
      ),
    clearCompare: () => setCompare([]),
  };
}
