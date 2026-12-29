import Link from "next/link";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Button } from "@/components/ui/button";
import { growth } from "@/lib/data";

const tallest = Math.max(...growth.map((g) => g.tutors));

export function AboutClose() {
  return (
    <section className={container}>
      <div className="grid items-end gap-12 rounded-lg bg-accent p-8 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div>
          <h2 className="max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            That was the company. The tutors are the product.
          </h2>
          <p className="mt-5 max-w-md text-base text-muted-foreground">
            Everything above is why the roster looks the way it does. What it is
            worth is one free half hour with somebody on it — no card, nothing
            to cancel.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ArrowCta href="/tutors" label="Find a tutor" />
            <Button variant="outline" render={<Link href="/become-a-tutor" />}>
              Teach with Saal
            </Button>
          </div>
        </div>

        {/* The reference's stepped columns, sized to the roster at four points.
            They end level at the foot on one baseline, which is what makes four
            heights comparable — the house rule the earnings plot on
            /become-a-tutor already had to learn, one dimension down. */}
        <ul className="flex items-end gap-3 sm:gap-5">
          {growth.map((g) => (
            <li key={g.year} className="flex min-w-0 flex-1 flex-col">
              <p className="text-sm tabular-nums">
                {g.tutors.toLocaleString("en-US")}
              </p>
              {/* The fill is the brand hue at one strength with the earlier
                  columns stepped back by alpha rather than by a second hue —
                  a ramp, not a palette. */}
              <div
                aria-hidden
                className="mt-3 w-full rounded-md bg-primary-ink"
                style={{
                  height: `${Math.round((g.tutors / tallest) * 200)}px`,
                  opacity: 0.25 + 0.75 * (g.tutors / tallest),
                }}
              />
              <p className="mt-3 border-t border-border pt-3 text-xs tabular-nums text-muted-foreground">
                {g.year}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
