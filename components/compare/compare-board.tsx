"use client";

import { useState } from "react";

import { CompareClose } from "@/components/compare/compare-close";
import { CompareEmpty } from "@/components/compare/compare-empty";
import { CompareHead } from "@/components/compare/compare-head";
import { compareHref, MAX_COLUMNS } from "@/components/compare/compare-params";
import { CompareTable } from "@/components/compare/compare-table";
import { tutorBySlug } from "@/lib/data";

export function CompareBoard({ initial }: { initial: string[] }) {
  const [picked, setPicked] = useState(initial);

  const tutors = picked.map(tutorBySlug).filter((t) => t !== undefined);

  /** Set the columns, and keep the address bar telling the truth about them.
   *
   *  `history.replaceState` rather than the router: the URL here is state the
   *  page already holds, not a destination. A push would make the back button
   *  walk a visitor through every tutor they took out of the table, and a
   *  router navigation would re-run this route on the server to be handed back
   *  the list it just sent. What the write buys is the other half — the link is
   *  real, so a shortlist survives a refresh and can be sent to whoever else is
   *  paying for the lessons. */
  const write = (next: string[]) => {
    setPicked(next);
    window.history.replaceState(null, "", compareHref(next));
  };

  return (
    <main id="content" className="flex flex-col gap-32 pt-8 sm:gap-40 sm:pt-12">
      {/* The head and the table are one child of the page rhythm, not two: the
          head's figures are a readout of the table under them, and the page's
          own 32/40 between a count and the thing it counts would read as two
          sections. Short of that and clear of it in both directions — the head
          needs room to finish before a table starts, and four readings of it
          end on four different things, the lowest of them a rule with two
          figures under it. */}
      <div className="flex flex-col gap-20 sm:gap-28">
        {/* One reading. The head carried four behind the switch — the figures
            under the headline, an announcement pill over an oversized two-line
            heading, a centred taper, and a boxed word over readouts on a rule
            — and the first one won. The other three came out with the switch
            row rather than being left in as dead branches. */}
        <CompareHead tutors={tutors} />

        {tutors.length > 0 ? (
          <CompareTable
            tutors={tutors}
            onRemove={(slug) => write(picked.filter((s) => s !== slug))}
            // The oldest column leaves rather than the click being refused —
            // the same rule the tray on /tutors settled on, and for the same
            // reason: a control that does nothing when pressed reads as broken
            // rather than as full. The picker only offers this while there is
            // room, so it is a floor rather than a behaviour anyone will meet.
            onAdd={(slug) =>
              write(
                [...picked.filter((s) => s !== slug), slug].slice(-MAX_COLUMNS),
              )
            }
            onClear={() => write([])}
          />
        ) : (
          <CompareEmpty onAdd={(slug) => write([slug])} />
        )}
      </div>

      {/* No close over an empty table. The band asks a visitor to meet the
          shortlist, and there is nobody in it. */}
      {tutors.length > 0 && <CompareClose tutors={tutors} />}
    </main>
  );
}
