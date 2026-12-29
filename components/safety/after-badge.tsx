import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { UserBlock01Icon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { cn } from "@/lib/utils";

const stages = [
  {
    icon: <ArrowPathIcon className="size-4" />,
    when: "Every twelve months",
    title: "The criminal search runs again",
    body: "Checkr re-runs the county, state and federal search on the anniversary of the last one. The tutor keeps teaching while it is open, and their profile carries a note naming the check that is inside a re-run.",
    drop: "lg:mt-0",
  },
  {
    icon: <HugeiconsIcon icon={ViewOffIcon} size={20} strokeWidth={1.5} />,
    when: "The day a check lapses",
    title: "The profile comes off the site",
    body: "A licence that expires or a search that does not come back hides the profile that morning. Lessons already booked are cancelled and refunded, and nobody can book a new one until it clears.",
    drop: "lg:mt-20",
  },
  {
    icon: <HugeiconsIcon icon={UserBlock01Icon} size={20} strokeWidth={1.5} />,
    when: "One serious report",
    title: "The account closes",
    body: "We suspend first and ask afterwards. A closed account cannot come back under a new address, because the ID check runs against a legal name. That is why it is the first gate rather than the easiest one.",
    drop: "lg:mt-40",
  },
];

export function AfterBadge() {
  return (
    <section className={container}>
      <div className="max-w-[46rem]">
        <Eyebrow index={3}>After the badge</Eyebrow>
        <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
          The checks do not stop on the day a profile goes live
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Three things take a live profile back down again, and each one has a
          trigger with a clock attached to it.
        </p>
      </div>

      {/* The reference divides its staggered columns with a vertical hairline
          that starts at each column's own top, so the rules step down with the
          content. `lg:border-l` on every item but the first does that and needs
          no second element.

          Three across only where the stagger can happen with them. At the
          tablet width the columns are 230px, so the three would be level,
          cramped and carrying rules that separate nothing — the drop is the
          section's whole device, and a row without it is three narrow columns
          pretending to be one. */}
      <ol className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-8">
        {stages.map((s, i) => (
          <li
            key={s.title}
            className={cn(
              "min-w-0",
              s.drop,
              i > 0 && "lg:border-l lg:border-border lg:pl-8",
            )}
          >
            {/* The tile and the ordinal on one line. The reference opens its
                column with a small square marker and puts the tile on the line
                below, which is two marks doing one job — the tile is already
                the thing that says *a stage starts here*, so it takes the
                marker's place and the marker goes.

                `items-center`: the row now pairs a 48px block with a line of
                text, and a 14px ordinal held at the top of it reads as having
                slipped rather than as having been set. */}
            <div className="flex items-center justify-between gap-4">
              {/* The reference's filled square, filled. It is the mark that
                  opens each column and there is nothing else at the head of one
                  to anchor it, so it takes the hue at full strength rather than
                  the tint a chip would take. White on spruce reads 6.60. */}
              <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground">
                {s.icon}
              </span>
              <span
                aria-hidden
                className="text-sm text-muted-foreground tabular-nums"
              >
                no-{String(i + 1).padStart(2, "0")}.
              </span>
            </div>

            <div className="mt-8 h-px bg-border" />

            <p className="mt-6 text-xs font-medium tracking-widest text-muted-foreground uppercase">
              {s.when}
            </p>
            <h3 className="mt-3 max-w-[20ch] text-xl tracking-tight text-balance">
              {s.title}
            </h3>
            <p className="mt-3 max-w-[44ch] text-sm text-muted-foreground">
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
