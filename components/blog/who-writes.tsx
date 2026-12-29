import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import { postAuthors, posts, rosterSize } from "@/lib/data";

export function WhoWrites() {
  return (
    <section className={container}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <Eyebrow index={3}>The bylines</Eyebrow>
          {/* One line, and no figure in it. The counting is the lede's job —
              a heading carrying a number is a heading that has to be edited
              every time the shelf changes. */}
          <h2 className="mt-5 max-w-[22ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Every byline here is a tutor taking students
          </h2>
        </div>
        <p className="max-w-[46ch] text-base text-pretty text-muted-foreground">
          <span className="tabular-nums">{postAuthors.length}</span> of the{" "}
          <span className="tabular-nums">
            {rosterSize.toLocaleString("en-US")}
          </span>{" "}
          on the roster wrote the{" "}
          <span className="tabular-nums">{posts.length}</span> guides above. The
          rate on each card is the one they charge, and the name opens the
          profile you would book from.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {postAuthors.map(({ tutor, guides }) => (
          <li key={tutor.slug}>
            {/* The tinted block is the card, as the reference draws it — a
                rung rather than a hairline box, so eight of them read as one
                field instead of eight outlines. */}
            <article className="group relative flex h-full flex-col items-center rounded-lg bg-accent p-6 text-center transition-colors hover:bg-secondary">
              <Face
                hash={tutor.face}
                alt=""
                size={72}
                className="size-18 shrink-0"
              />
              <h3 className="mt-4 text-base font-medium">
                {/* No `group-hover:underline`. The whole card lifts a rung on
                    hover, and that is already the answer to *is this a
                    target* — an underline under the name at the same moment is
                    the card saying it twice, and it says it about one line of
                    a card that is entirely one link. `focus-visible:underline`
                    stays: a keyboard has no hover, so the ring and the
                    underline are all it gets. */}
                <Link
                  href={`/tutors/${tutor.slug}`}
                  className="rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
                >
                  {tutor.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Tutor in {tutor.city}
              </p>

              {/* The reference's split pill: white on the tint, two readings a
                  hairline apart. `mt-auto` on the wrapper rather than on the
                  pill, and the gap above it is the wrapper's padding — set on
                  the pill it opens a band of white inside the box instead of a
                  space above it, which is the whole of what `p-` and `m-` are
                  for and easy to get the wrong way round on a box that is
                  already a fill. */}
              <div className="mt-auto w-full pt-5">
                <div className="flex items-stretch rounded-lg bg-card">
                  <p className="flex-1 py-3">
                    <span className="block text-sm font-medium tabular-nums">
                      {guides}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {guides === 1 ? "guide" : "guides"}
                    </span>
                  </p>
                  <div aria-hidden className="my-3 w-px bg-border" />
                  <p className="flex-1 py-3">
                    <Money
                      amount={tutor.rate}
                      className="block text-sm font-medium tabular-nums"
                    />
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      a lesson
                    </span>
                  </p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        {/* Text, not a flex row. As `inline-flex` the four runs — two bare
            strings, the figure and the arrow — were each their own flex item,
            so at 360 and under they wrapped inside themselves: "The other"
            broke in two beside a vertically centred "2,172", and the sentence
            read as four columns. Laid out inline it wraps the way a sentence
            does, and the arrow keeps the last word company rather than
            starting a line of its own. */}
        <Link
          href="/tutors"
          className="group/all press rounded-sm text-center text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          The other{" "}
          <span className="tabular-nums">
            {(rosterSize - postAuthors.length).toLocaleString("en-US")}
          </span>{" "}
          who have not written one{" "}
          <span className="whitespace-nowrap">
            yet
            <ChevronRightIcon
              aria-hidden
              className="ml-1.5 inline-block size-4 align-middle transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
