import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { checkGlyphs } from "@/components/tutor/check-glyphs";
import { checks } from "@/lib/data";

export function CheckByCheck() {
  return (
    <section className={container}>
      {/* The reference's header row: heading left, its lede set small and right,
          on the heading's own baseline rather than under it. */}
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div className="min-w-0">
          <Eyebrow index={3}>The five checks</Eyebrow>
          <h2 className="mt-5 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Five checks, and this is your half of them.
          </h2>
        </div>
        {/* Two facts, and the two the rows below cannot carry: whose half each
            gate is, and that four of them start today. What went is what the
            column on the right already prints — *three weeks* against four rows
            of hours and days says the last gate is the long one without a lede
            saying it first. */}
        <p className="max-w-[48ch] text-base text-pretty text-muted-foreground">
          The other half is somebody else waiting on a record. Four of the five
          you can start on the day you apply.
        </p>
      </div>

      {/* Five rows drawn the same way, which is the whole of what a queue is.
          The turnaround column is where they differ, and it differs by three
          weeks on the last one without any help from the ground under it. */}
      <ol className="mt-16">
        {checks.map((c, i) => (
          <li
            key={c.id}
            className="grid gap-x-8 gap-y-4 border-b border-border py-8 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[7rem_minmax(0,1fr)_11rem]"
          >
            <div>
              <HugeiconsIcon
                icon={checkGlyphs[i]}
                size={20}
                strokeWidth={1.5}
                // One glyph per check, everywhere the five are drawn — a reader
                // who met the scales on a tutor's profile meets the same mark
                // here.
                className="text-primary-ink"
                aria-hidden
              />
              <p className="mt-3 text-xs font-medium tracking-widest text-muted-foreground uppercase tabular-nums">
                Check {String(i + 1).padStart(2, "0")}
              </p>
            </div>

            <div className="min-w-0">
              <h3 className="text-xl tracking-tight text-balance">{c.name}</h3>
              {/* `sendUs` rather than `proves`. What a check establishes is
                  written for the parent reading the badge; this column is the
                  only place on the site that answers what the person being
                  checked actually has to do — and it is one line in the data,
                  so five rows set to the same depth. */}
              <p className="mt-2 max-w-[54ch] text-sm text-muted-foreground">
                {c.sendUs}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-sm">{c.takes}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.who}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
