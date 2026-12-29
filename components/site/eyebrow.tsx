import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

// The line above a section heading, written once. Five sections had rolled their
// own and no two agreed: brand ink here, muted ink there, an accent pill in the
// FAQ, a brand chip with an icon on the checks.
//
// The device is recovered rather than invented — it is the eyebrow that was on
// trust-strip-portraits, a version cut at 2a70288 when the page went down to one
// of each section. Three other readings were built beside it and put to the
// switch; this is the one that won, and the losing three came out with the
// switch row rather than being left in as dead branches.
//
// `index` is what the braces hold, and it is required rather than optional: the
// numeral only reads as a device if the sections count up, and one that forgot
// it would print a brace pair around nothing.
export function Eyebrow({
  children,
  index,
  className,
}: {
  children: ReactNode;
  /** The section's place in the run of eyebrowed sections, in the order
   *  app/page.tsx mounts them. */
  index: number;
  className?: string;
}) {
  return (
    // inline-flex so a centred parent centres the box rather than a full-width
    // block with centred text inside it. 12px uppercase needs the tracking or
    // the letters set solid.
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium tracking-widest text-primary-ink uppercase",
        className,
      )}
    >
      {/* aria-hidden: it is an ordinal drawn for the eye, and a screen reader
          announcing "open brace zero one close brace" before every section
          heading is noise. */}
      <span aria-hidden className="tabular-nums">
        {`{${String(index).padStart(2, "0")}}`}
      </span>
      {children}
    </p>
  );
}
