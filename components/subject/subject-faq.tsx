"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { reach } from "@/components/reach";
import { homeFaqs, type Faq, type FaqGroup, type SubjectPage } from "@/lib/data";
import { cn } from "@/lib/utils";

// One from each group, picked by group rather than by index, so editing or
// reordering `homeFaqs` cannot silently hand this tab four questions about
// money. The order is the order a person on a subject page asks them in.
const groups: FaqGroup[] = ["Money", "Scheduling", "Safety", "Lessons"];
const siteFaqs = groups
  .map((g) => homeFaqs.find((f) => f.group === g))
  .filter((f): f is Faq => Boolean(f));

export function SubjectFaq({
  name,
  faqs,
}: {
  name: string;
  faqs: SubjectPage["faqs"];
}) {
  const tabs = [
    { label: name, rows: faqs },
    { label: "Saal", rows: siteFaqs },
  ];
  const [tab, setTab] = useState(0);
  // Nothing open on first paint, the way the home page's FAQ opens: a row
  // opened for the reader answers a question nobody asked yet. `-1` is also
  // what the tab switch resets to — row 2 of one set left open under the
  // other set is an answer to a question that is no longer on screen.
  const [open, setOpen] = useState(-1);

  return (
    <section className={container}>
      <div className="flex flex-col items-center text-center">
        <Eyebrow index={5}>Questions</Eyebrow>
        <h2 className="mt-3 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          What people ask before they book.
        </h2>

        {/* The reference's tab row, centred under the heading. Its active pill
            is the dark one and the rest are plain text, which is the pattern
            this site already draws for a rail whose options are not a filter. */}
        <div
          role="tablist"
          aria-label="Question set"
          className="mt-8 flex flex-wrap items-center justify-center gap-1"
        >
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={tab === i}
              onClick={() => {
                setTab(i);
                setOpen(-1);
              }}
              className={cn(
                "inline-flex h-9 cursor-pointer items-center rounded-control px-4 text-sm font-medium press outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                reach,
                tab === i
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[46rem] divide-y divide-border border-t border-border">
        {tabs[tab].rows.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="flex w-full cursor-pointer items-start gap-5 py-5 text-left transition-colors outline-none hover:text-primary-ink active:text-primary-ink/70 focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-8"
                >
                  {/* The reference's two-digit index, and it takes the brand
                      hue on the open row — the one place in the section where
                      colour marks a state rather than an action. */}
                  <span
                    className={cn(
                      "mt-0.5 w-6 shrink-0 text-sm tabular-nums",
                      on ? "text-primary-ink" : "text-muted-foreground",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-base font-medium">{f.q}</span>
                  {on ? (
                    <MinusIcon className="mt-1 size-5 shrink-0" />
                  ) : (
                    <PlusIcon className="mt-1 size-5 shrink-0 text-muted-foreground" />
                  )}
                </button>
              </h3>
              {on && (
                // Indented to the question rather than to the numeral, which
                // is where the reference sets its answer: the index is a
                // marker in the margin and the answer belongs to the column
                // the question started.
                <p className="max-w-[62ch] pb-6 text-base text-muted-foreground sm:pl-14">
                  {f.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
