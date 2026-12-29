"use client";

import Link from "next/link";
import { ShieldEnergyIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { checks } from "@/lib/data";
import { cn } from "@/lib/utils";

// The parent's gate, and it is a chip rather than a claim: the popover names
// each check that was run instead of asserting that somebody was screened. The
// same five lines are the "What verified means" section, read from one array.
export function VerifiedBadge({
  className,
  label = "Verified",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          // The fill is a tenth of the brand rather than a twentieth, because this
          // chip does not appear alone: on a tutor card it sits on the same line
          // as the subject chip, which is a solid pastel at L94, and the two used
          // to read as two different kinds of object — one a label, one a hint of
          // one. A tenth composites to L94.5 on the card, which is the pastel
          // band the whole chip register lives in, and it is the weight the
          // turnaround chip in "What verified means" was already drawn at.
          "relative inline-flex h-6 items-center gap-1 rounded-lg bg-primary/10 px-2 text-xs font-medium text-primary-ink transition-colors outline-none after:absolute after:inset-x-0 after:top-1/2 after:h-10 after:-translate-y-1/2 after:content-[''] hover:bg-primary/15 focus-visible:ring-3 focus-visible:ring-ring/50",
          className,
        )}
      >
        <HugeiconsIcon icon={ShieldEnergyIcon} size={12} strokeWidth={2} />
        {label}
      </PopoverTrigger>
      <PopoverContent className="w-80 gap-0 p-4">
        <p className="text-sm font-medium">Five checks, all cleared</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {checks.map((c) => (
            <li key={c.id} className="flex gap-2.5">
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/5 text-primary-ink">
                <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2} />
              </span>
              <span className="text-sm">
                {c.name}
                <span className="block text-xs text-muted-foreground">
                  {c.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <Link
          href="/trust-and-safety"
          className="mt-4 block text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          How we run each check
        </Link>
      </PopoverContent>
    </Popover>
  );
}
