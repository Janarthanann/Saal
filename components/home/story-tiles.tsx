"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { Analytics01Icon, ShieldEnergyIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import { acceptanceRate, applicants, gates, reviews, tutors } from "@/lib/data";
import { cn } from "@/lib/utils";

// The card, the ink on it and the well in its corner, written once. Two of the
// three are pale and one is inverted, and every one of those three things has
// to flip together — a pale card that kept an inverted well is the tell that
// the tile was styled twice.
//
// A hairline and nothing else. `shadow-soft` rested here first and drew the
// edge twice — that token opens with a 1px ring — and a `lift` cast sat on top
// of it on hover, which was the larger fault: none of these three is a link.
// The tile answers to the arrow at its foot and to the slider in the third one,
// and a whole card that lights up under the pointer promises a click it has
// nowhere to send. `lift` stays in the kit for the cards that are links —
// the subject tiles, the tutor cards and the tutor rows.
const card = "flex flex-col rounded-lg border border-border p-6 sm:p-7";

// The review the middle tile quotes, named rather than taken off the top of
// the array — and the name matters, because three of the eight are spoken for
// before this card gets to choose.
//
// `r3` stood here and had to move. `ReviewsMosaic` shows `reviews.slice(0, 3)`
// when no tag is picked, so r1, r2 and r3 are all printed further down this
// same page: the tile was quoting Hannah K. on Mateo Solano above the fold and
// the mosaic was quoting her again below it, word for word. Mateo is also the
// face `VerifiedFilmRows` runs its film on, two sections under this one.
//
// Of the five the mosaic leaves, `r4` and `r8` are hero faces and `r7` is the
// one four-star review in the set — the histogram below is where a rating that
// is not five belongs, not a pull quote above the fold. That leaves r5 and r6,
// and r6 is the one that answers the headline: cutting a draft in half so it sounds more
// like its author is a judgement you get from marking a few hundred of them,
// which is the claim — *out of a classroom, not a sign-up form*. r5's second
// sentence is a measured result and those belong to the results section.
const quoted = reviews.find((r) => r.id === "r6") ?? reviews[0];
const quotedTutor = tutors.find((t) => t.name === quoted.tutor);

// The roster's own average, weighted by how many reviews each tutor carries,
// rather than the 4.8 the trust strip prints as a string. Same figure to one
// decimal — measured, 4.84 — and it is derived so it cannot come apart from
// the roster the way a second copy of a number always eventually does.
const avgRating =
  tutors.reduce((n, t) => n + t.rating * t.reviews, 0) /
  tutors.reduce((n, t) => n + t.reviews, 0);

const lessonCounts = tutors.map((t) => t.lessons).sort((a, b) => a - b);
const leastTaught = lessonCounts[0];
const mostTaught = lessonCounts[lessonCounts.length - 1];
const medianTaught = lessonCounts[Math.floor(lessonCounts.length / 2)];

/** The tinted disc each pale card carries above its title.
 *
 *  Decorative, and a `<span>` rather than a button on purpose. The reference
 *  draws it as a control and gives it nothing to do; a control that does
 *  nothing is the one defect the house rules name outright, so what is kept is
 *  the shape and what is dropped is the pretence. The card's real door is the
 *  arrow at its foot. */
function Well({ icon }: { icon: typeof ShieldEnergyIcon }) {
  return (
    <span
      aria-hidden
      // The tint is the brand's, not the grey ramp's. `bg-secondary` put a
      // neutral disc around a brand glyph, which read as a hole in the card
      // rather than as the mark's own ground; this is the same hue the glyph is
      // drawn in, so the pair reads as one object.
      //
      // At `/8`: a step under `--chip-alpha`, the 10% every other brand tint on
      // this site composites at. A chip is a thing you read and this is a
      // ground behind a glyph, so it sits just below the register that carries
      // words. `/5` was where it started and, once the hairline came off, five
      // was not enough to draw a disc at all.
      //
      // No hairline round it. The fill is the whole of the shape — a border on
      // top of it drew the disc twice, once in the hue and once in the grey
      // ramp, and it is the ring rather than the tint that the eye then read as
      // the edge of the mark.
      className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/8 text-primary-ink"
    >
      <HugeiconsIcon icon={icon} size={20} strokeWidth={1.75} />
    </span>
  );
}

// The well leads, the title follows under it. It sat out to the right of the
// pair for a while, which put the one coloured mark on the tile at the end of
// the reading rather than at the start of it — and left the title and its line
// in a column narrowed by 44px of glyph they had nothing to do with.
function CardHead({
  title,
  line,
  icon,
}: {
  title: string;
  line: string;
  icon: typeof ShieldEnergyIcon;
}) {
  return (
    <div>
      <Well icon={icon} />
      <h3 className="mt-5 text-xl tracking-tight">{title}</h3>
      {/* No measure on it. Both lines are short enough to set on one at the
          narrowest the three-column grid ever gets — 39 characters, at lg on a
          1024 screen — and a cap wider than every string it holds can only ever
          cause the wrap it was put there to prevent. */}
      <p className="mt-1.5 text-sm text-muted-foreground">{line}</p>
    </div>
  );
}

