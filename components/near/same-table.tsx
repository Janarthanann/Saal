import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import {
  Home01Icon,
  Route01Icon,
  SecurityCheckIcon,
  UserGroupIcon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { checks } from "@/lib/data";
import { radii } from "@/components/near/radius";
import { cn } from "@/lib/utils";

// The check a parent letting somebody through the front door actually asks
// about, taken off the array the badge popover and /trust-and-safety read, so
// the three surfaces cannot end up naming different companies.
const background = checks.find((c) => c.id === "background")!;

// The two ends of the radius control one section up, so the claim about travel
// and the control that demonstrates it cannot come apart.
const nearest = radii[0].miles;
const furthest = radii[radii.length - 1].miles;

const claims = [
  {
    icon: Home01Icon,
    title: "Your table, or a public one",
    body: `Home, a library, the café you already work in. Never the tutor's own place, and never a room the two of you have to find on the day.`,
  },
  {
    icon: UserGroupIcon,
    title: "Somebody else in the house",
    body: `Under 18, an adult stays home and in earshot, and the lesson happens in a shared room with the door open. Libraries count as the adult.`,
  },
  {
    icon: Route01Icon,
    title: "They set the distance",
    body: `Each tutor draws their own radius, ${nearest} miles to ${furthest}. The map only ever shows you the ones whose circle already reaches your street.`,
  },
  {
    icon: Wallet01Icon,
    title: "The travel is free",
    body: `The rate on the profile is the rate at your table. No call-out charge, no mileage, no minimum length for a visit.`,
  },
];

export function SameTable() {
  return (
    <section className={container}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-16">
        {/* The reference hangs its lede and its button at the foot of a tall
            column, level with the bottom of the photograph. justify-between is
            what produces that without a hand-set height. */}
        <div className="flex flex-col justify-between">
          <div>
            <Eyebrow index={2}>At the same table</Eyebrow>
            {/* Two inks, one heading. The style ships exactly two levels of
                ink and this is the one place a heading is allowed to spend
                both — the claim in full strength, the concession stepped
                back. */}
            <h2 className="mt-3 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
              Some things do not survive a webcam and a table fixes most of them
            </h2>
          </div>

          <div className="mt-10 lg:mt-0">
            <p className="max-w-[46ch] text-base text-muted-foreground">
              Early reading. Handwriting. A compass, a lab notebook, a
              fretboard. A nine-year-old who is somewhere else the moment a
              screen is involved. Grades move about the same either way, so this
              is not which is better — it is which one your student is.
            </p>
            <Button render={<Link href="/trust-and-safety" />} className="mt-7">
              What we check before a home visit
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>

        {/* overflow-hidden on the frame that clips the photograph, never on a
            wrapper — the plate below overhangs nothing, but the next hand to
            move it would find the clip in the right place. */}
        <div className="relative min-h-72 overflow-hidden rounded-lg bg-accent lg:min-h-[24rem]">
          <Image
            src="/photos/notebook-hands.jpg"
            alt="Two people working through the same ruled notebook at one table"
            fill
            sizes="(min-width: 1024px) 55vw, 92vw"
            className="object-cover"
          />
          {/* One overlay, and it is a fact rather than the headline repeated.
              Its own opaque plate with a hand-written cast, because neither
              shadow token is wide or warm enough to sit on a photograph. */}
          <div className="absolute bottom-4 left-4 flex max-w-[19rem] items-start gap-3 rounded-lg bg-card p-4 shadow-[0_4px_16px_-4px_hsl(215_28%_10%/0.18)]">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary-ink">
              <HugeiconsIcon
                icon={SecurityCheckIcon}
                size={18}
                strokeWidth={1.5}
              />
            </span>
            <span className="text-sm">
              <span className="block font-medium">{background.name}</span>
              <span className="mt-0.5 block text-muted-foreground">
                {background.detail} {background.who}.
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* The reference's rule, whose first segment is solid and the rest a
          hairline. Drawn as each cell's own top border rather than as one line
          under the row, which is what lets the first quarter differ without a
          second element — and what keeps the rule continuous, since the columns
          are spaced by padding rather than by a gap. */}
      <ul className="mt-14 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
        {claims.map((c, i) => (
          <li
            key={c.title}
            className={cn(
              // Row gap only. A column gap would break the rule into four
              // segments, and the rule running unbroken across the whole width
              // is the half of this shape worth copying.
              "border-t pt-6 sm:pr-8",
              i === 0 ? "border-foreground" : "border-border",
            )}
          >
            <HugeiconsIcon
              icon={c.icon}
              size={20}
              strokeWidth={1.5}
              className="text-primary-ink"
            />
            <p className="mt-4 text-base font-medium">{c.title}</p>
            <p className="mt-2 max-w-[34ch] text-sm text-muted-foreground">
              {c.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
