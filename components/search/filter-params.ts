import { metroBySlug, subjectBySlug, type Level, type Tutor } from "@/lib/data";

// The filter vocabulary, and the two functions that carry it in and out of a
// URL. No "use client" here on purpose: /tutors reads its search params on the
// server and hands the parsed state to the browser as a prop, so this module
// has to be importable from both sides. A client module's exports arrive at a
// server component as references it may not call.

export type DayPart = "morning" | "afternoon" | "evening";
export type SortKey = "best" | "price" | "rating" | "lessons";
export type Mode = "any" | "online" | "in-person";

export const dayParts: { id: DayPart; label: string; hint: string }[] = [
  { id: "morning", label: "Mornings", hint: "before noon" },
  { id: "afternoon", label: "Afternoons", hint: "12 to 5" },
  { id: "evening", label: "Evenings", hint: "after 5" },
];

export const allLevels: Level[] = [
  "Elementary",
  "Middle",
  "High",
  "AP & Honors",
  "College",
  "Adult",
];

// Every entry here is spoken by at least one tutor. A chip that filters the
// list down to nobody is worse than no chip, so this list and the roster's
// languages are edited together.
export const allLanguages = [
  "English",
  "Spanish",
  "French",
  "German",
  "Mandarin",
  "Japanese",
];

export const sorts: { id: SortKey; label: string }[] = [
  { id: "best", label: "Best match" },
  { id: "price", label: "Price, low to high" },
  { id: "rating", label: "Rating" },
  { id: "lessons", label: "Most lessons taught" },
];

export const RATE_MIN = 15;
export const RATE_MAX = 120;

/** A multiple of three, because the grid that shipped runs three across at its
 *  widest: this was eight while the listing was two columns of wide rows, and
 *  eight in three columns ends every page on a row of two. Nine also lands the
 *  roster on whole rows — twenty-four is 9, 9 and 6 — so no page of the
 *  unfiltered list has a hole in its last row. A filtered count can still end
 *  ragged, and that is the filter's shape rather than the page's. */
export const PER_PAGE = 9;

export type Filters = {
  /** Free text from the hero search, when what was typed named no subject. */
  q: string;
  rate: [number, number];
  mode: Mode;
  /** A metro slug, or "any". The home page's near-you tiles link straight in
   *  on this one, so it is a filter rather than a heading. */
  metro: string;
  parts: DayPart[];
  levels: Level[];
  subjects: string[];
  languages: string[];
  verifiedOnly: boolean;
  minRating: number;
  sort: SortKey;
};

export const defaultFilters: Filters = {
  q: "",
  rate: [RATE_MIN, RATE_MAX],
  mode: "any",
  metro: "any",
  parts: [],
  levels: [],
  subjects: [],
  languages: [],
  verifiedOnly: false,
  minRating: 0,
  sort: "best",
};

/** What a page's `searchParams` prop looks like once awaited. */
export type RawParams = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v[0] : v)?.trim() ?? "";

/** Comma-separated, then filtered against what the site actually holds — a
 *  hand-typed `?level=Sophomore` has to leave no chip behind, or the rail shows
 *  a filter nothing can clear. */
const list = <T extends string>(
  v: string | string[] | undefined,
  allowed: readonly T[],
): T[] => {
  const raw = Array.isArray(v) ? v : one(v).split(",");
  const kept = raw
    .map((s) => s.trim())
    .filter((s): s is T => (allowed as readonly string[]).includes(s));
  return [...new Set(kept)];
};

const num = (v: string | string[] | undefined, fallback: number) => {
  // The empty string has to be caught before Number sees it: `Number("")` is 0
  // and finite, so a missing ?max would clamp the rate ceiling to the floor and
  // return an empty list on a page nobody had filtered.
  const s = one(v);
  if (!s) return fallback;
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
};

const clamp = (n: number) =>
  Math.min(RATE_MAX, Math.max(RATE_MIN, Math.round(n)));

export function filtersFromParams(params: RawParams): Filters {
  const min = clamp(num(params.min, RATE_MIN));
  const max = clamp(num(params.max, RATE_MAX));
  const mode = one(params.mode);
  const metro = one(params.metro);
  const sort = one(params.sort);
  const rating = num(params.rating, 0);

  return {
    q: one(params.q).slice(0, 80),
    // Swapped rather than rejected: ?min=80&max=40 is a hand-edited URL, and a
    // range that reads backwards would silently return nobody.
    rate: [Math.min(min, max), Math.max(min, max)],
    mode: mode === "online" || mode === "in-person" ? mode : "any",
    metro: metroBySlug(metro) ? metro : "any",
    parts: list(params.part, ["morning", "afternoon", "evening"] as const),
    levels: list(params.level, allLevels),
    subjects: (Array.isArray(params.subject)
      ? params.subject
      : one(params.subject).split(",")
    )
      .map((s) => s.trim())
      .filter((s) => subjectBySlug(s))
      .filter((s, i, a) => a.indexOf(s) === i),
    languages: list(params.lang, allLanguages),
    verifiedOnly: one(params.verified) === "1",
    minRating: [4, 4.5, 4.8].includes(rating) ? rating : 0,
    sort: sorts.some((s) => s.id === sort) ? (sort as SortKey) : "best",
  };
}

/** The other direction, and only what differs from the default gets written:
 *  a URL carrying eleven parameters at their resting values is a URL nobody
 *  can read or share. */
export function filtersToQuery(f: Filters, page = 1): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.subjects.length) p.set("subject", f.subjects.join(","));
  if (f.levels.length) p.set("level", f.levels.join(","));
  if (f.parts.length) p.set("part", f.parts.join(","));
  if (f.languages.length) p.set("lang", f.languages.join(","));
  if (f.mode !== "any") p.set("mode", f.mode);
  if (f.metro !== "any") p.set("metro", f.metro);
  if (f.rate[0] !== RATE_MIN) p.set("min", String(f.rate[0]));
  if (f.rate[1] !== RATE_MAX) p.set("max", String(f.rate[1]));
  if (f.minRating) p.set("rating", String(f.minRating));
  if (f.verifiedOnly) p.set("verified", "1");
  if (f.sort !== "best") p.set("sort", f.sort);
  if (page > 1) p.set("page", String(page));
  return p.toString();
}

/** One tutor against one filter set. Exported because the empty state and the
 *  "closest matches" fallback both need to ask about a single field. */
export function matches(t: Tutor, f: Filters): boolean {
  if (t.rate < f.rate[0] || t.rate > f.rate[1]) return false;
  if (f.mode !== "any" && t.mode !== f.mode && t.mode !== "both") return false;
  if (f.metro !== "any" && t.metro !== f.metro) return false;
  if (f.parts.length && !f.parts.some((p) => t.availability.includes(p)))
    return false;
  if (f.levels.length && !f.levels.some((l) => t.levels.includes(l)))
    return false;
  if (f.subjects.length && !f.subjects.some((s) => t.subjects.includes(s)))
    return false;
  if (f.languages.length && !f.languages.some((l) => t.languages.includes(l)))
    return false;
  if (f.verifiedOnly && !t.verified) return false;
  if (t.rating < f.minRating) return false;
  if (f.q) {
    const q = f.q.toLowerCase();
    const hay = [
      t.name,
      t.headline,
      t.city,
      ...t.subjects.map((s) => subjectBySlug(s)?.name ?? s),
    ]
      .join(" ")
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}
