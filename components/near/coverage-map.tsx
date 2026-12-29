"use client";

import { metros } from "@/lib/data";
import { cn } from "@/lib/utils";

// A static map, drawn rather than fetched: no tile service, no key, no network.
// The outline is the lower forty-eight sampled at forty points and projected
// with a cosine correction at 38°N, which is why the northern border curves.
const OUTLINE =
  "M 57.6 23.8 L 89.5 9.5 L 523.2 9.5 L 523.1 0.0 L 614.1 33.3 L 694.0 69.0 L 736.5 97.5 L 740.4 176.0 L 804.9 145.1 L 843.7 126.0 L 922.6 104.6 L 942.0 47.6 L 1000.0 109.4 L 960.6 185.5 L 907.3 206.9 L 889.5 247.3 L 890.5 294.9 L 907.1 337.7 L 815.2 413.8 L 810.1 451.8 L 851.1 561.2 L 814.2 556.4 L 787.8 508.9 L 751.6 461.3 L 674.9 454.2 L 652.0 482.7 L 556.1 468.5 L 525.2 487.5 L 480.8 556.4 L 436.9 518.4 L 399.2 466.1 L 344.8 478.0 L 298.5 418.5 L 205.9 430.4 L 136.5 397.1 L 87.5 401.9 L 69.1 366.2 L 29.2 351.9 L 16.9 294.9 L 0.0 214.0 L 23.7 152.2 Z";

export function CoverageMap({
  active,
  onHover,
  onPick,
  scale,
  tone = "page",
  className,
}: {
  active: string | null;
  onHover: (slug: string | null) => void;
  /**
   * Makes the pins clickable. Present only where the map is a control rather
   * than a picture — on /near-you it picks the metro the rest of the page
   * answers for.
   *
   * The pin stays out of the accessibility tree either way: the `<svg>` is
   * `role="img"`, so nothing inside it is announced, and a keyboard has no way
   * to reach a `<g>`. That is deliberate rather than an omission — the twelve
   * metros are a real list of buttons beside the map, and a second set of
   * twelve tab stops drawn as circles would be the same choice offered twice.
   * This handler is a pointer shortcut to a control that already exists.
   */
  onPick?: (slug: string) => void;
  /** Multiplies the in-person count, so a pin grows with the travel radius. */
  scale: number;
  /**
   * Which ground the map is drawn on. The land is a rung of the ladder, so it
   * has to move when the ground under it does: on a tint it would be the same
   * value as the tile and vanish, and on an inverted tile it would be the
   * brightest thing in the section with the pins lost inside it.
   *
   * `inverted` is a dark ground, and on this site that ground is the brand
   * hue rather than ink — the one card drawn on it is the home page's focal
   * map. The inactive pin sits at 70% for that reason and not by eye. Every
   * mark here is a percentage of `--background`, so a mark keeps its alpha and
   * loses its contrast as the ground lightens: the 45% this used to carry
   * separates from the land at about 3.8:1 over ink and manages 2.3 over
   * spruce, which is a pin you can see but cannot size. The card's own line
   * promises that every pin sizes to the tutors inside it, so that is not a
   * cosmetic loss. Move this card to a darker ground and the alpha comes back
   * down with it.
   */
  tone?: "page" | "tint" | "inverted";
  className?: string;
}) {
  const dark = tone === "inverted";
  const land = dark
    ? "color-mix(in srgb, var(--background) 10%, transparent)"
    : tone === "tint"
      ? "var(--card)"
      : "var(--accent)";

  return (
    <svg
      viewBox="0 0 1000 561"
      role="img"
      aria-label="A map of the lower forty-eight with a marker on each of the twelve metros"
      className={cn("w-full", className)}
    >
      <path
        d={OUTLINE}
        fill={land}
        stroke={
          dark
            ? "color-mix(in srgb, var(--background) 22%, transparent)"
            : "var(--border)"
        }
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {metros.map((m, i) => {
        const x = (m.x / 100) * 1000;
        const y = (m.y / 100) * 561;
        // Area, not radius, carries the count — a pin twice as wide would
        // read as four times the tutors. The divisor is what sets the spread,
        // and it moved from 3.2 to 2.4 when the metro counts were rescaled
        // down to 1,612: at the old constant the whole set landed inside 1.4px
        // of each other and the copy beside it — every pin sizes to the tutors
        // inside the radius — had stopped being true of anything visible.
        const r = 6 + Math.sqrt(m.inPerson * scale) / 2.4;
        const on = active === m.slug;
        return (
          <g
            key={m.slug}
            onMouseEnter={() => onHover(m.slug)}
            onMouseLeave={() => onHover(null)}
            onClick={onPick ? () => onPick(m.slug) : undefined}
            className={onPick ? "cursor-pointer" : "cursor-default"}
          >
            <circle cx={x} cy={y} r={r + 10} fill="transparent" />
            {/* The ring that leaves the pin every three seconds, each on its
                own delay so the map breathes rather than blinks. fill-box is
                what lets a CSS scale grow it from its own centre rather than
                from the map's origin. */}
            <circle
              cx={x}
              cy={y}
              r={r}
              className={cn(
                "origin-center animate-pulse-ring [transform-box:fill-box] motion-reduce:animate-none",
                dark ? "fill-background/40" : "fill-primary-ink/25",
              )}
              style={{ animationDelay: `${(i % 6) * 0.5}s` }}
            />
            <circle
              cx={x}
              cy={y}
              r={r}
              className={cn(
                "transition-all duration-answer ease-answer motion-reduce:transition-none",
                dark
                  ? on
                    ? "fill-background"
                    : "fill-background/70"
                  : on
                    ? "fill-primary-ink"
                    : "fill-primary-ink/40",
              )}
            />
            {on && (
              <text
                x={x}
                y={y - r - 8}
                textAnchor="middle"
                fontSize={22}
                className={dark ? "fill-background" : "fill-foreground"}
              >
                {m.name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
