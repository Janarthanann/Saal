"use client";

import { useRef, useState } from "react";

import { BookAfter } from "@/components/book/book-after";
import { BookFlow } from "@/components/book/book-flow";
import { BookHead } from "@/components/book/book-head";
import {
  checkStep,
  defaultCard,
  defaultLearner,
  policyPreTicked,
  steps,
  type Booking,
  type Errors,
  type StepId,
} from "@/components/book/book-state";
import { firstSlot, keepSlot } from "@/components/tutor/availability-grid";
import { goals } from "@/components/tutor/booking-panel";
import { chargedToday, planById, type PlanId, type Tutor } from "@/lib/data";

export function BookCheckout({
  tutor,
  /** Which of the four the page opens on, from `?plan=` — the profile's price
   *  list links in here one row at a time and the row has to survive the
   *  crossing. Free first lesson where nothing said otherwise, which is the
   *  offer the whole site leads with. */
  plan = "first",
}: {
  tutor: Tutor;
  plan?: PlanId;
}) {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [promo, setPromo] = useState(false);
  const [booking, setBooking] = useState<Booking>(() => ({
    week: 0,
    length: 30,
    // Opened on this tutor's own first free half hour rather than on nothing,
    // which is what the profile's panel does and for the same reason: a
    // receipt whose every row reads "not picked yet" is a page that looks
    // broken before it has been touched.
    slot: firstSlot(0, 30, tutor.availability),
    plan,
    goal: goals[0].id,
    note: "",
    learner: defaultLearner(tutor),
    payWhen: "now",
    card: defaultCard(tutor),
    policy: policyPreTicked,
  }));

  const flow = useRef<HTMLDivElement>(null);

  /** Whether the card question is even asked. Off the total rather than off the
   *  plan: a first lesson of exactly thirty minutes comes to nothing, and a
   *  card form over a zero is a page asking for a number it will not use. */
  const paid =
    chargedToday(planById(booking.plan), tutor.rate, booking.length, promo)
      .total > 0;

  const set = (patch: Partial<Booking>) => {
    const next = { ...booking, ...patch };
    // A longer lesson thins the week out, so the slot picked at thirty minutes
    // may not be one the grid still draws at ninety. Re-checked here rather
    // than left standing: everything downstream — the receipt, the total, the
    // card — is written against a time, and a time the grid is no longer
    // offering is a booking that cannot be made.
    if (patch.length !== undefined) {
      next.slot = keepSlot(next.slot, next.length, tutor.availability);
    }
    setBooking(next);
    // Re-checked only once something has already been refused, so a message
    // clears the moment the field it names is right. Running it before that
    // would put an error under a card number at its first digit.
    if (Object.keys(errors).length) {
      setErrors(checkStep(steps[step].id as StepId, next, paid));
    }
  };

  /** Scroll the flow back into view. The panel above the fold changes wholesale
   *  on every step, and a visitor who answered the last question at the foot of
   *  a long week grid would otherwise meet the next one already scrolled past. */
  const reveal = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    flow.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const next = () => {
    const found = checkStep(steps[step].id as StepId, booking, paid);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStep(step + 1);
    reveal();
  };

  const goTo = (i: number) => {
    setErrors({});
    setStep(i);
    reveal();
  };

  return (
    <main id="content" className="flex flex-col gap-14 pt-8 sm:gap-20 sm:pt-12">
      <BookHead tutor={tutor} step={step} goTo={goTo} />

      {/* The anchor sits on the wrapper rather than inside the section, so the
          scroll lands on the top edge of the card and not on whichever heading
          the current step happens to open with. */}
      <div ref={flow} className="scroll-mt-24">
        <BookFlow
          tutor={tutor}
          booking={booking}
          set={set}
          errors={errors}
          step={step}
          onBack={() => goTo(step - 1)}
          onNext={next}
          promo={promo}
          setPromo={setPromo}
        />
      </div>

      <BookAfter tutor={tutor} />
    </main>
  );
}
