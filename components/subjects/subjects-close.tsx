import Link from "next/link";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { subjects } from "@/lib/data";

export function SubjectsClose() {
  return (
    <section className={container}>
      {/* The reference's saturated panel, read as the neutral dark action: a
          closing band is the one place this palette inverts, and the yellow was
          carrying "this is the end of the page" rather than a colour. */}
      <div className="slab -mx-6 rounded-lg bg-foreground px-6 py-14 text-background sm:-mx-8 sm:px-8 sm:py-16 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* The reference pins the paragraph and the buttons to the foot of
              the copy half and leaves the void between them, which is what
              makes the headline read as the top of a page rather than the
              middle of one. */}
          <div className="flex flex-col lg:w-1/2">
            <h2 className="max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
              Book two free half hours in two different subjects.
            </h2>
            <div className="mt-10 lg:mt-auto lg:pt-16">
              <p className="max-w-[52ch] text-sm">
                Thirty minutes each, no card asked for. Two tutors looking at
                the same homework will usually agree about where the gap
                actually is — and that is the answer you came for, whichever of
                them you end up booking.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ArrowCta
                  href="/tutors"
                  label="Browse all tutors"
                  tone="inverted"
                />
                <Link
                  href="/pricing"
                  className="text-sm font-medium underline underline-offset-4 decoration-background/40 press hover:decoration-background"
                >
                  How the money works
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            {/* text-xs at full strength rather than a dimmed base size: this
                ground ships one ink level, so anything that has to sit back
                steps down in size instead of in opacity. */}
            <p className="text-xs tracking-widest uppercase">All sixteen</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {subjects.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/subjects/${s.slug}`}
                    className="inline-flex h-9 items-center rounded-control border border-background/25 px-4 text-sm press outline-none hover:bg-background hover:text-foreground focus-visible:ring-3 focus-visible:ring-background/40"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
