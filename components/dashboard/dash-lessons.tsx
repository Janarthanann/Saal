"use client";

import { useState } from "react";

import { DashHead } from "@/components/dashboard/dash-head";
import { DashWeek } from "@/components/dashboard/dash-week";
import type { Length } from "@/components/tutor/availability-grid";
import { minutesUntil, upcoming, type UpcomingLesson } from "@/lib/data";

/** Two sections, one list, and the list has to be held above both of them.
 *
 *  The head prints the next lesson and the week lists every lesson including
 *  that one, so a visitor who moves the first row from Saturday to Wednesday
 *  has moved what the head is drawing — and a head that went on saying *starts
 *  in 12 minutes* over a row now reading Wednesday would be the page arguing
 *  with itself in one eyeful. Same shape as `CompareBoard`, and for the same
 *  reason: the head is a readout of the thing below it.
 *
 *  A Fragment rather than a wrapping element, so both sections stay direct
 *  children of `<main>` and keep the page's own `gap-32 sm:gap-40`. A div here
 *  would collapse the two into one child and put the head and the week a single
 *  gap apart from the rest of the page instead of two. */
export function DashLessons() {
  const [lessons, setLessons] = useState(upcoming);
  const [cancelled, setCancelled] = useState<UpcomingLesson[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  // Soonest first, always. A moved lesson has to find its new place in the
  // list, and a row that stayed put after being moved to Thursday would be a
  // list sorted by nothing.
  const order = (list: UpcomingLesson[]) =>
    [...list].sort(
      (a, b) => minutesUntil(a.date, a.time) - minutesUntil(b.date, b.time),
    );

  const move = (id: string, date: number, time: string, minutes: Length) => {
    setLessons((list) =>
      order(
        list.map((l) =>
          l.id === id ? { ...l, date, time, minutes, moves: l.moves + 1 } : l,
        ),
      ),
    );
    setOpenId(null);
  };

  const cancel = (id: string) => {
    const going = lessons.find((l) => l.id === id);
    if (!going) return;
    setLessons((list) => list.filter((l) => l.id !== id));
    setCancelled((list) => [...list, going]);
    setOpenId(null);
  };

  const undo = (id: string) => {
    const back = cancelled.find((l) => l.id === id);
    if (!back) return;
    setCancelled((list) => list.filter((l) => l.id !== id));
    setLessons((list) => order([...list, back]));
  };

  return (
    <>
      <DashHead
        next={lessons[0]}
        ahead={Math.max(lessons.length - 1, 0)}
        onMove={setOpenId}
      />
      <DashWeek
        lessons={lessons}
        cancelled={cancelled}
        onMove={move}
        onCancel={cancel}
        onUndo={undo}
        openId={openId}
        setOpenId={setOpenId}
      />
    </>
  );
}
