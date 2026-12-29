"use client";

import { useState } from "react";

import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewHistogram } from "@/components/reviews/review-histogram";
import { Eyebrow } from "@/components/site/eyebrow";
import { pageFrame, type Frame } from "@/components/profile/frame";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { histogramFor, reviewTags, reviewsFor } from "@/lib/data";
import type { Tutor } from "@/lib/data";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

// A tag is the key a review carries as well as the word on the pill, so the
// capital goes on here rather than in lib/data — and as a first letter rather
// than `capitalize`, which would send "explains clearly" out as title case.
const label = (t: string) => t[0].toUpperCase() + t.slice(1);

/** How many quote cards stand in the section, before the rest go behind the
 *  dialog.
 *
 *  It follows the frame because the rating tile is a cell of the same grid, so
 *  what is on the page is always one more than this: three cards fill the
 *  panel's two columns exactly, and would leave one card alone in a row of
 *  three out on the full-width page. Five is that page's whole number. */
const previewFor = (split: boolean) => (split ? 5 : 3);

/** The tag pills, written once and drawn twice: in the section, and again at
 *  the head of the dialog. They read and write the same piece of state, so
 *  filtering in one place is filtering in both — a dialog that opened with its
 *  own filter would be a second answer to a question already asked. */
function TagRail({
  tag,
  setTag,
  className,
}: {
  tag: string | null;
  setTag: (t: string | null) => void;
  className?: string;
}) {
  const pill = `h-9 shrink-0 rounded-lg px-3.5 text-sm font-medium press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`;
  const off =
    "border border-border text-muted-foreground hover:bg-accent hover:text-foreground";

  return (
    <div className={className}>
      <button
        type="button"
        aria-pressed={tag === null}
        onClick={() => setTag(null)}
        className={cn(
          pill,
          tag === null ? "bg-foreground text-background" : off,
        )}
      >
        All tags
      </button>
      {reviewTags.map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={tag === t}
          onClick={() => setTag(tag === t ? null : t)}
          className={cn(
            pill,
            tag === t ? "bg-foreground text-background" : off,
          )}
        >
          {label(t)}
        </button>
      ))}
    </div>
  );
}

export function ProfileReviews({
  tutor,
  frame = pageFrame,
}: {
  tutor: Tutor;
  frame?: Frame;
}) {
  const [tag, setTag] = useState<string | null>(null);
  const first = tutor.name.split(" ")[0];

  const all = reviewsFor(tutor);
  const shown = tag
    ? all.filter((r) => (r.tags as readonly string[]).includes(tag))
    : all;
  const onPage = shown.slice(0, previewFor(frame.split));
  const total = tutor.reviews.toLocaleString("en-US");

  return (
    <section id="reviews" className={cn(frame.wrap, "scroll-mt-24")}>
      <div className="max-w-[46rem]">
        <Eyebrow index={4}>Reviews</Eyebrow>
        <h2 className={cn("mt-5", frame.heading)}>
          How {first} scores, and what the tags keep saying
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Only a student who booked and sat the lesson can leave a review.{" "}
          {total} of them have.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        {/* -my-2 py-2: `overflow-x-auto` computes the other axis to `auto`
            too, and every pill here carries `reach` — a 40px hit area on a
            36px control, so 2px hangs off the bottom and the rail became a
            thing you could scroll vertically. The padding gives that 2px
            somewhere to land and the negative margin takes the space back. */}
        <TagRail
          tag={tag}
          setTag={setTag}
          className="no-scrollbar -mx-6 -my-2 flex gap-2 overflow-x-auto px-6 py-2 sm:mx-0 sm:flex-wrap sm:px-0"
        />
        <p
          role="status"
          className="text-sm text-muted-foreground tabular-nums sm:ml-auto"
        >
          {onPage.length} of {total} shown
        </p>
      </div>

      <div
        className={cn(
          "mt-8 grid gap-4 sm:grid-cols-2",
          frame.split && "lg:grid-cols-3",
        )}
      >
        <div className="rounded-lg bg-accent p-6 sm:p-8">
          <ReviewHistogram
            average={tutor.rating}
            histogram={histogramFor(tutor.rating, tutor.reviews)}
            source={`Every one of them left after a lesson with ${first}`}
          />
        </div>

        {onPage.map((r) => (
          <div
            key={r.id}
            className="flex rounded-lg border border-border bg-card p-6 sm:p-8"
          >
            <ReviewCard review={r} showTutor={false} className="w-full" />
          </div>
        ))}

        {shown.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-6 sm:col-span-2 sm:p-8">
            <p className="text-base font-medium">
              No review of {first} carries that tag
            </p>
            <p className="mt-2 max-w-[44ch] text-sm text-muted-foreground">
              Students pick their own tags, one per lesson. Take the filter off
              to read all {all.length}.
            </p>
          </div>
        )}
      </div>

      {/* Only where there is something behind it. A tag that matched three or
          fewer has already put all of them on the page, and a button offering
          to show what is already shown is the worst kind of control.

          Centred: it is the section's own way out rather than a control
          belonging to the column of cards above it, and set left under a grid
          it reads as a fifth card that failed to draw. */}
      {shown.length > onPage.length && (
        <div className="mt-8 flex justify-center">
          <Dialog>
            {/* No count on it. The lede says a hundred and thirty-eight
                students have left one and the roll holds the handful a demo
                can hold, so a button promising "all 5" would be arguing with
                the sentence two paragraphs above it. The status line already
                says how many of the total are on the page. */}
            <DialogTrigger render={<Button variant="outline" />}>
              See more reviews
            </DialogTrigger>

            {/* Header pinned, body scrolling — the same shape the filter
                dialog takes, and for the same reason: a dialog taller than the
                window takes its own close button off the bottom of it. */}
            <DialogContent className="grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-lg p-0 sm:max-w-[42rem] max-h-[calc(100svh-2rem)]">
              <DialogHeader className="border-b border-border px-6 py-4 sm:px-8">
                <DialogTitle>Reviews of {tutor.name}</DialogTitle>
                <DialogDescription>
                  {tutor.rating.toFixed(1)} from {total}, every one left by a
                  student who booked and sat the lesson. The tags are theirs,
                  one per lesson.
                </DialogDescription>
              </DialogHeader>

              <div className="min-h-0 overflow-y-auto px-6 py-6 sm:px-8">
                <TagRail
                  tag={tag}
                  setTag={setTag}
                  className="flex flex-wrap gap-2"
                />

                {/* py-8, not py-6: with the tags off the card, the space
                    between a quote and the name under it is 64px, and a list
                    whose cards sit 47px apart puts more air inside a review
                    than between two of them — the name drifts toward the quote
                    below it and the hairline is left doing all the work. */}
                <ul className="mt-6 divide-y divide-border">
                  {shown.map((r) => (
                    <li key={r.id} className="py-8 first:pt-0 last:pb-0">
                      <ReviewCard review={r} showTutor={false} />
                    </li>
                  ))}
                </ul>

                {shown.length === 0 && (
                  <p className="mt-6 text-sm text-muted-foreground">
                    No review of {first} carries that tag. Take the filter off
                    to read all {all.length}.
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </section>
  );
}
