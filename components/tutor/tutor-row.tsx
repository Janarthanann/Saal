"use client";

import Link from "next/link";
import {
  Clock01Icon,
  FavouriteIcon,
  Location01Icon,
  Mortarboard02Icon,
  TranslateIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Face, FaceFill } from "@/components/site/face";
import { lift } from "@/components/site/lift";
import { Money } from "@/components/site/currency";
import { Stars } from "@/components/site/stars";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import { useShortlist } from "@/lib/use-shortlist";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

// The wide form of the tutor card: a photo panel at the left and a spec column
// at the right, split by two hairlines. Same fields as the compact card, more
// of them visible at once.
export function TutorRow({
  tutor,
  surface = "resting",
  compare,
  onCompare,
}: {
  tutor: Tutor;
  /** Resting on the page draws a hairline; raised off a band casts instead. */
  surface?: "resting" | "raised";
  compare?: boolean;
  onCompare?: (slug: string) => void;
}) {
  const { has, toggle } = useShortlist();
  const saved = has(tutor.slug);

  const specs = [
    { icon: Mortarboard02Icon, text: tutor.levels.join(", ") },
    { icon: TranslateIcon, text: tutor.languages.join(", ") },
    { icon: Clock01Icon, text: `Replies in ${tutor.replyHours}h` },
  ];

  return (
    <article
      className={cn(
        "group relative flex gap-5 rounded-lg bg-card p-4 has-[h3_a:active]:bg-accent",
        surface === "raised" ? "shadow-soft" : "border border-border",
        lift,
        // The hairline hands the edge over to the cast: on hover it takes the
        // colour of the card, so the card is drawn once — outlined at rest,
        // lifted on hover, never both. Same move as the subject tiles on the
        // home page, and the transition sits *after* `lift` so tailwind-merge
        // keeps this pair and drops its shadow-only one.
        surface === "resting" &&
          "transition-[box-shadow,border-color] hover:border-card",
      )}
    >
      {/* 16px against the card's 24: a child set in from its parent steps its
          radius down by a few px, or the two arcs run parallel with a band of
          card between them and the inner one reads as too round. Written off
          `--radius` rather than as a flat 16 so the pair keeps its distance
          when a buyer moves the seed. Both corners are arcs: a superellipse
          was drawn against this and lost. */}
      <div className="relative hidden w-36 shrink-0 self-stretch overflow-hidden rounded-[calc(var(--radius)-0.5rem)] bg-accent sm:block">
        <FaceFill
          hash={tutor.face}
          alt={`${tutor.name}, tutor`}
          w={480}
          sizes="9rem"
        />
        <button
          type="button"
          aria-label={
            saved ? `Remove ${tutor.name} from saved` : `Save ${tutor.name}`
          }
          aria-pressed={saved}
          onClick={() => toggle(tutor.slug)}
          className={cn(
            // Liked is said by the heart filling red, not by the button
            // flooding: the plate is the same object either way, and a solid
            // brand disc on a photograph reads as a badge on the tutor rather
            // than as a thing the reader did.
            "absolute top-2 right-2 z-10 grid size-8 place-items-center rounded-full bg-card/90 backdrop-blur press outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50",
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

        {/* Set on the photograph rather than in the card's own corner, where
            it cost the headline 96px of measure. Revealed by the pointer, and
            a ticked one stays put — a control that vanishes with the state it
            is showing is a control you cannot untick without hunting. */}
        {onCompare && (
          <label
            className={cn(
              "absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer items-center gap-1 rounded-lg bg-card/95 p-2 pr-2.5 text-xs whitespace-nowrap backdrop-blur transition-opacity select-none motion-reduce:transition-none",
              "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
              compare && "opacity-100",
            )}
          >
            <input
              type="checkbox"
              checked={compare}
              onChange={() => onCompare(tutor.slug)}
              // `--input` is a rung below `--border` — 89% against 94% — which
              // is the step this edge needs and the token that already has the
              // job. It was here before and it disappeared, and the border was
              // never the reason: the box had no fill, so the photograph came
              // through it and took the hairline with it. Opaque, the same
              // hairline reads.
              className="size-4 shrink-0 appearance-none rounded-full border border-input bg-background transition-colors outline-none checked:border-primary-ink checked:bg-primary focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            Compare
          </label>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-3">
          <Face
            hash={tutor.face}
            alt=""
            size={40}
            className="size-10 shrink-0 sm:hidden"
          />
          <div className="min-w-0 flex-1">
            <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-medium">
              <Link
                href={`/tutors/${tutor.slug}`}
                className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
              >
                {tutor.name}
              </Link>
              {/* The badge and nothing beside it. The first subject used to sit
                  here in its faculty's pastel, and on this card it was saying a
                  word the headline directly below says in a sentence — *SAT*
                  over *SAT and ACT, with a score report to read*. The compact
                  card keeps its chip, where the headline is two lines down and
                  clamped; the wide row has the room to just read. */}
              {tutor.verified && <VerifiedBadge className="z-10" />}
            </h3>
            <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
              {tutor.headline}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="flex items-center gap-1.5">
                <Stars value={tutor.rating} size="size-3.5" />
                <span className="font-medium tabular-nums">
                  {tutor.rating.toFixed(1)}
                </span>
                <span className="text-muted-foreground tabular-nums">
                  ({tutor.reviews})
                </span>
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <HugeiconsIcon
                  icon={Location01Icon}
                  size={12}
                  strokeWidth={2}
                />
                {tutor.city}
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-3 text-sm text-muted-foreground">
          {specs.map((s) => (
            <li key={s.text} className="flex items-center gap-1.5">
              <HugeiconsIcon icon={s.icon} size={16} strokeWidth={1.5} />
              <span className="line-clamp-1">{s.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3">
          {/* The free half hour in butter, the colour the hero's sticker and
              the booking summary already give the same line. */}
          {tutor.firstFree && (
            <span className="rounded-lg bg-butter px-2 py-1 text-xs font-medium text-butter-ink">
              First 30 min free
            </span>
          )}
          <span className="text-xs text-muted-foreground tabular-nums">
            {tutor.lessons.toLocaleString("en-US")} lessons taught
          </span>
          <span className="ml-auto text-base font-medium">
            <Money amount={tutor.rate} per="hr" />
          </span>
        </div>
      </div>
    </article>
  );
}
