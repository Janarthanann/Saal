import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

import { cn } from "@/lib/utils";

/** The mark that says a tile is a link, drawn on hover and on focus.
 *
 *  It arrived on `/contact`'s three closing tiles, where the whole card is one
 *  link and nothing in it looked like one until the pointer was already on it.
 *  `/not-found`'s four doors are the second use, which is where the style's
 *  rule bites — and what comes out is the **chrome** rather than the tile: the
 *  two callers disagree about their ground, their contents and where the mark
 *  belongs in them, and agree about exactly this, which is the same shape the
 *  chip rail came out at one folder over.
 *
 *  So this positions nothing. `/contact` pins it into a corner the title has to
 *  clear; `/not-found` sets it in a flex row opposite an icon chip, where an
 *  absolute corner would sit eight pixels off that chip's centre and want a
 *  magic number to fix. The caller owns the placement and needs `group` on the
 *  element that is hovered.
 *
 *  A shafted arrow rather than a chevron: this means *a destination*, not
 *  *disclose*, and it is the glyph the site's one CTA is already stamped with.
 *  `group-focus-visible` is not optional — a keyboard reaches these tiles and
 *  never triggers a hover. */
export function HoverArrow({ className }: { className?: string }) {
  return (
    <ArrowUpRightIcon
      aria-hidden
      className={cn(
        // It travels the way it points, in from where it is going.
        "size-5 shrink-0 translate-x-1 -translate-y-1 text-muted-foreground opacity-0 transition",
        "group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-primary-ink group-hover:opacity-100",
        "group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
        "motion-reduce:transition-none",
        className,
      )}
    />
  );
}
