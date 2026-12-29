import { Stars } from "@/components/site/stars";
import { ratingHistogram } from "@/lib/data";
import { cn } from "@/lib/utils";

// The rating cell: the figure, the star row, the count, then the five bars.
// Shared with /tutors/[slug], where the same component runs on one tutor's
// numbers instead of the marketplace's.
export function ReviewHistogram({
  average = 4.8,
  histogram = ratingHistogram,
  source = "Left by students who paid for the lesson",
  /** The head laid across instead of down, for a phone. The figure, the stars
   *  and the count are one line and the block comes in at about 110px rather
   *  than 260 — which is what lets it sit above the rail instead of being
   *  dropped, as it was under sm. The five bars stay either way: a 4.8 with no
   *  distribution under it is the claim this section exists to replace. */
  band = false,
}: {
  average?: number;
  histogram?: { stars: number; count: number }[];
  source?: string;
  band?: boolean;
}) {
  const total = histogram.reduce((n, r) => n + r.count, 0);

  return (
    <div className="flex flex-col">
      <div className={cn(band && "flex items-center gap-4")}>
        <p
          className={cn(
            "tracking-tighter tabular-nums",
            band ? "text-4xl" : "text-5xl",
          )}
        >
          {average.toFixed(1)}
        </p>
        <div>
          <Stars value={average} className={cn(!band && "mt-3")} />
          <p className={cn("text-sm tabular-nums", band ? "mt-1" : "mt-2")}>
            {total.toLocaleString("en-US")} reviews
          </p>
        </div>
      </div>

      <ul className={cn("flex flex-col gap-1.5", band ? "mt-5" : "mt-6")}>
        {histogram.map((r) => (
          <li key={r.stars} className="flex items-center gap-2 text-xs">
            <span className="w-3 text-right tabular-nums">{r.stars}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-primary"
                style={{ width: `${(r.count / total) * 100}%` }}
              />
            </span>
            <span className="w-12 text-right text-muted-foreground tabular-nums">
              {r.count.toLocaleString("en-US")}
            </span>
          </li>
        ))}
      </ul>

      <p className={cn("text-xs text-muted-foreground", band ? "mt-4" : "mt-6")}>
        {source}
      </p>
    </div>
  );
}
