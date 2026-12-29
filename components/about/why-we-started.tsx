import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { FaceFill } from "@/components/site/face";
import { founded, team } from "@/lib/data";

// What a family used to have to commit before a tutor had taught anything. It
// is not a Saal price and never will be, and it still renders through <Money>
// — a figure left in rupees while every other number on the page moves with
// the footer's control reads as a bug rather than as a foreign invoice.
const agencyPackage = 1200;

export function WhyWeStarted() {
  return (
    <section className={container}>
      <Eyebrow index={1}>Why we started</Eyebrow>

      {/* The reference's two-tone paragraph, and the split is the whole device:
          the opening sentence carries full ink and the rest steps back, so one
          block of prose has a first line without a heading over it. Set at
          display size rather than at body size — it is the only paragraph on
          this page that is the section, and `max-w-[24ch]` would be the cap
          fault the house rules already record, so the measure is set on the
          element itself, where `ch` means the font it is actually drawn in.

          An <h2> rather than a <p>, which is what the home page's own oversized
          statement already is: this block *is* the section's heading — there is
          no other one — and a section carrying an eyebrow and no heading leaves
          a hole in the document outline that nothing on screen explains. */}
      <h2 className="mt-6 max-w-[40ch] text-2xl tracking-tight text-muted-foreground text-balance sm:text-3xl sm:tracking-tighter">
        <span className="text-foreground">
          In {founded - 1} a tutoring agency in Austin billed my family for a
          term of lessons in August, and my brother met three tutors before
          Christmas.
        </span>{" "}
        Two of them left. The balance stayed theirs, the hours were
        non-refundable, and nobody at that company had met a single one of the
        people they sent us.
      </h2>

      <p className="mt-8 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{team[0].name}</span>
        {" · "}
        {team[0].role}, who started Saal the following year
      </p>

      {/* The reference's diagonal: the copy above at the left, then a void, then
          the photograph at the foot left and the figure at the foot right. At
          one column the void closes and the two stack, which is the only thing
          the composition can honestly do on a phone.

          `items-end` so the photograph's foot and the link under the figure sit
          on one line however long the caption runs. */}
      <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-2 lg:items-end lg:gap-16">
        {/* The small square the reference sets at its lower left, and the user's
            pick by URL. Lummi, so `FaceFill` draws it: hotlinked rather than
            shipped, and asking the CDN for no crop at all — `object-cover`
            filling the box is the only cutting, with no `object-position`
            behind it.

            The source is 1:1.4 against a square box, so cover takes an even
            seventh off the top and the foot: the upper half of the painting
            goes and so does the front of the chair. The desk, the laptop and
            the lamp — the middle band, which is the picture — survive whole.

            It is the most saturated frame on this site, and it is affordable
            for one reason: bounded at 288px beside a column of type, it is an
            object *on* the page and
            never the ground the spruce is read against. */}
        <div className="relative aspect-square w-full max-w-[18rem] overflow-hidden rounded-lg bg-accent">
          <FaceFill
            hash="QmR76paRou7h6mwqXUqNGT6kifL8oizdonapU5Yfjj24GZ"
            alt="A pink home-office desk under a window, a laptop showing a colourful illustration, a lit lamp and jars of pens"
            sizes="(min-width: 640px) 288px, 60vw"
            w={640}
          />
        </div>

        <div className="lg:pb-2">
          <p className="text-5xl tracking-tighter tabular-nums sm:text-6xl">
            <Money amount={agencyPackage} />
          </p>
          <p className="mt-6 max-w-[42ch] text-base text-muted-foreground">
            Committed in August, before a tutor had taught a lesson. Saal was
            built to make that invoice impossible to write, and four decisions
            came out of it. Each one has a date on it, and each one has a price
            we pay for it.
          </p>
          <Link
            href="/pricing"
            className="group/link press mt-8 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            What a lesson costs here
            <ArrowUpRightIcon className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}
