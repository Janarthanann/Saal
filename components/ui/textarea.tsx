import * as React from "react"

import { cn } from "@/lib/utils"

// Input's sibling, and deliberately the same string with the height rules
// swapped: a field that borders, focuses or disables differently from the one
// above it in the same form is the first thing a buyer notices.
//
// No min-h here. The `rows` attribute is what sizes a textarea, it defaults to
// two, and a min-height on a control tag is what palette-check reads as a
// control drawn at the page's one large height.
//
// **The radius and the padding are the two lines that may not be copied from
// `Input`, and it took four textareas to notice either.**
//
// `--radius` is 1.5rem, so `rounded-lg` is 24px — and every other control on
// this site is short enough that CSS clamps that to half the box: an `Input` at
// h-10 draws 20px and comes out a pill, which is the shape the style is built
// on and the reason the buttons never name a radius either. A textarea is the
// first control here tall enough to draw the full 24px, and at two rows that is
// a stadium with a flat middle rather than a field — the corner sweeps so far
// that the left edge stops existing.
//
// The padding is why it was that bad. `px-3 py-2` is right for a single line
// and mean for a paragraph: it put a 24px corner on a 58px box, where the
// corner had nothing to be a corner *of*. `px-4 py-3` gives the box 66px and
// the prose inside it room, and on that box `rounded-md` — one rung down, not
// two — keeps a straight run down the left edge while still reading soft.
// Ruled against `rounded-sm` and `rounded-lg` on the same box: `sm` is tighter
// than this family wants and `lg` is the stadium again, eight pixels of extra
// height not being enough to rescue it.
//
// All four call sites want both — the checkout note, the profile's booking
// note, the apply form and the dashboard composer are the same object at 2, 3
// and 4 rows — so they belong here rather than in whichever page noticed. Two
// of the four had already set `px-4 py-3` privately, which is the same signal
// the radius gave: a patch repeated at call sites is the primitive being wrong.
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-w-0 rounded-md border border-input bg-transparent px-4 py-3 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 sm:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
