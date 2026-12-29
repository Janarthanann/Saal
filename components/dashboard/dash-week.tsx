"use client";

import { useState } from "react";
import {
  Cancel01Icon,
  Location01Icon,
  RefreshIcon,
  VideoReplayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { JoinRoom } from "@/components/dashboard/join-room";
import { reach } from "@/components/reach";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import {
  AvailabilityGrid,
  firstSlot,
  keepSlot,
  weeks,
  type Length,
} from "@/components/tutor/availability-grid";
import { Button } from "@/components/ui/button";
import {
  account,
  cancelHours,
  freeMoves,
  learnerById,
  learnerLabel,
  learners,
  lessonState,
  say,
  subjectBySlug,
  times,
  tutorBySlug,
  whenLabel,
  type UpcomingLesson,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// The half of the product that only exists after money has changed hands.
//
// Five surfaces on this site promise what happens here — the FAQ, `steps.ts`,
// the checkout's policy tick, the confirmation's four facts, and the footer link
// that says *Your lessons*. All five state the same two rules and not one of
// them enforces either: move or cancel free up to twelve hours ahead, twice
// running, then half the rate. This is the first page where those are arithmetic
// rather than copy, and it is the whole reason the section is worth building —
// a policy nobody can exercise is a policy a buyer reads as filler.

/** A grid slot id back into the two fields a lesson stores. The ids are
 *  `week label · date · time` and every week the grid draws is in June, so the
 *  numeral is the day. Written here rather than in the grid because the grid
 *  has no idea what a booked lesson is. */
function slotFields(id: string) {
  const [, date, time] = id.split("·");
  return { date: Number(date), time };
}

/** Which of the grid's three weeks holds a day, so a reschedule opens on the
 *  week the lesson is already in rather than always on the first one. Falls
 *  back to the first: today is the Saturday before the grid starts, so a lesson
 *  tonight has no week to open on and the next one along is the right answer. */
function weekOf(date: number) {
  const found = weeks.findIndex((w) => w.days.some((d) => d.date === date));
  return found < 0 ? 0 : found;
}

export function DashWeek({
  lessons,
  cancelled,
  onMove,
  onCancel,
  onUndo,
  openId,
  setOpenId,
}: {
  lessons: UpcomingLesson[];
  /** Let go of, and still on the page. See `CancelledRow`. */
  cancelled: UpcomingLesson[];
  onMove: (id: string, date: number, time: string, minutes: Length) => void;
  onCancel: (id: string) => void;
  onUndo: (id: string) => void;
  /** Which row is open, held by the page rather than the row: the head's *Move
   *  it* button opens one from four hundred pixels above, and a row that owned
   *  its own disclosure could not be opened from outside itself. */
  openId: string | null;
  setOpenId: (id: string | null) => void;
}) {
  const [who, setWho] = useState<string | null>(null);
  const pick = <T extends { learner: string }>(list: T[]) =>
    who ? list.filter((l) => l.learner === who) : list;

  const shown = pick(lessons);
  // The filter has to reach the cancelled rows too. Without it, letting go of
  // one of Miles's lessons and then switching to the other learner left it
  // sitting under a filter it does not belong to.
  const gone = pick(cancelled);

  return (
    <section id="your-week" className={cn(container, "scroll-mt-24")}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[52ch]">
          <Eyebrow index={1}>Your week</Eyebrow>
          {/* One line, and the counting happens in the lede under it. Every
              other section head on this site is a short two-tone phrase with
              the facts in a paragraph below; a heading carrying its own
              subordinate clause sets four lines deep against a column with
              five hundred pixels of nothing beside it. */}
          <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
            Everything you have still got a say in
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            {lessons.length === 0
              ? "Nothing left in the week. Every slot you gave up went straight back into its tutor's grid."
              : `${say(lessons.length, true)} ${lessons.length === 1 ? "lesson" : "lessons"} booked, the first of them the one above. Move or cancel any of them free up to ${cancelHours} hours ahead, twice running.`}
          </p>
        </div>

        {/* Two learners in one household is the reason this control exists, and
            the reason the page can hold both audiences the site is written for
            without inventing a second visitor. A radiogroup rather than an
            accordion of filters: one option is always on, and clicking the one
            already chosen is meant to do nothing. */}
        {lessons.length > 0 && (
          <div
            role="radiogroup"
            aria-label="Whose lessons"
            className="flex shrink-0 gap-1 rounded-lg bg-accent p-1"
          >
            {[
              { id: null, label: "Everyone" },
              ...learners.map((l) => ({ id: l.id, label: learnerLabel(l) })),
            ].map((l) => (
              <button
                key={l.id ?? "all"}
                type="button"
                role="radio"
                aria-checked={who === l.id}
                onClick={() => {
                  setWho(l.id);
                  // A control that thins a list has to re-check what was picked
                  // out of it: an open reschedule panel on a row this filter
                  // removes would be a grid attached to nothing.
                  setOpenId(null);
                }}
                className={cn(
                  `h-9 rounded-md px-3 text-sm font-medium press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${reach}`,
                  who === l.id
                    ? "bg-card text-foreground shadow-soft active:shadow-none"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {shown.length > 0 || gone.length > 0 ? (
        <ul className="mt-10 flex flex-col gap-3">
          {shown.map((lesson) => (
            <Row
              key={lesson.id}
              lesson={lesson}
              open={openId === lesson.id}
              setOpen={(on) => setOpenId(on ? lesson.id : null)}
              onMove={onMove}
              onCancel={onCancel}
            />
          ))}
          {/* Under the live rows rather than in place of them, so the list a
              visitor is working in never reorders itself around something they
              have just taken out of it. */}
          {gone.map((lesson) => (
            <CancelledRow
              key={lesson.id}
              lesson={lesson}
              onUndo={() => onUndo(lesson.id)}
            />
          ))}
        </ul>
      ) : (
        // Named, because the filter is what emptied it — the same rule the
        // listing's zero-result state is built on.
        <p className="mt-10 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          {lessons.length === 0
            ? "Nothing booked. Every tutor you have worked with is in Saved below."
            : `Nothing booked for ${learnerById(who ?? "").name} this week.`}
        </p>
      )}
    </section>
  );
}

type Open = null | "move" | "cancel";

function Row({
  lesson,
  open,
  setOpen,
  onMove,
  onCancel,
}: {
  lesson: UpcomingLesson;
  open: boolean;
  setOpen: (on: boolean) => void;
  onMove: (id: string, date: number, time: string, minutes: Length) => void;
  onCancel: (id: string) => void;
}) {
  const [panel, setPanel] = useState<Open>(null);
  const shown: Open = open ? (panel ?? "move") : null;

  const tutor = tutorBySlug(lesson.tutor);
  const subject = subjectBySlug(lesson.subject);
  const learner = learnerById(lesson.learner);
  const { joinable, running, freeToCancel, halfRate, cost } =
    lessonState(lesson);
  if (!tutor) return null;

  // A free first lesson has nothing to take half of, and every sentence below
  // that names a charge has to know it.
  const charged = cost > 0;

  const first = tutor.name.split(" ")[0];
  const [day, clock] = whenLabel(lesson.date, lesson.time).split(", ");

  const show = (which: Open) => {
    setPanel(which);
    setOpen(which !== null && shown !== which);
  };

  return (
    <li
      className={cn(
        "overflow-hidden rounded-lg border bg-card transition-colors",
        // The open row takes the ink edge, which is the only thing marking it
        // as the one being worked on once its panel has pushed the rest apart.
        shown ? "border-foreground/20" : "border-border",
      )}
    >
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
        <div className="shrink-0 sm:w-32">
          <p className="text-sm font-medium">{day}</p>
          <p className="text-sm tabular-nums text-muted-foreground">{clock}</p>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Face hash={tutor.face} alt="" size={40} className="shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {subject?.name} with {tutor.name}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
              <span className="inline-flex shrink-0 items-center gap-1">
                <HugeiconsIcon
                  icon={
                    lesson.taken === "online" ? VideoReplayIcon : Location01Icon
                  }
                  size={12}
                  strokeWidth={2}
                  className="shrink-0"
                />
                {lesson.taken === "online"
                  ? "Online"
                  : `At your table · ${account.city}`}
              </span>
              <span className="tabular-nums">· {lesson.minutes} min</span>
              <span>
                ·{" "}
                {lesson.first ? "First half hour, free" : <Money amount={cost} />}
              </span>
              {!learner.self && <span>· {learner.name}</span>}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {joinable && (
            <JoinRoom lesson={lesson} render={<Button size="sm" />}>
              {running ? "Rejoin" : "Join"}
            </JoinRoom>
          )}
          <Button
            size="sm"
            variant="outline"
            aria-expanded={shown === "move"}
            onClick={() => show("move")}
          >
            <HugeiconsIcon icon={RefreshIcon} size={14} strokeWidth={2} />
            Move
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={`Cancel ${subject?.name} with ${tutor.name}`}
            aria-expanded={shown === "cancel"}
            onClick={() => show("cancel")}
            className="relative after:absolute after:-inset-0.5 after:content-['']"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.5} />
          </Button>
        </div>
      </div>

      {shown === "move" && (
        <MovePanel
          lesson={lesson}
          onDone={() => setOpen(false)}
          onMove={onMove}
        />
      )}

      {shown === "cancel" && (
        <div className="border-t border-border bg-accent p-4 sm:p-5">
          {/* Three sentences, not two, and the third one is the reason. A late
              cancellation costs half the rate — except on a free first lesson,
              where half of nothing is nothing, and a panel saying *{first}
              keeps half the rate* over a button reading ₹0 is the page
              contradicting itself inside four inches. Found by opening this on
              the one row in the array it reads differently for, which is what
              the rule about reading a string with every value is for. */}
          <p className="max-w-[62ch] text-sm">
            {freeToCancel
              ? `Nothing is charged. The slot goes straight back into ${first}'s week, and it will not be held for you.`
              : charged
                ? `This lesson starts inside ${cancelHours} hours, so ${first} keeps half the rate for holding the slot. Moving it costs nothing.`
                : `This lesson starts inside ${cancelHours} hours. There is nothing to charge for a first half hour, but the slot goes back into ${first}'s week either way.`}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {!freeToCancel && charged && (
              <Button size="sm" onClick={() => show("move")}>
                Move it instead
              </Button>
            )}
            <Button
              size="sm"
              variant={freeToCancel || !charged ? "destructive" : "ghost"}
              onClick={() => onCancel(lesson.id)}
            >
              {charged && !freeToCancel ? (
                <span>
                  Cancel anyway · <Money amount={halfRate} />
                </span>
              ) : (
                "Cancel the lesson"
              )}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
              Keep it
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}

function MovePanel({
  lesson,
  onMove,
  onDone,
}: {
  lesson: UpcomingLesson;
  onMove: (id: string, date: number, time: string, minutes: Length) => void;
  onDone: () => void;
}) {
  const tutor = tutorBySlug(lesson.tutor);
  const start = weekOf(lesson.date);

  const [week, setWeek] = useState(start);
  const [length, setLength] = useState<Length>(lesson.minutes);
  const [slot, setSlot] = useState<string | null>(() =>
    firstSlot(start, lesson.minutes, tutor?.availability),
  );

  const { freeToMove, halfRate, cost } = lessonState(lesson);
  const charged = cost > 0;
  const first = tutor?.name.split(" ")[0] ?? "your tutor";
  const picked = slot ? slotFields(slot) : null;

  return (
    <div className="border-t border-border bg-accent p-4 sm:p-5">
      <AvailabilityGrid
        week={week}
        setWeek={setWeek}
        length={length}
        setLength={(l) => {
          setLength(l);
          // A longer lesson needs a longer gap, so the grid redraws with fewer
          // chips and a slot picked at thirty minutes may no longer exist.
          setSlot(keepSlot(slot, l, tutor?.availability));
        }}
        picked={slot}
        onPick={setSlot}
        parts={tutor?.availability}
      />

      <div className="mt-5 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[52ch] text-sm">
          {picked ? (
            <>
              <span className="font-medium">
                {whenLabel(picked.date, picked.time)} · {length} min
              </span>{" "}
              <span className="text-muted-foreground">
                {freeToMove
                  ? `· free, ${say(freeMoves - lesson.moves)} of ${say(freeMoves)} changes left on it`
                  : charged
                    ? `· moved ${times(lesson.moves)} already, so ${first} keeps half the rate on this one`
                    : `· moved ${times(lesson.moves)} already, and a first half hour is free however often it moves`}
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">
              Pick a slot above. A {length}-minute lesson needs a longer gap, so
              fewer of them are open.
            </span>
          )}
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <Button size="sm" variant="ghost" onClick={onDone}>
            Keep it as it is
          </Button>
          <Button
            size="sm"
            disabled={!picked}
            onClick={() =>
              picked && onMove(lesson.id, picked.date, picked.time, length)
            }
          >
            {freeToMove || !charged ? (
              "Move the lesson"
            ) : (
              <span>
                Move it · <Money amount={halfRate} />
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** What a row says once it has been let go of. Kept in the list rather than
 *  removed from it, because an undo that has nowhere to be drawn is not an undo
 *  — and a cancellation a visitor cannot take back is the one action on this
 *  page they would be right to be nervous about pressing. */
function CancelledRow({
  lesson,
  onUndo,
}: {
  lesson: UpcomingLesson;
  onUndo: () => void;
}) {
  const tutor = tutorBySlug(lesson.tutor);
  const subject = subjectBySlug(lesson.subject);

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground sm:px-5">
      <span className="line-through">
        {subject?.name} with {tutor?.name},{" "}
        {whenLabel(lesson.date, lesson.time)}
      </span>
      <span>· cancelled</span>
      <Button size="sm" variant="ghost" onClick={onUndo} className="ml-auto">
        Undo
      </Button>
    </li>
  );
}
