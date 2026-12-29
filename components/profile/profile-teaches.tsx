import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";

import { Eyebrow } from "@/components/site/eyebrow";
import { pageFrame, type Frame } from "@/components/profile/frame";
import { RateCalculator } from "@/components/pricing/rate-calculator";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import {
  levelLabel,
  packLessons,
  packPaidLessons,
  subjectBySlug,
} from "@/lib/data";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProfileTeaches({
  tutor,
  frame = pageFrame,
}: {
  tutor: Tutor;
  frame?: Frame;
}) {
  const first = tutor.name.split(" ")[0];
  const taught = tutor.subjects
    .map((slug) => subjectBySlug(slug))
    .filter((s) => s !== undefined);

  return (
    <section className={frame.wrap}>
      <div className="max-w-[46rem]">
        <Eyebrow index={3}>Subjects and levels</Eyebrow>
        <h2 className={cn("mt-5", frame.heading)}>
          What {first} teaches, and what a month of it costs
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Every rate on Saal is the tutor&rsquo;s own and the site adds nothing
          to it. Move the sliders to the shape your week actually has.
        </p>
      </div>

      {/* The base column is `minmax(0,1fr)` and not the implicit `auto`: a grid
          item's automatic minimum is its min-content, and the subject rows'
          truncating blurb makes that the whole untruncated line — so at 390 the
          panel sized to 581 and took the page with it. */}
      <div
        className={cn(
          "mt-12 grid grid-cols-[minmax(0,1fr)] gap-6",
          frame.split &&
            "lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-10",
        )}
      >
        <div className="flex flex-col rounded-lg bg-accent p-5 sm:p-8">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Subjects
          </p>

          <ul className="mt-4 flex flex-col gap-2">
            {taught.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/tutors?subject=${s.slug}`}
                  className="group flex items-center gap-4 rounded-sm bg-card p-4 transition-colors outline-none hover:bg-muted active:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-accent text-primary-ink">
                    <HugeiconsIcon
                      icon={subjectGlyph[s.slug as SubjectSlug]}
                      size={20}
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium">
                      {s.name}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                      {s.blurb}
                    </span>
                  </span>
                  <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>

          {/* The chip row along the panel's foot, which is where the reference
              puts it and the one place a level list can sit without competing
              with the subject rows above it.

              The label is not the `Level` itself: that value is a filter token
              sized for a checkbox, and a chip reading `High` under a heading
              that says *Subjects and levels* is the site talking to itself. The
              href still carries the token, which is the half the roster reads. */}
          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Levels
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tutor.levels.map((l) => (
                <li key={l}>
                  <Link
                    href={`/tutors?level=${encodeURIComponent(l)}`}
                    className="inline-flex h-9 items-center rounded-lg bg-card px-3.5 text-sm shadow-soft press outline-none hover:bg-muted active:shadow-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {levelLabel[l]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col rounded-lg border border-border bg-card p-5 sm:p-8">
          <p className="text-base font-medium">What it comes to a month</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Opens at {first}&rsquo;s own rate, and a pack is {packLessons}{" "}
            lessons for the price of {packPaidLessons}.
          </p>
          <RateCalculator startRate={tutor.rate} className="mt-6" />
        </div>
      </div>
    </section>
  );
}
