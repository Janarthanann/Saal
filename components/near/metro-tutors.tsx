"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { VideoReplayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { pill, pillHover } from "@/components/search/filter-controls";
import { TutorRow } from "@/components/tutor/tutor-row";
import { listingLink, onlineIn, travellingIn } from "@/components/near/roster";
import { type Metro } from "@/lib/data";
import { cn } from "@/lib/utils";

export function MetroTutors({ metro }: { metro: Metro }) {
  const travelling = travellingIn(metro.slug);
  const onlineHere = onlineIn(metro.slug);
  const link = listingLink(metro);

  const shown = travelling.length ? travelling : onlineHere;
  const empty = travelling.length === 0;

  return (
    <section className={container}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[46ch]">
          <Eyebrow index={1}>Who is there</Eyebrow>
          <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl">
            {empty
              ? `Nobody here travels in ${metro.name}`
              : `Who will come to you in ${metro.name}`}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            {empty ? (
              <>
                Of the <span className="tabular-nums">{metro.inPerson}</span>{" "}
                who cover {metro.name}, none is showing today.{" "}
                {onlineHere.length === 1
                  ? `${onlineHere[0].name} teaches`
                  : `${onlineHere.map((t) => t.name.split(" ")[0]).join(" and ")} teach`}{" "}
                the city over a screen — same rate, same free half hour.
              </>
            ) : (
              <>
                <span className="tabular-nums">{travelling.length}</span> of the{" "}
                <span className="tabular-nums">{metro.inPerson}</span> tutors
                covering {metro.name}, ranked by rating. Thirty minutes with any
                of them is free.
              </>
            )}
          </p>
        </div>

        {/* The reference's View all, carrying the filter rather than standing
            for it — and dropping the mode where nobody travels, since a live
            link into a listing with nothing in it is the dead button this plan
            is written against wearing a different hat. */}
        <Link
          href={link.href}
          className={cn(pill, pillHover("page"), "shrink-0 font-medium")}
        >
          {link.all}
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>

      {empty && (
        // A strip rather than a heading: the h2 has already said what happened,
        // and what the rows under this need is a label saying which kind of
        // lesson they are, since the wide row prints a city and not a mode.
        <p className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm">
          <HugeiconsIcon
            icon={VideoReplayIcon}
            size={16}
            strokeWidth={1.5}
            className="shrink-0 text-primary-ink"
          />
          Online lessons, taught from {metro.name}
        </p>
      )}

      {/* The column count follows the result, which on this roster runs from
          one tutor to three. Two columns for an even count and one for an odd,
          because a wide row leaves a hole beside it that a card of the same
          width would not — and `xl` rather than `lg`, which is where the two
          existing callers of this row put the break: at 1024 two of them are
          490px each and the spec line starts wrapping mid-phrase. */}
      <div
        className={cn(
          "mt-8 grid gap-4",
          shown.length % 2 === 0 ? "xl:grid-cols-2" : "mx-auto max-w-4xl",
        )}
      >
        {shown.map((t) => (
          <TutorRow key={t.slug} tutor={t} />
        ))}
      </div>
    </section>
  );
}
