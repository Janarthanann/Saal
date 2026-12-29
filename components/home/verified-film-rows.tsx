"use client";

import Link from "next/link";
import {
  ArrowDownIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import { checkGlyphs } from "@/components/tutor/check-glyphs";
import { VideoIntro } from "@/components/tutor/video-intro";
import {
  acceptanceRate,
  applicants,
  checks,
  tutorBySlug,
  tutors,
} from "@/lib/data";

// The film is one tutor's, so the tile has to belong to somebody the rest of
// the site agrees about. Named rather than taken off the head of the array,
// the same way the five-tile version names its record: the caption says this
// person cleared all five, which is a claim about a row rather than about a
// position.
const shown = tutorBySlug("mateo-solano")!;

const stopped = applicants - acceptanceRate;

// Two rows of seven at the foot of the copy column. See the block that draws it.
const roster = tutors.filter((t) => t.verified).slice(0, 14);

export function VerifiedFilmRows() {
  return (
    <section className={container}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-16">
        {/* The copy half, and the reference hangs its figure at the foot rather
            than under the headline — which is what leaves the headline room to
            be three lines and the figure room to be the last thing read. */}
        <div className="flex flex-col">
          <Eyebrow index={6}>What verified means</Eyebrow>
          <h2 className="mt-5 max-w-[16ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Five gates, and the file says what each one found
          </h2>

          <div className="mt-16 border-t border-border pt-6">
            <p className="max-w-[46ch] text-sm text-muted-foreground">
              Every tutor on this site cleared all five before their profile
              went live. Most people who apply never clear them all.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <p className="text-6xl tracking-tighter tabular-nums">
                {stopped}
              </p>
              {/* The badge the reference hangs off its figure, and here it
                  points the way the number goes: this is the share that falls
                  out, not the share that gets through. */}
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground text-background"
              >
                <ArrowDownIcon className="size-5" />
              </span>
            </div>
            <p className="mt-3 max-w-[42ch] text-sm text-muted-foreground">
              Of every {applicants} who apply, stopped at one of the five gates.
              The {acceptanceRate} left are the ones you can book.
            </p>

            <Link
              href="/trust-and-safety"
              className="group press mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
            >
              How each gate is run
              <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </div>

          {/* The roster, at the foot of the column the argument is made in.
              Everything else in this section is the *rule* — five gates, what
              each proves, how many it stops — and a section about vetting
              people had no people in it. These are the ones who came out the
              other side, which is the only thing 89-of-100 is worth saying
              for.

              No caption, and `aria-hidden`: every word that could label them
              is a word already on this screen, and the faces do not need one
              — a grid of people under "cleared all five" reads without help.
              `mt-auto` is why they sit at the foot rather than under the
              link; the space this fills is the space the figure block used to
              be pushed into.

              Fourteen, and seven columns at every width, so it is two rows and
              never a ragged third. The whole roster was here first and
              twenty-four faces read as a crowd rather than as a roster — past
              two rows the grid stops being people and becomes texture, which
              is the one thing this block is not for. They are the verified
              ones: four of the twenty-four are inside a yearly re-run, and
              the line above this says everyone here cleared all five.

              `lg:pb-4` is the sixteen the check rows opposite already carry:
              every row in that list pads itself top and bottom so its line
              lands midway between two rules, which leaves the last row's text
              sixteen short of the column's foot. A circle has a hard edge and
              was running all the way down to it, so the two columns ended
              level as boxes and visibly unlevel as ink. The air is added here
              rather than taken off the last row over there — a row that pads
              itself differently from its four neighbours is a worse fix than
              the thing it fixes. */}
          <div
            aria-hidden
            className="mt-12 grid grid-cols-7 gap-2.5 lg:mt-auto lg:gap-3 lg:pt-12 lg:pb-4"
          >
            {roster.map((t) => (
              <Face
                key={t.slug}
                hash={t.face}
                alt=""
                size={72}
                className="aspect-square h-auto w-full"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* The reference's video tile. The poster is this tutor's own room
              and the control opens the player the profile already ships, so
              the one large image on this half of the page is a fragment of the
              product rather than a picture of one. */}
          <div>
            {/* The frame's aspect belongs to the caller: `VideoIntro`'s own
                wrapper is `relative` with no height, because the profile draws
                it as a 4:3 tile and a band on two different readings. */}
            {/* The frame is anchored right because this particular room is:
                the left third is bare panelling and every shelf, plant and
                book is in the right two thirds, so a centred crop spends the
                frame on wall. It is a nudge and not a reframe — the still is
                1.804 wide and the tile is 1.778, so cover has only 1.5% of
                the width to give and `object-right` gives all of it. */}
            <VideoIntro
              tutor={shown}
              className="aspect-16/9"
              posterSizes="(min-width: 1024px) 38rem, 92vw"
              posterClassName="object-right"
            />
            <p className="mt-3 text-xs text-muted-foreground">
              {shown.name}, who cleared all five. Every tutor records an intro
              before the profile opens.
            </p>
          </div>

          {/* Five rows, hairline-divided, each padding itself — so every line
              lands midway between two checks and stays there. */}
          <ul className="divide-y divide-border border-t border-border">
            {checks.map((check, i) => (
              <li key={check.id}>
                <details className="group/row">
                  <summary className="group/summary flex cursor-pointer list-none items-center gap-4 rounded-sm py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                    <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-accent text-primary-ink group-active/summary:bg-muted">
                      <HugeiconsIcon
                        icon={checkGlyphs[i]}
                        size={20}
                        strokeWidth={1.5}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">
                        {check.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {check.proves}
                      </span>
                    </span>
                    {/* A flipped-contrast chip: the turnaround, which is the
                        one thing on the row a reader cannot guess. */}
                    <span className="hidden shrink-0 rounded-control bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-ink sm:inline-block">
                      {check.takes}
                    </span>
                    <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-[transform,color] group-open/row:rotate-180 group-hover/row:text-foreground motion-reduce:transition-none" />
                  </summary>
                  <p className="pb-4 ps-15 text-xs text-muted-foreground">
                    {check.detail} Run by {check.who}.
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
