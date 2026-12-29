"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  Cancel01Icon,
  PlusSignIcon,
  Refresh01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  compareGroups,
  isMatched,
  winnerOf,
  type CompareRow,
} from "@/components/compare/compare-rows";
import { MAX_COLUMNS } from "@/components/compare/compare-params";
import { ComparePicker } from "@/components/compare/compare-picker";
import { container } from "@/components/site/container";
import { Face } from "@/components/site/face";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { rosterSize, type Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

/** The mark on the cell that took its row. A tick rather than a rosette: what
 *  it means is "this one, on this line", and a trophy over a rate would be the
 *  page cheering rather than answering. */
function Won({ label }: { label: string }) {
  return (
    <p className="mt-2 inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2 py-1 text-xs font-medium text-primary-ink">
      <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2} />
      {label}
    </p>
  );
}

function ColumnHead({
  tutor,
  onRemove,
}: {
  tutor: Tutor;
  onRemove: (slug: string) => void;
}) {
  return (
    <div className="relative flex flex-col rounded-lg border border-border bg-card p-4">
      <button
        type="button"
        onClick={() => onRemove(tutor.slug)}
        aria-label={`Remove ${tutor.name} from the comparison`}
        className="absolute top-2 right-2 grid size-8 place-items-center rounded-full text-muted-foreground press outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
      </button>

      <Face hash={tutor.face} alt={tutor.name} size={56} className="size-14" />
      <p className="mt-3 pr-6 text-base font-medium">
        <Link
          href={`/tutors/${tutor.slug}`}
          className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {tutor.name}
        </Link>
      </p>
      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
        {tutor.headline}
      </p>
    </div>
  );
}

/** The fourth column while there is room for one. A dashed plate rather than a
 *  button on its own: the table has a shape, and an empty column that draws
 *  nothing makes the two beside it look like the whole answer. */
function AddColumn({
  picked,
  onAdd,
}: {
  picked: string[];
  onAdd: (slug: string) => void;
}) {
  return (
    <Popover>
      <PopoverTrigger className="flex h-full min-h-[9.5rem] w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input text-sm font-medium text-muted-foreground transition-colors outline-none hover:border-border hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[popup-open]:bg-accent data-[popup-open]:text-foreground">
        <span className="grid size-9 place-items-center rounded-full bg-accent">
          <HugeiconsIcon icon={PlusSignIcon} size={18} strokeWidth={2} />
        </span>
        Add a tutor
      </PopoverTrigger>
      <PopoverContent align="center" className="w-80 p-3">
        <ComparePicker picked={picked} onAdd={onAdd} />
      </PopoverContent>
    </Popover>
  );
}

