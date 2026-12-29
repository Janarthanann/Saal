import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

import { reach } from "@/components/reach";
import { Wordmark } from "@/components/site/wordmark";
import { legal } from "@/components/site/nav";
import { cn } from "@/lib/utils";

type FrameProps = {
  heading: ReactNode;
  lede: ReactNode;
  /** The form, or whatever has replaced it once the form has been answered. */
  children: ReactNode;
  /** The line pointing at the other screen, on the floor of the form column
   *  where both references put it. */
  foot: ReactNode;
  /** The panel opposite. It is the half that reacts — to a branch on
   *  `/sign-up`, to an accepted password on `/sign-in`. */
  aside: ReactNode;
  /** The sentence under the panel, in the slot both references give to a
   *  three-line caption. */
  caption: ReactNode;
};

export function AuthShell({
  heading,
  lede,
  children,
  foot,
  aside,
  caption,
}: FrameProps) {
  // `min-h-svh` rather than `min-h-screen`: on a phone `100vh` is the height
  // the viewport has with the browser's own chrome hidden, so the foot of the
  // column sits under the address bar until something is scrolled.
  return (
    <main id="content" className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-10 sm:px-10 lg:px-14">
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-[26rem] py-8">
            {/* The wordmark centred over the heading, as both references draw
                it, and a link because it is the only way back to the site
                from a screen that ships no nav. */}
            <div className="flex flex-col items-center text-center">
              <Wordmark size="md" />
              <h1 className="mt-8 text-3xl tracking-tighter text-balance sm:text-4xl">
                {heading}
              </h1>
              {/* 352 rather than the column's 416, and it engages — not the
                  dead cap the house rules warn about. It arrived as the width
                  a second composition read this lede at, and it stays for two
                  reasons that outlived that one: the copy is written and
                  measured to it, and a lede set narrower than the fields under
                  it is what makes a centred block read as composed rather than
                  as a paragraph that happens to be middle-aligned. */}
              <p className="mt-4 max-w-[22rem] text-base text-muted-foreground">
                {lede}
              </p>
            </div>

            <div className="mt-10">{children}</div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          {foot}
          <LegalRow />
        </div>
      </div>

      {/* The inverted half, and it is the one bold thing on either screen.
          Both references are a dark tablet split down the middle by a
          hairline, and the way that relationship reads back onto this palette
          is a genuinely inverted band rather than a tint — flattening it to
          `accent` keeps the geometry and loses the contrast the composition
          was built on, which is the half of a translation that is easiest to
          drop.

          No hairline between the halves: two surfaces this far apart are
          already separated, and a rule drawn between them is the one thing
          the style bans outright.

          One ink level, so the caption at the foot is full strength and small
          rather than `text-background/70`. The panel above it keeps its own
          ink, because it is a light card sitting on a dark ground rather than
          something written onto it.

          It holds still while the form scrolls. `fixed` rather than `sticky`,
          and the difference is not academic: a sticky grid item can only
          travel inside its own grid area, so it detaches the moment anything
          adds height *outside* the grid. The build switch did, with the
          `pb-28` it put under every page to clear its own button: pinned that
          way the dark half slid up at the foot of the scroll and left a band
          of page under it. The switch has gone and this has not, because fixed
          answers to the window and nothing else — which is what makes it hold
          for whatever adds height next.

          Taking the half out of the flow leaves the grid one in-flow child, so
          the form column is column one at 50% and column two stands empty
          underneath. The seam still lands in the same place on every platform:
          a fixed box is laid out in the initial containing block, which
          excludes a classic scrollbar, so `right-0 w-1/2` and the grid's own
          half are the same 50% even where the scrollbar takes real width.

          `overflow-y-auto` is the safety net for a short window: on a laptop
          turned landscape the tutor branch's five checks run past the
          viewport, and a panel that scrolls itself beats one that clips its
          own caption.

          All of it at `lg` only. Under that the two halves are stacked, the
          aside is what comes after the form, and pinning it would leave the
          page scrolling behind a panel covering it. */}
      <aside className="slab flex flex-col bg-foreground px-6 py-14 text-background sm:px-10 lg:fixed lg:inset-y-0 lg:right-0 lg:w-1/2 lg:overflow-y-auto lg:px-14">
        <div className="flex flex-1 items-center justify-center">
          {/* 26rem against the card's `p-8` puts the panel's inside at 352,
              which is the width its copy is written and measured at. The two
              numbers move together: take padding off the panel and this has to
              come in by the same amount, or every line in there re-wraps and
              the last-line floor has to be walked again. */}
          <div className="w-full max-w-[26rem]">{aside}</div>
        </div>
        <p className="mx-auto mt-12 max-w-[42ch] text-center text-sm">
          {caption}
        </p>
      </aside>
    </main>
  );
}

/** The same two links the footer's baseline row carries, read from the same
 *  array, because these screens ship no footer and a legal line that disagrees
 *  with the site's own is worse than none. */
