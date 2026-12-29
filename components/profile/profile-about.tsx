import { Eyebrow } from "@/components/site/eyebrow";
import { pageFrame, type Frame } from "@/components/profile/frame";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

// What the free thirty minutes is spent on, in the order it happens. Platform
// copy rather than a tutor field: the site sets the shape of a first lesson,
// and a promise that changed per profile would be a promise nobody could hold
// the site to.
//
// The three sat under a label reading "The free first thirty minutes" and a
// line saying every tutor opens the same way. Both came off: the block above
// this section is the four ways to book, and its first card already says
// `The free first lesson · Free · 30 min` one hairline up. Ten and fifteen and
// five add to thirty on their own from there.
//
// A figure and one line, with no bold caption between them. There was one, and
// twice — first naming a topic ("What is going wrong"), then rewritten as a
// claim ("Nobody teaches yet") — and both readings were the same sentence said
// a second time in fewer words. A caption earns its place where the number
// cannot be read without it: 24+ means nothing until something says Websites
// launched. A duration is not like that. Ten minutes is already ten minutes,
// and what is left to say is what they are spent on, which is the line.
const halfHour = [
  {
    minutes: 10,
    line: "Bring last week's quiz, the homework that stalled or the syllabus. It gets read before anything else.",
  },
  {
    minutes: 15,
    line: "You pick a question out of that pile and the two of you finish it together, out loud.",
  },
  {
    minutes: 5,
    line: "A plan with the number of lessons written down, and no card asked for to hear it.",
  },
];

export function ProfileAbout({
  tutor,
  frame = pageFrame,
}: {
  tutor: Tutor;
  frame?: Frame;
}) {
  const first = tutor.name.split(" ")[0];

  // The opening sentence is the statement and the rest is the paragraph under
  // it. Split here rather than in lib/data: `about` is one piece of writing,
  // and a second field holding its own second half is a field that goes out of
  // sync with the first the day either is edited.
  const cut = tutor.about.indexOf(". ");
  const opening = cut > 0 ? tutor.about.slice(0, cut + 1) : tutor.about;
  const rest = cut > 0 ? tutor.about.slice(cut + 2) : "";

  return (
    <section className={frame.wrap}>
      <div
        className={cn(
          "grid gap-6",
          frame.split &&
            "lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] lg:gap-16",
        )}
      >
        <Eyebrow index={1} className="h-fit">
          In {first}&rsquo;s words
        </Eyebrow>
        <div className="max-w-[46rem]">
          <h2 className={frame.heading}>{opening}</h2>
          {rest && (
            <p className="mt-6 max-w-xl text-base text-muted-foreground">
              {rest}
            </p>
          )}
        </div>
      </div>

      {/* The reference's wide band of empty page, then the three figures along
          the foot. Nothing sits in the band: the statement above is the last
          thing said before the numbers, exactly as the reference has it. */}
      <ul className="mt-16 grid gap-8 sm:mt-20 sm:grid-cols-3 sm:gap-6">
        {halfHour.map((s) => (
          <li key={s.minutes}>
            <p className="flex items-baseline gap-1.5 text-5xl tracking-tighter tabular-nums">
              {s.minutes}
              <span className="text-base tracking-normal text-muted-foreground">
                min
              </span>
            </p>
            {/* The line takes the hairline the caption used to sit on. It stays
                greyed back rather than stepping up into full ink now that it is
                alone: the numeral is the weight in this cell, and the statement
                above is the one thing on the page set in the tutor's own ink. */}
            <p className="mt-5 max-w-[38ch] border-t border-dashed border-border pt-4 text-sm text-muted-foreground">
              {s.line}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
