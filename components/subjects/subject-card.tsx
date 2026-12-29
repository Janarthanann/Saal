"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";

import { Money } from "@/components/site/currency";
import { lift } from "@/components/site/lift";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import type { Level, Subject } from "@/lib/data";
import { cn } from "@/lib/utils";

// One level, as a chip. Lit when it is the level the page is filtered to,
// which is how the filter answers back inside the card rather than only above
// it.
export function LevelChip({ level, on }: { level: Level; on: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-control px-2.5 text-xs whitespace-nowrap",
        on
          ? "bg-primary/10 text-primary-ink"
          : "bg-muted text-muted-foreground",
      )}
    >
      {level}
    </span>
  );
}

/** The upright subject card, written once because both readings of `/subjects`
 *  draw it: the catalogue lays it three across under faculty headings, and the
 *  directory lays it two across beside its rail. Extracted at the second use
 *  rather than the third — the level rail on this same page had already shown
 *  what two hand-kept copies of one control cost. */

// Its reference's listing card stood on its end: the photo half becomes a
// tinted band across the top with the glyph on it, and the spec column that sat
// beside it now sits under it. Everything the wide version carried is still
// here and in the same order — levels, name, blurb, then the count opposite the
// price under a hairline — because what changed is the card's proportion, not
// what a reader gets out of it.
//
// The band is where the arrow lives, so the name does not carry a chevron of
// its own: one card, one place the eye is told this is a link.
//
// The name sits in the band beside the glyph rather than at the top of the text
// block under a centred one. Two heads were built and this is the one that won:
// the card opens on what it is rather than on a mark, the two of them range
// left off the same edge the chips and the blurb start on, and the text block
// gets to open on the levels. The centred head was deleted rather than left as
// a branch, and its `subject-card` row is out of the switch.
export function SubjectCard({ subject, litLevel }: { subject: Subject; litLevel: Level | null }) {
  return (
    <Link
      href={`/subjects/${subject.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-lg border border-border bg-card outline-none active:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
        lift,
        // The hairline hands its edge to the cast on hover, so the card is
        // drawn once — outlined at rest, lifted when reached for. Same pair the
        // home page's subject tile uses, and the transition sits after `lift`
        // so tailwind-merge keeps this one.
        "transition-[box-shadow,border-color] hover:border-card",
      )}
    >
      {/* An indoor tint, so it is measured against the card it sits in rather
          than against the page — which is what lets the same card ride a band
          on some later route without the head disappearing into it.

          `px-5` is the padding the text block below carries, so the glyph's
          left edge and the chips' left edge are one line down the card. */}
      <span className="relative flex h-28 items-center gap-4 bg-accent px-5 group-active:bg-muted">
        {/* A hairline rather than a cast. The plate is a white disc resting on
            a tint two rungs under it, which is a thing sitting on a surface
            rather than one lifted off it — and the style takes one cue or the
            other, never both. */}
        <span className="grid size-14 shrink-0 place-items-center rounded-full border border-border bg-card text-primary-ink">
          <HugeiconsIcon
            icon={subjectGlyph[subject.slug as SubjectSlug]}
            size={24}
            strokeWidth={1.5}
          />
        </span>
        {/* `pr-8` keeps the longest name — English & Writing, ISEE & SSAT —
            clear of the arrow in the corner, and it wraps rather than
            truncating: `truncate` is `white-space: nowrap`, whose min-content
            is the whole untruncated line, and a grid item that refuses to wrap
            sets its column's width. */}
        <span className="min-w-0 pr-8 text-xl font-medium tracking-tight text-balance">
          {subject.name}
        </span>
        <ArrowUpRightIcon className="absolute top-4 right-4 size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </span>

      {/* justify-between with a gap rather than `mt-auto` on the foot: the two
          have to agree on a *minimum* as well as on where the foot sits, and
          `mt-auto` alone lets the hairline touch the blurb on the card whose
          blurb happens to run longest in its row. */}
      <span className="flex flex-1 flex-col justify-between gap-5 p-5">
        <span className="flex flex-col">
          <span className="flex flex-wrap gap-1.5">
            {subject.levels.map((l) => (
              <LevelChip key={l} level={l} on={l === litLevel} />
            ))}
          </span>

          {/* `text-balance`, which is the one departure the craft floor names
              here. Its rule is that a wrapped block's last line runs at least a
              third of the longest and that it is fixed in the words; measured
              across the sixteen the last line ran 0.16 to 0.30, and the words
              cannot fix it because there is no measure to write them to — this
              card is drawn at 392 on the hub, at 363 in `/subjects/[slug]`'s
              Nearby row and at 229 between `md` and `lg`. `text-pretty` moved
              none of them, because Chrome's pretty only refuses a one-word
              orphan and "than told." is two. Measured after: 0.60 at worst on
              the hub, 0.88 in Nearby, 0.99 at `md`. */}
          <span className="mt-4 text-sm text-balance text-muted-foreground">
            {subject.blurb}
          </span>
        </span>

        {/* flex-wrap, because this is one of the two shapes the floor names:
            a variable-length figure beside a fixed-width pill. At 390 inside a
            card "356 tutors" and "from ₹26/hr" do not both fit on the line. */}
        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 border-t border-border pt-4 text-sm">
          <span className="text-muted-foreground tabular-nums">
            {subject.tutors} tutors
          </span>
          <span className="inline-flex shrink-0 items-center rounded-control bg-primary/10 px-3 py-1 text-primary-ink tabular-nums">
            from&nbsp;
            <Money amount={subject.fromRate} per="hr" />
          </span>
        </span>
      </span>
    </Link>
  );
}
