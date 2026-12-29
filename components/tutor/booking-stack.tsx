"use client";

import { useState } from "react";

import {
  AvailabilityGrid,
  firstSlot,
  keepSlot,
  type Length,
} from "@/components/tutor/availability-grid";
import {
  BookingForm,
  BookingSummary,
  goals,
} from "@/components/tutor/booking-panel";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

/** The booking flow itself: the week runs the full width of the panel, and the
 *  form and its running total split the foot.
 *
 *  Two sections frame it with their own heading — the profile's Book a lesson
 *  and the home page's Book a first lesson. The geometry lives here rather than
 *  in either of them, because a layout kept in two files is a layout that ends
 *  up being two layouts. */
export function BookingStack({
  tutor,
  /** Off where the panel is a column rather than the page: the form and its
   *  running total split a 41rem measure into two of nothing, and a total is
   *  read after the answers anyway. */
  split = true,
  className,
}: {
  tutor: Tutor;
  split?: boolean;
  className?: string;
}) {
  const [week, setWeek] = useState(0);
  const [length, setLength] = useState<Length>(30);
  // Opened on the tutor's own first free half hour rather than on nothing, so
  // the summary at the foot is filled in and Confirm is live on first paint.
  const [slot, setSlot] = useState<string | null>(() =>
    firstSlot(0, 30, tutor.availability),
  );
  const [goal, setGoal] = useState<string | null>(goals[0].id);
  const [note, setNote] = useState("");

  return (
    // One grid for the whole panel rather than a band with a grid under it,
    // because the running total has to sit in two different places and the DOM
    // may only hold it once. Side by side it is the right-hand column of the
    // foot; in one column it is the first thing in the panel, so what is being
    // booked — who, when, and that today costs nothing — is read before the
    // slot is picked rather than after the confirm button has gone past.
    //
    // Written first here and placed by grid line at lg, which is the only way
    // round that works: `order` would leave it last for a screen reader, and a
    // second copy behind a breakpoint would be two summaries of one booking.
    <div
      className={cn(
        "grid overflow-hidden rounded-lg border border-border",
        split && "lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)]",
        className,
      )}
    >
      <div
        className={cn(
          // Two insets around the summary card, inside the page's gutter: at
          // 320 that is 64px a side and 192 left for a name, a date and a
          // price. Both give a little back under 375.
          "border-b border-border bg-accent p-5 max-[374px]:p-3 sm:p-8",
          split &&
            "lg:col-start-2 lg:row-start-2 lg:border-t lg:border-b-0 lg:border-l",
        )}
      >
        <div className="rounded-lg bg-card p-5 shadow-soft max-[374px]:p-4 sm:p-6">
          <BookingSummary
            tutor={tutor}
            slot={slot}
            length={length}
            goal={goal}
          />
        </div>
      </div>

      <div
        // p-2 under sm. The week is the one thing in this panel that wants
        // the whole width, and the padding it gives up is a column and a half
        // of days.
        // min-w-0 or the week never scrolls: a grid cell is `min-width: auto`,
        // so the column floor inside it grows the cell, the panel and the page
        // instead of overflowing into its own scroller. Measured without it,
        // this panel was 432px wide on a 320px screen.
        className={cn(
          "min-w-0 p-5 max-sm:p-2 sm:p-8",
          split && "lg:col-span-2 lg:row-start-1",
        )}
      >
        <AvailabilityGrid
          week={week}
          setWeek={setWeek}
          length={length}
          // The slot is re-checked against the new length rather than left
          // standing, or the summary beside this grid goes on naming a time
          // the grid has stopped drawing. See `keepSlot`.
          setLength={(l) => {
            setLength(l);
            setSlot(keepSlot(slot, l, tutor.availability));
          }}
          picked={slot}
          onPick={(s) => setSlot(s === slot ? null : s)}
          parts={tutor.availability}
        />
      </div>

      <div
        className={cn(
          "border-t border-border p-5 sm:p-8",
          split && "lg:col-start-1 lg:row-start-2",
        )}
      >
        <BookingForm
          tutor={tutor}
          slot={slot}
          length={length}
          goal={goal}
          setGoal={setGoal}
          note={note}
          setNote={setNote}
        />
      </div>
    </div>
  );
}
