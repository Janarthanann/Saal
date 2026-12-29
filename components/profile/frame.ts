import { container } from "@/components/site/container";

/** Which of the two frames a profile section is being drawn in.
 *
 *  The page has two readings and both are made of the same seven sections. What
 *  differs between them is not the content — it is the three things a section
 *  stops being able to decide for itself the moment it no longer owns the
 *  page's width: the wrapper it sits in, the size its heading is set at, and
 *  whether its own two-column split has the room to open.
 *
 *  A record rather than a `narrow` boolean, so a section reads what it has been
 *  given instead of each one deciding for itself what narrow ought to mean. */
export type Frame = {
  /** What the section's own element takes for a wrapper: the page container
   *  when the section owns the width, and nothing inside the panel — the
   *  layout has already drawn that gutter, and a second one inside it would
   *  indent every block by 32px against the rail beside them. */
  wrap: string;
  /** The h2. 36px is over half the panel's measure, and six of those stacked
   *  read as six pages rather than six blocks of one, so the panel sets its
   *  headings a step down and lets the eyebrow carry the numbering. */
  heading: string;
  /** Whether the section may open its own split. 40/60 of a 41rem column is
   *  two columns of nothing, so inside the panel every section stacks. */
  split: boolean;
};

export const pageFrame: Frame = {
  wrap: container,
  heading: "text-3xl tracking-tighter text-balance sm:text-4xl",
  split: true,
};

export const panelFrame: Frame = {
  wrap: "",
  heading: "text-2xl tracking-tight text-balance",
  split: false,
};
