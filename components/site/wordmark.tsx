import Link from "next/link";

import { Mark } from "@/components/site/mark";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

// The mark and the word as one lockup, drawn from one place. Three surfaces
// carry it — the bar, the footer's baseline row, and the auth screens, which
// ship no nav and need the one way back — and they had three hand-built copies
// of it. Three copies is how the footer ends up a half-step off the header
// after somebody nudges one of them.

/** The lockup's three sizes. What separates them is not really the numbers, it
 *  is how far the mark towers over the word: measured against the cap height of
 *  Geist, `lg` draws the mark at 2.1× and the other two at about 1.3×.
 *
 *  That ratio is what the optical nudge belongs to, which is why only `lg`
 *  carries it. `tracking-tight` follows the same logic and is not a lapse in
 *  `sm` — 18px wants the tighter fit and 14px does not. */
const sizes = {
  /** The footer's baseline row. */
  sm: { gap: "gap-2", mark: "size-5", word: "text-sm", nudge: false },
  /** The auth screens, centred over the heading. */
  md: {
    gap: "gap-2.5",
    mark: "size-6",
    word: "text-lg tracking-tight",
    nudge: false,
  },
  /** The site bar. */
  lg: {
    gap: "gap-2.5",
    mark: "size-10",
    word: "text-lg tracking-tight",
    nudge: true,
  },
} as const;

export function Wordmark({
  size = "sm",
  className,
  /** For a caller whose row runs out of width. The bar is the one that does —
   *  see the note at its call site — and hiding the word is a fact about that
   *  bar rather than about the lockup, so it is passed in rather than held
   *  here under a size name that would not explain itself. */
  wordClassName,
}: {
  size?: keyof typeof sizes;
  className?: string;
  wordClassName?: string;
}) {
  const s = sizes[size];

  return (
    <Link href="/" className={cn(reach, "press flex items-center", s.gap, className)}>
      <Mark className={cn(s.mark, "text-primary-ink")} />
      {/* The nudge, and it is an override rather than a correction: the mark's
          ink is centred in its own viewBox and, at the bar's size, the word's
          ink already lands on that centre to within a ninth of a pixel — 40.11
          against 40.00, measured off the real glyph extents. What the eye
          answers to at `lg` is the mark's flat foot standing over a word whose
          weight is three lowercase letters, and the pair sits better with the
          word carried a little under the true middle. At `sm` and `md` the mark
          is barely taller than the caps and there is nothing to answer.

          The margin is the whole of it, and it is worth knowing that it does
          not move the word 4px. `items-center` centres the flex item's *margin*
          box, so the free space above absorbs half — the word lands 2.11 low,
          not 4.

          A `leading-none` stood here for a while, on the idea that the box
          ought to wrap the letters before a margin is hung under it. It came
          out because it provably does nothing: a single-line flex item centres
          on its content area, so taking the line box from 28 to 18 leaves the
          baseline on the same pixel — 48.50 either way, and the same 2.11 of
          offset. type-check.py flags a bare `leading-*` beside a named text
          step for exactly this reason, and a rule that catches an override
          worth nothing is a rule doing its job. */}
      <span
        className={cn("font-medium", s.word, s.nudge && "mt-1", wordClassName)}
      >
        Saal
      </span>
    </Link>
  );
}
