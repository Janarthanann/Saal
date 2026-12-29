"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Money } from "@/components/site/currency";
import { LevelRail } from "@/components/subjects/level-rail";
import {
  subjectGlyph,
  type RailLevel,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import { subjects, type Level } from "@/lib/data";
import { facultyTone, tone } from "@/components/site/tone";
import { cn } from "@/lib/utils";

function Tile({ slug }: { slug: SubjectSlug }) {
  const s = subjects.find((x) => x.slug === slug)!;
  return (
    <Link
      href={`/tutors?subject=${s.slug}`}
      // `shadow-soft` at rest now, where the tile used to carry nothing until
      // the pointer arrived. It could afford nothing while the section stood on
      // the soft rung — white on a tint three and a half rungs below it needs
      // no edge — and the ruled ground took that separation away: card white
      // and page white are one rung apart, so on paper the tile was reading as
      // a hole in the grid rather than as a card on it. The shadow is the
      // separation the rung used to provide.
      //
      // Which pushes hover up a step to `shadow-soft-lg`. Hover has to stay a
      // change and not a state the tile is already in.
      //
      // No height here. The row's height is a property of the *row* — see
      // `auto-rows-*` on both grids — and a grid item stretches to its
      // row without being told to, so the tile inherits the height instead of
      // declaring it. Which is also the honest place for it: sixteen tiles that
      // each grew to their own copy would land on sixteen different lines, and
      // it is the row that has to land on one.
      className={cn(
        "group relative flex flex-col rounded-lg bg-card p-5 shadow-soft outline-none active:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
        "transition-shadow duration-answer ease-answer hover:shadow-soft-lg motion-reduce:transition-none",
      )}
    >
      <div className="flex items-start justify-between">
        {/* One pastel per faculty, and the faculty is the only thing it
            encodes: sixteen tiles are one silhouette repeated, and a glyph in
            a grey well left the eye nothing to sort them by. The map is in
            tone.ts, where the tutor card reads the same one. */}
        <span
          className={cn(
            "grid size-12 place-items-center rounded-full transition-transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none",
            tone[facultyTone[s.faculty]],
          )}
        >
          <HugeiconsIcon
            icon={subjectGlyph[slug]}
            size={22}
            strokeWidth={1.5}
          />
        </span>
        <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </div>
      <h3 className="mt-auto pt-10 text-base font-medium">{s.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {s.tutors} tutors · from <Money amount={s.fromRate} per="hr" />
      </p>
    </Link>
  );
}

export function Subjects() {
  const [level, setLevel] = useState<RailLevel>("All levels");

  const academic = subjects.filter(
    (s) =>
      s.faculty !== "Test prep" &&
      (level === "All levels" || s.levels.includes(level as Level)),
  );
  const testPrep = subjects.filter((s) => s.faculty === "Test prep");

  return (
    // Graph paper where the soft rung used to be. The rung was a *surface* and
    // it was doing one job — saying where sixteen white tiles stop — which a
    // ruling does without adding a step to the surface ladder.
    //
    // Full-bleed, so the ruling reaches both edges of the screen: the container
    // comes off the <section> and moves to the div inside it, the same shape
    // the results block eight sections down is built in.
    //
    // The section's own top edge is where the ruling starts, and that is what
    // makes the tiles registerable at all: everything between it and the first
    // row of tiles is padding and margin this file owns, so the distance can be
    // made a whole number of cells. It was briefly one sheet shared with the
    // trust strip above, and that is exactly what could not be registered — the
    // strip's tiles are `aspect-square`, so its height changes with every pixel
    // of viewport width and the phase under the subject grid changed with it.
    //
    // Two paddings rather than one, and the asymmetry is the registration. From
    // sm up the heading is one line over a two-line lede at every width, and 96
    // above it lands the first row of tiles exactly on a rule. Below sm the
    // heading grows — two lines at 500 and 390, three at 320 — but it grows in
    // whole rows, so the distance is short of a rule by the same 8px at all
    // three; 88 rather than 72 above it is that 8 paid back. Measured in the
    // browser at 320 / 390 / 500 / 640 / 820 / 1024 / 1440, not derived — the
    // lede's wrap points are the face's, not arithmetic's, and a copy edit to
    // either line is a re-measure.
    <section className="paper-grid pt-22 pb-18 sm:py-24">
      <div className={container}>
        <div className="mx-auto max-w-[46rem] text-center">
          {/* `mt-6` where every other eyebrowed section on this page takes
              `mt-3`, and it is the ruling under it that decides: the eyebrow's
              line box is 24 and the grid's cell is 24, so the head may only
              grow in whole cells. mt-3 put 36 on it and moved the first row of
              tiles half a cell off every rule the section is registered to.
              Change one and re-measure the other. */}
          <Eyebrow index={3}>Pick a subject</Eyebrow>
          <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
            Twelve subjects, priced and counted
          </h2>
          <p className="mt-4 text-base text-balance text-muted-foreground">
            Each tile carries the number of tutors teaching that subject and the
            lowest rate any of them charges. Filter by the level you are buying
            for.
          </p>
        </div>

        {/* The reference's icon tab bar, carrying the level filter: one white
            pill rail on the band, the active chip inverted. */}
        <LevelRail className="mt-10" value={level} onSelect={setLevel} />

        {/* Eight cells tall from `sm`, nine below it, and one cell between the
            rows either way — so a row plus its gap is nine or ten, and every
            row after the first lands on a rule at both heights. That is the
            whole constraint: the number has to be a multiple of the ground's
            24, not any particular multiple.

            Nine below `sm` because eight does not hold the content there. Two
            tiles to a row on a 320 screen is 130px of tile, and *Pre-calculus*
            and *English & Writing* take two lines in it — 200px of content in
            a 192px row, so eight pixels of subject name sat outside the card
            it belongs to, on every phone. The row is what was wrong, not the
            type: a name that has to wrap at 130px is a name wrapping, and the
            fix is to give it the cell it needs.

            192px and 216px written out rather than `h-48` on the tile: the
            numbers are multiples of 24, and a spacing step that happens to
            equal one would hide that. The column gap stays where it was — the
            ruling is square, but only the horizontals are read against a row
            of cards. */}
        <div className="mt-10 grid auto-rows-[216px] grid-cols-2 gap-x-3 gap-y-6 sm:auto-rows-[192px] lg:grid-cols-4 lg:gap-x-4">
          {academic.map((s) => (
            <Tile key={s.slug} slug={s.slug as SubjectSlug} />
          ))}
        </div>

        {/* No `border-t` here any more, and the ground is why. The rule
            landed at 1,008px from the section's top — a multiple of 24, so it
            was being drawn directly on top of one of the paper's own rules,
            darkening a line rather than adding one. Its 1px then pushed the
            test-prep tiles a pixel off every rule below it. Taking it off puts
            the divider back on the sheet: same place, one line instead of two,
            and 48 + 32 + 20 + 20 between the two grids, which is five cells
            exactly — and still five when the pair below wraps to two rows. */}
        <div className="mt-12 pt-8">
          {/* The pair wraps rather than squeezing. Held on one line at a
              phone's width, "Priced by the test, not by the level" breaks
              mid-phrase against a label that will not shrink. */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h3 className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Test prep
            </h3>
            <p className="text-sm text-muted-foreground">
              Priced by the test, not by the level
            </p>
          </div>
          <div className="mt-5 grid auto-rows-[216px] grid-cols-2 gap-x-3 gap-y-6 sm:auto-rows-[192px] lg:grid-cols-4 lg:gap-x-4">
            {testPrep.map((s) => (
              <Tile key={s.slug} slug={s.slug as SubjectSlug} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/subjects"
            className="group inline-flex h-10 items-center gap-1 rounded-lg bg-card px-5 text-sm font-medium shadow-soft press outline-none hover:bg-muted active:shadow-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            All 16 subjects
            <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}
