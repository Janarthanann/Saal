import Link from "next/link";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { container } from "@/components/site/container";
import { Face } from "@/components/site/face";
import { acceptanceRate, tutors } from "@/lib/data";

// The three figures the cards could not carry. Each one is a number the site
// states elsewhere — the acceptance rate is read off `checks[]` rather than
// written here, and the two policy figures are the pair every risk line on the
// site quotes — so nothing in this strip can drift away from the page it
// summarises.
// Five faces and two numbers, all read off the roster. The strip was one column
// of copy against one column of figures and nothing between them, which at this
// width is a lot of air for three lines to hold: the cluster is the reference's
// own third part, standing in for the circular photo pair it had there, and it
// is the one thing on the page that shows the list rather than counting it.
const cluster = tutors.slice(0, 5);
const lessonsTaught = tutors.reduce((n, t) => n + t.lessons, 0);

const figures = [
  {
    value: String(acceptanceRate),
    label: "of every hundred applicants get through all five",
  },
  {
    value: "30 min",
    label: "with any tutor here, free and with no card asked for",
  },
  {
    value: "24 hrs",
    label: "after a paid lesson ends to ask for the money back",
  },
];

export function ListingClose() {
  return (
    <section className={container}>
      {/* Stretched rather than aligned to either edge: the two columns end
          level, and the figures spread to fill what the copy beside them
          takes. */}
      {/* Both halves take flex-1, so the rule between them lands on the
          container's centre line rather than wherever the copy happened to
          stop. It also means the copy column is measured by the row instead of
          by a max-width of its own: at this container it works out near 65
          characters, which is inside the band prose wants anyway. */}
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-24">
        <div className="lg:flex-1">
          <h2 className="text-3xl tracking-tighter text-balance sm:text-4xl">
            Every name on this page cleared five checks
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            Nobody reaches this list on a profile alone. The checks are named,
            the dates are on file, and either of these pages will tell you which
            is which.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            {/* A plain Button, not the site's `ArrowCta`. That component is
                two buttons a hairline apart, and this row already carries a
                second action beside it — three pill-shaped blocks in a line,
                one of them a twin of its neighbour, is a row a reader has to
                count before they can read it. The arrow rides inside the pill
                here, and `ArrowCta` keeps the rows where it is the only thing
                being offered. */}
            <Button render={<Link href="/trust-and-safety" />}>
              What each check proves
              <ArrowRightIcon className="size-4" />
            </Button>
            <Link
              href="/subjects"
              className="group press inline-flex h-10 items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
            >
              Browse by subject
              <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-border pt-6">
            {/* The ring is the page rather than the card: these sit on the
                ground, not on a surface, and a white ring on a white ground is
                what separates one head from the next without drawing a border
                around either. */}
            <div className="flex -space-x-2">
              {cluster.map((t) => (
                <Face
                  key={t.slug}
                  hash={t.face}
                  alt={t.name}
                  size={36}
                  className="size-9 ring-2 ring-background"
                />
              ))}
            </div>
            <p className="flex-1 text-sm text-muted-foreground">
              {/* Both figures are counted off the same array the grid above
                  reads, so neither can drift from what is on the page. */}
              <span className="font-medium text-foreground tabular-nums">
                {tutors.length} tutors
              </span>{" "}
              on this page, and{" "}
              <span className="tabular-nums">
                {lessonsTaught.toLocaleString("en-US")}
              </span>{" "}
              lessons taught between them
            </p>
          </div>
        </div>

        {/* A rule of its own rather than a border on the column, so the gap
            either side of it is the one number the row already carries. Hung
            off the column it would have had the gap on one side and its own
            padding on the other, and the two would not have matched. */}
        <div
          aria-hidden
          className="hidden w-px shrink-0 self-stretch bg-border lg:block"
        />

        {/* Stacked, not in a row, which is what the reference does with its
            three: a column of figures beside a column of copy reads as the
            answer to it, and the same three laid across the foot would be a
            second trust strip on a page that is not selling the marketplace.
            justify-between rather than a fixed gap, so the column fills the
            height the copy sets instead of ending short of it. */}
        <ul className="flex flex-col justify-between gap-7 lg:flex-1">
          {figures.map((f) => (
            <li key={f.value} className="max-w-[30ch]">
              <p className="text-3xl tracking-tighter text-primary-ink tabular-nums">
                {f.value}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
