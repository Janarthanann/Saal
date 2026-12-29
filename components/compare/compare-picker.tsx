"use client";

import Link from "next/link";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { pillHover, type Tone } from "@/components/search/filter-controls";
import { Money } from "@/components/site/currency";
import { Face } from "@/components/site/face";
import { Button } from "@/components/ui/button";
import { tutorBySlug, tutors, type Tutor } from "@/lib/data";
import { useShortlist } from "@/lib/use-shortlist";
import { cn } from "@/lib/utils";

export type Candidates = {
  /** The visitor's own saved tutors, minus whatever is already a column. */
  saved: Tutor[];
  /** Ranked against the columns already picked, so the list answers "who else
   *  is like these" rather than "who is at the top of the roster". */
  suggested: Tutor[];
  /** What that list was actually ranked on, and it is read off the result
   *  rather than off the question. Ranking by shared subjects is what the code
   *  does; whether anybody came back sharing one is what the heading may
   *  claim, and on a narrow pair of columns the answer is nobody. */
  ranked: "subjects" | "rating";
};

/** Four is what a popover can show without scrolling, and the empty state draws
 *  the same four for the same reason: a list of twenty-four is the listing, and
 *  the listing has its own page. */
const SUGGEST = 4;

const overlap = <T,>(a: T[], b: T[]) => a.filter((v) => b.includes(v)).length;

/** Who to offer next.
 *
 *  A rank rather than a filter, the same call `similar.ts` makes under a
 *  profile and for the same reason: twenty-four tutors is one page of a
 *  marketplace claiming 2,180, so a strict "also teaches chemistry" would hand
 *  back one name on half the shortlists and none on the rest. Ranked, the list
 *  is always full and the heading says what it ranked on. */
export function candidatesFor(picked: string[], saved: string[]): Candidates {
  const open = tutors.filter((t) => !picked.includes(t.slug));
  const columns = picked.map(tutorBySlug).filter((t) => t !== undefined);
  const subjects = columns.flatMap((t) => t.subjects);

  const suggested = [...open]
    .filter((t) => !saved.includes(t.slug))
    .sort(
      (a, b) =>
        overlap(b.subjects, subjects) - overlap(a.subjects, subjects) ||
        b.rating - a.rating ||
        b.lessons - a.lessons,
    )
    .slice(0, SUGGEST);

  return {
    saved: saved
      .map(tutorBySlug)
      .filter((t) => t !== undefined)
      .filter((t) => !picked.includes(t.slug)),
    suggested,
    ranked:
      suggested.length && overlap(suggested[0].subjects, subjects)
        ? "subjects"
        : "rating",
  };
}

function PickerRow({
  tutor,
  tone,
  onAdd,
}: {
  tutor: Tutor;
  tone: Tone;
  onAdd: (slug: string) => void;
}) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-sm px-2 py-2 transition-colors",
        pillHover(tone),
      )}
    >
      <Face hash={tutor.face} alt={tutor.name} size={36} className="size-9" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{tutor.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          <Money amount={tutor.rate} per="hr" /> · {tutor.rating.toFixed(1)} ·{" "}
          {tutor.city}
        </p>
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={() => onAdd(tutor.slug)}
        aria-label={`Add ${tutor.name} to the comparison`}
      >
        <HugeiconsIcon
          icon={PlusSignIcon}
          size={14}
          strokeWidth={2}
          data-icon="inline-start"
        />
        Add
      </Button>
    </li>
  );
}

/** The two lists, drawn as one. Both headings are always written when their
 *  list has anything in it, because "Saved" and "Others like them" are two
 *  different offers and a reader who has saved nobody must not be shown four
 *  strangers under the word Saved. */
export function ComparePicker({
  picked,
  onAdd,
  /** What the list is standing on. The popover draws it on a card and the empty
   *  state draws it on a tinted panel, and a row that hovered to `accent` in
   *  both would be hovering to the colour of the panel it is already on. */
  tone = "page",
  className,
}: {
  picked: string[];
  onAdd: (slug: string) => void;
  tone?: Tone;
  className?: string;
}) {
  const { ids } = useShortlist();
  const { saved, suggested, ranked } = candidatesFor(picked, ids);

  return (
    <div className={className}>
      {saved.length > 0 && (
        <>
          <p className="px-2 text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Saved
          </p>
          <ul className="mt-1.5 flex flex-col">
            {saved.map((t) => (
              <PickerRow key={t.slug} tutor={t} tone={tone} onAdd={onAdd} />
            ))}
          </ul>
        </>
      )}

      {suggested.length > 0 && (
        <>
          <p
            className={`px-2 text-xs font-medium tracking-widest text-muted-foreground uppercase ${saved.length > 0 ? "mt-4" : ""}`}
          >
            {ranked === "subjects" ? "Teaching the same subjects" : "Highest rated"}
          </p>
          <ul className="mt-1.5 flex flex-col">
            {suggested.map((t) => (
              <PickerRow key={t.slug} tutor={t} tone={tone} onAdd={onAdd} />
            ))}
          </ul>
        </>
      )}

      <Link
        href="/tutors"
        className="mt-4 flex h-10 items-center justify-center rounded-lg text-sm font-medium text-primary-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Browse the full listing
      </Link>
    </div>
  );
}
