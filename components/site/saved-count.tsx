"use client";

import Link from "next/link";
import { FavouriteIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { reach } from "@/components/reach";
import { useShortlist } from "@/lib/use-shortlist";
import { cn } from "@/lib/utils";

// The header's half of the shortlist. The badge is absent at zero rather than
// showing a 0 — an empty counter is a number asking to be read for nothing —
// and the label still says the count, so a screen reader is told either way.
export function SavedCount({ className }: { className?: string }) {
  const { count } = useShortlist();

  return (
    <Link
      href="/dashboard"
      aria-label={count ? `Saved tutors, ${count}` : "Saved tutors, none yet"}
      className={cn(
        reach,
        "relative flex size-9 items-center justify-center rounded-full text-muted-foreground press hover:bg-accent hover:text-foreground",
        className,
      )}
    >
      <HugeiconsIcon icon={FavouriteIcon} size={18} strokeWidth={1.5} />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-control bg-primary px-1 text-xs font-medium text-primary-foreground"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
