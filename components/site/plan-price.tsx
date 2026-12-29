"use client";

import { Money } from "@/components/site/currency";
import { chargedToday, planById, type PlanId } from "@/lib/data";

/** A plan's price and what it buys, on one line: **₹414** · 10 lessons.
 *
 *  Two pages set a plan's price inline — the checkout's plan step and the
 *  profile's price list — and this is the second use, so it is a component.
 *  What would have drifted is not the arithmetic, which `chargedToday` already
 *  owns, but the sentence around it: a zero written as *Free* on one page and
 *  *₹0* on the other is the same plan making two different offers.
 *
 *  `/pricing` deliberately does not use this. Its figure is a 4xl display
 *  number over an uppercase unit, and a shared component that had to serve both
 *  registers would be a prop for every difference between them.
 *
 *  Split weight rather than split size, which is the house line: the figure is
 *  the answer and carries the weight, the unit is muted at the same size. */
export function PlanPrice({
  plan,
  rate,
  /** The length being priced. The checkout passes the one the visitor picked so
   *  the figure moves under them; a list with no slot picked yet passes the
   *  plan's own `quotedAt`. */
  minutes,
}: {
  plan: PlanId;
  rate: number;
  minutes: number;
}) {
  const { total } = chargedToday(planById(plan), rate, minutes);

  return (
    <>
      <span className="font-medium">
        {/* Free rather than ₹0. The site's whole opening claim is that the
            first half hour costs nothing, and a currency symbol in front of a
            nought is a price where there is meant to be none. */}
        {total === 0 ? "Free" : <Money amount={total} />}
      </span>
      <span className="text-muted-foreground">
        {" · "}
        {planById(plan).unit(minutes)}
      </span>
    </>
  );
}
