import { type ReactNode } from "react";

import { Money } from "@/components/site/currency";
import {
  lessonCost,
  packLessons,
  packPaidLessons,
  plans,
  type PlanId,
} from "@/lib/data";

/** The line each plan column closes on, under its charged-today figure.
 *
 *  Extracted the moment a second reading of the section needed it, rather than
 *  at the third: three columns of the same four sentences, hand-copied into
 *  three files, is three places for a rate to be described differently — and
 *  the drift would be invisible until somebody put two versions side by side,
 *  which is the one thing the switch made easy.
 *
 *  Keyed on `plan.id` and never on the shape of a receipt. Asking *does this
 *  plan have a negative line?* was the first way this was written, and it is
 *  true of the pack, whose tenth lesson is free, and just as true of the first
 *  lesson, whose half hour is — so the first-lesson column advertised the
 *  pack's saving. */
export function planNotes(
  rate: number,
  length: number,
): Record<PlanId, ReactNode> {
  const weekly = plans.find((p) => p.id === "weekly")?.after?.(rate, length);

  // Each one runs long enough that its second line is not a two-word orphan
  // under a full one, at the four-column width and again at 375. The words
  // added are the ones the column had left unsaid rather than padding: how
  // often the first lesson is free, what happens after a single one, which
  // week is the last billed one, and when the pack's saving actually lands.
  //
  // Four sentences of the same length in a row is the other way this reads
  // templated, so the shapes differ — a clause, a second sentence, an `and`,
  // a participle.
  return {
    first: (
      <>Off the first lesson with any tutor, once for each one you meet.</>
    ),
    single: <>No card is kept. Book the next one when your week allows it.</>,
    weekly: weekly ? (
      <>
        Then <Money amount={weekly.amount} per={weekly.per} />, and the week you stop
        is the last one charged.
      </>
    ) : null,
    pack: (
      <>
        <Money amount={lessonCost(rate, length)} /> back against {packLessons}{" "}
        lessons paid as {packPaidLessons}, taken off the price today.
      </>
    ),
  };
}