/** Card one: who gets in.
 *
 *  The reference's meter is five pills, three filled and two pale, over a row
 *  of tick labels. This is five pills — one per check — each filled to the
 *  share of a hundred applicants still standing after it, so the row descends
 *  81, 61, 54, 23, 11 and the shape of the drawing *is* the funnel. A data
 *  fill, so the whisper band does not govern it: a bar held to 1.19 against
 *  its ground is a bar nobody can read. */
function GateCard() {
  return (
    <article className={cn(card, "bg-card")}>
      <CardHead
        title="Who gets in"
        line="Five checks, none of them optional."
        icon={ShieldEnergyIcon}
      />

      <figure className="mt-10">
        <p className="flex items-baseline gap-1 tracking-tighter tabular-nums">
          <span className="text-5xl sm:text-6xl">{acceptanceRate}</span>
          <span className="text-3xl text-muted-foreground sm:text-4xl">
            of {applicants}
          </span>
        </p>

        <div className="mt-6 flex gap-1.5" aria-hidden>
          {gates.map((g) => (
            <span
              key={g.id}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-primary/12"
            >
              <span
                className="block h-full rounded-full bg-primary"
                style={{ width: `${g.remaining}%` }}
              />
            </span>
          ))}
        </div>

        {/* The tick row. Each figure sits under the pill it belongs to and is
            the survivors of that check, which is what makes the five pills a
            scale rather than five bars that happen to be adjacent.

            `aria-hidden` with the pills, and it went up when the caption came
            off: read out, the row is five orphan numbers ending on the same 11
            the figure above already announced. What a screen reader gets is
            the title, *Five checks, none of them optional*, and *11 of 100* —
            the whole of the card's claim, without the drawing spelled out. */}
        <div
          aria-hidden
          className="mt-2 flex gap-1.5 text-xs tabular-nums text-muted-foreground"
        >
          {gates.map((g) => (
            <span key={g.id} className="flex-1 text-center">
              {g.remaining}
            </span>
          ))}
        </div>

        {/* No caption. It read *Of a hundred who apply, gate by gate.* and
            said both of its halves twice: `of a hundred` is the 60px figure
            directly above it, and `gate by gate` is the tick row directly
            above that — under a card already headed *Who gets in* and lined
            *Five checks, none of them optional*. Four muted lines stacked in
            one card, and the fourth was the one carrying nothing. */}
      </figure>

      <div className="mt-auto flex items-end justify-between gap-4 pt-10">
        {/* The reference's two stat pairs, and the labels are short because
            the column they sit in is 279px on a phone once the container, the
            card padding and the arrow beside them are taken out. "Background
            re-run" fitted the desktop card and broke across its own hyphen on
            every phone. */}
        {/* Wraps rather than squeezing. Under 375 the two pairs, the gap
            and the 44px disc want about 262 of a 224px row, and what gave
            was the labels — *Before day one* breaking across two lines
            inside a card whose whole foot is one line of type. The second
            pair drops under the first instead, and `gap-y-3` rather than the
            32 the columns take, because a row gap that size reads as two
            blocks rather than as one pair that ran out of room. */}
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <p>
            <span className="block text-base font-medium tabular-nums">
              {gates.length} checks
            </span>
            <span className="block text-sm text-muted-foreground">
              Before day one
            </span>
          </p>
          <p>
            <span className="block text-base font-medium">12 months</span>
            <span className="block text-sm text-muted-foreground">
              Re-checked
            </span>
          </p>
        </div>

        {/* The reference's filled circle at the card's foot, and the one thing
            on this tile that is genuinely a control.

            The disc stays at 44 and the glyph comes down to 16, which is the
            size the style names for an arrow and the size `ArrowCta` sets on
            the one standing in this section's own header. At 20 it filled the
            disc corner to corner and read heavier than the button above it,
            which is a different control doing a more important job. */}
        <Link
          href="/trust-and-safety"
          aria-label="How each check is run"
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground",
            "press outline-none hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50",
          )}
        >
          <ArrowUpRightIcon className="size-4" />
        </Link>
      </div>
    </article>
  );
}

/** Card two: the inverted tile.
 *
 *  Everything on it is drawn at full `--primary-foreground` and the hierarchy
 *  is carried by size, weight and tracking rather than by alpha. Measured,
 *  white on this hue is 6.0 and white at 80% composites to 4.46 — under the
 *  floor — so the usual trick of greying a caption back is the one thing this
 *  card cannot do. */
