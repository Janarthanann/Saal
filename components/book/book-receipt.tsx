"use client";

import { useState } from "react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Input } from "@/components/ui/input";
import { Money } from "@/components/site/currency";
import { Face } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import { reach } from "@/components/reach";
import { slotParts } from "@/components/tutor/booking-panel";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import type { Booking } from "@/components/book/book-state";
import { chargedToday, planById, promoCode, type Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

const placeLine = { online: "Online", "in-person": "At your table" } as const;

/** One line of the read-back. Muted label, answer in ink, and an unanswered
 *  question steps its answer down to muted rather than leaving the row blank —
 *  a row that empties as you go back through the steps reads as something
 *  having broken. */
function Row({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          "text-right text-sm font-medium",
          !value && "font-normal text-muted-foreground",
        )}
      >
        {value ?? "Not picked yet"}
      </dd>
    </div>
  );
}

/** The running receipt: who, what, when, and what it comes to.
 *
 *  Every figure in it is solved rather than written. The rows come off the
 *  plan, the subtotal is their sum, the discount is the difference between that
 *  sum and the discounted one, and the total is what is left — so there is no
 *  arrangement of plan, length and code that can print rows which do not add up
 *  to the line under them. */
export function BookReceipt({
  tutor,
  booking,
  promo,
  setPromo,
  className,
}: {
  tutor: Tutor;
  booking: Booking;
  /** Lifted, because the confirmation has to read back the same discount the
   *  flow was closed on. */
  promo: boolean;
  setPromo?: (on: boolean) => void;
  className?: string;
}) {
  const [code, setCode] = useState("");
  const [refused, setRefused] = useState(false);

  const plan = planById(booking.plan);
  const { lines, subtotal, discount, total } = chargedToday(
    plan,
    tutor.rate,
    booking.length,
    promo,
  );
  const after = plan.after?.(tutor.rate, booking.length);
  const { date, time } = slotParts(booking.slot);

  const apply = () => {
    const ok = code.trim().toUpperCase() === promoCode;
    setPromo?.(ok);
    setRefused(!ok);
  };

  return (
    <div className={cn("rounded-lg bg-card p-6 shadow-soft sm:p-7", className)}>
      <h2 className="text-base font-medium">Your booking</h2>

      {/* The line item. A checkout's is a product with a thumbnail; here it is
          a person, and the two lines under the name are the two a parent
          compared tutors on in the first place. */}
      <div className="mt-5 flex items-center gap-3">
        <Face
          hash={tutor.face}
          alt={tutor.name}
          size={48}
          className="size-12"
        />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2 text-base font-medium">
            {tutor.name}
            {tutor.verified && <VerifiedBadge />}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Stars value={tutor.rating} size="size-3.5" />
            <span className="tabular-nums">
              {tutor.rating.toFixed(1)} ({tutor.reviews})
            </span>
          </p>
        </div>
      </div>

      <dl className="mt-5 divide-y divide-border border-y border-border">
        <Row label="Time" value={date ? `June ${date}, ${time}` : null} />
        <Row label="Length" value={`${booking.length} minutes`} />
        <Row label="Booking" value={plan.title} />
        <Row label="Where" value={placeLine[booking.learner.place]} />
      </dl>

      {/* The reference's discount field, with its inline Apply. Kept because
          this product has one — the code is on the site's own promotions and
          it is the only control on the page that can refuse an answer without
          a step being blocked by it.
          Drawn only where it can be answered. The confirmation mounts this
          same receipt to read the booking back, and a disabled text field
          under a booking that is already made is chrome asking to be operated
          after the fact. The discount it won still prints, in the totals. */}
      {setPromo && (
        <div className="mt-6">
          <label htmlFor="promo" className="text-sm font-medium">
            Promo code
          </label>
          <div
            className={cn(
              "mt-2 flex items-center rounded-lg border bg-background pr-1 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
              refused ? "border-destructive" : "border-input",
            )}
          >
            <Input
              id="promo"
              value={code}
              disabled={promo}
              placeholder="Have one?"
              aria-invalid={refused}
              aria-describedby="promo-note"
              onChange={(e) => {
                setCode(e.target.value);
                setRefused(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  apply();
                }
              }}
              // The border, the ring and the rounding are the wrapper's, so the
              // field inside it draws none of its own.
              // The value is uppercased because a code is; the placeholder is not,
              // because "HAVE ONE?" shouted at a reader is the field asking a
              // question in a voice nothing else on the page uses.
              className="h-10 border-0 bg-transparent uppercase placeholder:normal-case focus-visible:border-0 focus-visible:ring-0 disabled:bg-transparent disabled:opacity-100"
            />
            {promo ? (
              <button
                type="button"
                onClick={() => {
                  setPromo?.(false);
                  setCode("");
                }}
                className={`${reach} shrink-0 rounded-control px-3 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50`}
              >
                Remove
              </button>
            ) : (
              <button
                type="button"
                onClick={apply}
                disabled={!code.trim()}
                className={`${reach} shrink-0 rounded-control px-3 text-sm font-medium text-primary-ink transition-colors outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:text-muted-foreground`}
              >
                Apply
              </button>
            )}
          </div>
          <p
            id="promo-note"
            role={refused ? "alert" : undefined}
            className={cn(
              "mt-2 text-xs",
              refused
                ? "font-medium text-destructive"
                : promo
                  ? "font-medium text-primary-ink"
                  : "text-muted-foreground",
            )}
          >
            {refused
              ? "That code has expired or was mistyped."
              : promo
                ? `${promoCode} is on — ten percent off today's total.`
                : "Try FIRST10."}
          </p>
        </div>
      )}

      {/* Label left, figure right, and neither one wraps the other's way: a
          price may never break across two lines and a label may, so the figure
          carries `whitespace-nowrap` and the label carries `min-w-0` to let it.
          This is the shape the quality floor names — a label-plus-figure row
          inside a panel — and the reason it is not simply `flex-wrap` is that a
          wrapped `justify-between` row drops its figure to the left margin,
          which on a receipt reads as a second label. */}
      <dl className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm">
        {lines.map((l) => (
          <div
            key={l.label}
            className="flex items-baseline justify-between gap-4"
          >
            <dt className="min-w-0 text-muted-foreground">{l.label}</dt>
            <dd className="tabular-nums whitespace-nowrap">
              {l.amount < 0 ? (
                <span className="text-primary-ink">
                  −<Money amount={-l.amount} />
                </span>
              ) : (
                <Money amount={l.amount} />
              )}
            </dd>
          </div>
        ))}

        {discount > 0 && (
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted-foreground">
              {promoCode} <span className="tabular-nums">(10%)</span>
            </dt>
            <dd className="text-primary-ink tabular-nums whitespace-nowrap">
              −<Money amount={discount} />
            </dd>
          </div>
        )}

        {/* The reference's last line, bolder than the ones above it. Here it is
            a size step as well: it is the only number on the page a visitor is
            being asked to agree to. */}
        <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3 text-base">
          <dt className="min-w-0 font-medium">Charged today</dt>
          <dd className="font-medium tabular-nums whitespace-nowrap">
            <Money amount={total} />
          </dd>
        </div>

        {after && (
          <div className="flex items-baseline justify-between gap-4">
            <dt className="min-w-0 text-muted-foreground">Then every week</dt>
            <dd className="tabular-nums whitespace-nowrap">
              <Money amount={after.amount} per={after.per} />
            </dd>
          </div>
        )}
      </dl>

      {total === 0 && subtotal === 0 && (
        <p className="mt-5 flex gap-2 text-sm text-muted-foreground">
          <HugeiconsIcon
            icon={Tick02Icon}
            size={16}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-primary-ink"
          />
          No card is asked for to hold this one.
        </p>
      )}
    </div>
  );
}
