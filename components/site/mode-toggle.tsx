"use client";

import { ContrastIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { reach } from "@/components/reach";
import { cn } from "@/lib/utils";

// The way into the dark half. The site opens light whatever the visitor's
// system says — the provider in app/layout.tsx — and a press here is
// remembered. One glyph for both halves, half filled, so it is right before
// the page knows which half it is in; only the label waits for the mount,
// since the server cannot know the stored mode.
//
// Drawn exactly as the shortlist heart beside it: the two are utilities in
// the same bar, and a second shape there would read as a second kind of thing.
const subscribe = () => () => {};

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  // Read only once mounted: the server renders the light label, and a label
  // that already said "light mode" on the first client render would not match.
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={cn(
        reach,
        "press flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground",
        className,
      )}
    >
      <HugeiconsIcon icon={ContrastIcon} size={18} strokeWidth={1.5} />
    </button>
  );
}
