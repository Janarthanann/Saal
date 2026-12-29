import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";

export function SafetyClose() {
  return (
    <section className={container}>
      <div className="mx-auto max-w-[52rem] text-center">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Every tutor on Saal cleared all five
        </p>

        {/* The pill sits in the sentence as a word, so the two halves of the
            line have to read through it: *Take the free half hour with any one
            of them*. `align-middle` on an inline-flex object inside display
            type is what stops it riding the baseline of the descenders. */}
        <h2 className="mt-8 text-4xl tracking-tighter text-balance sm:text-5xl">
          Take the free half hour{" "}
          <ArrowCta
            href="/tutors"
            label="Find a tutor"
            className="mx-1 align-middle text-base tracking-normal"
          />{" "}
          with any one of them.
        </h2>
      </div>
    </section>
  );
}
