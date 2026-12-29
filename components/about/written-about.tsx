import { container } from "@/components/site/container";
import { founded, pressMarks, say } from "@/lib/data";

// Five placeholder wordmarks from logoipsum, and a buyer swaps them in
// lib/data/company.ts. Never a real publication's mark: that is a trademark
// problem the buyer inherits inside a file they redistribute.
//
// The marks are drawn as masks rather than as images, and that is the only way
// to honour the style's rule here: every logoipsum file ships a hard-coded
// `fill="#1a1a19"`, so an <img> puts five near-black wordmarks on the page at
// full strength and a row of borrowed credibility ends up the darkest thing in
// the section. A mask takes the file's alpha and the ink comes from the
// element, which is `fill-current` by another route.
const MARK_HEIGHT = 24;

export function WrittenAbout() {
  return (
    <section className={container}>
      {/* The reference's label between two rules with dot terminals. The rules
          run to the container's edges and the dots are what stop them reading
          as one line with a word dropped into it. */}
      <div className="flex items-center gap-4">
        <Rule />
        <p className="shrink-0 text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Written about in
        </p>
        <Rule flip />
      </div>

      {/* No card, no border and no tile per mark — the style's rule, and the
          reason is that six identical rectangles give the eye a perfect
          reference to measure six mismatched optical weights against. */}
      <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16">
        {pressMarks.map((m) => (
          <li
            key={m.src}
            className="bg-muted-foreground"
            style={{
              height: MARK_HEIGHT,
              width: MARK_HEIGHT * m.ratio,
              maskImage: `url(${m.src})`,
              WebkitMaskImage: `url(${m.src})`,
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskSize: "contain",
              WebkitMaskSize: "contain",
            }}
          />
        ))}
      </ul>

      {/* A line of context rather than a heading, which is the other half of the
          same rule: *Trusted by* is not information. It says what the row is and
          nothing else — a note telling a visitor that the marks are placeholders
          would be the template talking to its buyer on the buyer's own live
          site, which is a line they have to find and delete. That note belongs
          in this file, and it is the comment above. */}
      <p className="mt-10 text-center text-sm text-muted-foreground">
        {say(pressMarks.length, true)} national outlets have written about how
        the vetting works since {founded}.
      </p>
    </section>
  );
}

// One half of the ruled label. The dot is the terminal the reference draws, and
// it sits at the inner end, so the pair points at the words between them.
function Rule({ flip }: { flip?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex min-w-0 flex-1 items-center gap-1.5 ${flip ? "flex-row-reverse" : ""}`}
    >
      <span className="h-px min-w-0 flex-1 bg-border" />
      <span className="size-1 shrink-0 rounded-full bg-border" />
    </span>
  );
}
