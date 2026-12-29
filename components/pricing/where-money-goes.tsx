import Link from "next/link";
import { type ReactNode } from "react";

import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { saalTake, type RateBand } from "@/lib/data";

export function WhereMoneyGoes({ band }: { band: RateBand }) {
  const rate = band.median;
  const take = Math.round(rate * saalTake);

  // `note` is a node rather than a string because one of the three has a price
  // in it, and a `₹` typed into a template literal is a figure the footer's
  // currency control cannot move.
  const figures: {
    value: ReactNode;
    /** A small operator before the figure, in the treatment `unit` uses after
     *  it. One figure carries one, and it is doing the section's argument
     *  rather than decorating it — see the second entry. */
    lead?: string;
    unit?: string;
    label: string;
    note: ReactNode;
  }[] = [
    {
      value: <Money amount={rate} />,
      label: "What the tutor asks",
      note: `Set by them. ${band.level} sits here today.`,
    },
    // Deliberately the same figure as the one before it, which is the whole
    // of what this section has to say. Two identical numbers at 60px read as
    // a copy-paste fault before they read as an argument, though, so the
    // operator that makes the repetition the point is drawn between them.
    // The sentence still opens on it, because the mark is decoration to a
    // screen reader and the claim is not.
    {
      lead: "=",
      value: <Money amount={rate} />,
      label: "What you pay",
      note: "The same number. No fee, no membership, nothing at the checkout.",
    },
    {
      value: Math.round(saalTake * 100),
      unit: "%",
      label: "What Saal keeps",
      note: (
        <>
          <Money amount={take} /> of a lesson at this band, from their side, after
          it happens.
        </>
      ),
    },
  ];

  return (
    <section className={container}>
      {/* One column, in reading order: label, statement, the fact the
          statement left out. The header row had been a grid and it was making
          the reader jump a gutter mid-sentence for nothing — the three figures
          under it are the section's own three columns, and a header split into
          two of its own was a second grid answering to nothing. */}
      <div>
        <Eyebrow index={4}>Where the money goes</Eyebrow>
        <h2 className="mt-3 max-w-[24ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          We would rather show you the cut than tell you there isn&rsquo;t one.
        </h2>
        <p className="mt-5 max-w-[48ch] text-base text-muted-foreground">
          Every marketplace here is paid something. The ones that say otherwise
          put it on your side and call it a service charge.
        </p>
      </div>

      <div className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {figures.map((f) => (
          <div key={f.label}>
            <p className="relative flex items-baseline gap-0.5 text-5xl tracking-tighter tabular-nums sm:text-6xl">
              {/* Out of flow and hung in the gutter, so the figure still
                  starts where its own label and hairline start — an operator
                  that shifted its column's figure 30px right of everything
                  under it would trade one misreading for another. Gone below
                  `sm`, where the three figures stack and a sign between two
                  of them would be pointing at the wrong neighbour. */}
              {f.lead && (
                <span
                  aria-hidden
                  className="absolute top-1/2 right-full hidden -translate-y-1/2 pr-3 text-3xl text-muted-foreground sm:block"
                >
                  {f.lead}
                </span>
              )}
              {f.value}
              {f.unit && (
                <span className="text-2xl text-muted-foreground">{f.unit}</span>
              )}
            </p>
            {/* Dashed, as the reference draws it: a solid rule here would be
                the same hairline the cards elsewhere on this page rest on, and
                this one is a scale mark rather than an edge. */}
            <p className="mt-5 border-t border-dashed border-border pt-5 text-sm font-medium">
              {f.label}
            </p>
            <p className="mt-1.5 max-w-[34ch] text-sm text-muted-foreground">
              {f.note}
            </p>
          </div>
        ))}
      </div>

      {/* The conclusion the three figures add up to, and therefore a note on
          them rather than a fourth statement — so it reads at the notes' size
          under each figure, not at the lede's. It was `text-base`, which put
          it level with the lede at the top and left the section opening and
          closing on the same rank. */}
      <p className="mt-12 max-w-[58ch] text-sm text-muted-foreground">
        So a {band.level.toLowerCase()} tutor keeps{" "}
        <span className="font-medium text-foreground">
          <Money amount={rate - take} />
        </span>{" "}
        of a median lesson, and nothing of a first half hour. Their side of the
        arithmetic is on{" "}
        <Link
          href="/become-a-tutor"
          className="font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          teaching with Saal
        </Link>
        .
      </p>
    </section>
  );
}
