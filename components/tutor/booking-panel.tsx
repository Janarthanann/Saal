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
import { Textarea } from "@/components/ui/textarea";
import { Money } from "@/components/site/currency";
import { Face } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import type { Length } from "@/components/tutor/availability-grid";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

// Every hint is cut to hold one line in the narrowest tab the grid draws.
// One of four wrapping is worse than a long hint: the wrapped tab drops the
// row's baseline and the set stops reading as one control.
export const goals = [
  { id: "catch-up", label: "Catch up", hint: "A grade slipped" },
  { id: "get-ahead", label: "Get ahead", hint: "Next term's work" },
  { id: "test", label: "Test prep", hint: "A test date is set" },
  { id: "homework", label: "Homework", hint: "Weekly, with class" },
] as const;

export type BookingState = {
  tutor: Tutor;
  slot: string | null;
  length: Length;
  goal: string | null;
  setGoal: (g: string) => void;
  note: string;
  setNote: (n: string) => void;
};

export function slotParts(slot: string | null) {
  const [, date, time] = slot?.split("·") ?? [];
  return { date, time };
}

// The grid's three weeks are June 2026, and the 8th is a Monday there, which is
// what the column headings already say. Written down here because the calendar
// file is the one place the year has to be spelled out.
const YEAR = 2026;

/** "6:30 PM" as the 24-hour pair a calendar file wants. */
function clock24(time: string) {
  const [h, rest] = time.split(":");
  const minutes = rest.slice(0, 2);
  const pm = rest.includes("PM");
  const hour = pm && h !== "12" ? Number(h) + 12 : !pm && h === "12" ? 0 : Number(h);
  return [String(hour).padStart(2, "0"), minutes] as const;
}

const stamp = (date: string, h: string, m: string) =>
  `${YEAR}06${date.padStart(2, "0")}T${h}${m}00`;

/** The lesson as a real .ics, built in the browser and handed straight to the
 *  download. There is no backend to ask for one, and a calendar button that
 *  opens nothing is the dead control this whole build is written against.
 *
 *  Exported, because `/book/[slug]` closes on the same success card and a
 *  second copy of a calendar writer is a second set of timestamps to get
 *  wrong. `note` is what that page hands in: the panel books the free half
 *  hour and can say so outright, the booking page sells four plans and has to
 *  describe the one that was actually bought. */
