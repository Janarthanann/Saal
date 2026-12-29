import { type ReactNode } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { LevelChip } from "@/components/subjects/subject-card";
import { reach } from "@/components/reach";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import type { Subject, SubjectPage, TestPrep } from "@/lib/data";

/** One of the reference's two oversized values, with its caption under it. The
 *  caption is two lines there and one here, because both of these figures are
 *  self-explaining and the reference's were not — 18M means nothing until
 *  something says what it counts. */
function Figure({ value, caption }: { value: ReactNode; caption: string }) {
  return (
    <div>
      <p className="text-3xl tracking-tighter tabular-nums sm:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{caption}</p>
    </div>
  );
}

export function SubjectHero({
  subject,
  page,
  test,
}: {
  subject: Subject;
  page: SubjectPage;
  test?: TestPrep;
}) {
  return (
    <section className={container}>
      {/* The reference's eyebrow slot. A crumb rather than an ordinal: this is
          the one page on the site a visitor arrives at from a grid of fifteen
          near-identical doors, so the first thing it owes them is which door
          they came through. */}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          <li>
            <Link
              href="/subjects"
              // 12px text is a 16px tap target, and this is the way back on
              // a page a phone arrives at from a grid of sixteen. `reach` puts
              // 40px behind it without moving the line.
              className={`rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`}
            >
              Subjects
            </Link>
          </li>
          <ChevronRightIcon aria-hidden className="size-3 shrink-0" />
          {/* Text, not a link. `/subjects` filters by faculty on the page and
              carries no parameter for it, so a link here would land on the hub
              showing all sixteen and quietly lose the word it promised. */}
          <li>{subject.faculty}</li>
        </ol>
      </nav>

      <div className="mt-6 flex items-center gap-4">
        {/* The card's own plate, at the card's own size. A visitor got here by
            clicking this mark inside a tinted band; opening on it is the
            cheapest continuity a detail page can buy. */}
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-primary-ink">
          <HugeiconsIcon
            icon={subjectGlyph[subject.slug as SubjectSlug]}
            size={26}
            strokeWidth={1.5}
          />
        </span>
        <h1 className="text-4xl tracking-tighter text-balance sm:text-5xl">
          {subject.name} tutors
        </h1>
      </div>

      {/* The reference's figure row: two values at the left, the paragraph
          out to the right of them, and the two halves starting on one line —
          which is how the reference sets them. Bottom-aligned instead, the
          shorter half sinks: the figures carry two lines and the column
          opposite carries five, so the numerals ended up floating a third of
          the way down the page with a void under the headline. */}
      <div className="mt-12 flex flex-col gap-10 lg:mt-16 lg:flex-row lg:items-start lg:gap-16">
        <div className="lg:w-[38%] lg:shrink-0">
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            <Figure
              value={subject.tutors}
              caption={`${subject.name} tutors on Saal`}
            />
            <Figure
              value={<Money amount={subject.fromRate} per="hr" />}
              caption="Lowest rate anyone charges"
            />
          </div>

          {test && (
            // A slot the reference has no room for, and the four subjects that
            // need it are the four the catalogue already treats differently: a
            // test is bought against a date, so the date goes where the price
            // is rather than four sections down.
            <p className="mt-8 rounded-lg bg-accent px-4 py-3 text-sm text-muted-foreground">
              {test.scale}.{" "}
              <span className="text-foreground">
                Next national date {test.nextDate}.
              </span>
            </p>
          )}
        </div>

        <div className="lg:flex-1">
          <p className="max-w-[58ch] text-base text-muted-foreground">
            {page.lede}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {subject.levels.map((l) => (
              <LevelChip key={l} level={l} on={false} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ArrowCta
              href={`/tutors?subject=${subject.slug}`}
              label={`Browse ${subject.name} tutors`}
            />
            <Link
              href="/pricing"
              className="press text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
            >
              How the money works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
