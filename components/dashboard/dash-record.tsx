"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FolderDownloadIcon,
  Location01Icon,
  VideoReplayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon as StarOutlineIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";

import { reach } from "@/components/reach";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import { Button } from "@/components/ui/button";
import {
  account,
  agoWords,
  dateBack,
  learnerById,
  lessonCost,
  past,
  record,
  say,
  subjectBySlug,
  tutorBySlug,
  weekdayBack,
  type PastLesson,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// What the money bought, which is the one question a parent buying a grade
// actually has and the one no figure anywhere else on this site can answer.
// Eight rows, each carrying the note its tutor wrote afterwards — and those
// notes are the section. A record of dates and prices is a bank statement; a
// record of what was worked on is the reason to keep paying.

/** The record as a spreadsheet, built in the browser and handed to a download.
 *
 *  Same argument as `calendarFile` on the booking panel, which was written for
 *  the same reason: there is no backend to ask for a file, and a button that
 *  saves nothing is the dead control this build is written against. A family
 *  claiming tutoring against a school account or splitting it with somebody
 *  else needs the rows, not the page. */
function recordCsv() {
  const cell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const head = [
    "Date",
    "Tutor",
    "Subject",
    "Learner",
    "Minutes",
    "Taken",
    "Paid (INR)",
    "Rating",
    "Note",
  ];

  const rows = past.map((p) => {
    const tutor = tutorBySlug(p.tutor);
    return [
      dateBack(p.daysAgo),
      tutor?.name ?? p.tutor,
      subjectBySlug(p.subject)?.name ?? p.subject,
      learnerById(p.learner).name,
      p.minutes,
      p.taken,
      p.first ? 0 : lessonCost(tutor?.rate ?? 0, p.minutes),
      p.rated ?? "",
      p.note,
    ];
  });

  return [head, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
}

export function DashRecord() {
  // The two unrated rows, and what the visitor does about them. Held here
  // rather than on each row so the count in the section head can move with it —
  // a heading that promised two ratings after both had been given would be the
  // copy-against-data drift one surface out.
  const [given, setGiven] = useState<Record<string, number>>({});

  const save = () => {
    const url = URL.createObjectURL(
      new Blob([recordCsv()], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "saal-lessons.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const unrated = past.filter((p) => !p.rated && !given[p.id]).length;

  return (
    <section className={container}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-[52ch]">
          <Eyebrow index={2}>What the money bought</Eyebrow>
          <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
            A note at the end of every one
          </h2>
        </div>

        {/* Tinted rather than plain outline. This is the only control on the
            page standing alone beside a heading, and in the page's own greys it
            read as chrome — a browser affordance parked next to a section
            title. The fill and the ink are the pair every chip on this site is
            drawn in, so the button reads as part of the record. Hover deepens
            the tint a step rather than taking `outline`'s grey wash, which
            would have pulled the green off it at the moment of pressing. */}
        <Button
          variant="outline"
          size="sm"
          onClick={save}
          className="shrink-0 gap-2 bg-primary/5 text-primary-ink hover:bg-primary/10 hover:text-primary-ink"
        >
          <HugeiconsIcon icon={FolderDownloadIcon} size={14} strokeWidth={2} />
          Save as a spreadsheet
        </Button>
      </div>

      {/* The lede counts, and stops. It carried a second sentence arguing that
          the note is the half of tutoring nobody sells and the only half that
          says whether it worked — good copy, and the heading two lines above
          already makes that case by naming the note. Three lines of lede under
          a one-line heading is the section explaining itself twice.
          
          What is left is the pair of readings the head cannot give: the span
          the eight rows cover, and how much of the record is still waiting on
          the reader. It is written short enough to hold one line at this
          measure — *still waiting on a rating from you* broke to a second line
          carrying two words, which is the orphan the measure rules are about —
          and it disappears altogether once both ratings are in, which is a
          state a visitor can reach from this page. */}
      <p className="mt-4 max-w-xl text-base text-muted-foreground">
        {say(record.lessons, true)} lessons since {record.since}, {record.hours}{" "}
        hours in all.
        {unrated > 0 &&
          ` ${say(unrated, true)} ${unrated === 1 ? "is" : "are"} still unrated.`}
      </p>

      <ul className="mt-10 divide-y divide-border border-y border-border">
        {past.map((lesson) => (
          <Row
            key={lesson.id}
            lesson={lesson}
            given={given[lesson.id]}
            onRate={(n) => setGiven({ ...given, [lesson.id]: n })}
          />
        ))}
      </ul>
    </section>
  );
}

function Row({
  lesson,
  given,
  onRate,
}: {
  lesson: PastLesson;
  given?: number;
  onRate: (n: number) => void;
}) {
  const tutor = tutorBySlug(lesson.tutor);
  const subject = subjectBySlug(lesson.subject);
  if (!tutor) return null;

  const first = tutor.name.split(" ")[0];
  const paid = lesson.first ? 0 : lessonCost(tutor.rate, lesson.minutes);
  const rating = lesson.rated ?? given;

  return (
    // Three columns rather than two: the rebook action was sitting at the foot
    // of the middle column beside the star row, which put an outbound link and
    // an input control on one line and made the row's only action the last
    // thing read on it. In its own column it is level with the date and the
    // name, which is where a ledger keeps the thing you do to a row.
    //
    // The third column starts at `lg` and not at `sm`, which is the rule about
    // a layout device dragging its grid to the same breakpoint. A 144px date,
    // two 48px gutters and a 160px button take 400px before the note has a
    // character: at 768 that leaves the note 305px and four lines, and at 640
    // it leaves 193 — the window nobody screenshots, and the only one where
    // this row is unreadable. Under `lg` the button drops below the note in the
    // same column rather than being drawn a second time behind a breakpoint.
    <li className="grid gap-5 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-12 sm:gap-y-6 lg:grid-cols-[9rem_minmax(0,1fr)_auto]">
      <div className="flex items-baseline gap-2 sm:block">
        <p className="text-sm font-medium tabular-nums">
          {dateBack(lesson.daysAgo)}
        </p>
        <p className="text-sm text-muted-foreground sm:mt-0.5">
          {weekdayBack(lesson.daysAgo)} · {agoWords(lesson.daysAgo)}
        </p>
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <Face hash={tutor.face} alt="" size={32} className="shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              <Link
                href={`/tutors/${tutor.slug}`}
                className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {subject?.name} with {tutor.name}
              </Link>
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
                {lesson.taken === "online" ? "Online" : account.city}
              </span>
              <span className="tabular-nums">· {lesson.minutes} min</span>
              <span>
                ·{" "}
                {lesson.first ? "First half hour, free" : <Money amount={paid} />}
              </span>
            </p>
          </div>
        </div>

        {/* The note takes the tutor's own register: it is a person writing to a
            parent, so it is set as prose against a rule rather than dropped
            into a muted caption under a row of chips. */}
        {/* The measure is on the paragraph rather than on the column, because
            the column also holds a name, a chip line and a star row, and none
            of those wants a prose width. Uncapped it ran the whole 800px the
            middle column is given at this container, which is half again what
            a reader tracks a line back across. */}
        <p className="mt-4 max-w-[62ch] border-l-2 border-primary-ink/25 pl-4 text-sm text-muted-foreground">
          {lesson.note}
        </p>

        <div className="mt-4">
          {rating ? (
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Stars value={rating} size="size-3.5" />
              {given ? `Sent to ${first}` : "You rated this"}
            </p>
          ) : (
            <RateIt tutor={first} onRate={onRate} />
          )}
        </div>
      </div>

      {/* Outlined rather than ghost. A ghost button in its own column is a
          label floating in white space with nothing saying it can be pressed —
          the edge is what a control standing alone has instead of the row of
          siblings it used to sit in. */}
      <Button
        size="sm"
        variant="outline"
        render={<Link href={`/book/${tutor.slug}?plan=single`} />}
        className="justify-self-start self-start sm:col-start-2 lg:col-start-3 lg:row-start-1"
      >
        Book {first} again
      </Button>
    </li>
  );
}

/** The star row as a control. Five buttons rather than a slider or a select:
 *  a rating is picked by pointing at the mark you mean, and every other star
 *  row on this site is drawn by `Stars` at the same 1px gap so this one is too.
 *
 *  `radio` rather than a checkbox or a toggle: exactly one of the five is
 *  chosen and choosing the one already chosen is meant to do nothing, which is
 *  the same reading the syllabus rows and the level rails settled on. */
function RateIt({
  tutor,
  onRate,
}: {
  tutor: string;
  onRate: (n: number) => void;
}) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-2">
      <span
        role="radiogroup"
        aria-label={`Rate the lesson with ${tutor}`}
        className="inline-flex items-center gap-px text-primary-ink"
        onPointerLeave={() => setHover(0)}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={false}
            aria-label={`${n} of 5`}
            onPointerEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onClick={() => onRate(n)}
            className={cn(
              // The box is the glyph, so this is `Stars` exactly — same 14px,
              // same gap-px, same 74px row. It was a 24px box around a 14px
              // star, which is 11px between the glyphs against that row's 1px,
              // and the two states of this control sit under each other: only
              // one of them was a star row. A box drawn wider than its mark is
              // padding under another name, which is what the pseudo-element
              // is here to avoid.
              //
              // `reach` rather than an inset of its own, because the target may
              // only grow on the axis with room. Five stars sit at a 15px
              // pitch, so a 40px-wide one would cover its neighbours — and the
              // later sibling paints on top, so four of the five would answer
              // the wrong press. All of it goes vertical: 14 drawn, 14 × 40
              // pressed.
              "grid size-3.5 place-items-center rounded-sm press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              reach,
            )}
          >
            {n <= hover ? (
              <StarIcon className="size-3.5" />
            ) : (
              <StarOutlineIcon className="size-3.5" />
            )}
          </button>
        ))}
      </span>
      <span className="text-xs text-muted-foreground">
        {hover ? `${hover} of 5` : `Rate ${tutor}`}
      </span>
    </div>
  );
}
