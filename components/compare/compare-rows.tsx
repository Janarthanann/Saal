import type { ReactNode } from "react";

import { Money } from "@/components/site/currency";
import { Stars } from "@/components/site/stars";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import {
  chargedToday,
  modeLabel,
  planById,
  slotRank,
  subjectBySlug,
  type Tutor,
} from "@/lib/data";
import { cn } from "@/lib/utils";

/** What the whole table knows while one cell is being drawn. Three chip rows
 *  mark the entries only one column has, and a cell cannot see that on its own
 *  — a subject is only distinguishing relative to the columns beside it. */
export type RowContext = { tutors: Tutor[] };

export type CompareRow = {
  id: string;
  label: string;
  cell: (tutor: Tutor, ctx: RowContext) => ReactNode;
  /** Higher wins. Absent on a row with no better and worse — a specialist is
   *  not a worse tutor than a generalist, and a row that ranked subject counts
   *  would be saying so. */
  score?: (tutor: Tutor) => number;
  /** What the winning cell is marked with. Names the thing that was won, never
   *  "best": the mark is only ever true of the columns on screen. */
  won?: string;
  /** Two cells are the same row when this matches, which is what the
   *  differences filter reads. Off the drawn value rather than off the score,
   *  because two tutors on 4.9 with different review counts draw two different
   *  cells and the filter must not hide one of them. */
  key: (tutor: Tutor) => string;
};

export type CompareGroup = { id: string; title: string; rows: CompareRow[] };

/** The chips a cell draws for a list field. `only` tints the entries no other
 *  column has, which is the whole reason three list rows are worth their
 *  height: what a reader wants out of them is not what these tutors share, it
 *  is what one of them has and the others do not. */
function Chips({
  tutor,
  ctx,
  pick,
}: {
  tutor: Tutor;
  ctx: RowContext;
  /** The field, as a function rather than a list, because the cell needs it
   *  twice: once off this tutor to draw the chips, and once off each of the
   *  others to work out which of them nobody else has. */
  pick: (tutor: Tutor) => string[];
}) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {pick(tutor).map((item) => {
        const only =
          ctx.tutors.length > 1 &&
          ctx.tutors.filter((t) => pick(t).includes(item)).length === 1;

        return (
          <li
            key={item}
            className={cn(
              "rounded-lg px-2 py-1 text-xs",
              only
                ? "bg-primary/10 font-medium text-primary-ink"
                : "bg-accent text-muted-foreground",
            )}
          >
            {item}
          </li>
        );
      })}
    </ul>
  );
}

/** A figure with its unit set back at the same size — the style's split-weight
 *  line, and the shape every single-value cell in the table takes. */
function Value({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <p className="text-sm">
      <span className="font-medium tabular-nums">{children}</span>
      {note && <span className="text-muted-foreground"> {note}</span>}
    </p>
  );
}

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

// The two list fields that are not printed the way they are stored. Named
// functions rather than inline arrows, because `Chips` calls `pick` once per
// tutor per row and a fresh closure per call is a different function every
// render for no reason.
const dayParts = (t: Tutor) =>
  t.availability.map((p) => `${p[0].toUpperCase()}${p.slice(1)}s`);

const subjectNames = (t: Tutor) =>
  t.subjects.map((slug) => subjectBySlug(slug)?.name ?? slug);

/** A first lesson of a full hour, priced through the checkout's own function
 *  rather than multiplied out here. `/book/[slug]` charges this number, and a
 *  compare table quoting a different one is the page arguing with the page it
 *  sends people to. */
const firstHour = (rate: number) =>
  chargedToday(planById("first"), rate, 60).total;

