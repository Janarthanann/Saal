"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import { reach } from "@/components/reach";
import { lessonLengths, type Length, type Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

// Three weeks of a tutor's open slots, written out rather than generated: there
// is no backend, and a grid built from `new Date()` would show a different week
// to every buyer who opened the demo.
export const weeks = [
  {
    label: "June 8 – 14",
    days: [
      { name: "Mon", date: 8, slots: ["9:00 AM", "4:30 PM", "6:00 PM"] },
      { name: "Tue", date: 9, slots: ["4:00 PM", "7:30 PM"] },
      {
        name: "Wed",
        date: 10,
        slots: ["10:00 AM", "3:30 PM", "5:00 PM", "6:30 PM"],
      },
      { name: "Thu", date: 11, slots: ["4:30 PM"] },
      { name: "Fri", date: 12, slots: ["9:30 AM", "1:00 PM", "5:30 PM"] },
      { name: "Sat", date: 13, slots: ["10:30 AM", "12:00 PM"] },
      { name: "Sun", date: 14, slots: [] },
    ],
    exam: null as string | null,
  },
  {
    label: "June 15 – 21",
    days: [
      { name: "Mon", date: 15, slots: ["4:00 PM", "6:00 PM"] },
      { name: "Tue", date: 16, slots: ["9:00 AM", "5:00 PM"] },
      { name: "Wed", date: 17, slots: ["3:00 PM"] },
      { name: "Thu", date: 18, slots: ["4:30 PM", "6:30 PM"] },
      { name: "Fri", date: 19, slots: ["10:00 AM", "2:00 PM", "5:00 PM"] },
      { name: "Sat", date: 20, slots: ["11:00 AM"] },
      { name: "Sun", date: 21, slots: ["1:00 PM", "4:00 PM"] },
    ],
    exam: "AP exam week",
  },
  {
    label: "June 22 – 28",
    days: [
      { name: "Mon", date: 22, slots: ["9:30 AM", "4:00 PM"] },
      { name: "Tue", date: 23, slots: ["4:30 PM", "6:00 PM", "7:30 PM"] },
      { name: "Wed", date: 24, slots: ["10:00 AM", "5:30 PM"] },
      { name: "Thu", date: 25, slots: [] },
      { name: "Fri", date: 26, slots: ["9:00 AM", "3:30 PM", "6:00 PM"] },
      { name: "Sat", date: 27, slots: ["10:00 AM", "12:30 PM"] },
      { name: "Sun", date: 28, slots: ["2:00 PM"] },
    ],
    exam: null,
  },
];

/** The id a slot button carries, written once so the grid's own two callers —
 *  the pre-picked opening slot and the button it draws — cannot drift apart.
 *  It was exported for a section that opened with a slot already chosen, and
 *  came back inside the module when that section was deleted. */
function slotId(
  week: (typeof weeks)[number],
  date: number,
  time: string,
) {
  return `${week.label}·${date}·${time}`;
}

// The list and its type live in `lib/data/plans.ts` now — a booked lesson has
// a length whether or not this grid is on screen, and `lib/data` may not import
// from a client component. Re-exported under the names four files already use.
export { lessonLengths as lengths, type Length } from "@/lib/data";

/** The day-parts a tutor takes students in, off the roster's own field rather
 *  than a second list that could disagree with it. */
export type Part = Tutor["availability"][number];

/** Which third of the day a written time falls in. The rail filters tutors on
 *  this and the grid draws them, so both have to read a clock the same way or a
 *  tutor found under Evenings opens on a profile full of nine in the morning. */
export function partOf(time: string): Part {
  const [h, rest] = time.split(":");
  const hour24 =
    rest.includes("PM") && h !== "12"
      ? Number(h) + 12
      : rest.includes("AM") && h === "12"
        ? 0
        : Number(h);
  return hour24 < 12 ? "morning" : hour24 < 17 ? "afternoon" : "evening";
}

/** A longer lesson needs a longer gap, so fewer of the week's slots survive.
 *  `parts` comes first: a tutor who teaches evenings has no nine o'clock to
 *  thin out in the first place. */
export function slotsFor(slots: string[], length: Length, parts?: Part[]) {
  const open =
    parts && parts.length
      ? slots.filter((s) => parts.includes(partOf(s)))
      : slots;
  if (length === 30) return open;
  if (length === 60) return open.filter((_, i) => i % 2 === 0);
  return open.filter((_, i) => i % 3 === 0);
}

/** The first slot a tutor has open in a given week, as the id the grid draws.
 *  A booking section that opens with nothing picked is a section whose summary
 *  reads "not picked yet" three times over. */
export function firstSlot(week: number, length: Length, parts?: Part[]) {
  for (const d of weeks[week].days) {
    const [slot] = slotsFor(d.slots, length, parts);
    if (slot) return slotId(weeks[week], d.date, slot);
  }
  return null;
}

/** The picked slot, if the grid can still draw it at this length — and
 *  otherwise nothing.
 *
 *  A longer lesson needs a longer gap, so `slotsFor` thins the week out: a
 *  6:00 PM picked at thirty minutes simply does not exist at sixty, and until
 *  this existed it stayed picked anyway. Both callers then printed a time in
 *  their summary that the grid beside it was no longer offering, and the
 *  booking page would have taken a card against it.
 *
 *  Nothing rather than the next slot along. Silently moving a booking from
 *  6:00 to 4:30 is the worse of the two failures — the grid visibly redraws
 *  with fewer chips in it, so a cleared pick reads as what it is. */
export function keepSlot(
  slot: string | null,
  length: Length,
  parts?: Part[],
) {
  if (!slot) return null;
  // Checked against the slot's own week rather than the one on screen: paging
  // forward to look at next week is browsing, not un-picking.
  const [label, date, time] = slot.split("\u00b7");
  const day = weeks
    .find((w) => w.label === label)
    ?.days.find((d) => String(d.date) === date);

  return day && slotsFor(day.slots, length, parts).includes(time) ? slot : null;
}

export function AvailabilityGrid({
  week,
  setWeek,
  length,
  setLength,
  picked,
  onPick,
  /** Left off, the grid draws every slot. A profile hands in the tutor's own
   *  day-parts, which is what makes their week theirs. */
  parts,
  className,
}: {
  week: number;
  setWeek: (i: number) => void;
  length: Length;
  setLength: (l: Length) => void;
  picked: string | null;
  onPick: (slot: string) => void;
  parts?: Part[];
  className?: string;
}) {
  const w = weeks[week];

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Centred once it wraps. Apart on one line the week reads from the
          left edge and the lengths from the right, which is the row saying
          they are two controls; stacked, that same rule leaves one flush left
          and one flush right with nothing between them to justify it. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-sm:justify-center">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous week"
            disabled={week === 0}
            onClick={() => setWeek(week - 1)}
            className="relative grid size-9 place-items-center rounded-lg press outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:text-muted-foreground"
          >
            <ChevronLeftIcon className="size-4" />
          </button>
          <p className="min-w-[8.5rem] text-center text-sm font-medium tabular-nums">
            {w.label}
          </p>
          <button
            type="button"
            aria-label="Next week"
            disabled={week === weeks.length - 1}
            onClick={() => setWeek(week + 1)}
            className="relative grid size-9 place-items-center rounded-lg press outline-none after:absolute after:-inset-0.5 after:content-[''] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:text-muted-foreground"
          >
            <ChevronRightIcon className="size-4" />
          </button>
        </div>

        <div
          role="radiogroup"
          aria-label="Lesson length"
          className="flex gap-1 rounded-lg bg-accent p-1 sm:ml-auto"
        >
          {lessonLengths.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={length === l}
              onClick={() => setLength(l)}
              className={cn(
                `h-9 rounded-md px-3 text-sm font-medium tabular-nums press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
                length === l
                  ? "bg-card text-foreground shadow-soft active:shadow-none"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l} min
            </button>
          ))}
        </div>
      </div>

      {w.exam && (
        <p className="mt-4 rounded-lg bg-amber-400/15 px-3 py-2 text-sm text-amber-700">
          {w.exam}. Slots this week are held for revision, and a lesson will not
          be booked on the morning of a test.
        </p>
      )}

      {/* The scroller carries -my-2 py-2 and the margin above it sits on a
          wrapper: `overflow-x-auto` computes overflow-y to `auto` as well, and
          each slot chip's `reach` hangs 2px past the 36px it is drawn at, so
          the week became a grid you could scroll up and down by two pixels. */}
      <div className="mt-5 min-w-0">
        {/* A floor under the column rather than seven forced into the width.
            Measured at 320, `grid-cols-7` gave each day 29px and every chip in
            the week — "6 PM" included — broke to two lines and spilled out of
            its own 36px. Seven wall-clock times do not fit a phone at any
            padding: "10:30 AM" wants 42px at 11px type and the column could
            not reach 31. So the column takes a 3.5rem floor and the week
            scrolls, which is what `overflow-x-auto` was already here for. The
            floor is what lets the type stay on the scale: at 56px the column
            holds "10:30 AM" at the named 12px step, so nothing here has to
            drop to an off-scale 11;
            where there is room the 1fr spends it and the seven sit level, as
            before. */}
        <div className="no-scrollbar -mx-1 -my-2 grid auto-cols-[minmax(3.5rem,1fr)] grid-flow-col gap-1 overflow-x-auto px-1 py-2">
          {w.days.map((d) => {
            const slots = slotsFor(d.slots, length, parts);
            return (
              <div key={d.date} className="min-w-0">
                <p className="text-center text-xs text-muted-foreground">
                  {d.name}
                </p>
                <p className="mt-0.5 text-center text-sm font-medium tabular-nums">
                  {d.date}
                </p>
                <div className="mt-3 flex flex-col gap-1.5">
                  {slots.length ? (
                    slots.map((s) => {
                      const id = slotId(w, d.date, s);
                      const on = picked === id;
                      return (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={on}
                          onClick={() => onPick(id)}
                          className={cn(
                            `h-9 rounded-md px-1 text-xs font-medium whitespace-nowrap tabular-nums press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:rounded-[8px] ${reach}`,
                            on
                              ? "bg-primary text-primary-foreground hover:bg-primary/80"
                              : "bg-accent text-foreground hover:bg-muted",
                          )}
                        >
                          {s.replace(":00", "")}
                        </button>
                      );
                    })
                  ) : (
                    <span
                      aria-hidden
                      className="h-9 rounded-md border border-dashed border-border"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
