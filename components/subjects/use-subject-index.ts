"use client";

import { useMemo, useState } from "react";

import type { RailLevel } from "@/components/subjects/subject-glyph";
import { subjects, type Faculty, type Level, type Subject } from "@/lib/data";

// The three academic faculties. Test prep is the fourth and it has a section of
// its own, because a test is bought against a date rather than a school term.
export const faculties: Faculty[] = ["Math", "Science", "English & languages"];

export const sortOptions = [
  { value: "az", label: "A to Z" },
  { value: "tutors", label: "Most tutors" },
  { value: "price", label: "Lowest price" },
] as const;

export type SortKey = (typeof sortOptions)[number]["value"];

const order: Record<SortKey, (a: Subject, b: Subject) => number> = {
  az: (a, b) => a.name.localeCompare(b.name),
  tutors: (a, b) => b.tutors - a.tutors,
  price: (a, b) => a.fromRate - b.fromRate,
};

/** The catalogue's filter state, held once and read by two sections — the head
 *  carries the query, the level and the faculty pills; the index carries the
 *  sort, the summary and the rows. Same shape `/tutors` uses for its own head
 *  and browser, and for the same reason: two sections that each held half of
 *  one filter would be two sections that can disagree about it. */
export function useSubjectIndex() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<RailLevel>("All levels");
  const [faculty, setFaculty] = useState<Faculty | "all">("all");
  const [sort, setSort] = useState<SortKey>("az");

  const litLevel = level === "All levels" ? null : (level as Level);
  const q = query.trim().toLowerCase();

  // Narrowed by everything except the faculty, which is what the faculty pills
  // have to count against: a pill reading "Math 5" over a list showing two is
  // the same defect as a filter option quoting a platform-wide total.
  const beforeFaculty = useMemo(
    () =>
      subjects.filter(
        (s) =>
          s.faculty !== "Test prep" &&
          (!q || s.name.toLowerCase().includes(q)) &&
          (!litLevel || s.levels.includes(litLevel)),
      ),
    [q, litLevel],
  );

  const shown = useMemo(
    () =>
      [...beforeFaculty]
        .filter((s) => faculty === "all" || s.faculty === faculty)
        .sort(order[sort]),
    [beforeFaculty, faculty, sort],
  );

  const groups = faculties
    .map((f) => ({ faculty: f, items: shown.filter((s) => s.faculty === f) }))
    .filter((g) => g.items.length > 0);

  const facultyCounts = faculties.map((f) => ({
    faculty: f,
    count: beforeFaculty.filter((s) => s.faculty === f).length,
  }));

  const dirty = q !== "" || litLevel !== null || faculty !== "all";

  // What emptied the list, named rather than implied. All three can be on at
  // once, and only the field can empty it on its own — no single level takes
  // all twelve subjects away.
  const emptiedBy = [
    q && `nothing here is called “${query.trim()}”`,
    litLevel && `no subject left is taught at ${litLevel}`,
    faculty !== "all" && `none of what is left sits under ${faculty}`,
  ].filter(Boolean) as string[];

  const clear = () => {
    setQuery("");
    setLevel("All levels");
    setFaculty("all");
  };

  return {
    query, setQuery,
    level, setLevel, litLevel,
    faculty, setFaculty,
    sort, setSort,
    shown, groups, facultyCounts,
    dirty, emptiedBy, clear,
  };
}

export type SubjectIndexState = ReturnType<typeof useSubjectIndex>;