export function CompareTable({
  tutors,
  onRemove,
  onAdd,
  onClear,
}: {
  tutors: Tutor[];
  onRemove: (slug: string) => void;
  onAdd: (slug: string) => void;
  onClear: () => void;
}) {
  const [differencesOnly, setDifferencesOnly] = useState(false);
  // The switch and the text beside it are two elements, so the association has
  // to be written down rather than implied by nesting.
  const diffId = useId();

  const picked = tutors.map((t) => t.slug);
  const canAdd = tutors.length < MAX_COLUMNS;
  const span = 1 + tutors.length + (canAdd ? 1 : 0);

  /** A row every column answers identically. Foldable rather than deleted: the
   *  reader asked for a comparison and "they are the same on this" is an
   *  answer to it, so the rows are counted on screen and hidden only on a
   *  click. Hidden, not dimmed — a row at reduced opacity is a third ink level
   *  and this palette has no room for one. */
  const matched = (row: CompareRow) => isMatched(row, tutors);
  const same = compareGroups.flatMap((g) => g.rows).filter(matched).length;
  const rowsOf = (rows: CompareRow[]) =>
    differencesOnly ? rows.filter((r) => !matched(r)) : rows;

  const cell = "border-t border-border px-4 py-5 align-top";
  // The row labels, and the width is set on the corner cell above them rather
  // than here — one column, one number, and the corner is the cell that has to
  // fit a control.
  const label =
    "sticky left-0 z-10 border-t border-r border-border bg-background py-5 pr-4 text-left align-top text-sm font-normal text-muted-foreground lg:static";

  return (
    <section className={container}>
      {/* Two rules meet on this wrapper. `-my-2 py-2` is the house one: a
          scroller leaves its other axis scrollable too, and the remove control
          in each column head hangs 2px past its box on a 40px hit area, which
          is all it takes to make the table draggable up and down.

          `lg:overflow-x-visible` is the other, and it is what buys the sticky
          column heads: an ancestor with a clipped axis becomes the scroll
          container for every sticky descendant inside it, so `top-16` would
          pin the heads to a box that never scrolls. Above lg the three columns
          fit the container, both axes go back to visible, and the heads stick
          to the viewport under the site header the way they were drawn to.

          The negative gutter is the mobile half: the container's padding is
          cancelled so the table scrolls edge to edge rather than inside a
          32px-inset window. */}
      <div className="-mx-6 -my-2 overflow-x-auto py-2 sm:-mx-8 lg:mx-0 lg:overflow-x-visible">
        {/* The gutter is scrolled content rather than padding on the scroller.
            Padding sits inside the scrollport, so a `left-0` sticky column
            parks 24px in and the cells passing under it stay visible in the
            strip beside it — the row labels are drawn over the values and the
            values reappear to their left. Moved in here it scrolls away with
            everything else, and the label column ends up flush with the
            viewport edge, which is where a stuck column belongs. */}
        <div className="px-6 sm:px-8 lg:px-0">
          <table className="w-full border-separate border-spacing-0 text-left">
            <caption className="sr-only">
              {tutors.map((t) => t.name).join(", ")} compared on rate, rating,
              availability and what they teach
            </caption>

            <thead>
              <tr>
                {/* The corner is the table's own control block, not an empty
                    cell with a toolbar floating above it.

                    A toolbar drawn across the top had two left edges in one
                    eyeful: its copy started at the container while the tutor
                    cards under it started a label column in, so the sentence
                    read as knocked out of alignment with the thing it was
                    describing. Folded in here there is one row across the top
                    of the table — controls, then the three columns — and the
                    legend the toolbar was carrying moves under the table,
                    which is where a legend is looked up anyway.

                    It earns something the toolbar could not, too: the corner is
                    sticky on both axes, so on a phone the controls stay on
                    screen while the columns scroll past them. */}
                <th className="sticky top-16 left-0 z-30 w-40 min-w-40 bg-background pb-4 align-bottom lg:top-20 lg:w-48 lg:min-w-48">
                  {/* No `items-start`: the reset runs the full width of the
                        column, so the children stretch rather than shrink to
                        their labels. `pr-4` is what keeps it off the first
                        tutor card. */}
                  <div className="flex flex-col gap-6 pr-4">
                    {same > 0 && (
                      <div className="flex items-start gap-2.5">
                        {/* A switch rather than a tick box, because what it
                            holds is a *setting* the table stays in — the rows
                            are gone until it is put back — where a tick box
                            reads as one item selected out of a list. The
                            `after:` hit area the component ships is 34px on an
                            18px track; -inset-y-3 takes it to 42 and over the
                            floor. */}
                        <Switch
                          id={diffId}
                          checked={differencesOnly}
                          onCheckedChange={setDifferencesOnly}
                          className="mt-1 after:-inset-y-3"
                        />
                        {/* `htmlFor` reaches a real control, which is worth
                            knowing before this pattern is copied: Base UI draws
                            the track as a `<span role="switch">` and puts a
                            visually hidden `<input type="checkbox">` beside it
                            carrying the `id`. So the label associates with the
                            input, a click on this text toggles it, and the span
                            follows. A `<label for>` aimed at the span itself
                            would do nothing at all. */}
                        <label
                          htmlFor={diffId}
                          className="cursor-pointer text-sm font-normal select-none"
                        >
                          Differences only
                          {/* The count sits on the control that acts on it
                              rather than in a sentence somewhere above. */}
                          <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                            {same === 1 ? "hides 1 row" : `hides ${same} rows`}
                          </span>
                        </label>
                      </div>
                    )}
                    {/* A drawn button rather than the muted text link it was.
                        Emptying the table is the one destructive thing in this
                        corner, and set in `muted-foreground` beside a live
                        switch it read as the disabled half of the pair — the
                        opposite of what it is. `outline` gives it an edge and
                        full ink without spending the brand hue, which belongs
                        to the booking action at the foot of every column. */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onClear}
                      className="w-full font-normal"
                    >
                      {/* The site's own reset glyph, the same family the home
                          page's cost band and the booking page's what-happens-
                          next put on swapping a tutor and changing a lesson.
                          Emptying the table is that act at a different scale,
                          and a third glyph for it would be a third word for
                          one idea. */}
                      <HugeiconsIcon
                        icon={Refresh01Icon}
                        size={14}
                        strokeWidth={2}
                        data-icon="inline-start"
                      />
                      Start over
                    </Button>
                  </div>
                </th>
                {tutors.map((t) => (
                  <th
                    key={t.slug}
                    scope="col"
                    className="sticky top-16 z-20 min-w-[13rem] bg-background pb-4 pl-4 align-bottom font-normal lg:top-20"
                  >
                    <ColumnHead tutor={t} onRemove={onRemove} />
                  </th>
                ))}
                {canAdd && (
                  <th className="sticky top-16 z-20 min-w-[13rem] bg-background pb-4 pl-4 align-bottom font-normal lg:top-20">
                    <AddColumn picked={picked} onAdd={onAdd} />
                  </th>
                )}
              </tr>
            </thead>

            {compareGroups.map((group) => {
              const rows = rowsOf(group.rows);
              // A group the filter has emptied loses its heading with it. A
              // caps label over nothing is the page reporting a section it is
              // not drawing.
              if (!rows.length) return null;

              return (
                <tbody key={group.id}>
                  <tr>
                    {/* Full ink, not the eyebrow's muted. A group title set in
                        `muted-foreground` sat at the same ink level as the row
                        labels under it and at a smaller size, so the heading
                        was the quietest thing in its own group — the hierarchy
                        upside down. Caps and wide tracking still say it is a
                        label rather than a heading; the ink says it leads.

                        The space above it is what separates one group from the
                        last row of the one before, and there is nothing else
                        doing that job — the hairlines belong to the rows and
                        run right through a boundary without marking it. */}
                    <th
                      colSpan={span}
                      scope="rowgroup"
                      className="pt-16 pb-4 text-left text-xs font-medium tracking-widest uppercase"
                    >
                      {group.title}
                    </th>
                  </tr>
                  {rows.map((row) => {
                    const winner = winnerOf(row, tutors);
                    return (
                      <tr key={row.id}>
                        <th scope="row" className={label}>
                          {row.label}
                        </th>
                        {tutors.map((t) => (
                          <td key={t.slug} className={cn(cell, "pl-4")}>
                            {row.cell(t, { tutors })}
                            {winner === t.slug && row.won && (
                              <Won label={row.won} />
                            )}
                          </td>
                        ))}
                        {canAdd && <td className={cn(cell, "pl-4")} />}
                      </tr>
                    );
                  })}
                </tbody>
              );
            })}

            <tfoot>
              <tr>
                <td className="border-t border-r border-border" />
                {tutors.map((t) => (
                  <td
                    key={t.slug}
                    className="border-t border-border px-4 py-6 align-top"
                  >
                    <Button
                      render={<Link href={`/book/${t.slug}`} />}
                      className="w-full"
                    >
                      Book a first lesson
                    </Button>
                    <Link
                      href={`/tutors/${t.slug}`}
                      className="mt-3 flex h-9 items-center justify-center rounded-lg text-sm text-muted-foreground underline-offset-4 press outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      Read the full profile
                    </Link>
                  </td>
                ))}
                {canAdd && <td className="border-t border-border" />}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* The legend, and the second sentence of it is not boilerplate: every
          mark above is a judgement about three columns a visitor assembled, and
          a reader who took "Lowest rate" for the cheapest tutor on the site
          would have been misled by a page that was only ever comparing what it
          was handed.

          It sits under the table rather than over it because that is when it is
          wanted — a legend is looked up once a reader has met a mark and
          wondered what it means, not read on the way in. */}
      <p className="mt-8 max-w-[64ch] text-sm text-muted-foreground">
        {tutors.length > 1 &&
          "Tinted chips are the ones only that tutor offers. "}
        Every rate is for a fifty-minute lesson. A mark says a tutor won that
        row against the columns you picked, not against all{" "}
        {rosterSize.toLocaleString("en-US")}.
      </p>
    </section>
  );
}
