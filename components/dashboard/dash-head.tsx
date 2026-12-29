"use client";

import Link from "next/link";
import {
  Calendar03Icon,
  Location01Icon,
  VideoReplayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { JoinRoom } from "@/components/dashboard/join-room";
import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Crumbs } from "@/components/site/crumbs";
import { Money } from "@/components/site/currency";
import { Face } from "@/components/site/face";
import { Button } from "@/components/ui/button";
import {
  account,
  cancelHours,
  dateBack,
  historyWith,
  inWords,
  roomOpens,
  learnerById,
  lessonState,
  moveDeadline,
  ordinal,
  record,
  say,
  subjectBySlug,
  tutorBySlug,
  whenLabel,
  type UpcomingLesson,
} from "@/lib/data";

// The head does not take `PageHead`. That component's own doc comment draws the
// line — what a caller may vary is the trail, the copy, the figures and the
// photograph, and a route wanting a different composition is a route wanting a
// different section. This is that route: there is no photograph to put in the
// square, because the page is not selling anything to the person reading it.
//
// What it keeps is the *composition* — trail at the top, copy low against the
// column, one focal object holding the right — so a visitor arriving from
// /pricing or /trust-and-safety lands on a page laid out the way the last two
// were. What changes is that the object on the right is live.

/** The heading, and it has to read for every row the array can hand it.
 *
 *  The subject is the grammatical subject on purpose — the same fix the safety
 *  page's caption needed. *Miles is up in 12 min* reads until the next lesson
 *  belongs to the adult learner in the same household, where it becomes *You is
 *  up*; a subject name is reliably a noun and there is no row where it is not. */
function heading(next: UpcomingLesson | undefined) {
  if (!next) return null;
  const tutor = tutorBySlug(next.tutor);
  const subject = subjectBySlug(next.subject);
  const { running, until } = lessonState(next);

  return {
    what: `${subject?.name ?? "Your lesson"} with ${tutor?.name.split(" ")[0] ?? "your tutor"}`,
    when: running ? "is running now" : `starts ${inWords(until)}`,
  };
}