function VoiceCard() {
  return (
    <article
      className={cn(
        card,
        // Its own fill for an edge, so the three tiles keep one set of box
        // metrics and this one keeps no visible ring. `--border` is a 94%
        // grey: drawn round a saturated card it reads as a halo somebody
        // left on rather than as the frame the two pale tiles need.
        "border-primary-ink bg-primary text-primary-foreground sm:py-10",
      )}
    >
      <h3 className="text-center text-xl tracking-tight">In their words</h3>

      <div className="my-auto flex flex-col items-center py-10 text-center">
        <p className="text-5xl tracking-tighter tabular-nums sm:text-6xl">
          {avgRating.toFixed(1)}
        </p>
        <blockquote className="mt-6 max-w-[30ch] text-base text-balance">
          &ldquo;{quoted.body}&rdquo;
        </blockquote>
      </div>

      <div className="flex flex-col items-center gap-3">
        {/* The reference's overlapping pair, and here it is the two people the
            quote is actually between — the parent who wrote it and the tutor
            it is about. A nameless pair of faces on a testimonial is the shape
            without the claim, so the line under them says which is which. */}
        <div className="flex -space-x-3">
          <Face
            hash={quoted.face}
            alt=""
            size={44}
            className="size-11 ring-2 ring-primary-ink"
          />
          {quotedTutor && (
            <Face
              hash={quotedTutor.face}
              alt=""
              size={44}
              className="size-11 ring-2 ring-primary-ink"
            />
          )}
        </div>
        {/* `text-center` as well as the column's `items-center`: the flex
            rule centres the box and the box is only as wide as the line, so
            one line looked centred and the two this wraps to under 375 set
            themselves flush left inside it. */}
        <p className="text-center text-sm">
          {quoted.author} on {quoted.tutor}, {quoted.subject}
        </p>
      </div>
    </article>
  );
}

/** Card three: how deep the roster is, on a ruler you can drag.
 *
 *  The reference draws a ruler with a value pill on a needle and an oversized
 *  figure under it. This is that, wired: the pill is a floor on lessons taught
 *  and the figure is the share of the roster standing above it, so the number
 *  moves while the marker moves. A ruler that only looked like a control would
 *  be the one thing this section's own tile cannot afford to be.
 *
 *  Composed on the Base UI primitive rather than on the house `Slider`. That
 *  component is a track, a fill and a round thumb — the right three parts for
 *  the rate picker on /pricing and the wrong three here, where the drawing is
 *  a tick strip with a needle through it. What is kept is the primitive's
 *  hidden range input, which is where the keyboard and the screen reader come
 *  from. */
