import { StarIcon as StarOutlineIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";

import { cn } from "@/lib/utils";

// A rating row. Solid on the brand hue, never gold — an outline star at 14px is
// a wireframe, and Heroicons ships no half star, so a 4.5 is a solid star
// clipped to 50% over an outline one rather than a third glyph.
//
// 1px between the glyphs, not 2. A rating is read as one mark and then as a
// number beside it; at 2px the eye counts five separate stars first, and on a
// card the row starts competing with the name above it. The gap is here rather
// than at the call sites because a star row that is tight in one place and open
// in another is two ratings, and the site draws one.
export function Stars({
  value,
  className,
  size = "size-4",
}: {
  value: number;
  className?: string;
  size?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-px text-primary-ink", className)}
      aria-label={`${value} out of 5`}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className={cn("relative block", size)}>
            <StarOutlineIcon className={cn("absolute inset-0", size)} />
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <StarIcon className={size} />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
