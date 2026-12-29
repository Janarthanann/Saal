import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  authorOf,
  featuredPost,
  frontPosts,
  postCovers,
  postDate,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Byline } from "./byline";

// The five under the featured one, off the same sorted array rather than
// written out: `featuredPost` is `frontPosts[0]`, so dropping it is the whole
// of what this line does and the two lists cannot print the same post twice.
// Five rather than four because the column beside a square tile is 800px tall
// and four rows fill 550 of it.
const recent = frontPosts.slice(1);

export function StartHere() {
  const lead = postCovers[featuredPost.cover];

  return (
    <section className={container}>
      {/* The reference's header row: heading and lede left, the read-all link
          far right and dropped off the heading's baseline to sit level with
          the row beneath it. */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <Eyebrow index={1}>Newest</Eyebrow>
          <h2 className="mt-5 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Start with the one written this week.
          </h2>
          <p className="mt-5 max-w-[54ch] text-base text-pretty text-muted-foreground">
            Nobody here is paid by the word. Every guide is written by a tutor
            who teaches the thing it is about, and what an hour with them costs
            is at the bottom of it.
          </p>
        </div>
        <Link
          href="#guides"
          className="group/all press inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Browse the shelf
          <ChevronRightIcon aria-hidden className="size-4 transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* `group` and a stretched title link rather than an anchor wrapping
            the card: the byline underneath opens a different page, and an
            anchor inside an anchor is markup no two browsers agree about. */}
        <article className="group relative flex flex-col">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-accent">
            {/* 3:4 into a square box, so `cover` scales by width and takes an
                even eighth off the top and the foot. `sizes` is therefore the
                box's own width — a taller-than-square source renders no wider
                than the box it fills. */}
            <Image
              src={lead.src}
              alt={lead.alt}
              fill
              sizes="(min-width: 1024px) 46vw, 92vw"
              priority
              className="object-cover"
            />
            {/* Both pills in the corners the reference put them in. The
                category is the field the rail one section down filters on, and
                a pill floating on a portrait cannot be pressed — so it is
                drawn here as a label and the control stays where controls
                live. */}
            <p className="absolute bottom-4 left-4 rounded-lg bg-card/95 px-3 py-1.5 text-xs font-medium backdrop-blur">
              {featuredPost.category}
            </p>
            <p className="absolute right-4 bottom-4 rounded-lg bg-card/95 px-3 py-1.5 text-xs font-medium tabular-nums backdrop-blur">
              {featuredPost.minutes} min read
            </p>
          </div>

          <p className="mt-6 text-xs text-muted-foreground tabular-nums">
            {postDate(featuredPost.date)}
          </p>
          <h3 className="mt-2 text-2xl tracking-tight text-balance sm:text-3xl">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:underline"
            >
              {featuredPost.title}
            </Link>
          </h3>
          {/* Two lines, clamped rather than rewritten. The excerpt is one
              string doing two jobs — it is what the shelf's cards print, where
              at 14px in a 528px column it lands on two lines by itself, and it
              runs to three here only because the tile sets it at 16px. A
              second, shorter string for the featured slot would be a field
              fifteen posts never use and the sixteenth needs the day it is
              promoted; the clamp holds at two whichever post is newest. */}
          <p className="mt-4 line-clamp-2 max-w-[54ch] text-base text-pretty text-muted-foreground">
            {featuredPost.excerpt}
          </p>

          <Byline post={featuredPost} variant="featured" className="mt-6" />
        </article>

        {/* The reference keys its rows to the featured tile's height and so
            does this: the grid stretches the column, `flex-1` shares what it
            gets between five rows, and each row centres its own content in the
            band it lands in. Left at content height the column ended 250px
            short of the tile beside it, which is a hole rather than a
            composition. Below `lg` the column has no tile beside it and no
            height to share, so the rows fall back to their own. */}
        {/* `divide-y` only — no rule over the first row. A hairline there had
            nothing above it to divide: the column starts level with the top of
            the tile opposite, so the line read as the lid of a box the column
            is not in. Between the rows it is doing a job; over the first one it
            was only drawing an edge. */}
        <ol className="flex flex-col divide-y divide-border">
          {recent.map((post, i) => {
            const author = authorOf(post);
            // The first row is flush with the top of the tile opposite; the
            // rest share what is left.
            //
            // Taking the rule off the first row was half of that. The other
            // half is `items-center`, which was putting its thumbnail 33px
            // down its own band — 24 of padding and 9 of centring — so the two
            // columns started a third of a thumbnail apart. It comes off the
            // first row only: `flex-none` so the row is its content's height,
            // `items-start` and no top padding so the content sits on the
            // column's own top edge. The four under it keep `flex-1` and stay
            // centred, which is what gives the column its even beat.
            const flush = i === 0;
            return (
              <li
                key={post.slug}
                className={cn(flush ? "flex-none" : "flex-1")}
              >
                <article
                  className={cn(
                    "group relative flex gap-5",
                    flush ? "items-start pb-6" : "h-full items-center py-6",
                  )}
                >
                  {/* `alt=""`: the title beside it is the link and carries
                      the meaning, so a described thumbnail would read the row
                      out twice. The widest source here is 16:9, which under
                      `cover` in a 96px square renders 171px across — `sizes`
                      is what the *image* draws at, not what the box is. */}
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-accent sm:size-24">
                    <Image
                      src={postCovers[post.cover].src}
                      alt=""
                      fill
                      sizes="176px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    {/* The shelf's own meta line, to the letter: a chip, the
                        date, and the read time beside it. It was category ·
                        date here with the minutes exiled to the foot, which
                        split one reading — *what this is and what it costs in
                        time* — across two lines with the title between them.
                        Same three facts, same order, same shapes as the cards
                        one section down. */}
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                      <span className="rounded-sm bg-accent px-2 py-1 font-medium text-foreground">
                        {post.category}
                      </span>
                      <span className="tabular-nums">
                        {postDate(post.date)}
                      </span>
                      <span aria-hidden>·</span>
                      <span className="tabular-nums">{post.minutes} min</span>
                    </p>
                    <h3 className="mt-2 text-base font-medium text-pretty">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:underline"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {/* The foot of the row is the tutor's and nothing else.
                        It used to carry the read time as well, which put a
                        fact about the *article* on the one line reserved for
                        the person — the read time is now up in the meta line
                        with the rest of the article's facts, and what is left
                        here is a name you can open and what an hour with them
                        costs. No face: the thumbnail beside this row is
                        already the row's image, and a second one at 20px would
                        be two pictures for one guide. */}
                    {author && (
                      <p className="mt-2 flex min-w-0 items-baseline gap-1 text-sm text-muted-foreground">
                        <Link
                          href={`/tutors/${author.slug}`}
                          className="relative z-10 truncate rounded-sm text-foreground underline-offset-4 press outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          {author.name}
                        </Link>
                        <span aria-hidden className="shrink-0">
                          ·
                        </span>
                        <Money
                          amount={author.rate}
                          per="lesson"
                          className="shrink-0 tabular-nums"
                        />
                      </p>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