function DepthCard() {
  const [floor, setFloor] = useState(medianTaught);

  const share = useMemo(() => {
    const above = lessonCounts.filter((n) => n >= floor).length;
    return Math.round((above / lessonCounts.length) * 100);
  }, [floor]);

  return (
    <article className={cn(card, "bg-card")}>
      <CardHead
        title="How much they’ve taught"
        line="Drag the marker to set a floor."
        icon={Analytics01Icon}
      />

      {/* 64px rather than 40. The value pill is lifted out of the flow on
          `bottom-full`, so it hangs 28px up into whatever gap is set here —
          `mt-10` left twelve visible pixels between the card's line and the
          top of the pill, which read as the ruler being shoved into the head. */}
      <div className="mt-16">
        <SliderPrimitive.Root
          value={floor}
          onValueChange={(v) => setFloor(Array.isArray(v) ? v[0] : v)}
          min={leastTaught}
          max={mostTaught}
          step={10}
          className="w-full"
        >
          {/* Track first and Thumb after it as a sibling, which is the order
              the house `Slider` uses and is not a style choice: Base UI
              measures the thumb's travel against the Control and places it
              with its own inline `left`. Nested inside the Track instead — the
              first build here — it takes the Track's own box for its bounds and
              parks at the right-hand end whatever the value is. */}
          <SliderPrimitive.Control className="relative flex w-full touch-none items-end select-none">
            {/* The ruler. Every fifth tick is full height and the rest are two
                thirds, which is how a ruler says where its intervals are
                without printing a number at every one of them. */}
            <SliderPrimitive.Track className="relative flex h-12 grow items-end justify-between">
              {Array.from({ length: 41 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden
                  className={cn(
                    "w-px rounded-full",
                    i % 5 === 0
                      ? "h-12 bg-primary/35"
                      : "h-8 bg-primary/[0.18]",
                  )}
                />
              ))}
            </SliderPrimitive.Track>

            {/* The thumb is exactly as tall as the Track and nothing else, and
                that is the whole of what keeps the needle inside the ruler.
                Base UI takes the Thumb out of the flow — `position: absolute`,
                placed by its own inline `left` and centred on the Control — so
                the Control's `items-end` never reaches it. While the pill sat
                in the box, the thumb stood 76px against a 48px control and
                centring pushed it 14px low: the needle started below the tick
                tops and ran 14px past their feet, through the row that prints
                the two ends of the scale.

                So the pill is lifted out on `bottom-full` and contributes no
                height. Two boxes of the same height centre on each other
                whatever either of them holds, which is what makes this hold
                when the pill's type changes size. */}
            <SliderPrimitive.Thumb
              aria-label="Lessons taught, at least"
              className="group relative flex h-12 cursor-grab flex-col items-center outline-none active:cursor-grabbing"
            >
              <span className="absolute bottom-full mb-1 rounded-md bg-primary px-2 py-1 text-xs font-medium tabular-nums text-primary-foreground shadow-soft transition-shadow group-focus-visible:ring-3 group-focus-visible:ring-ring/50 motion-reduce:transition-none">
                {floor.toLocaleString("en-US")}
              </span>
              {/* The needle. Foreground rather than brand: it is the one thing
                  on this card that has to be read against a strip of
                  brand-tinted ticks, and a brand needle in a brand ruler is a
                  needle you have to hunt for. */}
              <span
                aria-hidden
                className="h-full w-0.5 rounded-full bg-foreground"
              />
            </SliderPrimitive.Thumb>
          </SliderPrimitive.Control>
        </SliderPrimitive.Root>

        <div className="mt-2 flex justify-between text-xs tabular-nums text-muted-foreground">
          <span>{leastTaught.toLocaleString("en-US")}</span>
          <span>{mostTaught.toLocaleString("en-US")} lessons</span>
        </div>
      </div>

      {/* The unit sits under the figure rather than beside it, and that is what
          unlocks the row. Held on the baseline it took a 7ch column of its own
          next to a 60px numeral, which left the sentence beside them about
          twenty characters to work in — five lines of two or three words, run
          hard against the figure. Stacked, the pair is as wide as `100%` is and
          the sentence gets the rest of the card. */}
      <div className="mt-auto flex flex-col items-start gap-5 pt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <p className="shrink-0 tracking-tighter tabular-nums">
          <span className="block text-5xl sm:text-6xl">{share}%</span>
          <span className="mt-1 block text-sm tracking-normal text-muted-foreground">
            of the roster
          </span>
        </p>
        <p className="text-sm text-pretty text-muted-foreground">
          Nobody starts at zero. The lightest file here is{" "}
          {/* The figure and its unit are one word as far as the line breaker
              is concerned. At lg this column is under 200px, and without it
              the wrap fell between them — *file here is 290* closing a line
              and *lessons.* opening the next, which is a quantity read as two
              things. */}
          <span className="font-medium whitespace-nowrap text-foreground tabular-nums">
            {leastTaught.toLocaleString("en-US")} lessons
          </span>
          .
        </p>
      </div>
    </article>
  );
}

export function StoryTiles() {
  return (
    <section className={container}>
      {/* The reference's header: the statement left, one call to action held
          out right on its own.

          Both halves are the site's, not this section's. The heading stops at
          `sm:text-4xl` because that is the size every other section on the page
          sets its `h2` at, and a section that goes a step past it reads as the
          page changing its mind rather than as this one being important. The
          pill is `ArrowCta`, which twenty-two places on this site already draw
          — it was a hand-rolled `bg-foreground` pill here, on the argument that
          a brand pill would rhyme with the brand tile below it. That argument
          bought one section its own button, which is the more expensive of the
          two problems. */}
      {/* The pill sits on the heading's last line rather than on its first.
          Held to the top it hung off the eyebrow, which put the two things in
          the row at different heights for no reason a reader could name; the
          baseline they share is the bottom of the block. `self-start` is still
          there for the phone, where the row is a column and the default stretch
          would run the pill the full width of the page. */}
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
        <div>
          <Eyebrow index={1}>Who teaches here</Eyebrow>
          <h2 className="mt-3 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Every tutor here came out of a classroom, not a sign-up form.
          </h2>
        </div>

        <ArrowCta
          href="/about"
          label="The people behind Saal"
          className="shrink-0 self-start sm:self-end"
        />
      </div>

      {/* Three equal columns, and the middle one is focal by colour rather
          than by size — which is the reference's whole idea, and the reason it
          can hold three cards without one of them having to be wider. No hover
          on any of the three: see the note on `card` for why a tile that is not
          a link does not get one. */}
      <div className="mt-12 grid gap-4 sm:mt-14 lg:grid-cols-3">
        <GateCard />
        <VoiceCard />
        <DepthCard />
      </div>
    </section>
  );
}