export const compareGroups: CompareGroup[] = [
  {
    id: "money",
    title: "What it costs",
    rows: [
      {
        id: "rate",
        label: "Rate",
        cell: (t) => (
          <p className="text-base font-medium">
            <Money amount={t.rate} per="hr" />
          </p>
        ),
        score: (t) => -t.rate,
        won: "Lowest rate",
        key: (t) => String(t.rate),
      },
      {
        // No mark on this row, and the reason is arithmetic rather than
        // modesty: every price on the site is a multiple of one rate, so the
        // cheapest first hour is by construction the column that already
        // carries "Lowest rate". A second chip for the same reason reads as two
        // findings and is one.
        id: "first",
        label: "A first lesson",
        cell: (t) => (
          <>
            <p className="text-sm font-medium">First 30 minutes free</p>
            <p className="mt-1 text-sm text-muted-foreground">
              a full hour comes to <Money amount={firstHour(t.rate)} />
            </p>
          </>
        ),
        key: (t) => String(firstHour(t.rate)),
      },
    ],
  },
  {
    id: "record",
    title: "What their students left behind",
    rows: [
      {
        id: "rating",
        label: "Rating",
        cell: (t) => (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Stars value={t.rating} size="size-3.5" />
            <span className="text-sm font-medium tabular-nums">
              {t.rating.toFixed(1)}
            </span>
            <span className="text-sm text-muted-foreground tabular-nums">
              ({t.reviews})
            </span>
          </div>
        ),
        // The rating alone, with no tie-break on review count. Two tutors on
        // 4.9 have not been separated by this table, and a mark handed to the
        // one with more reviews would be a chip reading "Highest rated" over a
        // column that is not.
        score: (t) => t.rating,
        won: "Highest rated",
        key: (t) => `${t.rating}·${t.reviews}`,
      },
      {
        id: "lessons",
        label: "Lessons taught",
        cell: (t) => <Value>{t.lessons.toLocaleString("en-US")}</Value>,
        score: (t) => t.lessons,
        won: "Most taught",
        key: (t) => String(t.lessons),
      },
      {
        // Unwinnable on purpose. Verification is a gate rather than a race:
        // everyone through it is through it, and the one column that is not
        // says so in its own cell without the other two needing a rosette.
        id: "checks",
        label: "Checks",
        cell: (t) =>
          t.verified ? (
            <VerifiedBadge />
          ) : (
            <Value note="· re-check due">Not current</Value>
          ),
        key: (t) => String(t.verified),
      },
    ],
  },
  {
    id: "when",
    title: "When you could sit down",
    rows: [
      {
        id: "next",
        label: "Next free slot",
        cell: (t) => <Value>{t.nextSlot}</Value>,
        score: (t) => -slotRank(t.nextSlot),
        won: "Soonest",
        key: (t) => t.nextSlot,
      },
      {
        id: "reply",
        label: "Replies within",
        cell: (t) => <Value>{plural(t.replyHours, "hour")}</Value>,
        score: (t) => -t.replyHours,
        won: "Fastest reply",
        key: (t) => String(t.replyHours),
      },
      {
        id: "parts",
        label: "Hours they take",
        cell: (t, ctx) => <Chips tutor={t} ctx={ctx} pick={dayParts} />,
        score: (t) => t.availability.length,
        won: "Most hours open",
        key: (t) => [...t.availability].sort().join("·"),
      },
    ],
  },
  {
    id: "fit",
    title: "What they teach, and where",
    rows: [
      {
        id: "mode",
        label: "Online or in person",
        cell: (t) => <Value note={`· ${t.city}`}>{modeLabel[t.mode]}</Value>,
        key: (t) => `${t.mode}·${t.city}`,
      },
      {
        id: "subjects",
        label: "Subjects",
        cell: (t, ctx) => <Chips tutor={t} ctx={ctx} pick={subjectNames} />,
        key: (t) => [...t.subjects].sort().join("·"),
      },
      {
        id: "levels",
        label: "Levels",
        cell: (t, ctx) => <Chips tutor={t} ctx={ctx} pick={(o) => o.levels} />,
        key: (t) => [...t.levels].sort().join("·"),
      },
      {
        id: "languages",
        label: "Languages",
        cell: (t, ctx) => (
          <Chips tutor={t} ctx={ctx} pick={(o) => o.languages} />
        ),
        key: (t) => [...t.languages].sort().join("·"),
      },
    ],
  },
];

/** Which column, if any, this row goes to.
 *
 *  Two conditions, and both are about not overclaiming. A single column wins
 *  nothing — there is nobody to have beaten — and a tie at the front is not a
 *  finding, so the row draws no mark rather than handing it to whichever tutor
 *  the URL happened to list first. */
export function winnerOf(row: CompareRow, tutors: Tutor[]): string | null {
  if (!row.score || !row.won || tutors.length < 2) return null;

  const scored = tutors.map((t) => ({ slug: t.slug, value: row.score!(t) }));
  const best = Math.max(...scored.map((s) => s.value));
  const top = scored.filter((s) => s.value === best);

  return top.length === 1 ? top[0].slug : null;
}

/** Whether every column says the same thing, which is what the differences
 *  filter hides. One column is never "the same" as anything, so the filter
 *  leaves a single-column table exactly as it is. */
export function isMatched(row: CompareRow, tutors: Tutor[]) {
  if (tutors.length < 2) return false;
  const first = row.key(tutors[0]);
  return tutors.every((t) => row.key(t) === first);
}
