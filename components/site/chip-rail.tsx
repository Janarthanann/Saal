"use client";

import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

/** A white pill holding chips, the lit one inverted.
 *
 *  This is the *chrome* of the level rail, lifted out of it on the fourth use.
 *  `LevelRail` drew it for the home page's Subjects grid, the listing's tab bar
 *  and the catalogue on `/subjects`, and by the third of those two copies had
 *  already come apart — one of them was missing the `-my-2 py-2` that stops an
 *  `overflow-x-auto` scroller cutting off a raised element's cast. `/about`'s
 *  results selector is the fourth, and it selects a published result rather
 *  than a school level, so the rail could not be reached without either typing
 *  the chrome a second time or widening what a level is.
 *
 *  So the rail takes plain options and `LevelRail` becomes the one that knows
 *  about levels. Nothing in either drawing moved.
 *
 *  `value` may be `null` for a state no chip can express — two levels ticked in
 *  a dialog somewhere else — which is the truth rather than a chip pretending
 *  to be the whole filter. */
export function ChipRail<T extends string>({
  label,
  options,
  value,
  onSelect,
  align = "center",
  tone,
  capitalize,
  className,
}: {
  /** Names the group for assistive tech. Required: a radiogroup with no name is
   *  a list of buttons as far as a screen reader is concerned. */
  label: string;
  options: readonly T[];
  value: T | null;
  onSelect: (option: T) => void;
  /** Centred under a heading, or left in a row of chrome. */
  align?: "center" | "start";
  /** A resting chip's pastel, by option — `components/site/tone.ts` is where
   *  the maps live. Left off, the chips are ink on the white pill as before;
   *  the lit chip inverts to the foreground either way, so what a tone changes
   *  is only what an unpicked option looks like. */
  tone?: (option: T) => string | undefined;
  /** Sets the options in Title Case. On the button itself rather than
   *  inherited from the rail: the preflight resets `text-transform` on
   *  buttons, so a `capitalize` on the wrapper never reaches the chips. */
  capitalize?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        // self-stretch, or `overflow-x-auto` has nothing to scroll against.
        // Dropped into a column flex with `items-center` — which is how the
        // blog shelf holds it — the rail is not stretched, so it takes its
        // content width instead: 566px of chips on a 320px screen, scrolling
        // the page rather than itself.
        //
        // Stretch and not `w-full`. A fixed width stops the negative margin
        // widening the box and leaves it only able to shift one: the rail came
        // out the container's own width, the bleed to the screen edge was
        // gone, and the pill started 24px inside the column it is meant to
        // line up with. Stretching leaves the width auto, which is what the
        // margins need to pull against.
        "no-scrollbar -mx-6 -my-2 flex self-stretch overflow-x-auto px-6 py-2 sm:mx-0 sm:px-0",
        // Safe centring, not plain. Centred, a pill wider than the rail is
        // pushed left of its own scroll origin and the first chip cannot be
        // reached at all — measured at 768, where 763px of chips sat in a
        // 704px rail with its left edge 30px outside it. `safe` falls back to
        // start alignment exactly when there is not room to centre.
        align === "center" && "sm:justify-center-safe",
        className,
      )}
    >
      <div
        role="radiogroup"
        aria-label={label}
        className="flex shrink-0 gap-1 rounded-lg bg-card p-1.5 shadow-soft"
      >
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            onClick={() => onSelect(o)}
            className={cn(
              `h-9 shrink-0 rounded-md px-3.5 text-sm font-medium whitespace-nowrap press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
              capitalize && "capitalize",
              value === o
                ? "bg-foreground text-background"
                : (tone?.(o) ?? undefined)
                  ? // A tinted chip has nowhere on the ladder to go on hover,
                    // so it goes a shade deeper into its own paper.
                    `${tone!(o)} hover:brightness-95`
                  : // The rail's own ground is the white pill, not whatever is
                    // behind it, so a chip darkens to `accent` exactly as the
                    // ladder says on a page and on a band alike — the 6px of
                    // white around it is what keeps that legible on both.
                    "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
