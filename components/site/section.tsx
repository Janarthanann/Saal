import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { cn } from "@/lib/utils";

// The rule between two sections. A `border-t` on the section itself would span
// the container plus its 32px gutters and overshoot the column on both sides;
// this sits in the same container the content does. It is also a child of
// <main>, so the boundary it marks gets two gaps rather than one.
export function Divider() {
  return (
    <div className={container} aria-hidden>
      <div className="h-px bg-border" />
    </div>
  );
}

// Eyebrow, heading, lede and the section's own link, written once. Twelve
// hand-rolled copies of this drift by the fourth section and the odd one out is
// invisible in review.
export function SectionHead({
  eyebrow,
  heading,
  lede,
  link,
  align = "start",
  className,
}: {
  eyebrow?: string;
  heading: string;
  lede?: string;
  link?: { href: string; label: string };
  align?: "start" | "center";
  className?: string;
}) {
  const centred = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        centred && "sm:flex-col sm:items-center",
        className,
      )}
    >
      <div className={cn("max-w-[52ch]", centred && "text-center")}>
        {eyebrow && (
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "text-3xl tracking-tighter text-balance sm:text-4xl",
            eyebrow && "mt-3",
          )}
        >
          {heading}
        </h2>
        {lede && (
          <p
            className={cn(
              "mt-4 text-base text-muted-foreground",
              // Left-aligned prose takes the measure; a centred block takes
              // balance instead. Capping a centred lede narrows it and leaves
              // air down both sides, which is the shape balance is there to fix.
              centred ? "text-balance" : "max-w-xl",
            )}
          >
            {lede}
          </p>
        )}
      </div>
      {link && (
        <Link
          href={link.href}
          className="group press inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          {link.label}
          <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      )}
    </div>
  );
}
