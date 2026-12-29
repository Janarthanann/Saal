"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  Location01Icon,
  ShieldEnergyIcon,
  Time04Icon,
  VideoReplayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { TutorSearch } from "@/components/search/tutor-search";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Ring } from "@/components/site/drawn";
import { Face, FaceFill } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import { checks, freeMinutes, modeLabel, rosterSize, tutors } from "@/lib/data";
import { cn } from "@/lib/utils";

// One radius for the pair and for the photograph inside it, declared once. The
// two halves are drawn at the same radius and the same hairline, so they read as
// one object split down the middle rather than as a card beside a picture.
const radius = "rounded-[28px]";
// One pixel in, for anything laid flush inside a bordered card. A border is
// drawn between the outer curve and an inner one a border-width smaller, so a
// child at the card's own 28 has a corner centred 1px further in *and* 1px
// rounder than the arc it is trying to sit against: along the 45° diagonal its
// edge falls 28(√2−1) − 27(√2−1) ≈ 0.41px short of the border, which
// antialiases into a pale nick at the corner. At 27 the two arcs share a
// centre and a radius and there is nothing between them.
const insetRadius = "rounded-[27px]";
const card = cn(radius, "border border-border");

// The six the hero shows, named rather than sliced off the top of the roster.
// Two things decide the number: a bar per tutor across a 495px card, which at
// twenty-four is a barcode, and the fact that these are the six photographs
// chosen for the front door. The order is the order they appear in.
//
// `find` rather than an index, so a slug that stops existing drops a face out
// of the hero instead of shifting five of them by one.
const featuredSlugs = [
  "nora-haddad",
  "nathan-zhou",
  "iris-delgado",
  "meredith-yun",
  "wendy-novak",
  "mateo-solano",
];
const featured = featuredSlugs
  .map((slug) => tutors.find((t) => t.slug === slug))
  .filter((t) => t !== undefined);

// The two chevrons, one class. They are not on the page until the pointer is
// over the photograph — which is why the hit area is 44px around a 32px glyph
// rather than a drawn button: a control that fades in over someone's face
// should be the mark and nothing else. `pointer-coarse` puts them back for
// good on a touch screen, where there is no hover to reveal them with, and
// `focus-visible` does the same for a keyboard.
const arrow = cn(
  "absolute top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center",
  "text-white opacity-0 press outline-none",
  "group-hover/story:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100",
  "focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 focus-visible:outline-solid",
);
// A white stroke on a photograph is legible or not depending on the crop, and
// the crop changes six times. A cast under the glyph is what makes that not a
// gamble — the same job the wash at the head of the frame does for the bars,
// done without darkening a band of the picture.
const chevron = "size-8 drop-shadow-[0_1px_4px_rgb(0_0_0/0.55)]";

