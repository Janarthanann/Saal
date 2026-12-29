"use client";

import { useState } from "react";
import { CheckmarkBadge01Icon, ThumbsUpIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Face } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import { reviewTagTone, tone } from "@/components/site/tone";
import type { Review } from "@/lib/data";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

const ago = (weeks: number) =>
  weeks === 1
    ? "a week ago"
    : weeks < 5
      ? `${weeks} weeks ago`
      : weeks < 9
        ? "2 months ago"
        : "3 months ago";

export function ReviewCard({
  review,
  /** Off on a tutor's own profile, where every card is that tutor and the name
   *  under six faces is the same word printed six times. */
  showTutor = true,
  /** The pastel tags a student picked. Off by default, because both blocks that
   *  draw this card stand under a rail of the same four words: a chip repeating
   *  the control a hand's width above it is a label wearing a button's clothes,
   *  and in the home mosaic it was a third register of colour in a grid that
   *  already held photographs and a rating panel. Kept as a prop rather than
   *  cut, so a buyer who drops the rail has somewhere to put the tags back. */
  showTags = false,
  className,
}: {
  review: Review;
  showTutor?: boolean;
  showTags?: boolean;
  className?: string;
}) {
  const [helpful, setHelpful] = useState(false);

  return (
    <article className={cn("flex flex-col", className)}>
      <div className="flex items-center gap-2">
        <Stars value={review.rating} size="size-3.5" />
        <span className="text-xs text-muted-foreground">
          {ago(review.weeksAgo)}
        </span>
      </div>

      <p className="mt-4 text-base">{review.body}</p>

      {/* The tags a student picked, in the same pastels the rail above
          filters by — so a chip on a card and the chip that finds it are one
          colour. Rendered here for the first time: until now a tag was only
          ever a filter's predicate. */}
      {showTags && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {review.tags.map((t) => (
            <li
              key={t}
              className={cn(
                "rounded-lg px-2 py-0.5 text-xs font-medium",
                tone[reviewTagTone[t]],
              )}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </li>
          ))}
        </ul>
      )}

      {/* The gap the chips used to occupy is kept when they come off, not
          reclaimed: 16px of margin, a 20px pill and 24px of padding came to 60,
          so without them the padding carries it. What separates a quoted
          sentence from the person who said it is the one piece of space on this
          card that is doing work — collapse it to 24px and the name reads as
          the next line of the quote. */}
      <div
        className={cn(
          "mt-auto flex items-center gap-3",
          showTags ? "pt-6" : "pt-16",
        )}
      >
        <Face
          hash={review.face}
          alt={review.author}
          size={40}
          className="size-10 shrink-0"
        />
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-sm font-medium">
            {review.author}
            {review.verifiedStudent && (
              <HugeiconsIcon
                icon={CheckmarkBadge01Icon}
                size={12}
                strokeWidth={2}
                className="text-primary-ink"
                aria-label="Verified student"
              />
            )}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {showTutor ? `${review.subject} · ${review.tutor}` : review.subject}
          </p>
        </div>
      </div>

      <button
        type="button"
        aria-pressed={helpful}
        onClick={() => setHelpful(!helpful)}
        className={cn(
          `mt-5 inline-flex h-8 w-fit items-center gap-1.5 rounded-lg px-3 text-xs font-medium press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
          helpful
            ? "bg-primary/5 text-primary-ink hover:bg-primary/10"
            : "bg-accent text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
      >
        <HugeiconsIcon icon={ThumbsUpIcon} size={12} strokeWidth={2} />
        <span className="tabular-nums">
          Helpful ({review.helpful + (helpful ? 1 : 0)})
        </span>
      </button>
    </article>
  );
}
