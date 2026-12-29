import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// The site's one call to action that leaves for another page: a pill and a
// stamp a hairline apart, so the glyph reads as sealed onto the end rather
// than decorating the inside, and neither block trims its padding to keep
// label and arrow the same distance from their own edges.
//
// It is one link all the same. The fill moves off the button and onto the two
// blocks inside it, which is what buys the hairline — it is the page showing
// between them, not a line painted to look like one. So there is one tab stop,
// one name for assistive tech, and one focus ring drawn around the pair
// instead of around the half that happened to be focusable.
const tones = {
  default: {
    frame: "",
    face: "bg-primary group-hover/button:bg-primary/80",
  },
  inverted: {
    frame: "text-foreground focus-visible:ring-background/40",
    face: "bg-background group-hover/button:bg-background/90",
  },
};

export function ArrowCta({
  href,
  label,
  tone = "default",
  className,
}: {
  href: string;
  label: string;
  /** `inverted` for the one panel on the page that runs on --foreground. */
  tone?: "default" | "inverted";
  className?: string;
}) {
  const { frame, face } = tones[tone];

  return (
    <Button
      render={<Link href={href} />}
      className={cn(
        // The button keeps the base's ring, press and hover group and gives up
        // its own box: no height, no padding, no border, nothing painted.
        "h-auto gap-px border-0 bg-transparent p-0 hover:bg-transparent",
        frame,
        className,
      )}
    >
      <span
        className={cn(
          "flex h-10 items-center rounded-lg px-5 transition-colors",
          face,
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg transition-colors",
          face,
        )}
      >
        {/* Both axes, so the glyph travels the way it points. */}
        <ArrowUpRightIcon className="size-4 transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
      </span>
    </Button>
  );
}
