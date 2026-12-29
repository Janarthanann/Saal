import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  alwaysOn,
  dayHours,
  hourLabel,
  supportHoursAWeek,
  supportWeek,
  supportZone,
  type AlwaysOnId,
} from "@/lib/data";

// Keyed by the id rather than by the row's position, and typed to the union so
// a third desk added to the array is a compile error here rather than a tile
// with no mark on it.
const marks: Record<AlwaysOnId, typeof SecurityCheckIcon> = {
  safety: SecurityCheckIcon,
  emergency: Alert02Icon,
};

export function WhenWeAnswer() {
  return (
    <section id="hours" className={`${container} scroll-mt-28`}>
      {/* The reference's header row: copy left, the badge pair held to the
          right at a fraction of the width, and a long void between them that
          the rule closes. */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:items-end lg:gap-16">
        <div>
          <Eyebrow index={3}>Hours</Eyebrow>
          {/* The figure is `supportHoursAWeek`, summed off the seven rows
              drawn below it. Written into the heading as a word it would be the
              one number on this page that a reader could disprove with the grid
              underneath it. */}
          <h2 className="mt-6 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            <span className="tabular-nums">{supportHoursAWeek}</span> hours a
            week, and two desks that never close
          </h2>
          <p className="mt-5 max-w-xl text-base text-muted-foreground">
            Each rail is one day, midnight to midnight, with the hours somebody
            is at the desk filled in. All of it is {supportZone}.
          </p>
        </div>

        {/* The reference's two certification tiles, in the same corner and
            saying the one thing a support page cannot leave to a grid: what
            happens when the grid is empty.

            One column at `lg`, two below it, which is the opposite of the usual
            direction and is the width arguing rather than the breakpoint. At
            `lg` this column is 27rem and half of that is 208px, where two
            sentences set five and six lines deep. Under `lg` the column is the
            page, and two tiles side by side there are 370px each — wider than
            the stacked pair ever gets on a phone. */}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {alwaysOn.map((a) => (
            <li
              key={a.id}
              className="flex gap-4 rounded-sm border border-border p-5"
            >
              <span
                aria-hidden
                className={`grid size-8 shrink-0 place-items-center rounded-full ${
                  a.tone === "alert"
                    ? "bg-destructive/10 text-destructive"
                    : "bg-primary/10 text-primary-ink"
                }`}
              >
                <HugeiconsIcon
                  icon={marks[a.id]}
                  size={16}
                  strokeWidth={1.75}
                />
              </span>
              {/* min-w-0 so a long word cannot set the flex item's width and
                  push the tile past its column. */}
              <div className="min-w-0">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{a.line}</p>
                {a.href && (
                  <Link
                    href={a.href}
                    className="press mt-2.5 inline-flex rounded-sm text-sm font-medium text-primary-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {a.link}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* One rule under the whole row, then columns divided by hairlines —
          every line drawn exactly once, which is the same grid the footer's
          four columns are built on. */}
      <ul className="mt-14 grid grid-cols-7 divide-x divide-border border-t border-border">
        {supportWeek.map((d) => {
          const open = (d.open / 24) * 100;
          const span = ((d.close - d.open) / 24) * 100;
          return (
            <li
              key={d.day}
              className="flex flex-col items-center px-1 pt-6 pb-5 sm:px-3"
            >
              <p className="text-sm font-medium">
                <span className="sr-only">{d.day}</span>
                <span aria-hidden>{d.short}</span>
              </p>
              <p className="mt-1.5 text-center text-xs tabular-nums text-muted-foreground">
                {dayHours(d)}
              </p>

              {/* The track is `foreground/10` rather than a rung of the ladder:
                  it has to read as a recess on the page here and would have to
                  read as one on a band if this section is ever moved, and an
                  alpha of the ink is the same *relationship* on either ground
                  where a named rung is only ever the same value. */}
              <div
                aria-hidden
                className="relative mt-6 h-44 w-2.5 rounded-full bg-foreground/10 sm:h-56 sm:w-3"
              >
                <span
                  className="absolute inset-x-0 rounded-full bg-primary"
                  style={{ top: `${open}%`, height: `${span}%` }}
                />
              </div>

              <p className="mt-5 text-sm tabular-nums text-muted-foreground">
                {d.close - d.open}h
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 max-w-xl text-sm text-muted-foreground">
        Nothing outside those rails is answered by a machine. A message that
        arrives at midnight is read at {hourLabel(supportWeek[0].open)}, by the
        person the panel above named — which is the whole of what an
        out-of-hours reply is here.
      </p>
    </section>
  );
}
