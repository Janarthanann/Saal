import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { TutorSearch } from "@/components/search/tutor-search";
import { container } from "@/components/site/container";
import { refundHours } from "@/lib/data";

export function CloseInline() {
  return (
    <section className={container}>
      {/* Grain on the band, and the number the whole page is an argument for
          standing in one corner as a ghost — the way a clock face fades its
          numerals. It sits in a clipping layer of its own rather than under
          an overflow clip on the band: the search panel's suggestions open
          past the band's foot, and a clip on the band would cut them. A
          blurred spill of lighter green stood in the opposite corner for a
          while and was taken out — it read as a lit surface, which is not
          what the band is. */}
      <div className="paper-grain relative isolate -mx-6 rounded-lg bg-primary px-6 py-16 text-primary-foreground sm:-mx-8 sm:px-8 sm:py-20 lg:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
        >
          <span className="absolute right-6 -bottom-8 font-heading text-[224px]/[var(--leading-display)] tracking-tighter text-primary-foreground/8 select-none sm:text-[288px]/[var(--leading-display)] lg:right-10">
            30
          </span>
        </div>
        <p className="text-center text-sm">still deciding?</p>

        <h2 className="mx-auto mt-8 max-w-[22ch] text-center text-3xl tracking-tighter text-balance sm:text-4xl lg:text-5xl">
          Meet three tutors,{" "}
          <Link
            href="/tutors"
            // tracking-normal, and it is not decoration: `letter-spacing`
            // inherits as a *computed length*, so the heading's
            // `tracking-tighter` arrives here as the -1.2px it works out to at
            // 48px and lands on 16px type, where it closes the word space and
            // runs the letters together.
            className="group mx-1 inline-flex h-10 items-center gap-2 rounded-control bg-background py-1 pr-1 pl-5 align-middle text-base font-medium tracking-normal text-foreground press outline-none hover:bg-background/85 focus-visible:ring-3 focus-visible:ring-background/50"
          >
            start free
            <span className="grid size-8 place-items-center rounded-full bg-foreground text-background">
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          </Link>{" "}
          and pay from the first full lesson
        </h2>

        {/* A step under the band's own 24: the panel sits inside a rounded
            band, and a nested corner at the parent's radius reads as the
            same arc drawn twice. The same 20 the hero's panel takes inside
            its card, so the two copies of the control match. */}
        <div className="mx-auto mt-12 max-w-[52rem] text-foreground">
          <TutorSearch className="rounded-[20px]" />
        </div>

        <p className="mt-8 text-center text-sm">
          The first thirty minutes are free and no card is asked for · a paid
          lesson is refundable for {refundHours} hours after it ends
        </p>
      </div>
    </section>
  );
}
