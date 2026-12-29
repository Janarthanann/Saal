"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { ChipRail } from "@/components/site/chip-rail";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  frontPosts,
  postCategories,
  postDate,
  posts,
  postsByDate,
  shelfPosts,
  type Post,
  type PostCategory,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Byline } from "./byline";

// "All" first, then the categories biggest pile first — the order
// `postCategories` already sorted them into, so the rail cannot disagree with
// the shelf under it.
const ALL = "All" as const;
type Filter = typeof ALL | PostCategory;
const filters: Filter[] = [ALL, ...postCategories];

/** Everything the shelf does, held apart from how it looks.
 *
 *  Three versions of this section stood on the switch, differing in shape and
 *  in nothing else — same chips, same slice, same fold. Written into each of
 *  them, that would have been three copies of a rule with a subtlety in it (a
 *  filtered shelf is the whole category, an unfiltered one is only what the
 *  front block has not drawn), and the copy that got it wrong would have been
 *  the one nobody was looking at when the decision was made.
 *
 *  One shape survived and the split has not been folded back in: the subtlety
 *  is the reason it was pulled out, and that is still true of one caller.
 *  `first` stays a parameter for the same reason — a row is 180px tall and a
 *  tile is 200, so the number that fills two rows is a property of the shape
 *  rather than of the shelf. */

function useShelf(first: number) {
  const [filter, setFilter] = useState<Filter>(ALL);
  const [all, setAll] = useState(false);

  // Unfiltered, this is what the section above has not already drawn.
  // Filtered, it is the whole category — see `shelfPosts`, where the reason
  // the two differ is written down.
  const shelf: Post[] =
    filter === ALL
      ? shelfPosts
      : postsByDate.filter((p) => p.category === filter);
  const shown = all ? shelf : shelf.slice(0, first);

  return {
    filter,
    shelf,
    shown,
    hidden: shelf.length - shown.length,
    pick: (next: Filter) => {
      setFilter(next);
      // Folded back on every change rather than left open. A reader who has
      // just cut sixteen posts down to three is not asking to see all three
      // plus a button with nothing left to reveal — and leaving it open means
      // the control's label has to argue about a state nobody put it in.
      setAll(false);
    },
    showAll: () => setAll(true),
  };
}

/** The count the references have no line for, and the reason a rail needs one:
 *  seven chips with no figure beside them are seven presses to find out what is
 *  behind them. */
function ShelfCount({
  filter,
  count,
  className,
}: {
  filter: Filter;
  count: number;
  className?: string;
}) {
  return (
    <p
      aria-live="polite"
      className={cn("text-sm text-muted-foreground", className)}
    >
      <span className="tabular-nums">{count}</span>{" "}
      {filter === ALL ? (
        <>
          more, under the{" "}
          <span className="tabular-nums">{frontPosts.length}</span> at the top
          of the page
        </>
      ) : (
        <>
          {/* `filed under X` rather than `on x`: the categories are the labels
              on the chips, and lower-casing them to fit a sentence gives *2 on
              getting started*, which is the house rule about a sentence built
              around a data label having to read for every row in the column. */}
          filed under {filter}, of{" "}
          <span className="tabular-nums">{posts.length}</span> in all
        </>
      )}
    </p>
  );
}

/** Six, which is three full rows of two. It was five when a row ran the full
 *  width; at half the width a row is half as tall and an odd number leaves the
 *  last one sitting alone beside a gap. */
const FIRST = 6;

export function EveryGuide() {
  const { filter, shelf, shown, hidden, pick, showAll } = useShelf(FIRST);

  return (
    // Full bleed, so the tint runs to the window rather than stopping at a
    // 1200px edge — and therefore its own vertical padding, because the page's
    // rhythm is one `gap-32` on <main> and a gap falls *outside* a band. The
    // container moves to an inner div, which is the rule
    // `components/site/container.ts` states for exactly this case.
    <section id="guides" className="scroll-mt-28 bg-accent py-20 sm:py-28">
      <div className={container}>
        {/* The reference puts its eyebrow alone in a narrow left column and
          everything else in the right one. Centred instead, with the label back
          on the heading's own axis — which is what a band wants: a header
          hanging off to one side of a tinted block leaves the block looking
          like it was cropped from something wider. The rail and its count go
          with it, so the whole header reads as one stack. */}
        <div className="flex flex-col items-center text-center">
          <Eyebrow index={2}>The shelf</Eyebrow>
          <h2 className="mt-6 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Everything written down, filed by what it fixes
          </h2>

          <ChipRail
            label="Filter the guides by category"
            options={filters}
            value={filter}
            onSelect={pick}
            className="mt-10"
          />
          <ShelfCount filter={filter} count={shelf.length} className="mt-6" />
        </div>

        {/* A rule per item rather than `divide-y` on the grid. `divide-y` is
          `& > * + *`, which is DOM order — in two columns that draws a rule
          above the second item of the first row, where there is nothing to
          divide it from. Every item carrying its own top rule is correct at
          both counts, and it is what gives each column its own ruled edge.

          The gutter opens to 80px at `lg` and that is the rules' doing rather
          than the type's: two ruled columns 48px apart read as one rule with a
          nick in it, and the nick has to be wide enough to be the point. Below
          `lg` the columns are 280px and the gap comes back down, because there
          the measure needs the width more than the rules need the air. */}
        <ol className="mt-12 grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:gap-x-20">
          {shown.map((post) => (
            <li key={post.slug} className="border-t border-border">
              <article className="group relative flex h-full flex-col py-8">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                  {/* `card` rather than `accent`: the chip was a step up from
                    the page and the page under it is now the accent band
                    itself, where a chip drawn in accent is invisible. A drawn
                    surface is a rung and moves with the ground under it. */}
                  <span className="rounded-sm bg-card px-2 py-1 font-medium text-foreground">
                    {post.category}
                  </span>
                  <span className="tabular-nums">{postDate(post.date)}</span>
                  <span aria-hidden>·</span>
                  <span className="tabular-nums">{post.minutes} min</span>
                </p>

                <h3 className="mt-4 text-xl tracking-tight text-balance">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:underline"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 mb-6 max-w-[58ch] text-sm text-pretty text-muted-foreground">
                  {post.excerpt}
                </p>

                {/* The byline where the reference put a meta line, and at the
                  weight the panel it replaces was drawn: 44px and the verified
                  badge, not the 32px the grid uses. The panel is gone and this
                  is where its argument went — no rule over it, which is what
                  keeps the item a row rather than the grid's card.

                  `mt-auto` and the `mb-6` above it: the tallest item in a row
                  has no leftover for an auto margin to spend, so without the
                  margin its byline is drawn hard against the excerpt while the
                  one beside it has air. The margin sets the floor; the auto
                  margin still takes up the slack, so the bylines line up. */}
                <Byline post={post} variant="featured" className="mt-auto" />

                {/* Drawn rather than linked — the title above is already the
                  item's link and the whole item is its target, so a second
                  anchor to the same place is a second tab stop for nothing. */}
                <p
                  aria-hidden
                  className="mt-5 flex items-center gap-1.5 text-sm font-medium"
                >
                  Read this one
                  <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </p>
              </article>
            </li>
          ))}
        </ol>

        {hidden > 0 && (
          <div className="mt-12 flex justify-center">
            <Button variant="outline" onClick={showAll}>
              Show the other <span className="tabular-nums">{hidden}</span>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
