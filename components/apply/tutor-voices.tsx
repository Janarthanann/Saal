import Link from "next/link";

import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import { modeLabel, tutorBySlug } from "@/lib/data";
import { cn } from "@/lib/utils";

// Three roster tutors, and the quote is the only thing written here. The name,
// the face, the rate, the city and the mode are all read off `tutors`, so a
// testimonial on this page cannot claim a figure the profile it links to
// disagrees with — which is the way a made-up name and a made-up rate get into
// a template and stay there.
//
// Three arguments rather than three compliments: the one who teaches a season
// and stops, the one the bar was worth something to, and the one who only ever
// teaches at a kitchen table. A page with three tutors all saying it is going
// well has interviewed one person three times.
const voices: { slug: string; quote: string; drop: string; top: boolean }[] = [
  {
    slug: "dana-whitfield",
    quote:
      "I teach January through May and I list nothing the rest of the year. Nobody has ever asked me to explain that. The weekly slots I give up in June are the same ones waiting when I come back.",
    drop: "lg:mt-0",
    top: false,
  },
  {
    slug: "theo-alvarez",
    quote:
      "The subject test took me two sittings and I was annoyed about it for a week. Then I noticed nobody here asks me to justify what I charge — the badge has already had that argument before I turn up.",
    drop: "lg:mt-14",
    top: true,
  },
  {
    slug: "ellen-mercer",
    quote:
      "Every lesson I teach is at somebody's kitchen table, and I have never once had to have the conversation about where I sit or who else is home. That is settled before I get there, and not by me.",
    drop: "lg:mt-6",
    top: false,
  },
];

export function TutorVoices() {
  return (
    <section className={container}>
      <Eyebrow index={5}>In their words</Eyebrow>
      <h2 className="mt-6 max-w-[24ch] text-3xl tracking-tighter text-balance sm:text-4xl lg:text-5xl">
        Three tutors, on the part nobody warns you about
      </h2>

      {/* Three across only where the stagger can be read as one. The drops are
          `lg:` because the device needs the width, and the grid has to arrive at
          the same breakpoint — three 230px columns at the tablet width would be
          the geometry of a stagger with the idea taken out of it. */}
      <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
        {voices.map((v) => {
          const t = tutorBySlug(v.slug);
          if (!t) return null;

          return (
            <figure
              key={v.slug}
              className={cn(
                "flex min-w-0 flex-col gap-8 rounded-lg border border-border bg-card p-6 sm:p-8",
                v.drop,
              )}
            >
              {/* The reference swaps its corner slots card to card, which is
                  what stops three cards of one shape reading as one card
                  printed three times. Here the whole attribution moves: the
                  middle card wears it at the head, the outer two at the foot.
                  `order` rather than a second branch of markup — the reading
                  order is quote then attribution wherever it is drawn. */}
              <blockquote className={cn("min-w-0", v.top && "order-2")}>
                <p className="text-base text-balance">
                  &ldquo;{v.quote}&rdquo;
                </p>
              </blockquote>

              <figcaption
                className={cn(
                  "flex items-center gap-3",
                  v.top ? "order-1" : "mt-auto",
                )}
              >
                <Face
                  hash={t.face}
                  alt=""
                  size={40}
                  className="size-10 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  {/* Name and rate butted together on one line with the site's
                      own middot between them, which is what the city and mode
                      line under it already does. Held apart by
                      `justify-between` the rate sat at the card's far edge, a
                      figure with the whole width of the card between it and the
                      person it belongs to — and at three different card widths
                      that distance was three different distances.

                      The dot and the rate are `shrink-0` and the name truncates,
                      so a long name gives up its own characters rather than
                      pushing the figure out of the card. `gap-1` rather than
                      the 1.5 this started at: at `lg` the line has 181px and
                      the longest of the three needs 173 of them, so the four
                      pixels either side of the dot were the difference between
                      a name set whole and a name set with an ellipsis on it. */}
                  <p className="flex min-w-0 items-baseline gap-1 text-sm">
                    <span className="truncate font-medium">
                      <Link
                        href={`/tutors/${t.slug}`}
                        className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {t.name}
                      </Link>
                    </span>
                    <span
                      aria-hidden
                      className="shrink-0 text-muted-foreground"
                    >
                      ·
                    </span>
                    <Money
                      amount={t.rate}
                      per="lesson"
                      className="shrink-0 tabular-nums"
                    />
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {t.city} · {modeLabel[t.mode]}
                  </p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
