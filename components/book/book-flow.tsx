"use client";

import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { BookDone } from "@/components/book/book-done";
import { BookReceipt } from "@/components/book/book-receipt";
import {
  StepLearner,
  StepLesson,
  StepPay,
  StepTime,
  type StepProps,
} from "@/components/book/book-steps";
import { steps, type StepId } from "@/components/book/book-state";
import { chargedToday, planById } from "@/lib/data";

const panels: Record<string, (p: StepProps) => React.ReactNode> = {
  time: StepTime,
  lesson: StepLesson,
  learner: StepLearner,
  pay: StepPay,
};

export function BookFlow({
  tutor,
  booking,
  set,
  errors,
  step,
  onBack,
  onNext,
  promo,
  setPromo,
}: StepProps & {
  step: number;
  onBack: () => void;
  onNext: () => void;
  promo: boolean;
  setPromo: (on: boolean) => void;
}) {
  const id = steps[step].id as StepId;
  const done = id === "done";
  const Panel = panels[id];

  const { total } = chargedToday(
    planById(booking.plan),
    tutor.rate,
    booking.length,
    promo,
  );
  const last = id === "pay";

  return (
    <section className={container}>
      {/* No overflow-hidden on the wrapper, which is the obvious way to make a
          split card clip its corners and the one thing that would stop the
          receipt sticking: an ancestor with a clipped overflow becomes the
          scroll container a sticky child is measured against, and that
          container never scrolls. The two halves round their own corners
          instead. */}
      <div className="grid rounded-lg border border-border lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)]">
        {done ? (
          <div className="lg:col-span-2">
            <BookDone tutor={tutor} booking={booking} promo={promo} />
          </div>
        ) : (
          <>
            {/* The tinted half, a rung below the page, against a right half a
                rung above it — which is the reference's darker-left, lighter-
                right seam read back in surfaces rather than in greys. */}
            <div className="rounded-t-lg border-b border-border bg-accent p-5 sm:p-8 lg:rounded-t-none lg:rounded-l-lg lg:border-r lg:border-b-0 lg:p-10">
              <BookReceipt
                tutor={tutor}
                booking={booking}
                promo={promo}
                setPromo={setPromo}
                className="lg:sticky lg:top-24"
              />
            </div>

            <div className="@container rounded-b-lg bg-card p-5 sm:p-8 lg:rounded-b-none lg:rounded-r-lg lg:p-10">
              <Panel
                tutor={tutor}
                booking={booking}
                set={set}
                errors={errors}
              />

              {/* The reference closes on one full-width primary button. Four
                  steps need a way back as well, and on the first one that way
                  back is off the page — to the profile the visitor came from,
                  which is the only honest destination for it. */}
              <div className="mt-10 flex flex-col-reverse gap-3 border-t border-border pt-8 @sm:flex-row @sm:items-center @sm:justify-between">
                {step === 0 ? (
                  <Button
                    variant="ghost"
                    render={<Link href={`/tutors/${tutor.slug}`} />}
                    nativeButton={false}
                  >
                    <ArrowLeftIcon data-icon="inline-start" />
                    Back to the profile
                  </Button>
                ) : (
                  <Button variant="ghost" onClick={onBack}>
                    <ArrowLeftIcon data-icon="inline-start" />
                    {steps[step - 1].label}
                  </Button>
                )}

                <Button size="lg" onClick={onNext} className="@sm:w-auto">
                  {last ? (
                    total === 0 ? (
                      "Confirm the booking"
                    ) : (
                      <span>
                        Pay <Money amount={total} /> and book
                      </span>
                    )
                  ) : (
                    <>
                      Continue
                      <ArrowRightIcon data-icon="inline-end" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
