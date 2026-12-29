import { container } from "@/components/site/container";
import { CountUp } from "@/components/site/count-up";
import { Eyebrow } from "@/components/site/eyebrow";
import { results, resultWeeks, say } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ResultsColumns() {
  return (
    // The one section that adds to the page's own rhythm. It is centred text
    // over three hairline columns with no panel of its own, and it sits
    // between the dark price block and the reviews — at the shared gap it
    // reads as the space between those two rather than as a section. Half a
    // gap on each side gives it edges of its own.
    <section className="my-12 sm:my-16">
      <div className={cn(container, "mx-auto max-w-[46rem] text-center")}>
        <Eyebrow index={10}>{say(resultWeeks)} weeks later</Eyebrow>
        <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl lg:text-5xl">
          Three numbers, each with the students it came from
        </h2>
        <p className="mt-5 text-base text-balance text-muted-foreground">
          Saal students only — not a national average, and not a study we
          commissioned. We measure the {say(resultWeeks)} weeks after a first
          paid lesson.
        </p>
      </div>

      {/* Graph paper under the three figures, the same sheet the trust strip
          stands on and run the same width — the screen's: a result printed
          on a ruled sheet reads as measured, and a sheet is not a card. The
          numerals go to the brand's dots on it for the same reason. No
          hairlines between the three: the sheet's own rules already divide
          it, and a drawn divider on top of them was a second grid. */}
      <div className="paper-grid mt-14 py-10 sm:mt-16 sm:py-12">
        <div className={cn(container, "grid lg:grid-cols-3")}>
          {results.map((c) => (
            // One column inside the column: the numeral, the sentence it came
            // from and the figure all start at the same left edge. mt-auto keeps
            // the three figures on one line across the row whatever the captions
            // do above them.
            <div
              key={c.id}
              className="flex min-h-56 flex-col py-8 lg:min-h-72 lg:px-8 lg:py-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span
                aria-hidden
                className="ghost-digits ghost-digits-brand bg-clip-text text-7xl tracking-tighter text-transparent select-none lg:text-8xl"
              >
                <CountUp value={c.value} decimals={c.decimals} />
              </span>

              <p className="mt-5 text-sm text-muted-foreground">{c.caption}</p>
              <p className="mt-auto pt-8 text-2xl tracking-tighter tabular-nums">
                {c.figure}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p
        className={cn(
          container,
          "mt-16 text-center text-xs tracking-widest text-muted-foreground uppercase sm:mt-20",
        )}
      >
        Saal students · {say(resultWeeks)} weeks · updated each term
      </p>
    </section>
  );
}
