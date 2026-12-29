"use client";

import Link from "next/link";
import { Bookmark02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { compareHref, MAX_COLUMNS } from "@/components/compare/compare-params";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { TutorCard } from "@/components/tutor/tutor-card";
import { Button } from "@/components/ui/button";
import { say, tutorBySlug, yourTutors } from "@/lib/data";
import { useShortlist } from "@/lib/use-shortlist";
import { cn } from "@/lib/utils";

/** The grid, sized to what is in it. Four columns holding three cards leaves a
 *  hole the width of a card at the end of the row, which reads as something
 *  having failed to load — the same fault the related rail on a profile was
 *  fixed for, and the same answer: the column count follows the result. Under
 *  three the row is capped instead of stretched, because one card at 288px is
 *  what a lone `TutorCard` is drawn at everywhere else on the site. */
function spread(n: number) {
  if (n === 1) return "max-w-72";
  if (n === 2) return "max-w-2xl sm:grid-cols-2";
  if (n === 3) return "sm:grid-cols-2 lg:grid-cols-3";
  return "sm:grid-cols-2 lg:grid-cols-4";
}

// The one section on this page drawn out of the visitor's own browser rather
// than out of an array. `useShortlist` is the same hook the header counter, the
// heart on every card and `/compare` read, so what happens here is not a
// simulation of saving — it is the saving, and a click in this grid moves the
// number in the header before the page has finished the frame.
//
// Which makes the empty state the state that matters. Everyone arrives here
// with nothing saved, so *nothing saved yet* would be the first thing most
// buyers ever see of this section, and an empty box is the worst possible
// argument for a feature. What it holds instead is the three tutors this family
// already has lessons with — the only three names on the site that are honestly
// theirs — with the heart live on each. Saving one fills the grid it is
// standing in.

export function DashSaved() {
  const { ids, count, clear } = useShortlist();
  const saved = ids.map(tutorBySlug).filter((t) => t !== undefined);

  return (
    <section className={container}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[52ch]">
          <Eyebrow index={3}>Saved</Eyebrow>
          {/* One heading for both states. A section that renames itself
              between *Nothing saved yet* and *3 tutors saved* is two sections
              sharing an eyebrow — the count belongs in the lede, which is
              where a figure that moves under the reader belongs anyway. */}
          <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
            The shortlist, kept in this browser
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            {count === 0
              ? "The heart on any card puts a tutor here, and it survives a closed tab. Nobody has to sign up to keep one."
              : `${say(count, true)} ${count === 1 ? "tutor" : "tutors"} saved. Held here rather than in an account, which is why nothing on this site has ever asked you to make one.`}
          </p>
        </div>

        {count > 0 && (
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" size="sm" onClick={clear}>
              Clear
            </Button>
            {/* The tray on /tutors caps at three columns and so does the table
                it opens, so a shortlist longer than that hands over its first
                three rather than a link the table would have to truncate. */}
            <Button
              size="sm"
              variant="outline"
              render={<Link href={compareHref(ids.slice(0, MAX_COLUMNS))} />}
            >
              {count > MAX_COLUMNS
                ? `Compare the first ${MAX_COLUMNS}`
                : count === 1
                  ? "Open in the table"
                  : `Compare ${count}`}
            </Button>
          </div>
        )}
      </div>

      {count > 0 ? (
        <div className={cn("mt-10 grid gap-5", spread(count))}>
          {saved.map((tutor) => (
            <TutorCard key={tutor.slug} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <HugeiconsIcon
              icon={Bookmark02Icon}
              size={16}
              strokeWidth={1.5}
              className="text-primary-ink"
            />
            The three you already work with, to start with
          </p>
          <div className={cn("mt-5 grid gap-5", spread(yourTutors.length))}>
            {yourTutors.map((tutor) => (
              <TutorCard key={tutor.slug} tutor={tutor} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
