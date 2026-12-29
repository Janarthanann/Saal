import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { SubjectCard } from "@/components/subjects/subject-card";
import { subjects, type Subject } from "@/lib/data";

/** Ranked, not filtered. Science holds two other subjects and Math holds four,
 *  so a row that only ever showed siblings would come up a card short on three
 *  of the sixteen. The faculty still wins every tie it is in, so the siblings
 *  lead the row wherever there are enough of them, and the heading promises what
 *  was ranked rather than a match. Same rule the profile's related rail is built
 *  on and for the same reason. */
function relatedTo(subject: Subject) {
  const score = (s: Subject) =>
    (s.faculty === subject.faculty ? 100 : 0) +
    s.levels.filter((l) => subject.levels.includes(l)).length * 10;

  return [...subjects]
    .filter((s) => s.slug !== subject.slug)
    .sort((a, b) => score(b) - score(a) || b.tutors - a.tutors)
    .slice(0, 3);
}

export function SubjectRelated({ subject }: { subject: Subject }) {
  const related = relatedTo(subject);

  return (
    <section className={container}>
      {/* The reference's header row: the chip and the headline at the left, a
          line of copy over a dark button at the right. */}
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
        <div>
          <Eyebrow index={6}>Nearby</Eyebrow>
          <h2 className="mt-3 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Where people go next.
          </h2>
        </div>
        <div className="md:max-w-[30ch] md:text-right">
          <p className="text-sm text-muted-foreground">
            The rest of {subject.faculty} first, then whatever else is
            taught at the same levels.
          </p>
          <Link
            href="/subjects"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background press outline-none hover:bg-foreground/85 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            All sixteen subjects
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      {/* Three across from `md`, and one column below it rather than two.
          Two columns holding three cards is a row with a hole in it, which is
          the shape the count-follows-the-result rule on this page exists to
          prevent — and at 640 three columns would draw the card at 176, where
          a chip reading "AP & Honors" takes a line to itself. */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {related.map((s) => (
          <SubjectCard key={s.slug} subject={s} litLevel={null} />
        ))}
      </div>
    </section>
  );
}
