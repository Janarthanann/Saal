"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { BookReceipt } from "@/components/book/book-receipt";
import type { Booking } from "@/components/book/book-state";
import { calendarFile, slotParts } from "@/components/tutor/booking-panel";
import { chargedToday, planById, type Tutor } from "@/lib/data";

/** The booking's own number, derived from what was booked rather than rolled.
 *
 *  `Math.random()` here would be a different string on the server and in the
 *  browser, which React calls a hydration error and a buyer calls a red
 *  console. Derived, it is stable across a re-render and different for every
 *  slot — which is all a reference has ever had to be. */
function reference(tutor: Tutor, slot: string | null) {
  const seed = `${tutor.slug}${slot ?? ""}`;
  let n = 0;
  for (const ch of seed) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  return n.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}

/** What the flow resolves into: the booking read back, a calendar file that is
 *  really a calendar file, and a link that really copies. */
export function BookDone({
  tutor,
  booking,
  promo,
}: {
  tutor: Tutor;
  booking: Booking;
  promo: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const first = tutor.name.split(" ")[0];
  const plan = planById(booking.plan);
  const { total } = chargedToday(plan, tutor.rate, booking.length, promo);
  const { date, time } = slotParts(booking.slot);
  const ref = reference(tutor, booking.slot);
  const url = `https://saal.com/lesson/${ref.toLowerCase()}`;

  const download = () => {
    const file = calendarFile(
      tutor,
      booking.slot,
      booking.length,
      `${plan.title}, ${booking.length} minutes with ${tutor.name}. Reference ${ref}.`,
    );
    if (!file) return;
    const href = URL.createObjectURL(
      new Blob([file], { type: "text/calendar;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = href;
    a.download = `saal-lesson-${tutor.slug}.ics`;
    a.click();
    URL.revokeObjectURL(href);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard refused. The address is printed below either way.
    }
    setCopied(true);
  };

  return (
    <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-14 lg:p-14">
      <div className="flex flex-col">
        <span className="grid size-12 place-items-center rounded-full bg-primary/5 text-primary-ink">
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            size={24}
            strokeWidth={1.5}
          />
        </span>

        <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
          June {date}, {time} is booked
        </h2>
        <p className="mt-4 max-w-[46ch] text-base text-muted-foreground">
          {first} has the slot and your note, and a confirmation is on its way
          to{" "}
          <span className="font-medium text-foreground">
            {booking.learner.email}
          </span>
          .{" "}
          {total === 0
            ? "Nothing was charged."
            : booking.payWhen === "after"
              ? "Your card is held and nothing is taken until the lesson has happened."
              : "The card is charged once the tutor confirms."}
        </p>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-6">
          <div>
            <dt className="text-xs tracking-widest text-muted-foreground uppercase">
              Reference
            </dt>
            <dd className="mt-1 font-mono text-sm tabular-nums">{ref}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-widest text-muted-foreground uppercase">
              Learner
            </dt>
            <dd className="mt-1 text-sm font-medium">
              {booking.learner.name}
              <span className="font-normal text-muted-foreground">
                {" · "}
                {booking.learner.level}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={download}>
            <HugeiconsIcon icon={Calendar03Icon} size={16} strokeWidth={1.5} />
            Add to calendar
          </Button>
          <Button variant="outline" onClick={copy}>
            <HugeiconsIcon
              icon={copied ? Tick02Icon : Copy01Icon}
              size={16}
              strokeWidth={1.5}
            />
            {copied ? "Link copied" : "Copy the lesson link"}
          </Button>
        </div>

        <p className="mt-4 rounded-sm bg-accent px-3 py-2 font-mono text-xs break-all text-muted-foreground">
          {url.replace("https://", "")}
        </p>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm">
          <Link
            href="/dashboard"
            className="font-medium text-primary-ink underline-offset-4 hover:underline"
          >
            See it in your lessons
          </Link>
          <Link
            href={`/tutors/${tutor.slug}`}
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to {first}&rsquo;s profile
          </Link>
        </div>
      </div>

      {/* The same receipt, minus the code field it can no longer be given. It
          is read back rather than summarised: a confirmation that restates the
          booking in new words is a second chance to disagree with itself. */}
      <BookReceipt
        tutor={tutor}
        booking={booking}
        promo={promo}
        className="self-start"
      />
    </div>
  );
}
