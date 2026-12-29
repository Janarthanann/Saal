import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { cn } from "@/lib/utils";

// Four limits, in the order the page has been reading the checks: what the
// search covers, what the degree covers, what a review is, and the one nothing
// above answers. The last is the tinted cell for that reason — it is where the
// argument arrives, and it is the sentence the free half hour exists for.
const limits = [
  {
    title: "A background search reads records",
    body: "Checkr searches county and state courts, the federal district courts and the national sex offender registry. What comes back clear is a clear record. Nobody can search for what was never reported.",
  },
  {
    title: "A degree is not teaching",
    body: "The registrar confirms somebody studied the subject. Whether they can explain it to a thirteen-year-old at nine on a Tuesday is what the subject test and the first three lessons sample, and a sample is what they are.",
  },
  {
    title: "A review is one person's hour",
    body: "Every review here comes from a lesson somebody paid for, so nobody writes one without booking first. It is still one student, one subject and one afternoon. The tag filter on a profile is there to find the ones that match your situation.",
  },
  {
    title: "None of it says a tutor suits your child",
    body: "Five checks answer whether somebody is safe and qualified to teach. Whether your daughter will talk to them is the question the free first thirty minutes was built for, and it is the one we hand back to you.",
  },
];

export function ChecksMiss() {
  return (
    <section className={container}>
      <div className="max-w-[46rem]">
        <Eyebrow index={2}>The limits</Eyebrow>
        <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
          What a cleared badge still does not tell you
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Five procedures produced that badge. None of them asks any of the four
          questions below.
        </p>
      </div>

      {/* One shared ruled grid rather than four cards: the frame is a single
          rounded border on the list and the cells draw only the lines *inside*
          it, so every rule is drawn exactly once and the outer corners can
          carry a radius. Drawing the outer edges cell by cell — `border-r` and
          `border-b` on all four — is the version that cannot round: a straight
          rule meeting a curve leaves the corner open, and `overflow-hidden`
          then clips the rule rather than closing it.

          Four separate boxes would be the other way to build this and a worse
          one: they give the eye a perfect reference to measure four unequal
          blocks of copy against. */}
      <ol className="mt-12 grid overflow-hidden rounded-lg border border-border sm:grid-cols-2">
        {limits.map((l, i) => {
          // Two columns, so the bottom row is the last two. Stacked, only the
          // final cell drops its rule.
          const bottomRow = i >= limits.length - 2;
          return (
            <li
              key={l.title}
              className={cn(
                "border-border p-6 sm:p-8",
                i < limits.length - 1 && "border-b",
                bottomRow && "sm:border-b-0",
                i % 2 === 0 && "sm:border-r",
                i === limits.length - 1 && "bg-accent",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="max-w-[22ch] text-xl tracking-tight text-balance">
                  {l.title}
                </h3>
                <span
                  aria-hidden
                  className="shrink-0 text-sm text-muted-foreground tabular-nums"
                >
                  ({String(i + 1).padStart(3, "0")})
                </span>
              </div>
              <p className="mt-4 max-w-[46ch] text-sm text-muted-foreground">
                {l.body}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