export function calendarFile(
  tutor: Tutor,
  slot: string | null,
  length: Length,
  note = `${length} minutes. The first thirty are free.`,
) {
  const { date, time } = slotParts(slot);
  if (!date || !time) return null;

  const [h, m] = clock24(time);
  const end = new Date(YEAR, 5, Number(date), Number(h), Number(m) + length);
  const two = (n: number) => String(n).padStart(2, "0");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Saal//Lesson//EN",
    "BEGIN:VEVENT",
    `UID:8f3c21-${tutor.slug}@saal.com`,
    `DTSTAMP:${stamp(date, h, m)}`,
    `DTSTART:${stamp(date, h, m)}`,
    `DTEND:${YEAR}${two(end.getMonth() + 1)}${two(end.getDate())}T${two(end.getHours())}${two(end.getMinutes())}00`,
    `SUMMARY:Lesson with ${tutor.name}`,
    `DESCRIPTION:${note}`,
    `URL:https://saal.com/lesson/8f3c21`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

// The running total. Split from the form because the booking section's two
// versions put them in different places, and one component holding both would
// have to be told which half to draw.
export function BookingSummary({
  tutor,
  slot,
  length,
  goal,
  className,
}: Pick<BookingState, "tutor" | "slot" | "length" | "goal"> & {
  className?: string;
}) {
  const { date, time } = slotParts(slot);
  const chosen = goals.find((g) => g.id === goal);

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-center gap-3">
        <Face hash={tutor.face} alt={tutor.name} size={48} className="size-12" />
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

      <dl className="mt-6 divide-y divide-border border-t border-border text-sm">
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted-foreground">Time</dt>
          <dd className={cn("font-medium", !slot && "text-muted-foreground")}>
            {slot ? `June ${date}, ${time}` : "Not picked yet"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted-foreground">Length</dt>
          <dd className="font-medium tabular-nums">{length} minutes</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted-foreground">Goal</dt>
          <dd className={cn("font-medium", !chosen && "text-muted-foreground")}>
            {chosen ? chosen.label : "Not picked yet"}
          </dd>
        </div>
      </dl>

      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">First thirty minutes</dt>
          {/* Butter, the colour the sticker on the hero portrait wears for
              the same line: it is a price, and this is the one that is
              nothing. */}
          <dd className="rounded-lg bg-butter px-2 py-0.5 text-xs font-medium text-butter-ink">
            Free
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Any lesson after that</dt>
          <dd className="font-medium">
            <Money amount={tutor.rate} per="hr" />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 pt-2 text-base">
          <dt className="font-medium">Charged today</dt>
          <dd className="rounded-lg bg-sage px-2.5 py-0.5 text-sm font-medium text-sage-ink">
            <Money amount={0} />
          </dd>
        </div>
      </dl>

      <ul className="mt-6 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
        <li className="flex gap-2">
          <HugeiconsIcon
            icon={Tick02Icon}
            size={16}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-primary-ink"
          />
          No card is asked for until you book a paid lesson.
        </li>
        <li className="flex gap-2">
          <HugeiconsIcon
            icon={Tick02Icon}
            size={16}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-primary-ink"
          />
          A paid lesson is refundable for 24 hours after it ends.
        </li>
      </ul>
    </div>
  );
}

/** Goal, note, confirm — and the success card that replaces all three. */
export function BookingForm({
  tutor,
  slot,
  length,
  goal,
  setGoal,
  note,
  setNote,
  className,
}: BookingState & { className?: string }) {
  // @container on the root, because the goal tabs below switch on the panel's
  // width rather than the window's — see the row's own comment.
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const ready = Boolean(slot && goal);
  const { date, time } = slotParts(slot);

  const download = () => {
    const file = calendarFile(tutor, slot, length);
    if (!file) return;
    const url = URL.createObjectURL(
      new Blob([file], { type: "text/calendar;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `saal-lesson-${tutor.slug}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `https://saal.com/lesson/8f3c21?tutor=${tutor.slug}`,
      );
    } catch {
      // Clipboard refused. The link is on screen either way.
    }
    setCopied(true);
  };

  if (done) {
    return (
      <div className={cn("@container flex flex-col", className)}>
        <span className="grid size-12 place-items-center rounded-full bg-primary/5 text-primary-ink">
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            size={24}
            strokeWidth={1.5}
          />
        </span>
        <h3 className="mt-5 text-2xl tracking-tight">
          June {date}, {time} is yours
        </h3>
        <p className="mt-3 max-w-[48ch] text-base text-muted-foreground">
          {tutor.name} is holding the slot and will read your note before it
          starts. Nothing is charged tonight.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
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

        <p className="mt-4 rounded-lg bg-accent px-3 py-2 font-mono text-xs break-all text-muted-foreground">
          saal.com/lesson/8f3c21
        </p>

        {/* The card was a dead end: a confirmed free half hour, two things to
            do with it, and no way on. What a parent does next is buy the
            lessons after it, and that is a different page — so it is offered
            here rather than left to be found back up the profile. */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={`/book/${tutor.slug}`}
            className="text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
          >
            Book the lessons after this one
          </Link>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setCopied(false);
            }}
            className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Book a different time
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("@container flex flex-col", className)}>
      <fieldset>
        <legend className="text-sm font-medium">
          What you want from the lesson
        </legend>
        <div
          role="radiogroup"
          aria-label="Lesson goal"
          // On the panel's own width, not the viewport's. This form sits in a
          // 493px column on the home split at lg and a 595px one at xl, and it
          // sits in a third width again on a tutor's profile — `lg:` reads the
          // window, which is the same number in all three. Four tabs need
          // about 576px before the hints wrap, so that is the query.
          className="mt-3 grid grid-cols-2 gap-2 @xl:grid-cols-4"
        >
          {goals.map((g) => (
            <button
              key={g.id}
              type="button"
              role="radio"
              aria-checked={goal === g.id}
              onClick={() => setGoal(g.id)}
              className={cn(
                "rounded-[14px] border p-3 text-left press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                goal === g.id
                  ? "border-primary-ink bg-primary/5"
                  : "border-border hover:bg-accent",
              )}
            >
              <span
                className={cn(
                  "block text-sm font-medium",
                  goal === g.id && "text-primary-ink",
                )}
              >
                {g.label}
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {g.hint}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="text-sm font-medium">
          Anything the tutor should read first
        </span>
        <Textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Last week's quiz came back at 62%, and quadratics are where it fell apart."
          // Three rows is 96px, and at a phone's measure the placeholder runs
          // to five lines and 120 — so the field opened with a scrollbar in it
          // and nothing typed yet. 128 under sm, not 120: the border is outside
          // the client box, so a height equal to the content still scrolls by
          // two. Three rows is right from sm up, where the sentence takes two.
          className="mt-2 resize-none max-sm:min-h-[8rem]"
        />
      </label>

      <Button
        size="lg"
        disabled={!ready}
        onClick={() => setDone(true)}
        // Disabled is lower ink rather than a faded fill: a half-opacity brand
        // pill still reads as the page's call to action, only smudged.
        className="mt-6 w-full disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
      >
        {slot
          ? goal
            ? "Confirm the free first lesson"
            : "Pick what the lesson is for"
          : "Pick a slot to carry on"}
      </Button>

      <Link
        href={`/book/${tutor.slug}`}
        className="press mt-5 self-start text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
      >
        Open the full booking page
      </Link>
    </div>
  );
}
