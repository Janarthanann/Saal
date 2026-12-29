"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  Cancel01Icon,
  Location01Icon,
  MapsLocation01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { CoverageMap } from "@/components/near/coverage-map";
import { Crumbs } from "@/components/site/crumbs";
import { radii, within } from "@/components/near/radius";
import { reach } from "@/components/reach";
import { listingLink } from "@/components/near/roster";
import { resolveZip, type ZipResult } from "@/components/near/zip-lookup";
import { inPersonTotal, metros, type Metro } from "@/lib/data";
import { cn } from "@/lib/utils";

export function NearLookup({
  metro,
  onPick,
  radius,
  onRadius,
}: {
  metro: Metro;
  onPick: (slug: string) => void;
  radius: number;
  onRadius: (i: number) => void;
}) {
  const [hover, setHover] = useState<string | null>(null);
  const scale = radii[radius].scale;
  const miles = radii[radius].miles;

  return (
    <section className={container}>
      <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Near you" }]} />

      {/* The band. Two blocks that end level rather than two that start level:
          the field is short and the heading is three lines, so aligning their
          tops would hang the field in air halfway up the column. */}
      <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div className="max-w-xl">
          {/* The cap sits on the heading rather than on the block: written on
              the wrapper it took the lede down with it, and 24ch of prose is
              half the measure a paragraph wants. */}
          <h1 className="max-w-[15ch] text-4xl tracking-tighter text-balance sm:text-5xl">
            Twelve cities where a tutor comes to you
          </h1>
          <p className="mt-5 text-base text-muted-foreground">
            Everyone on Saal teaches over a screen.{" "}
            <span className="text-foreground tabular-nums">
              {inPersonTotal.toLocaleString("en-US")}
            </span>{" "}
            of them will also cross town — to your table, to a library, to the
            café on the corner.
          </p>
        </div>

        <ZipField picked={metro} onPick={onPick} />
      </div>

      {/* The panel, at the container's width rather than inside it: the
          negative gutter puts its own padding where the page's was, so the map
          and the rows sit on the axis the heading above them started on. */}
      <div className="mt-12 -mx-6 rounded-lg bg-accent px-6 py-8 sm:-mx-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-12">
          {/* On a phone the map comes first — it is what the section is, and a
              list of twelve cities read before it is a list of nothing. The
              order flips at lg, where the eye takes the left column first and
              the answer belongs on the right. */}
          <div className="order-2 min-w-0 lg:order-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h2 className="text-base font-medium">
                How far will they travel?
              </h2>
              <p className="text-sm text-muted-foreground">
                Counts follow the radius
              </p>
            </div>

            {/* A radiogroup, not a set of toggles: one distance is always
                chosen and clicking the chosen one is meant to do nothing. */}
            <div
              role="radiogroup"
              aria-label="Travel radius"
              className="no-scrollbar mt-4 -my-2 flex gap-2 overflow-x-auto py-2"
            >
              {radii.map((r, i) => (
                <button
                  key={r.miles}
                  type="button"
                  role="radio"
                  aria-checked={radius === i}
                  onClick={() => onRadius(i)}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center rounded-control border px-4 text-sm tabular-nums press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    reach,
                    radius === i
                      ? "border-foreground bg-foreground font-medium text-background"
                      : "border-border bg-card hover:bg-muted",
                  )}
                >
                  {r.miles} mi
                </button>
              ))}
            </div>

            {/* The twelve. Rows rather than tiles, because the thing being
                compared down the column is a number, and twelve cards of one
                figure each is a grid a reader has to hunt across.

                A radiogroup like the pills above it, and for the same reason:
                one city is always picked and clicking the picked one is meant
                to do nothing. `aria-pressed` would have promised a second
                press that unpicks it, and there is no such state. No <ul>
                around it either — a radiogroup's children are its radios, and
                a list item between them is a node the role does not allow. */}
            <div
              role="radiogroup"
              aria-label="City"
              className="mt-6 flex flex-col gap-1"
            >
              {metros.map((m) => {
                const on = m.slug === metro.slug;
                return (
                  <button
                    key={m.slug}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => onPick(m.slug)}
                    onMouseEnter={() => setHover(m.slug)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(m.slug)}
                    onBlur={() => setHover(null)}
                    className={cn(
                      "flex w-full items-baseline gap-3 rounded-sm px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      // Picked rises to the one rung above the page; hovered
                      // steps down to `muted`. Both are legible on this band
                      // and neither is the band itself, which is what
                      // `accent` would have been.
                      on ? "bg-card active:bg-muted" : "hover:bg-muted active:bg-secondary",
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 text-sm",
                        on ? "font-medium" : undefined,
                      )}
                    >
                      {m.name}
                      <span className="text-muted-foreground">, {m.state}</span>
                    </span>
                    <span className="hidden truncate text-sm text-muted-foreground sm:block">
                      {m.topSubjects[0]} · {m.topSubjects[1]}
                    </span>
                    <span className="ml-auto shrink-0 text-sm tabular-nums">
                      {within(m, scale)}
                    </span>
                    <ChevronRightIcon
                      aria-hidden
                      className={cn(
                        "size-4 shrink-0 transition-opacity",
                        on ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Map and readout in one card rather than two objects on the band.
              The land is a rung of the ladder, so what it may be depends on
              what is under it: drawn straight onto this tint it would have had
              to be `card`, a 1.02 whisper against the panel, and the country
              simply did not appear. On a card of its own the land is `accent`
              again — the reading the map was drawn for — and the readout under
              the hairline is the same surface rather than a second slab. */}
          <div className="order-1 min-w-0 lg:order-2">
            <div className="rounded-lg bg-card p-5 sm:p-6">
              {/* The map is a picture on the home page and a control here. Its
                  pins take the pointer; the twelve buttons opposite take the
                  keyboard. `hover ?? metro.slug` is what keeps the picked city
                  lit when the pointer is nowhere near it. */}
              <CoverageMap
                active={hover ?? metro.slug}
                onHover={setHover}
                onPick={onPick}
                scale={scale}
              />

              {/* The readout: the picked row, opened. Every figure in it is the
                  same figure the row carries — this is where the row's number
                  gets a sentence around it and a door out of the page. */}
              <div className="mt-6 border-t border-border pt-6">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest text-primary-ink uppercase">
                  <HugeiconsIcon
                    icon={MapsLocation01Icon}
                    size={14}
                    strokeWidth={2}
                  />
                  In person
                </p>
                {/* City and count at one size on one baseline, either end of
                    the row. A step under the figure made the city read as the
                    caption of its own number — and it was the seventh type
                    size in a file whose budget is six. */}
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-3xl tracking-tighter">
                    {metro.name}, {metro.state}
                  </h3>
                  <span className="text-3xl tracking-tighter tabular-nums">
                    {within(metro, scale)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground tabular-nums">
                  tutors within {miles} miles of {metro.zip}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {metro.topSubjects.map((s) => (
                    <li
                      key={s}
                      className="rounded-control bg-primary/5 px-3 py-1 text-xs font-medium text-primary-ink"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                {/* The link the plan's third flow is built on: it leaves for the
                  listing already narrowed to this city and to lessons that
                  happen at a table. */}
                <div className="mt-7">
                  <ArrowCta
                    href={listingLink(metro).href}
                    label={listingLink(metro).cta}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The one control on this page that is genuinely new, and the one most likely
// to be a lie. What it can prove is in components/near/zip-lookup.ts; what it
// says when it cannot is the whole point of the block below.
function ZipField({
  picked,
  onPick,
}: {
  picked: Metro;
  onPick: (slug: string) => void;
}) {
  const uid = useId();
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<ZipResult>({ kind: "idle" });

  function change(next: string) {
    const digits = next.replace(/\D/g, "").slice(0, 5);
    setZip(digits);
    const found = resolveZip(digits);
    setResult(found);
    if (found.kind === "hit") onPick(found.metro.slug);
  }

  return (
    <div className="w-full lg:w-[24rem] lg:shrink-0">
      <label
        htmlFor={uid}
        className="text-xs font-medium tracking-widest text-muted-foreground uppercase"
      >
        Your ZIP code
      </label>
      {/* The ring is on the pill, not on the input: the input carries
          `outline-none` and is 24px inside a 48px control, so a ring drawn on it
          would mark the text rather than the thing being typed into. Same ring
          every button on the site draws, because it is the same state. */}
      <div className="mt-3 flex h-12 items-center gap-2.5 rounded-control border border-border bg-card pr-2 pl-4 transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
        <HugeiconsIcon
          icon={Location01Icon}
          size={18}
          strokeWidth={1.5}
          className="shrink-0 text-muted-foreground"
        />
        <input
          id={uid}
          value={zip}
          onChange={(e) => change(e.target.value)}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          // Off the picked metro rather than written once and left there. A
          // placeholder is content, and this one has to be a ZIP the site
          // actually covers or the field is teaching the wrong answer.
          placeholder={picked.zip}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground tabular-nums"
        />
        {zip && (
          <button
            type="button"
            aria-label="Clear the ZIP code"
            onClick={() => change("")}
            className="relative grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
          </button>
        )}
      </div>

      {/* One line, four readings, and it is announced rather than merely
          redrawn — the map moving is not something a screen reader can see. */}
      <p role="status" className="mt-3 min-h-10 text-sm text-muted-foreground">
        {result.kind === "hit" ? (
          result.exact ? (
            <>
              That is the middle of{" "}
              <span className="font-medium text-foreground">
                {result.metro.name}
              </span>
              . The map has moved to it.
            </>
          ) : (
            <>
              Nearest city we cover:{" "}
              <span className="font-medium text-foreground">
                {result.metro.name}, {result.metro.state}
              </span>
              .
            </>
          )
        ) : result.kind === "miss" ? (
          <>
            Nothing in {result.band} yet — but every tutor here also{" "}
            <Link
              href="/tutors?mode=online"
              className="font-medium text-primary-ink underline-offset-4 hover:underline"
            >
              teaches online
            </Link>
            .
          </>
        ) : (
          <>Five digits, and the map moves to the nearest city we cover.</>
        )}
      </p>
    </div>
  );
}
