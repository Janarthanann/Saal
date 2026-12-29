"use client";

import { ComparePicker } from "@/components/compare/compare-picker";
import { container } from "@/components/site/container";

export function CompareEmpty({ onAdd }: { onAdd: (slug: string) => void }) {
  return (
    <section className={container}>
      <div className="rounded-lg border border-border bg-card p-6 sm:p-10">
        {/* grid-cols-1, or the single implicit column sizes to max-content and
            the 46ch block inside it takes 327px on a 320px screen. */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <div className="max-w-[46ch]">
            <h2 className="text-2xl tracking-tight text-balance">
              Nothing in the table yet
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Three is the most it holds, and three is about right — past that
              the columns stop being a comparison and start being the listing
              again.
            </p>
            <p className="mt-4 text-base text-muted-foreground">
              Every card in the listing carries a compare box, and what you
              tick there arrives here. The list beside this one is the shorter
              way in: anyone you have saved, then the names the roster rates
              highest.
            </p>
          </div>

          {/* The picker, at the width the popover draws it, so the control a
              visitor meets here is the same control they meet from the table's
              fourth column. */}
          <div className="rounded-lg bg-accent p-3">
            <ComparePicker picked={[]} tone="tint" onAdd={onAdd} />
          </div>
        </div>
      </div>
    </section>
  );
}