function LegalRow() {
  return (
    <p className="text-xs text-muted-foreground">
      {legal.map((item, i) => (
        <span key={item.label}>
          {i > 0 && <span className="px-1.5">·</span>}
          <Link
            href={item.href}
            className={cn(reach, "underline-offset-4 hover:underline")}
          >
            {item.label}
          </Link>
        </span>
      ))}
    </p>
  );
}

/** The panel's palette while it is standing on the inverted half.
 *
 *  The reference does not put a white card on its dark ground and neither does
 *  this: what floats there is a pane of glass — a few percent of the page's own
 *  white, a hairline of the same, and everything on it drawn in one ink. A white
 *  slab on near-black is the brightest thing on either screen and it is reading
 *  as a hole punched in the page rather than as an object resting on it.
 *
 *  Written as tokens rather than as a second class list, because the panel's
 *  contents are built by the screen and handed here as children: overriding
 *  `--card`, `--accent` and the rest re-points every utility already in them at
 *  the values that are true on this ground. It stays scoped to the panel, so
 *  the form column on the other half keeps the palette the whole site uses.
 *
 *  Three of the eight are the house rules for an inverted band read back as
 *  variables. Fills and hairlines are *drawn marks*, so they take an alpha, and
 *  the steps are the ones `/about`'s own dark band already uses. Ink does not:
 *  `--muted-foreground` resolves to the full-strength page colour, so the panel
 *  ships one ink level and the pairs inside it separate by weight, never by a
 *  `text-background/70`. And the brand hue has no room on near-black — spruce on
 *  this ground measures about 2:1 — so `--primary` becomes the page colour,
 *  which is the swap `ArrowCta`'s `inverted` tone already makes. */
const glass = {
  "--card": "color-mix(in srgb, var(--background) 5%, transparent)",
  "--card-foreground": "var(--background)",
  "--accent": "color-mix(in srgb, var(--background) 12%, transparent)",
  "--accent-foreground": "var(--background)",
  // Ten rather than twenty, and the split from the panel's own outline below is
  // the point: a rule *inside* a box has to be quieter than the edge of the box
  // it is inside, or the two read as the same weight of line and the divisions
  // shout as loudly as the boundary. Solid rather than dashed — a dash is not in
  // this style's vocabulary for a hairline, and at one pixel on near-black it
  // stops being a line and becomes a row of faint dots fighting the glyphs
  // beside it.
  "--border": "color-mix(in srgb, var(--background) 10%, transparent)",
  // The one surface here that is **opaque**, and it has to be: the chip
  // overlaps the panel's own top edge, and a translucent fill let the hairline
  // run straight through the middle of it — a join showing through the thing
  // covering it, which reads as a rendering fault rather than as a layer. Mixed
  // with the band rather than with `transparent`, so it lands on the same
  // colour a 22% veil would have and stops anything showing through.
  "--popover": "color-mix(in srgb, var(--background) 22%, var(--foreground))",
  "--popover-foreground": "var(--background)",
  "--muted-foreground": "var(--background)",
  "--primary": "var(--background)",
  "--primary-foreground": "var(--foreground)",
} as CSSProperties;

/** The panel, and the chip that marks it: the reference's glass card with a
 *  tooltip bubble hanging off its top edge.
 *
 *  `text-card-foreground` beside `bg-card` rather than left to inherit, since
 *  what it would inherit is the inverted band's ink on its own paper.
 *
 *  The gap is the one between a glyph and its label and nothing else: a chip
 *  whose content is a phrase passes one node, so the words inside it are set by
 *  the type rather than pushed apart by a flex gap.
 *
 *  `chip` is absent rather than empty when there is nothing to say — the same
 *  rule the header's saved counter follows, and for the same reason: a marker
 *  drawn at zero is a number asking to be read for nothing. */
export function AuthCard({
  chip,
  children,
}: {
  chip?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="relative" style={glass}>
      {/* The reference's tooltip bubble, and it is the lightest thing on that
          half — a step above the pane it overlaps, which is what makes it read
          as the nearer layer. Tint alone: a shadow cast on near-black is a
          shadow nobody can see, and a border beside it would be the second cue
          the style allows only one of. */}
      {chip && (
        <div className="absolute -top-4 right-6 z-10 flex items-center gap-1.5 rounded-control bg-popover px-4 py-2.5 text-xs text-popover-foreground">
          {chip}
        </div>
      )}
      {/* A hairline rather than a shadow, for the same reason. Its own strength
          is written here rather than taken from `--border`, because that token
          is now the quieter rule the panel uses *inside* itself: the boundary
          of a box and the divisions within it are two different lines. */}
      <div className="rounded-lg border border-background/20 bg-card p-8 text-card-foreground">
        {children}
      </div>
    </div>
  );
}

/** The eyebrow over the panel's contents. Not `components/site/eyebrow.tsx` —
 *  that one numbers a section against the page's own rhythm, and these two
 *  screens have no rhythm to count: there is one panel and it is not the fourth
 *  of anything. */
export function AuthEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
      {children}
    </p>
  );
}
