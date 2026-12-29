"use client";

import Link from "next/link";
import {
  FavouriteIcon,
  Location01Icon,
  TimeHalfPassIcon,
  VideoReplayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Money } from "@/components/site/currency";
import { FaceFill } from "@/components/site/face";
import { lift } from "@/components/site/lift";
import { Stars } from "@/components/site/stars";
import {
  subjectGlyph,
  type SubjectSlug,
} from "@/components/subjects/subject-glyph";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import { reach } from "@/components/reach";
import { useShortlist } from "@/lib/use-shortlist";
import { freeMinutes, modeLabel, subjectBySlug, type Tutor } from "@/lib/data";
import { facultyTone, tone } from "@/components/site/tone";
import { cn } from "@/lib/utils";

// The atom of the marketplace, drawn as a photo lid over a text block. One card
// stands for one tutor, so the whole box is one link: the name carries an
// ::after overlay across the card, and the controls that come later in the DOM
// stay `relative` to keep their own clicks.
export function TutorCard({
  tutor,
  /** Resting on the page draws a hairline; raised off a band casts instead. */
  surface = "resting",
  /** Present only where a compare tray exists to receive it. */
  compare,
  onCompare,
  className,
}: {
  tutor: Tutor;
  surface?: "resting" | "raised";
  compare?: boolean;
  onCompare?: (slug: string) => void;
  className?: string;
}) {
  const { has, toggle } = useShortlist();
  const saved = has(tutor.slug);

  const lead = subjectBySlug(tutor.subjects[0]);

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg bg-card has-[h3_a:active]:bg-accent",
        surface === "raised" ? "shadow-soft" : "border border-border",
        lift,
        // The hairline hands the edge over to the cast: on hover it takes the
        // colour of the card, so the card is drawn once — outlined at rest,
        // lifted on hover, never both. Same move as the subject tiles on the
        // home page, and the transition sits *after* `lift` so tailwind-merge
        // keeps this pair and drops its shadow-only one.
        surface === "resting" &&
          "transition-[box-shadow,border-color] hover:border-card",
        className,
      )}
    >
      {/* The lid is rounded on all four corners, not just the two the parent's
          `overflow-hidden` was already clipping. The foot of the photograph
          used to run square into the text block; rounded, it reads as a plate
          the card is holding rather than as the card's own top edge, and the
          card ground closing over the two bottom corners is what makes the
          text below look set on the card rather than under a band.

          One pixel under the card's own radius, and that is arithmetic rather
          than taste. The card is 24 with a 1px border, so what actually holds
          this photograph is the padding box, whose corners are 23. A 24 arc
          inside a 23 one crosses it: along the 45° diagonal the lid's edge
          falls 24(√2−1) − 23(√2−1) ≈ 0.41px short of the border and the card
          ground shows through as a pale nick at the top two corners. At 23 the
          two arcs share a centre and a radius and there is nothing between
          them. Written off `--radius` so it keeps its distance if a buyer
          moves the seed. */}
      {/* 4:3, settled off the switch against 1:1, 8:7 and the 10:7 this
          started as. The roster is the reason there was anything to settle:
          most frames are square and the rest run 2:3 to 4:3, and cover scales
          a square source to this box's *width*, so every point the box gets
          wider than tall comes off the top and bottom of the photograph. At
          10:7 that was 30% of a square frame and 45% of a portrait one — the
          head cropped and the room gone, which is what reads as zoomed. At
          1:1 nothing is cut, and the card stood 541px tall. 4:3 gives back
          91px of that for 25% of a square frame, and the shoulders and some
          of the room survive it.

          `w` is 800 rather than the component's 640 default: the lid is 90vw
          at mobile, which is 351 CSS px and 702 on a retina screen, and 640
          was being stretched over it. */}
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-[calc(var(--radius)-1px)] bg-accent">
        <FaceFill
          hash={tutor.face}
          alt={`${tutor.name}, tutor`}
          w={800}
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 90vw"
        />
        <button
          type="button"
          aria-label={
            saved ? `Remove ${tutor.name} from saved` : `Save ${tutor.name}`
          }
          aria-pressed={saved}
          onClick={() => toggle(tutor.slug)}
          className={cn(
            // Same plate either way — see the row card for why liked is said
            // by the heart rather than by the button flooding. 36px drawn and,
            // with the half-step the pseudo-element adds, 40px reachable —
            // which is the floor a control is allowed to be on this site,
            // met by the target rather than by the plate.
            "absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-card/85 backdrop-blur press outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50",
            saved ? "text-rose-600" : "text-foreground",
          )}
        >
          <HugeiconsIcon
            icon={FavouriteIcon}
            size={18}
            strokeWidth={1.5}
            className={saved ? "fill-current" : undefined}
          />
        </button>
        {/* The verified chip's colour — brand ink on a tenth of the brand — so
            the two green marks a reader meets on this card say the same thing
            about where they come from. `bg-chip-solid` rather than `bg-chip`
            because this one is drawn over a photograph: the alpha version
            takes whatever is behind it, and a tenth of anything laid on a
            portrait is the portrait.

            The glyph and the short line are what keep it from reading as the
            subject chip's twin. The two sit on one photograph at the same
            size and in the same shape, so a mark on one of them is the
            cheapest thing that says they are not two of a kind — and "First
            30 min free" loses two words it does not need once a clock is
            standing in front of it. */}
        {tutor.firstFree && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg bg-chip-solid px-2 py-1 text-xs font-medium text-primary-ink">
            <HugeiconsIcon icon={TimeHalfPassIcon} size={12} strokeWidth={2} />
            {freeMinutes} min free
          </span>
        )}
        {/* The first subject, in its faculty's pastel and behind its own glyph
            — both maps are the ones the subject tiles read, so a card in the
            results is sorted by the eye the way the grid above it was. One
            chip, not the whole list: the lid has room for a word, and the
            profile has the rest.

            The glyph is doing a second job here. The two chips on this lid are
            the same size and shape, and on a test-prep tutor they were nearly
            the same colour too — a clock on one and a subject's own mark on
            the other is what says they are answering different questions. */}
        {lead && (
          <span
            className={cn(
              "absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium",
              tone[facultyTone[lead.faculty]],
            )}
          >
            <HugeiconsIcon
              icon={subjectGlyph[lead.slug as SubjectSlug]}
              size={12}
              strokeWidth={2}
            />
            {lead.name}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-medium">
              <Link
                href={`/tutors/${tutor.slug}`}
                className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
              >
                {tutor.name}
              </Link>
            </h3>
            {/* Two flex items, not an icon and a text run. Contiguous text in a
                flex container is one anonymous item, so `Chicago · Online or in
                person` wrapped as a block and left the pin alone on the line
                above it. The glyph and the city are welded into the first item
                and only the mode, from the separator on, may go down a line. */}
            <p className="mt-1 flex flex-wrap items-center gap-x-1 text-xs text-muted-foreground">
              <span className="inline-flex shrink-0 items-center gap-1">
                <HugeiconsIcon
                  icon={
                    tutor.mode === "online" ? VideoReplayIcon : Location01Icon
                  }
                  size={12}
                  strokeWidth={2}
                  className="shrink-0"
                />
                {tutor.city}
              </span>
              <span>· {modeLabel[tutor.mode]}</span>
            </p>
          </div>
          <p className="shrink-0 rounded-lg bg-accent px-2 py-1 text-sm font-medium">
            <Money amount={tutor.rate} per="hr" />
          </p>
        </div>

        <p className="mt-3 mb-4 line-clamp-2 text-sm text-muted-foreground">
          {tutor.headline}
        </p>

        {/* justify-between, so the score and the badge take the two ends of the
            foot rather than huddling at the left of it. The compare control
            below keeps its `ml-auto`: an auto margin eats the free space before
            justify-content is applied, so where that control exists the row
            stays exactly as it was and only the two-item foot spreads. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border pt-3 text-sm">
          {/* The badge leads, the score answers — the same order the profile's
              own rail takes. One is the gate we put the tutor through and the
              other is what their students made of them. */}
          {tutor.verified && <VerifiedBadge className="z-10" />}
          <span className="flex items-center gap-1.5">
            <Stars value={tutor.rating} size="size-3.5" />
            <span className="font-medium tabular-nums">
              {tutor.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground tabular-nums">
              ({tutor.reviews})
            </span>
          </span>

          {onCompare && (
            <label
              className={cn(
                // 36 drawn, 40 reachable. The label is already `relative`,
                // which is the half of `reach` that gets forgotten.
                //
                // It had never carried it, and the reason is worth the line:
                // this control only renders when a caller passes `onCompare`,
                // and no caller ever has — so no browser check on this site had
                // ever drawn it to measure. An optional branch of a shared
                // component is code every check has been silent about.
                "relative z-10 ml-auto flex min-h-9 cursor-pointer items-center gap-1.5 text-xs text-muted-foreground select-none",
                reach,
              )}
            >
              {/* Round, the same box the wide row's Compare draws. It was a
                  literal 5px on the argument that a circle reads as a radio —
                  a control saying pick one, where this one takes three — and
                  the two cards ended up drawing one control two ways, which is
                  the louder mistake: they sit in the same results grid behind
                  one switch. What carries the multiple-choice now is the tray
                  filling up as boxes are ticked, and the word beside it. */}
              <input
                type="checkbox"
                checked={compare}
                onChange={() => onCompare(tutor.slug)}
                className="size-4 shrink-0 appearance-none rounded-full border border-input bg-background transition-colors outline-none checked:border-primary-ink checked:bg-primary focus-visible:ring-3 focus-visible:ring-ring/50"
              />
              Compare
            </label>
          )}
        </div>
      </div>
    </article>
  );
}