// The portrait half is the photograph run to the card's own edges. Two other
// readings stood beside it on the switch and lost: the photograph clipped to
// an arch in front of a sage disc — the marketplace's own person-on-a-circle
// trope, done without a cut-out because every face here is a hotlinked Lummi
// frame — and three pastel clouds out of focus behind the pair. Neither is
// kept; the page is the one below.
export function HeroCard() {
  // Three pieces of state for one carousel, and each is doing a job the other
  // two cannot. `i` is who is showing. `prev` is who was showing a moment ago
  // and is still painted, opaque, underneath — that layer is what a crossfade
  // dissolves *into*, and it is also the reason a jump to a photograph the
  // browser has not fetched yet shows the last one rather than a white hole.
  // `ready` is which photographs are in the DOM at all: mounting the six of
  // them at once is six full-width hero images on first paint, so the set
  // starts at the one showing plus the one after it and grows by one each
  // time the pager moves, six seconds ahead of when it is needed.
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(0);
  const [ready, setReady] = useState<number[]>([0, 1]);
  const t = featured[i];

  const show = (n: number) => {
    setPrev(i);
    setI(n);
    setReady((r) => [...new Set([...r, n, (n + 1) % featured.length])]);
  };

  // The three overlays on the photograph.
  const verified = (
    // The verified mark as a thing floating on the portrait — the card the
    // product would show, with the five checks as five filled bars — rather
    // than a stamp pressed on the seam. Bottom right, opposite the offer and
    // clear of the face at every one of the six crops. Square to the card: a
    // couple of degrees of tilt read as a sticker, and this is the one claim
    // on the page the whole business rests on.
    <div className="absolute right-5 bottom-5 z-20 flex items-center gap-3 rounded-lg bg-card p-3 pr-4 shadow-soft-lg sm:right-7 sm:bottom-7">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage text-sage-ink">
        <HugeiconsIcon icon={ShieldEnergyIcon} size={20} strokeWidth={1.75} />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium">Verified</span>
        <span className="mt-0.5 block text-xs whitespace-nowrap text-muted-foreground">
          All five checks cleared
        </span>
        <span aria-hidden className="mt-2 flex gap-1">
          {checks.map((c) => (
            <span key={c.id} className="h-1 w-4 rounded-full bg-primary" />
          ))}
        </span>
      </span>
    </div>
  );
  const offer = (
    // Drawn in the hand the three marks on the photograph in "How it works"
    // are: a `rounded-lg` card on `bg-card`, the same 10/14 padding, a size-7
    // round well holding a 15px glyph, a `text-xs` label. Two sections put
    // something on top of a photograph and there is no reason for a reader to
    // meet two different objects doing it.
    //
    // Two things differ from that section's marks, and both on purpose. The
    // tint: those wells are brand, this one is butter, because the line it
    // carries is the price — and the white surface under it is what makes
    // either legible, since pale ink laid straight on a photograph leaves it
    // to luck whether the crop behind happens to be dark. And the vertical
    // padding is a step tighter, 8 rather than 10, which takes the height
    // from 48 to 44: those marks sit on a photograph that is the section's
    // whole right half, this one on a card competing with a headline beside
    // it, and at 48 it was the loudest thing in the hero.
    <span className="inline-flex items-center gap-2.5 rounded-lg bg-card py-2 pr-3.5 pl-2.5 shadow-soft-lg">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-butter text-butter-ink">
        <HugeiconsIcon icon={Time04Icon} size={15} strokeWidth={1.5} />
      </span>
      <span className="text-xs font-medium whitespace-nowrap">
        First {freeMinutes} minutes free
      </span>
    </span>
  );
  const bars = (
    // One bar per tutor, run the width of the photograph at its head, and the
    // bar under whoever is showing fills across as their six seconds run out.
    // Reaching the end is what advances the carousel — there is no timer
    // beside this, so the fill and the photograph cannot drift apart.
    //
    // Bars behind the fill stay lit and bars ahead of it stay dim, which is
    // the whole of what replaced the "1 of 24": position, and how long is
    // left, without a word.
    //
    // Read-only, and `aria-hidden` says so. They were six buttons for a while
    // and it was six targets, six labels and six tab stops to say a thing the
    // two chevrons already do — and a 3px control is a target nobody is glad
    // to be offered. What moves the carousel is the chevrons; this is the
    // clock.
    <div aria-hidden className="flex w-full gap-1.5">
      {featured.map((x, n) => (
        <span key={x.slug} className="h-[3px] flex-1 rounded-full bg-white/35">
          <span
            onAnimationEnd={
              n === i ? () => show((i + 1) % featured.length) : undefined
            }
            className={cn(
              "block h-full rounded-full bg-white",
              n < i && "w-full",
              n > i && "w-0",
              // One thing holds the fill: a keyboard sitting on one of the
              // chevrons. It is `has-[:focus-visible]` rather than
              // `focus-within` because a mouse click leaves focus on the
              // chevron it hit, and under focus-within that is a carousel
              // that stops the first time anyone presses next and never
              // starts again. A pointer merely resting on the photograph used
              // to hold it too and no longer does — a hover that stops the
              // page is a hover the reader did not ask for.
              //
              // Under a reduced-motion preference the fill does not run, so
              // nothing ever fires animationend and the carousel simply stops
              // being a carousel: six bars, one lit, and the chevrons move it.
              // That is the honest reading of the preference — the setting is
              // asking for the movement to stop, not to go by faster.
              n === i &&
                "w-0 animate-dwell group-has-[:focus-visible]/story:paused motion-reduce:w-full motion-reduce:animate-none",
            )}
          />
        </span>
      ))}
    </div>
  );
  const chevrons = (
    // Left and right, on the frame's own edges, at the height of the face
    // rather than under it — clear of the bars above and of the verified card
    // in the corner at every one of the six crops.
    <>
      <button
        type="button"
        aria-label="Previous tutor"
        onClick={() => show((i - 1 + featured.length) % featured.length)}
        className={cn(arrow, "left-2 sm:left-4")}
      >
        <ChevronLeftIcon className={chevron} />
      </button>
      <button
        type="button"
        aria-label="Next tutor"
        onClick={() => show((i + 1) % featured.length)}
        className={cn(arrow, "right-2 sm:right-4")}
      >
        <ChevronRightIcon className={chevron} />
      </button>
    </>
  );

  // The foot of the portrait card: where this tutor is, how fast they answer,
  // what they charge. Settled off the switch against three other readings —
  // the two facts on a middot as it started, the same two behind glyphs, and
  // the same two as chips with the next open slot added. This one won because
  // it carries three numbers where those carried two, and because it is the
  // only one that gives each figure a label saying what the figure is.
  //
  // The plural was wrong in all four and is fixed here: `answers in
  // {replyHours} hrs` printed *1 hrs* on Nora Haddad, who is the first face
  // the carousel shows, so it was on the front door at first paint.
  const where = t.mode === "online" ? VideoReplayIcon : Location01Icon;
  const reply = `${t.replyHours} ${t.replyHours === 1 ? "hr" : "hrs"}`;

  const foot = (
    // Three cells under the city line, ruled rather than boxed: one shared grid
    // draws every line once and no cell carries a fill, which is the argument
    // the logo wall is built on — three edges around three facts is more chrome
    // than the facts are worth. The city line keeps the mode in full, since the
    // row below is doing the work the middot used to.
    //
    // The rate is the third cell, and it is why nothing sits beside the city: a
    // card printing the same figure twice is a card arguing with itself. It
    // costs the price a step of size — text-sm in the grid rather than the
    // text-base it had out on the line — and buys back a label saying what the
    // figure is, which a bare `₹58/hr` never had.
    //
    // It costs the photograph too. This foot is about fifty pixels taller than
    // the line it replaced, and the portrait pays for them: it takes whatever
    // height the copy column leaves it.
    <div className="mt-5 border-t border-border pt-4">
      <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <HugeiconsIcon
          icon={where}
          size={14}
          strokeWidth={1.75}
          className="shrink-0"
        />
        {t.city} · {modeLabel[t.mode]}
      </span>
      {/* Not three equal columns. The slot is the long value — `Thursday,
          7:00 PM` against `1 hr` and `₹46/hr` — and at even thirds it broke
          after `6:00` below about 1100px, orphaning a `PM` and growing the
          whole row a line. The slack goes to the column that needs it and the
          outer two hug their content, which also puts the price hard against
          the card's right edge, where it was before it moved down here. */}
      {/* Three columns from sm up, three stacked rows below it. The card is
          the whole screen on a phone and the grid has about 224px of it at
          320: the three labels alone want 222, so every one of them broke to
          two lines and one to three. Rotating the block is the honest answer —
          the same ruled cells, read down instead of across. */}
      <dl className="mt-4 grid divide-y divide-border sm:grid-cols-[auto_1fr_auto] sm:divide-x sm:divide-y-0">
        <Cell label="Typical reply">{reply}</Cell>
        <Cell label="Next open slot">{t.nextSlot}</Cell>
        <Cell label="Lesson rate">
          <Money amount={t.rate} per="hr" />
        </Cell>
      </dl>
    </div>
  );

  return (
    <section className={container}>
      <div className="mt-6 grid gap-9 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]">
        {/* The copy half, on a card of its own. 40px of padding rather than the
            page's own gutter: inside a drawn edge the column needs air on all
            four sides, and the search panel below already carries a border, so
            anything less would leave two hairlines nearly touching. */}
        <div className={cn(card, "p-6 sm:p-9")}>
          <div className="flex items-center gap-4">
            <span aria-hidden className="flex shrink-0 -space-x-3">
              {tutors.slice(0, 3).map((x) => (
                <Face
                  key={x.slug}
                  hash={x.face}
                  alt=""
                  size={40}
                  className="size-10 ring-2 ring-background"
                />
              ))}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5">
                <Stars value={4.8} size="size-4" />
                <span className="text-sm font-medium tabular-nums">4.8</span>
              </span>
              <span className="mt-0.5 block text-xs text-balance text-muted-foreground tabular-nums">
                21,504 reviews, each from a paying student
              </span>
            </span>
          </div>

          {/* The highlighter goes over the phrase the whole page is an argument
              for. One mark in the hero and it is this one; the verified card
              on the portrait is the other half of the same promise, and the
              pager is a control rather than a mark. */}
          <h1 className="mt-7 max-w-[15ch] text-4xl tracking-tighter text-balance sm:text-5xl">
            Meet a tutor for <Ring>thirty minutes</Ring> before you pay
            anything.
          </h1>
          <p className="mt-5 max-w-[46ch] text-base text-muted-foreground">
            {rosterSize.toLocaleString("en-US")} tutors, each one cleared five
            checks before their profile went live. Online or at your own table,
            in 340 US cities.
          </p>
          {/* Ten pixels back out of the card's own `p-6`, on the phone
              only. The form is four stacked cells inside a bordered panel
              inside a bordered card, and at 320 the two frames plus 24 of
              padding left the cells about 220 to work in; the copy above it
              wants that padding and the form does not. It comes off at `sm`,
              where the card steps to `p-9` and there is width to spare. */}
          <div className="mt-8 -mx-2.5 sm:mx-0">
            <TutorSearch icons className="rounded-[20px]" />
          </div>
        </div>

        {/* The photograph half, one block rather than two on a tint: the
            portrait runs to the card's own edges and the tutor's line sits
            straight under it, so the picture and what it is a picture of are
            read as one thing. */}
        <div className={cn(card, "flex flex-col overflow-hidden bg-card")}>
          {/* No fixed ratio above lg — the photograph takes whatever height
              the copy column asks for, which is what makes the two halves
              square up at the foot. The 4/3 stays on the stack, where there is
              no neighbour to match and an unbounded photograph would run off. */}
          <div
            className={cn(
              insetRadius,
              // Rounded on all four corners rather than only where the card
              // clips it. The bottom pair curves away from the straight edge
              // below, which reads as a plate set into the card rather than
              // as a lid the card happens to end.
              "group/story relative aspect-square w-full overflow-hidden lg:aspect-auto lg:flex-1",
            )}
          >
            {/* The six photographs are one stack, not one <img> swapping its
                src: a src swap is a blink, and there is no crossfading a frame
                the browser has thrown away. The one showing sits on top and
                fades up; the one before it stays lit underneath until the fade
                is over, so the dissolve has something to dissolve into. Only
                the visible frame carries a name — the rest are decorative
                until they are the one being looked at. */}
            {ready.map((n) => (
              <FaceFill
                key={featured[n].slug}
                hash={featured[n].face}
                alt={n === i ? featured[n].name : ""}
                // Nothing crops this photograph but the box. The URL asks
                // the CDN to resize and nothing else — no facearea, no
                // gravity, no aim — so what arrives is the frame as it was
                // shot and `object-cover` fills the box with it.
                //
                // Which is exactly why the two numbers below are not the
                // box's. Cover scales to the *longer* need, and the roster's
                // frames are not all square: the widest is 4:3, and covering
                // a 495x700 slot with it renders 929 CSS px wide — 1858 on a
                // retina screen. Asking for 31rem and a 1150px source was
                // handing the browser a 1080px variant to paint at 1858 and
                // calling the result the photograph.
                sizes="(min-width: 1024px) 58rem, 135vw"
                w={1920}
                priority={n === 0}
                className={cn(
                  "opacity-0 transition-opacity duration-arrive ease-arrive motion-reduce:transition-none",
                  (n === i || n === prev) && "opacity-100",
                  // The stack is not in the order it is painted: `ready` grows
                  // by arrival, so on the wrap from the last tutor back to the
                  // first the incoming frame is the *earliest* node in the
                  // stack and would dissolve in underneath the one it is
                  // replacing. One z-index on whoever is showing settles it,
                  // and the overlays sit a rung above the pair.
                  n === i && "z-10",
                )}
              />
            ))}
            {/* White bars on a photograph are legible or not depending on the
                crop, and the crop changes six times. The wash is what makes
                that not a gamble; it stops short of the offer, which carries
                its own surface and does not need it. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-linear-to-b from-black/40 to-transparent"
            />
            <div className="absolute inset-x-0 top-0 z-20 flex flex-col items-start gap-4 p-5 sm:p-7">
              {bars}
              {offer}
            </div>
            {chevrons}
            {verified}
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xl tracking-tight">{t.name}</p>
              <VerifiedBadge />
            </div>
            {/* No measure cap here. The card is narrow enough to set a
                comfortable line on its own, and a 34ch cap only bound the
                one headline in the eight that runs long — which wrapped it
                to two lines and moved the photograph each time the pager
                stepped past that tutor. */}
            <p className="mt-2 text-sm text-muted-foreground">{t.headline}</p>
            {foot}
          </div>
        </div>
      </div>
    </section>
  );
}

/** One cell of the portrait card's ruled foot: a figure with a label under it.
 *
 *  Reversed rather than written the other way up — the figure is what the cell
 *  is for and reads first, and `dt` still comes before its own `dd` in the DOM.
 *  Reversed also bottom-aligns the three, so a value that wraps grows upward
 *  and the row of labels stays a row. */
function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col-reverse py-3 first:pt-0 last:pb-0 sm:px-4 sm:py-0 sm:first:pl-0 sm:last:pr-0">
      <dt className="mt-0.5 text-xs text-muted-foreground">{label}</dt>
      {/* Balanced, for the widths where the slot has to wrap: on a phone the
          card is the screen and the middle column runs out of room, and the
          difference between `Today, 6:00 / PM` and `Today, / 6:00 PM` is a
          stranded unit. */}
      <dd className="text-sm font-medium text-balance tabular-nums">
        {children}
      </dd>
    </div>
  );
}
