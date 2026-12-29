import Link from "next/link";
import type { ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon } from "@hugeicons/core-free-icons";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Face } from "@/components/site/face";
import { HoverArrow } from "@/components/site/hover-arrow";
import { Money } from "@/components/site/currency";
import {
  keptOf,
  lessonCost,
  lessonMinutes,
  medianRate,
  safetyReplyHours,
  saalTake,
  tutorBySlug,
  upcoming,
  whenLabel,
} from "@/lib/data";

// The lesson the first card draws, taken off `/dashboard`'s own array rather
// than invented for a tile — a card advertising a page has to be a fragment of
// that page or it is an illustration of one.
const lesson = upcoming[0];
const withTutor = tutorBySlug(lesson.tutor);

export function ContactClose() {
  return (
    <section className={container}>
      <div className="flex flex-col items-center text-center">
        {/* The reference's small outlined pill above the headline. */}
        <p className="inline-flex items-center rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-muted-foreground">
          Not every question is a message
        </p>
        <h2 className="mt-7 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl lg:text-5xl">
          The fastest answer here is half an hour with somebody
        </h2>
        <p className="mt-5 max-w-[46ch] text-base text-balance text-muted-foreground">
          It costs nothing and asks for no card. The three below are pages that
          act rather than desks that reply.
        </p>
        <div className="mt-9">
          <ArrowCta href="/tutors" label="Find a tutor" />
        </div>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        <Door
          href="/dashboard"
          title="A lesson already booked"
          line="Move it, cancel it, or message the tutor in the thread you already have with them."
        >
          {withTutor && (
            <div className="flex items-center gap-3">
              <Face
                hash={withTutor.face}
                alt=""
                size={36}
                className="size-9 shrink-0"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{withTutor.name}</p>
                <p className="truncate text-xs text-muted-foreground tabular-nums">
                  {whenLabel(lesson.date, lesson.time)} · {lesson.minutes} min
                </p>
              </div>
            </div>
          )}
          <div className="mt-4 flex gap-2">
            <span className="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground">
              Join
            </span>
            <span className="inline-flex h-8 items-center rounded-lg bg-accent px-3 text-xs font-medium">
              Move
            </span>
          </div>
          {/* Off `upcoming.length` rather than typed, for the same reason the
              row above it reads its tutor out of the roster: a tile
              advertising a page may not print a count that page would
              contradict. */}
          <p className="mt-4 border-t border-border pt-4 text-xs text-muted-foreground">
            <span className="tabular-nums">{upcoming.length - 1}</span> more
            booked
          </p>
        </Door>

        <Door
          href="/trust-and-safety"
          title="A lesson that went wrong"
          line={`The report button is on every lesson and every profile. A person reads it inside ${safetyReplyHours} hours, seven days a week.`}
        >
          <p className="inline-flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive">
            <HugeiconsIcon icon={Alert02Icon} size={14} strokeWidth={2} />
            Report this lesson
          </p>
          <ol className="mt-4 space-y-2.5 text-xs">
            <li className="flex justify-between gap-3">
              <span>A person reads it</span>
              <span className="text-muted-foreground tabular-nums">
                {safetyReplyHours}h
              </span>
            </li>
            <li className="flex justify-between gap-3">
              <span>The calendar clears</span>
              <span className="text-muted-foreground">Same hour</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>You hear the outcome</span>
              <span className="text-muted-foreground">In writing</span>
            </li>
          </ol>
        </Door>

        <Door
          href="/become-a-tutor"
          title="You are the one who teaches"
          line="Eight questions, then the five checks. Nothing about the application goes through this form."
        >
          <p className="text-xs text-muted-foreground">
            On the median rate here
          </p>
          {/* Through `lessonCost` and `keptOf`, both of them out of
              lib/data — a rate on this site buys `lessonMinutes` rather than an
              hour, and the tutor's share is one function two other pages
              already multiply by. */}
          <p className="mt-2 text-2xl tracking-tight tabular-nums">
            <Money amount={keptOf(lessonCost(medianRate, lessonMinutes))} />
            <span className="text-sm text-muted-foreground"> a lesson</span>
          </p>
          {/* Two segments of one bar rather than two bars: the whole of what
              this shows is a tenth, and a tenth drawn as the difference between
              two lengths is a comparison nobody reads. */}
          <div aria-hidden className="mt-4 flex gap-1">
            <span
              className="h-2 rounded-full bg-primary"
              style={{ flex: 1 - saalTake }}
            />
            <span
              className="h-2 rounded-full bg-foreground/15"
              style={{ flex: saalTake }}
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Yours, and the rest is our published cut
          </p>
        </Door>
      </div>
    </section>
  );
}

function Door({
  href,
  title,
  line,
  children,
}: {
  href: string;
  title: string;
  line: string;
  /** The fragment. Decoration for a screen reader — the title and the line say
   *  what the card is, and a mock lesson row read out under them is the page
   *  announcing furniture. */
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-lg bg-accent p-6 transition-colors outline-none hover:bg-muted active:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {/* The whole tile is one link and nothing in it looked like one until
          the pointer was already on it. Pinned into the corner here, because
          the title starts at the tile's own top-left and there is no row to
          sit in — see components/site/hover-arrow.tsx, where the mark itself
          lives and positions nothing. */}
      <HoverArrow className="absolute top-6 right-6" />

      {/* Clear of the arrow's corner, so a two-word title and a five-word one
          both wrap where the copy says rather than where the glyph does. */}
      <p className="pr-9 text-base font-medium transition-colors group-hover:text-primary-ink">
        {title}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{line}</p>
      {/* `mt-auto`: the three tiles are grid items and therefore one height, so
          the fragment with the least in it would otherwise float mid-card. All
          three sit on the same line above the tile's own bottom padding. */}
      <div aria-hidden className="mt-auto pt-7">
        <div className="rounded-sm bg-card p-4 shadow-soft">{children}</div>
      </div>
    </Link>
  );
}
