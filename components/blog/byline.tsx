import Link from "next/link";

import { Money } from "@/components/site/currency";
import { Face } from "@/components/site/face";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import { authorOf, type Post } from "@/lib/data";
import { cn } from "@/lib/utils";

/** The byline, and the reason these two routes are on the site at all.
 *
 *  A face, a name that opens the tutor's own profile, what they teach and what
 *  an hour of it costs — the line no other resources index on the internet can
 *  print, because on every other one the author is staff.
 *
 *  Three arrangements of one field set rather than three hand-rolled rows. The
 *  fields *are* the argument, and three copies of them is three chances for one
 *  copy to quietly stop printing the rate.
 *
 *  A post whose byline does not resolve to a tutor draws nothing rather than a
 *  blank circle beside an empty name. A buyer who deletes a tutor should lose a
 *  byline, not a layout. */
const variants = {
  /** In a card, under an excerpt. Small, and no badge — the grid it sits in
   *  makes that claim once for the whole page. */
  card: { face: 32, box: "size-8", type: "text-xs", badge: false },
  /** Under a featured tile, where there is room for the badge. */
  featured: { face: 44, box: "size-11", type: "text-sm", badge: true },
  /** Stacked, for the article head's narrow margin — a row there has 224px and
   *  spends it truncating the headline down to two words. */
  margin: { face: 48, box: "size-12", type: "text-sm", badge: true },
} as const;

export function Byline({
  post,
  variant = "card",
  className,
}: {
  post: Post;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const tutor = authorOf(post);
  if (!tutor) return null;

  const v = variants[variant];
  const stack = variant === "margin";

  return (
    <div
      className={cn(
        "flex min-w-0",
        stack ? "flex-col gap-3" : "items-center gap-3",
        className,
      )}
    >
      <Face
        hash={tutor.face}
        alt=""
        size={v.face}
        className={cn("shrink-0", v.box)}
      />
      <div className="min-w-0">
        <p
          className={cn("flex min-w-0 items-center gap-2 font-medium", v.type)}
        >
          {/* `z-10`: these rows sit inside cards whose title is a stretched
              link, and without it the name is under that overlay and opens the
              article instead of the person. Everything still clicks — it just
              all goes to one place, which is the quietest way for a card with
              two destinations to break. */}
          <Link
            href={`/tutors/${tutor.slug}`}
            className={cn(
              "relative z-10 rounded-sm underline-offset-4 press outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50",
              !stack && "truncate",
            )}
          >
            {tutor.name}
          </Link>
          {v.badge && tutor.verified && (
            <VerifiedBadge className="z-10 shrink-0" />
          )}
        </p>

        <p
          className={cn(
            "text-muted-foreground",
            v.type,
            // Stacked, the headline has a column to wrap into and the rate goes
            // on the line under it. In a row it has whatever is left once the
            // price is placed — and the price is the half that may not be
            // dropped. One string with `truncate` on it printed *…your course
            // grades · ₹52…* and cut the only figure in the row in half.
            stack ? "text-pretty" : "flex min-w-0 items-baseline gap-1",
          )}
        >
          {stack ? (
            <>
              {tutor.headline}
              <span className="mt-1.5 block text-foreground">
                <Money amount={tutor.rate} per="lesson" className="tabular-nums" />
                <span aria-hidden className="text-muted-foreground">
                  {" "}
                  ·{" "}
                </span>
                <span className="text-muted-foreground">{tutor.city}</span>
              </span>
            </>
          ) : (
            <>
              <span className="truncate">{tutor.headline}</span>
              <span aria-hidden className="shrink-0">
                ·
              </span>
              <Money
                amount={tutor.rate}
                per="lesson"
                className="shrink-0 tabular-nums"
              />
            </>
          )}
        </p>
      </div>
    </div>
  );
}
