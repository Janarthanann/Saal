import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { coveredStates } from "@/lib/data";

// Fifty less the eleven the twelve metros sit in — Texas holds two. Derived, so
// a thirteenth city added to lib/data/metros.ts moves the sentence with it.
const uncovered = 50 - coveredStates;

export function NearClose() {
  return (
    <section className={container}>
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Eyebrow index={3}>The other {uncovered} states</Eyebrow>

        {/* The reference sets its button inside the sentence as a word of it.
            `ArrowCta` is already that shape — a pill and a stamp a hairline
            apart — so it goes in as it is, at its own size against type three
            steps above it, which is the contrast the reference is built on.
            `tracking-normal` because the heading's tightening would otherwise
            reach into the label. */}
        <h2 className="mt-5 text-4xl tracking-tighter text-balance sm:text-5xl">
          Your city not on the map? Every tutor here{" "}
          <ArrowCta
            href="/tutors?mode=online"
            label="teaches online"
            className="mx-1 align-middle text-base tracking-normal"
          />{" "}
          as well.
        </h2>

        <p className="mt-8 text-base text-muted-foreground">
          Or you teach somewhere we have not reached yet.{" "}
          <Link
            href="/become-a-tutor"
            className="group press inline-flex items-center gap-1 font-medium text-primary-ink underline-offset-4 hover:underline"
          >
            Open your city
            <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </p>
      </div>
    </section>
  );
}
