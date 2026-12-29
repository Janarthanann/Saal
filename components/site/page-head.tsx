import type { ReactNode } from "react";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Crumbs, type Crumb } from "@/components/site/crumbs";

// The top of an inner page, once. It was `/pricing`'s alone until a second page
// wanted it, which is where the style's rule bites: the second use is a
// component, and the alternative was a second head that agreed with this one
// about everything except the four or five details a copy always loses.
//
// What a caller varies is the trail, the label, the sentence, its figures, the
// button and the photograph. What it may not vary is the composition — the low
// copy block against a square frame at the column's full height — because that
// composition *is* the site's inner-page head. A route wanting a different one
// is a route wanting a different section.
export type Fact = {
  /** The oversized half. A string or a <Money>, so a price can move with the
   *  currency control the way every other figure on the site does. */
  value: ReactNode;
  /** Read by assistive tech and printed under the figure. */
  label: string;
};

export function PageHead({
  trail,
  eyebrow,
  heading,
  facts,
  cta,
  photo,
}: {
  trail: Crumb[];
  eyebrow: string;
  heading: ReactNode;
  /** Two. Three fit and the row stops being a pair of readings that need no
   *  announcing and starts being a stat strip the page has to introduce. */
  facts: [Fact, Fact];
  cta: { href: string; label: string };
  /** The square frame's contents, positioned by the wrapper below. Passed in
   *  rather than named by a prop because the two sources are drawn by two
   *  different components — a hotlinked Lummi frame by `FaceFill`, a scene out
   *  of public/photos by `next/image` — and a `kind` prop would be this file
   *  knowing about both. */
  photo: ReactNode;
}) {
  return (
    <section className={container}>
      {/* The reference sets its eyebrow, heading and button at the foot of the
          copy column with the whole upper half given to art. Without the art
          the block still belongs low — it is what makes the two halves read as
          one composition rather than as two stacked boxes — so the column takes
          the photograph's full height and puts the trail at the top of it and
          everything else at the bottom, with the void the reference fills
          between them.

          `justify-between` rather than `items-end` on the grid: pushing the
          whole column down would take the trail with it, and a breadcrumb that
          starts halfway down a page is a breadcrumb nobody looks for. */}
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col justify-between">
          <Crumbs trail={trail} />

          <div className="mt-12 lg:mt-0">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-[16ch] text-4xl tracking-tighter text-balance sm:text-5xl">
              {heading}
            </h1>

            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <p className="text-3xl tracking-tighter tabular-nums">
                      {f.value}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground" aria-hidden>
                      {f.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>

            {/* The reference draws a dark pill with a trailing chevron; the
                site already owns that object and draws it in the brand hue
                with a stamped arrow on the end. One CTA shape, one CTA colour,
                everywhere a section hands the reader somewhere to go. */}
            <div className="mt-10">
              <ArrowCta href={cta.href} label={cta.label} />
            </div>
          </div>
        </div>

        {/* The frame is square and so is the box, which is the reference's own
            proportion. A square source leaves `cover` nothing to cut; a
            landscape or portrait one is cut by the browser, and the caller
            picks the frame knowing that. */}
        <div className="relative aspect-square overflow-hidden rounded-lg bg-accent">
          {photo}
        </div>
      </div>
    </section>
  );
}