export function DashHead({
  next,
  ahead,
  onMove,
}: {
  /** The first lesson still to come, or nothing once they have all been taken
   *  out of the list. */
  next: UpcomingLesson | undefined;
  /** How many follow it, so the second clause counts something real. */
  ahead: number;
  onMove: (id: string) => void;
}) {
  const head = heading(next);

  return (
    <section className={container}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        {/* justify-between, as the site's head does it: pushing the whole
            column down would take the breadcrumb with it, and a trail that
            starts halfway down a page is a trail nobody looks for.
            
            `gap-12` is the floor under it, and it is the difference between
            this head and the two before it: they sit against a square
            photograph six hundred pixels tall, so the space between the trail
            and the copy is given by the column's own height. The card here is
            half that, and without a minimum the two blocks met. */}
        <div className="flex min-w-0 flex-col justify-between gap-12">
          <Crumbs
            trail={[{ label: "Saal", href: "/" }, { label: "Your lessons" }]}
          />

          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Signed in as {account.name}
            </p>
            <h1 className="mt-5 max-w-[20ch] text-4xl tracking-tighter text-balance sm:text-5xl">
              {head ? (
                <>
                  {/* The space is written out, and it has to be: JSX drops the
                      whitespace between a text run and an expression when a
                      line break sits between them, and this line ends in a full
                      stop with a sentence coming after it. */}
                  {head.what} {head.when}.{" "}
                  {ahead === 0
                    ? "Nothing else is booked."
                    : `${say(ahead, true)} more after it.`}
                </>
              ) : (
                <>Nothing is booked. Everything behind you is still here.</>
              )}
            </h1>

            <p className="mt-6 max-w-md text-base text-muted-foreground">
              Join from the card, move a lesson while it is still free to move,
              and read what each tutor wrote after the last one.
            </p>

            {/* Three readings rather than the two `PageHead` allows itself. Its
                rule is that a third turns a pair of readings into a stat strip
                the page has to introduce — which is exactly what this is, and
                the line above it is the introduction. A dashboard whose head
                refused to count would be a dashboard withholding the one thing
                a page like this is opened for. */}
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              {[
                { value: record.lessons, label: "Lessons taken" },
                { value: record.hours, label: "Hours at the table" },
                {
                  value: <Money amount={record.paid} />,
                  label: `Paid since ${record.since}`,
                },
              ].map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <p className="text-3xl tracking-tighter tabular-nums">
                      {f.value}
                    </p>
                    <p
                      className="mt-2 text-sm text-muted-foreground"
                      aria-hidden
                    >
                      {f.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {next ? <NextCard lesson={next} onMove={onMove} /> : <NothingBooked />}
      </div>
    </section>
  );
}

function NextCard({
  lesson,
  onMove,
}: {
  lesson: UpcomingLesson;
  onMove: (id: string) => void;
}) {
  const tutor = tutorBySlug(lesson.tutor);
  const subject = subjectBySlug(lesson.subject);
  const learner = learnerById(lesson.learner);
  const { joinable, running, until, freeToCancel, cost } = lessonState(lesson);
  if (!tutor) return null;

  const first = tutor.name.split(" ")[0];
  const { taken, last } = historyWith(tutor.slug);
  const deadline = moveDeadline(lesson.date, lesson.time);

  return (
    // `self-start`, so the card is as tall as what is in it. Stretched to the
    // copy column's height it left a third of itself empty under the button,
    // which reads as a card that lost something rather than as one with room.
    // The reference's asymmetry survives it: the strip still lines up with the
    // trail, and the column below the card is the void it draws on the left.
    <div className="flex flex-col overflow-hidden rounded-lg bg-card shadow-soft lg:self-start">
      {/* The state strip. Tinted in the brand hue while the room is open and
          plain otherwise, because the difference between *now* and *Thursday*
          is the only thing on this card a person reads first. */}
      <p
        className={
          joinable
            ? "flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
            : "flex items-center gap-2 bg-accent px-6 py-3 text-sm font-medium"
        }
      >
        {joinable ? (
          <>
            {/* A dot rather than a glyph. The one thing on this page that is
                allowed to move, and it stops when the visitor asks it to. */}
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-2 animate-ping rounded-full bg-primary-foreground opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary-foreground" />
            </span>
            {running ? "In progress" : `Starts ${inWords(until)}`}
          </>
        ) : (
          <>
            <HugeiconsIcon icon={Calendar03Icon} size={16} strokeWidth={1.5} />
            {whenLabel(lesson.date, lesson.time)}
          </>
        )}
      </p>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <Face hash={tutor.face} alt="" size={44} className="shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-base font-medium">
              <Link
                href={`/tutors/${tutor.slug}`}
                className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {tutor.name}
              </Link>
            </p>
            <p className="truncate text-sm text-muted-foreground">
              {subject?.name} · {learner.self ? "Yours" : learner.name}
            </p>
          </div>
        </div>

        <dl className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">When</dt>
            <dd className="tabular-nums">
              {whenLabel(lesson.date, lesson.time)} · {lesson.minutes} min
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Where</dt>
            <dd className="inline-flex min-w-0 items-center gap-1.5">
              <HugeiconsIcon
                icon={
                  lesson.taken === "online" ? VideoReplayIcon : Location01Icon
                }
                size={14}
                strokeWidth={2}
                className="shrink-0 text-muted-foreground"
              />
              <span className="truncate">
                {lesson.taken === "online"
                  ? "Online"
                  : `At your table · ${account.city}`}
              </span>
            </dd>
          </div>
          {/* Which lesson with this tutor it is, rather than their rating or
              their badge. Both of those are what a stranger reads a profile
              for; somebody with eight lessons behind them decided a while ago,
              and the standing they want on this card is their own. */}
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">With this tutor</dt>
            <dd className="truncate">Your {ordinal(taken + 1)} lesson</dd>
          </div>
          {/* The fourth row, and the one the card had been leaving out: what a
              parent is about to be charged. `lessonState` computes it, so it
              is the figure the checkout would take rather than a fifth opinion
              about this tutor's rate. */}
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">What it costs</dt>
            <dd className="font-medium tabular-nums">
              {cost === 0 ? "Free" : <Money amount={cost} />}
            </dd>
          </div>
        </dl>

        {/* What the last lesson with this tutor covered, in the tutor's own
            words — the same note the record prints, on the card of the lesson
            it comes before. It is not the record repeating itself: down there
            it is an archive read after the fact, and here it is the one thing
            worth having in your head twelve minutes before somebody starts
            teaching. Where there is no last time, the card says so instead,
            which is the more useful half of that state anyway. */}
        <div className="mt-5 border-t border-border pt-5">
          {last ? (
            <>
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Last time · {dateBack(last.daysAgo)}
              </p>
              <p className="mt-2 border-l-2 border-primary-ink/25 pl-3 text-sm text-muted-foreground">
                {last.note}
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                A first lesson
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {first} has the half hour free, and no card is held against it.
                Bring the last thing that went wrong, or bring nothing.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3">
          {joinable ? (
            <JoinRoom lesson={lesson} render={<Button className="flex-1" />}>
              {running ? "Rejoin" : "Join the lesson"}
            </JoinRoom>
          ) : (
            // Gated rather than dead, and the reason is printed under it. A
            // disabled control that never says why is the same defect as one
            // that does nothing when pressed.
            <Button disabled className="flex-1">
              Join the lesson
            </Button>
          )}

          <Button
            variant="ghost"
            render={<a href="#your-week" />}
            onClick={() => onMove(lesson.id)}
          >
            Move it
          </Button>
        </div>

        {/* One line at the foot, and each of the three states gets the most
            useful thing that is true of it: the deadline while there is one,
            the room's opening hour once the deadline has passed, and — with
            the room already open — the fact that moving it is free even now.
            Ordered on `freeToCancel` first for that reason. Written the other
            way round it read the room-opening rule to somebody whose lesson is
            three days off, and never printed the deadline at all. */}
        <p className="mt-3 text-xs text-muted-foreground">
          {freeToCancel
            ? `Free to move or cancel until ${whenLabel(deadline.date, deadline.time)}.`
            : joinable
              ? `Inside the ${cancelHours}-hour window. Moving it is still free.`
              : roomOpens}
        </p>
      </div>
    </div>
  );
}

/** What the box holds once every lesson has been taken out of the list — which
 *  a visitor can do here in four clicks, so it is a state this page reaches
 *  rather than one it only describes. */
function NothingBooked() {
  return (
    <div className="flex flex-col justify-center rounded-lg border border-dashed border-border p-8 text-center">
      <p className="text-base font-medium">Your week is clear</p>
      <p className="mx-auto mt-2 max-w-[28ch] text-sm text-balance text-muted-foreground">
        The tutors you have worked with keep their slots open for a week before
        anyone else can take them.
      </p>
      <ArrowCta
        href="/tutors"
        label="Book a lesson"
        className="mt-6 self-center"
      />
    </div>
  );
}
