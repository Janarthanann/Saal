"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewHistogram } from "@/components/reviews/review-histogram";
import { ChipRail } from "@/components/site/chip-rail";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { ratingHistogram, reviews, reviewTags } from "@/lib/data";

const total = ratingHistogram.reduce((n, r) => n + r.count, 0);

// Three, and it is fixed rather than "however many match": the mosaic is a
// grid of one cell size, so a tag returning two quotes has to leave a hole
// somewhere, and a hole in a checkerboard reads as something that failed to
// load. Three is what the two photographs and the rating cell leave room for.
const QUOTES = 3;

// The two frames, both Unsplash and both downloaded into public/photos/ rather
// than hotlinked — that licence allows redistribution, which is what separates
// a scene here from every Lummi portrait on the site. Neither shows a person,
// which is the point in a grid of quotes: the faces here are the students', in
// the cards, and a photograph of somebody else studying beside them would read
// as a stock scene rather than a still life. Both are shelves now rather than
// the two book stills they replaced, which suits the checkerboard — a shelf is
// a wall of small things, the way this block is.
//
// `wood-shelf.jpg` is spent once more on this page: it is the second cutout in
// the headline of *Who teaches here*, an inline chip 2.2em wide four sections
// above. One frame at two sizes that far apart is worth knowing rather than
// worth fixing, and the cutout is the cheaper of the two to change if it ever
// reads as a repeat.
const photos = [
  {
    src: "/photos/brass-shelves.jpg",
    alt: "Brass wire shelves stepped across a white wall, holding potted plants, a few paperbacks and a lightbox sign.",
  },
  {
    src: "/photos/wood-shelf.jpg",
    alt: "A plant in a ribbed blue pot on a wooden wall shelf, between a stack of notebooks and a design paperback.",
  },
];

export function ReviewsMosaic() {
  const [tag, setTag] = useState<string | null>(null);

  const shown = useMemo(() => {
    const kept = tag
      ? reviews.filter((r) => (r.tags as readonly string[]).includes(tag))
      : reviews;
    return kept.slice(0, QUOTES);
  }, [tag]);

  return (
    <section className={container}>
      <div className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
        {/* No `tabular-nums` on the heading: tabular figures give the comma a
            full digit's width, so 21,504 sets as "21 , 504" inside a sentence.
            The rule is that a figure in a readout is tabular and a figure in
            prose is not. */}
        <Eyebrow index={11}>What students wrote</Eyebrow>
        <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl">
          {total.toLocaleString("en-US")} reviews, and every one came after a
          paid lesson
        </h2>
        <p className="mt-4 max-w-xl text-base text-balance text-muted-foreground">
          A student who booked and turned up can leave one. Nobody else can, and
          nothing is taken down for being unkind.
        </p>
      </div>

      <ChipRail
        label="Filter reviews by what students mention"
        options={reviewTags}
        value={tag as (typeof reviewTags)[number] | null}
        onSelect={(t) => setTag(t === tag ? null : t)}
        // Ink on the white pill, and Title Case: the tags carry their pastel
        // on the cards below, and a rail in four colours over a grid that
        // already has two photographs in it was a fifth kind of cell.
        capitalize
        className="mt-8"
      />

      {/* One cell size, three kinds of cell, and the two photographs on a
          diagonal — top-left and bottom-right — so the block reads as a
          checkerboard rather than a row of cards with pictures parked in it. */}
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li className="rounded-lg border border-border bg-card p-6 sm:p-7">
          <ReviewHistogram />
        </li>

        <li className="relative min-h-[16rem] overflow-hidden rounded-lg bg-accent sm:min-h-0">
          <Image
            src={photos[0].src}
            alt={photos[0].alt}
            fill
            sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
            className="object-cover"
          />
        </li>

        {/* Three quotes, then the second photograph — which at three columns
            puts the two frames at (2,1) and (3,2), a diagonal step, and at one
            column leaves the reading order unchanged. */}
        {shown.map((review) => (
          <li
            key={review.id}
            className="rounded-lg border border-border bg-card p-6 sm:p-7"
          >
            <ReviewCard review={review} />
          </li>
        ))}

        <li className="relative min-h-[16rem] overflow-hidden rounded-lg bg-accent sm:min-h-0">
          <Image
            src={photos[1].src}
            alt={photos[1].alt}
            fill
            sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
            className="object-cover"
          />
        </li>
      </ul>

      {shown.length < QUOTES && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Only {shown.length} review{shown.length === 1 ? "" : "s"} mentions
          that. Clear the tag to read the rest.
        </p>
      )}
    </section>
  );
}
