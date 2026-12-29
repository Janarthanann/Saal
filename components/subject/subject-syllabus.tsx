import Link from "next/link";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import type { SubjectPage } from "@/lib/data";

export function SubjectSyllabus({
  name,
  topics,
}: {
  name: string;
  topics: SubjectPage["topics"];
}) {
  return (
    <section className={container}>
      {/* The row waits for `lg`, not `md`. Its blurb is 42ch of 16px text —
          445px — and at 768 that leaves 227px of a 720px container for a 36px
          heading, which is three lines however the cap beside it is written.
          Stacked below 1024 the heading keeps its own measure and the blurb
          sits under it. {03}'s row keeps `md`: its reassurance line is 34ch
          of 14px and does fit. */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div>
          <Eyebrow index={1}>What you&rsquo;ll work on</Eyebrow>
          {/* Twenty characters, on the heading rather than on the block
              around it. `ch` is the width of a `0` in the element's *own*
              font, so up on the wrapper it was read in the body's 16px
              while the line inside runs at 36: a 28ch cap came out 297px —
              thirteen characters of this heading rather than twenty-eight
              — and the sentence landed on three lines of five or six
              words. Twenty is two lines of this sentence, which is the
              shape it was asked for; anything from 14ch to 23ch draws the
              same two lines, and 24 lets all forty characters onto one. */}
          <h2 className="mt-3 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Five things people say before they book.
          </h2>
        </div>
        <p className="max-w-[42ch] text-base text-muted-foreground">
          One of them is usually the reason. The topic underneath is what a
          tutor would put the first month into.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2">
        {topics.map((t, i) => (
          <article
            key={t.title}
            className="flex flex-col rounded-lg border border-border bg-card p-6 lg:p-8"
          >
            {/* Every ordinal at the left edge. They alternated by column for a
                while — each taking the outer edge of its own — which made a
                row read as a pair, but it also sent a reader tracking the
                count zig-zagging across 700px to find the next one. One
                column of them down the left is the shape a numbered list
                already has, and the slash is what keeps that column from
                going flat: five bare two-digit numbers under each other read
                as a table, and `/01` reads as a mark. */}
            <p className="text-xs font-medium tracking-widest text-muted-foreground tabular-nums">
              /{String(i + 1).padStart(2, "0")}
            </p>

            {/* The quote slot, and the tell is what goes in it: the section's
                job is recognition, and a reader who cannot name the topic can
                still name the symptom. `text-xl` until `lg`, because two
                columns of a 768px viewport are 340px wide and 24px type
                breaks a fourteen-word line over four lines there. */}
            <p className="mt-4 mb-9 text-xl tracking-tight text-balance lg:text-2xl">
              &ldquo;{t.tell}&rdquo;
            </p>

            {/* `mt-auto` pins this block to the foot of the card, so what
                lines up across a row is the last line of the note — not the
                rule, which sits as far above it as its own note is tall.

                Auto's floor is zero, though, and on whichever card owns the
                tallest quote in its row there is no free space left to spend:
                the rule landed against the last line of the quote. The gap is
                the quote's own `mb-9` now, which is the minimum the two
                cannot close below, and auto spends whatever is left over on
                top of it.

                36 above the rule against 24 below it, because the rule
                belongs to the block underneath: a hairline equidistant from
                both reads as a divider between two halves rather than as the
                lid of the second one. */}
            <div className="mt-auto border-t border-border pt-5 sm:pt-6">
              {/* The attribution slot. A topic rather than a name, and it is
                  the answer to the line above it rather than its author. */}
              <h3 className="text-base font-medium">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.note}</p>
            </div>
          </article>
        ))}

        {/* Five items on a two-column grid is a hole in the last row, and this
            is what goes in it: the line that used to sit under the grid as a
            footnote. It is the way out for the reader none of the five fits, so
            it belongs beside them rather than below — and it takes the tint
            rung with no hairline, which is what stops the sixth cell reading as
            a sixth topic. */}
        <div className="flex flex-col justify-center rounded-lg bg-accent p-6 lg:p-8">
          <h3 className="text-base font-medium">None of them quite it?</h3>
          <p className="mt-2 max-w-[46ch] text-sm text-muted-foreground">
            Bring the syllabus, the textbook or the last score report to a first
            lesson. Every {name} tutor here plans against what you actually
            have, not against a standard course.
          </p>
          <Link
            href="/trust-and-safety"
            className="press mt-4 w-fit text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
          >
            How a first lesson is run
          </Link>
        </div>
      </div>
    </section>
  );
}
