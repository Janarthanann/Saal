import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import {
  Calendar03Icon,
  Package01Icon,
  RepeatIcon,
  Time04Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { PlanPrice } from "@/components/site/plan-price";
import { plans, type PlanId } from "@/lib/data";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

/** One glyph per plan.
 *
 *  Here rather than on `Plan` itself, which is the split `check-glyphs.ts`
 *  already makes: `lib/data` holds what is true about a plan, a component holds
 *  how it is drawn, and an icon import in a data file drags a rendering
 *  dependency into the one folder that has managed without one. This is also
 *  the only page that draws these with glyphs — the checkout's tiles and the
 *  four cards on /pricing both go without — so a shared file would have one
 *  reader. */
const glyphs: Record<PlanId, typeof Time04Icon> = {
  first: Time04Icon,
  single: Calendar03Icon,
  weekly: RepeatIcon,
  pack: Package01Icon,
};

export function ProfileLessons({
  tutor,
  className,
}: {
  tutor: Tutor;
  className?: string;
}) {
  return (
    // One box with rules in it, not four cards in a stack. Four borders is four
    // objects to look at and compare against each other; these four are one
    // offer — the same tutor's hour, priced four ways.
    //
    // The four come from `lib/data/plans.ts`, which is the list the checkout
    // charges from and the list /pricing draws its cards from. This file kept
    // its own copy of them for a while — four titles, four blurbs and its own
    // arithmetic for the pack — and the two agreed right up until either was
    // edited.
    //
    // Each row opens the checkout, and carries which row it was. They were dead
    // for a while and the reason was a real one: all four pointed at #book,
    // which is to say all four were the same link. The panel down there takes a
    // slot, a length and a goal and knows nothing about which price sent
    // somebody to it, so picking the pack and picking the free half hour landed
    // in the same place at the same thirty minutes — a hover lighting up four
    // choices that resolve to one action, which is the interface promising a
    // distinction it does not keep. `/book/[slug]?plan=` is what answers that
    // objection rather than avoiding it.
    //
    // overflow-hidden, because the hover fill on the first and last rows would
    // otherwise square off the corners the box just rounded. The rows pay for
    // that with an inset focus ring rather than the default outline: an outline
    // is drawn outside the border box, and on a row running edge to edge those
    // are the exact pixels this clips — keyboard focus landed on the top row
    // and drew one green line under it and nothing else.
    <ul
      className={cn(
        "flex flex-col divide-y divide-border overflow-hidden rounded-lg border border-border bg-card",
        className,
      )}
    >
      {plans.map((plan) => (
        <li key={plan.id}>
          <Link
            href={`/book/${tutor.slug}?plan=${plan.id}`}
            // A rung down on the phone, and the glyph with it. The 48px
            // square, its `gap-5` and the row's `p-6` spent 166px of a 320
            // screen between the card's edge and the first letter, which left
            // *The same hour every week, held until you give it up* running at
            // seventeen characters a line. At `p-5`, `gap-4` and `size-10` the
            // same line gets 174px. Everything steps back up at `sm`.
            className="group relative flex gap-4 p-5 transition-colors outline-none hover:bg-accent active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:gap-5 sm:p-6"
          >
            {/* The row rests on the card and hovers to accent, which is where
                this square already sits — so it steps down with the row rather
                than dissolving into it. Both move one rung, together. */}
            <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-accent text-primary-ink transition-colors group-hover:bg-muted group-active:bg-secondary sm:size-12">
              <HugeiconsIcon
                icon={glyphs[plan.id]}
                size={22}
                strokeWidth={1.5}
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base font-medium">{plan.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{plan.line}</p>
              {/* The price sits further off its description than the two lines
                  above it sit from each other. It is the row's answer, not the
                  third line of its copy, and the gap is what says so.

                  `quotedAt` rather than a length picked here: nothing on this
                  page has asked how long a lesson should be yet, so each plan
                  names the length its own headline figure is honest at. */}
              <p className="mt-4 text-sm tabular-nums">
                <PlanPrice
                  plan={plan.id}
                  rate={tutor.rate}
                  minutes={plan.quotedAt}
                />
              </p>
            </div>
            {/* Only under the pointer. Four arrows standing in a stack read as
                four destinations to weigh against each other, and this box is
                one offer priced four ways — at rest the rules do the dividing.
                Set against the row's own padding so it lines up with the title
                beside it, and aria-hidden because the link's text has already
                said where the row goes. */}
            <ArrowUpRightIcon
              aria-hidden
              className="absolute top-6 right-6 size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
