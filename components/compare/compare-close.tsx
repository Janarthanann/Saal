import Link from "next/link";

import { Face } from "@/components/site/face";
import { container } from "@/components/site/container";
import { Button } from "@/components/ui/button";
import type { Tutor } from "@/lib/data";

/** How the subhead names the shortlist. Written out rather than pluralised with
 *  an `s`: "meet them both" is what a person says about two, and a band whose
 *  copy reads "meet all 2" is the page counting instead of talking. */
const meetLine = (n: number) =>
  n === 1
    ? "Meet them this week"
    : n === 2
      ? "Meet them both this week"
      : "Meet all three this week";

export function CompareClose({ tutors }: { tutors: Tutor[] }) {
  return (
    <section className={container}>
      {/* The page's one inverted surface, and the last thing on it. A band
          rather than three tinted tiles: the tiles would be a face over a name
          over a button, which is the column head from the table directly above
          — one card drawn twice, one section apart. */}
      <div className="slab rounded-lg bg-foreground px-6 py-14 text-background sm:px-10 sm:py-20">
        <div className="mx-auto flex max-w-[42rem] flex-col items-center text-center">
          <p className="text-xs font-medium tracking-widest uppercase">
            No card asked for
          </p>
          <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
            You don&rsquo;t have to decide from a table
          </h2>
          {/* Full strength at a smaller size, never a /70: this ground ships one
              ink level and the palette has no second one for it. */}
          <p className="mt-4 text-sm text-balance">
            The first half hour with each of them is free.{" "}
            {meetLine(tutors.length)} and the rows above stop being the
            argument.
          </p>
        </div>

        <ul className="mx-auto mt-12 flex max-w-[52rem] flex-wrap justify-center gap-x-12 gap-y-10">
          {tutors.map((t) => (
            <li key={t.slug} className="flex w-40 flex-col items-center">
              <Face
                hash={t.face}
                alt={t.name}
                size={64}
                className="size-16"
              />
              <p className="mt-4 text-sm font-medium">{t.name}</p>
              <p className="mt-1 text-xs tabular-nums">{t.nextSlot}</p>
              <Button
                render={<Link href={`/book/${t.slug}`} />}
                size="sm"
                className="mt-4 bg-background text-foreground hover:bg-background/90"
              >
                Meet {t.name.split(" ")[0]}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
