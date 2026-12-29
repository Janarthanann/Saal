"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import { cn } from "@/lib/utils";

// The pages of a result set. Numbers rather than an infinite scroll, because a
// listing is a place a visitor comes back to: "the one on page two" is an
// instruction they can follow, and a scroll position is not.
//
// It scrolls the results back to the top itself. A grid that swaps its nine
// cards while the reader is at the foot of the page leaves them looking at a
// footer, which reads as nothing having happened.

/** 1 … 4 5 6 … 9 — at most seven slots, so the row never wraps on a phone. */
function slots(page: number, count: number): (number | "gap")[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const near = [page - 1, page, page + 1].filter((n) => n > 1 && n < count);
  const out: (number | "gap")[] = [1];
  if (near[0] > 2) out.push("gap");
  out.push(...near);
  if (near[near.length - 1] < count - 1) out.push("gap");
  out.push(count);
  return out;
}

// `invisible`, not `opacity-40`: a step that cannot be taken was still drawn,
// and at 40% on a near-white ground it read as a live control that had gone
// faint rather than as one that is not there. It keeps its box — hiding it
// outright would slide the whole row sideways the moment you left page one,
// and the number you had just pressed would move out from under the pointer.
const step =
  "relative grid size-9 place-items-center rounded-full border border-border bg-card press outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:invisible";

export function Pagination({
  page,
  pageCount,
  onPage,
  className,
}: {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
  className?: string;
}) {
  if (pageCount <= 1) return null;

  const go = (n: number) => {
    onPage(Math.min(pageCount, Math.max(1, n)));
    document
      .getElementById("results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Result pages"
      className={cn("flex items-center justify-center gap-1.5", className)}
    >
      <button
        type="button"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={step}
      >
        <ChevronLeftIcon className="size-4" />
      </button>

      {slots(page, pageCount).map((s, i) =>
        s === "gap" ? (
          <span
            key={`gap-${i}`}
            aria-hidden
            className="grid size-9 place-items-center text-sm text-muted-foreground"
          >
            &hellip;
          </span>
        ) : (
          <button
            key={s}
            type="button"
            onClick={() => go(s)}
            aria-label={`Page ${s}`}
            aria-current={s === page ? "page" : undefined}
            className={cn(
              // The current page is the one thing on this row that is not a
              // door, so it is drawn as ink on the brand tint rather than as a
              // filled disc — a solid brand circle here would outweigh the
              // primary action at the foot of every card above it.
              "relative grid size-9 place-items-center rounded-full text-sm tabular-nums press outline-none after:absolute after:-inset-0.5 after:content-[''] focus-visible:ring-3 focus-visible:ring-ring/50",
              s === page
                ? "bg-primary/10 font-medium text-primary-ink"
                : "hover:bg-accent",
            )}
          >
            {s}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => go(page + 1)}
        disabled={page === pageCount}
        aria-label="Next page"
        className={step}
      >
        <ChevronRightIcon className="size-4" />
      </button>
    </nav>
  );
}
