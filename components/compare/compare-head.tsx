"use client";

import {
  compareGroups,
  isMatched,
  type CompareRow,
} from "@/components/compare/compare-rows";
import { container } from "@/components/site/container";
import { Crumbs } from "@/components/site/crumbs";
import type { Tutor } from "@/lib/data";

const allRows: CompareRow[] = compareGroups.flatMap((g) => g.rows);

/** How many rows the picked columns actually disagree on. Zero columns and one
 *  column disagree on nothing, which is why the second figure is drawn only
 *  from two columns up. */
const differingRows = (tutors: Tutor[]) =>
  allRows.filter((r) => !isMatched(r, tutors)).length;

/** What the column count is counting, and it changes with the count rather than
 *  pluralising: "0 tutors side by side" is a head describing a comparison the
 *  table is not drawing. */
const columnsCaption = (n: number) =>
  n === 0
    ? "tutors picked so far"
    : n === 1
      ? "tutor in the table"
      : "tutors side by side";

function Figure({ value, caption }: { value: string; caption: string }) {
  return (
    <div>
      <p className="text-4xl tracking-tighter tabular-nums sm:text-5xl">
        {value}
      </p>
      <p className="mt-2 max-w-[16ch] text-sm text-muted-foreground">
        {caption}
      </p>
    </div>
  );
}

export function CompareHead({ tutors }: { tutors: Tutor[] }) {
  return (
    <section className={container}>
      <Crumbs
        trail={[{ label: "Tutors", href: "/tutors" }, { label: "Compare" }]}
      />

      <h1 className="mt-6 max-w-[20ch] text-4xl tracking-tighter text-balance sm:text-5xl">
        Which of them, and why
      </h1>

      {/* The reference lands its figures and its paragraph on one baseline row
          under the headline, and the paragraph is the lede rather than a second
          block of copy — this page has one thing to explain and it is what the
          marks in the table mean. */}
      <div className="mt-12 flex flex-col gap-8 sm:mt-16 sm:flex-row sm:items-start sm:justify-between sm:gap-12">
        <div className="flex gap-10 sm:gap-16">
          <Figure
            value={String(tutors.length)}
            caption={columnsCaption(tutors.length)}
          />
          {tutors.length > 1 && (
            <Figure
              value={String(differingRows(tutors))}
              caption="rows they differ on"
            />
          )}
        </div>

        <p className="max-w-[46ch] text-base text-muted-foreground sm:pt-2">
          Side by side, with a mark on the cell that wins its row. The rows
          nobody wins — what they teach, and who they teach it to — are left as
          facts: a specialist is not a worse tutor than a generalist.
        </p>
      </div>
    </section>
  );
}
