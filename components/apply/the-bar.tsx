import {
  Cancel01Icon,
  Certificate01Icon,
  TeachingIcon,
  Timer01Icon,
  UserCheck01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";

// Four rows read down a column against each other, so each `body` is written to
// the one line the other three take: a row that wraps where its neighbours do
// not is read as the important row, and which row that is would then be decided
// by how long a sentence happened to run. Same reason `sendUs` in lib/data is
// one line.
const asked = [
  {
    icon: Certificate01Icon,
    lead: "A degree in the subject, or a transcript that shows it",
    body: "The institution confirms it to us, not a scan you send. One in progress counts.",
  },
  {
    icon: TeachingIcon,
    lead: "Two years of teaching or tutoring",
    body: "A classroom, a TA post, student teaching or a tutoring centre all count.",
  },
  {
    icon: Timer01Icon,
    // True of `gates` as cast: the subject test stops 31 of the hundred, more
    // than any other single gate. The superlative is a claim about the array
    // rather than about this sentence, so it is written to stay true if the
    // numbers move a little — the figure itself is drawn on /trust-and-safety,
    // and printing it again here would be the page spending another page's
    // best number.
    lead: "Ninety minutes, timed, in the subject you applied for",
    body: "Scored by a senior tutor on real problems. It stops the most people.",
  },
  {
    icon: UserCheck01Icon,
    lead: "The right to work in the United States",
    body: "A W-9 at sign-up and a 1099 in January. We do not sponsor visas.",
  },
];

const notAsked = [
  "A teaching credential or a state licence",
  "A minimum number of hours, or any exclusivity",
  "A fee — to list, to hold a slot, or to be found",
  "Students of your own to bring with you",
];

export function TheBar() {
  return (
    <section className={container}>
      {/* The rule is a column of its own rather than a `border-l` on the block
          beside it. Hung off the right-hand column it lands wherever that column
          starts — half the gap to the right of centre on an even split, and
          further out on any other — so the one mark in the section that reads as
          an axis is the one thing not on the axis. A 1px track between two equal
          columns is the site's own answer to that and the apply form at the foot
          of this page already draws it. */}
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-x-16">
        {/* The reference's statement column holds its quote at the foot with a
            void above it, and the void is the point — it is what makes the two
            blocks read as one column rather than as a heading with a caption
            under it. `justify-between` keeps that on a tall row and collapses
            to the gap on a short one. */}
        <div className="flex min-w-0 flex-col justify-between gap-16">
          <div>
            <Eyebrow index={2}>Who gets in</Eyebrow>
            <h2 className="mt-5 text-3xl tracking-tighter text-balance sm:text-4xl">
              Four things are asked of you. Four more are not, and those are
              usually the ones people are checking for.
            </h2>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Not asked for
            </p>
            <ul className="mt-6 space-y-3">
              {notAsked.map((n) => (
                <li
                  key={n}
                  className="flex gap-3 text-sm text-muted-foreground"
                >
                  <HugeiconsIcon
                    icon={Cancel01Icon}
                    size={16}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0"
                    aria-hidden
                  />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The reference hangs its rows off a vertical rule and divides them
            with hairlines of their own. The vertical half is the column above,
            drawn only from `lg`: at a phone width it would be a line down the
            left of the whole page with nothing on the other side of it. */}
        <div aria-hidden className="hidden bg-border lg:block" />

        <ul className="min-w-0 divide-y divide-border">
          {asked.map((a) => (
            <li key={a.lead} className="py-7 first:pt-0 last:pb-0">
              <HugeiconsIcon
                icon={a.icon}
                size={20}
                strokeWidth={1.5}
                className="text-primary-ink"
                aria-hidden
              />
              {/* Two lines rather than the reference's run-in lead. Run in, the
                  claim and the qualification are one paragraph a reader has to
                  parse before they can tell which half is the requirement — and
                  four of those in a column is four paragraphs where the eye
                  wanted four answers. Split, the column can be read down the
                  bold lines alone, which is how a requirements list is actually
                  read. The lead loses its full stop with the move: on its own
                  line it is a label, and a label does not close. */}
              <p className="mt-4 text-sm font-medium text-balance">{a.lead}</p>
              <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                {a.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
