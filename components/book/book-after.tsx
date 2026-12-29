import Link from "next/link";
import {
  CalendarCheckOut01Icon,
  Mail01Icon,
  Message01Icon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import type { Tutor } from "@/lib/data";

/** The four things that happen after the button, and the reason the section
 *  exists: a confirm control on any page raises the same question, and answering
 *  it under the button is cheaper than answering it in an inbox afterwards.
 *
 *  Not one of the four is the free half hour. The page has already said it in
 *  the plan tile and again in the receipt, and a claim repeated in four
 *  unrelated places stops being read — see the house rule it came from. */
function facts(tutor: Tutor) {
  const first = tutor.name.split(" ")[0];

  return [
    {
      icon: Mail01Icon,
      title: "A confirmation, straight away",
      line: "The time, the reference and a join link, in your inbox before you have closed this tab.",
    },
    {
      icon: Message01Icon,
      title: `${first} reads your note`,
      line: `Whatever you wrote at step two lands with the booking, ${tutor.replyHours <= 2 ? "usually within the hour" : `usually within ${tutor.replyHours} hours`}.`,
    },
    {
      icon: RefreshIcon,
      title: "Move it up to twelve hours before",
      // The one line in this strip that names a route, and it was prose for the
      // whole of the build because there was no page at the other end of it.
      // `/dashboard` is that page now: it draws the twelve-hour window as
      // arithmetic rather than as a claim, which is the half of this sentence
      // the checkout has no room for.
      line: (
        <>
          Change the time or cancel outright from{" "}
          <Link
            href="/dashboard"
            className="rounded-sm text-foreground underline underline-offset-4 outline-none hover:text-primary-ink focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            your lessons page
          </Link>
          . Nothing is charged for either.
        </>
      ),
    },
    {
      icon: CalendarCheckOut01Icon,
      title: "Refundable for a day after",
      line: "If a paid lesson was not what you booked, say so within 24 hours and the money comes back.",
    },
  ];
}

export function BookAfter({ tutor }: { tutor: Tutor }) {
  return (
    <section className={container}>
      {/* One ruled frame rather than four cards: these are one policy in four
          parts, and four raised surfaces at the foot of a checkout would be the
          densest patch of chrome on a page whose whole job is a single button.
          The rules are drawn by the gap, so every line exists exactly once and
          no cell needs a last-child rule of its own. */}
      <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {facts(tutor).map((f) => (
          <li key={f.title} className="bg-background p-6 lg:p-7">
            <HugeiconsIcon
              icon={f.icon}
              size={22}
              strokeWidth={1.5}
              className="text-primary-ink"
            />
            {/* The icon is its own mark above the cell's text, not the first
                line of it, and the gap is what says so: 32 over the title
                against 8 inside the text block. It started at 16 and 8, which
                is close enough that the glyph read as part of the paragraph.
                Wider than the cell's own padding, deliberately — the mark is
                meant to sit apart from the block, not level with its frame. */}
            <p className="mt-8 text-sm font-medium text-balance">{f.title}</p>
            <p className="mt-2 text-sm text-muted-foreground">{f.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
