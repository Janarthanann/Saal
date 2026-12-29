"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Eyebrow } from "@/components/site/eyebrow";
import { pageFrame, type Frame } from "@/components/profile/frame";
import { reach } from "@/components/reach";
import { checkGlyphs } from "@/components/tutor/check-glyphs";
import { acceptanceRate, checks } from "@/lib/data";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProfileChecks({
  tutor,
  frame = pageFrame,
}: {
  tutor: Tutor;
  frame?: Frame;
}) {
  const [open, setOpen] = useState(0);
  const first = tutor.name.split(" ")[0];

  const check = checks[open];
  const record = tutor.credentials[open];
  // An unverified tutor is a yearly background re-run that has opened, not a
  // tutor who cleared nothing. The other four rows still read clear, and this
  // is the one that says so.
  const isOpen = (id: string) => !tutor.verified && id === "background";

  return (
    <section className={frame.wrap}>
      <div className="max-w-[46rem]">
        <Eyebrow index={2}>Who checked {first}</Eyebrow>
        <h2 className={cn("mt-5", frame.heading)}>
          Five checks, and the file says what each one found
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          About {acceptanceRate} applicants in a hundred clear all five. Open
          any of them to read what was actually on the paperwork.
        </p>
      </div>

      {/* @container, so the rail below switches on this panel's own width. The
          panel is 1072px wide in one reading of the page and 584 in the other,
          and `lg:` is the same number in both.

          Tinted, and white is what sits on it — the order every other panel on
          this page is built in, and *Subjects and levels* directly below is the
          one to read it against: a tinted ground carrying white rows, with the
          glyph beside each row tinted back. This block used to run the other
          way round, a white card with the whole readout tinted inside it, so
          the two sections put the same two surfaces in opposite order one
          scroll apart. */}
      <div className="@container mt-12 rounded-lg bg-accent p-5 sm:p-8">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Run on {first}
            </p>

            {/* The five as one segmented rail rather than a column of rows.
                A row has to be short to be a row: the glyph goes, because the
                one in the panel below is the same glyph drawn four times the
                size, and the full names go with it — `Criminal background
                check` is a third of the rail on its own, and the panel it
                opens is headed by that name in full.

                From @xl the rail runs the width of the card and the five split
                it in equal parts, the way the lessons-a-week control does two
                sections down — one control, one look. Below that the parts
                would be 55px each, so the rail goes back to its own width and
                scrolls.

                -mx-5 -my-2 px-5 py-2: it has to scroll to the card's own edge
                rather than to an inset one. `reach` hangs 2px past each 36px
                tab, and `overflow-x-auto` computes overflow-y to `auto` with
                it — the padding gives those 2px somewhere to land. */}
            <div className="no-scrollbar -mx-5 -my-2 mt-4 flex overflow-x-auto px-5 py-2 sm:-mx-8 sm:px-8 @xl:overflow-visible">
              <div
                role="radiogroup"
                aria-label={`Checks run on ${first}`}
                // No ground of its own: a segmented rail is a tinted track
                // with the open tab raised out of it in white, and the panel
                // is now that tint. Keeping `bg-accent` here would have drawn
                // the same colour on the same colour. The `p-1` stays — it is
                // what holds 4px of ground around the raised tab.
                className="flex shrink-0 gap-1 rounded-lg p-1 @xl:w-full"
              >
                {checks.map((c, i) => {
                  const on = i === open;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setOpen(i)}
                      className={cn(
                        // No shrink-0: `whitespace-nowrap` already makes the
                        // label the tab's min-content, so it cannot be
                        // squeezed — and shrink-0 would fight @xl:flex-1 for
                        // the same property.
                        `flex h-9 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium whitespace-nowrap press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 @xl:flex-1 ${reach}`,
                        on
                          ? "bg-card text-foreground shadow-soft active:shadow-none"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {/* One dot per tab, cleared in green and the open re-run
                          in amber: same mark, same slot, colour doing the
                          telling, so the rail is read in a single pass.

                          A tick was the first answer and it cost the rail its
                          even segments — 14px and a gap pushed `Background`
                          and `Subject test` past their fifth of the width and
                          the three short tabs paid for it. A dot says cleared
                          at a quarter of that, and the panel underneath still
                          spells the verdict out with the tick and the word.

                          It marked the exception alone for a while, on the
                          argument that five identical marks say nothing about
                          any of them. What that missed is that an unmarked tab
                          says nothing either: a reader cannot tell a check that
                          passed from a check this rail has no mark for, and
                          four of the five are the whole reason the section is
                          on the page. */}
                      <span
                        aria-hidden
                        className={cn(
                          "size-1.5 shrink-0 rounded-full",
                          isOpen(c.id) ? "bg-amber-500" : "bg-primary",
                        )}
                      />
                      {c.tab}
                      {/* After the label, though the dot is drawn before it:
                          the tab reads "Photo ID, cleared" to a screen reader
                          either way, and a status read out ahead of the thing
                          it is the status of is a sentence back to front. */}
                      <span className="sr-only">
                        {isOpen(c.id) ? ", re-run open" : ", cleared"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-sm bg-card p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-accent text-primary-ink">
                <HugeiconsIcon
                  icon={checkGlyphs[open]}
                  size={22}
                  strokeWidth={1.5}
                />
              </span>
              {isOpen(check.id) ? (
                <span className="rounded-lg bg-amber-400/20 px-2.5 py-1 text-xs font-medium text-amber-700">
                  Re-run open
                </span>
              ) : (
                <span className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-ink">
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={12}
                    strokeWidth={2.5}
                  />
                  Cleared
                </span>
              )}
            </div>

            <h3 className="mt-6 text-xl tracking-tight">{check.name}</h3>
            <p className="mt-3 max-w-[52ch] text-sm text-muted-foreground">
              {check.proves}
            </p>

            {/* Capped, now that the selector has left the column beside it and
                the panel runs the whole card: a `Run by` sitting 112px from
                its label and its value 800px further on is two facts that stop
                reading as a pair. It is the heading block's own measure, and
                inside the profile's panel the panel is narrower than the cap,
                so nothing there changes. */}
            <dl className="mt-6 max-w-[46rem] divide-y divide-border border-t border-border text-sm">
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                <dt className="shrink-0 text-muted-foreground sm:w-28">
                  On file
                </dt>
                <dd className="font-medium">{record.proof}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                <dt className="shrink-0 text-muted-foreground sm:w-28">
                  Run by
                </dt>
                <dd>{check.who}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                <dt className="shrink-0 text-muted-foreground sm:w-28">
                  Method
                </dt>
                <dd className="text-muted-foreground">{check.detail}</dd>
              </div>
            </dl>

            <p className="mt-auto pt-6">
              <Link
                href="/trust-and-safety"
                className="group press inline-flex items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
              >
                How this check is run
                <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </p>
          </div>
        </div>

        {!tutor.verified && (
          <p className="mt-6 rounded-sm bg-amber-400/15 px-4 py-3 text-sm text-amber-700">
            {first}&rsquo;s background check is inside its yearly re-run. The
            one it replaces still stands, and the badge returns the day the new
            search lands. A check that lapses takes the profile down that day.
          </p>
        )}
      </div>
    </section>
  );
}
