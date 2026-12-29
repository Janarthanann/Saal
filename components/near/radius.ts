import type { Metro } from "@/lib/data";

// How far a tutor will travel, as the four steps the control offers. Written
// once because it has three readers now — the home page's near-you section,
// the lookup on /near-you and the map both of them mount — and a fourth step
// added to one copy is the sort of drift the second use is a component exists
// to stop.
//
// `scale` multiplies `Metro.inPerson`, and it **stops at 1**. The steps used to
// run 0.35 · 0.6 · 1 · 1.45, which put the widest reading above the count the
// data holds: twelve metros summing to 1,612 came out at 2,337 tutors on a site
// that claims 2,180 in total, one click into a control on the home page. So
// `inPerson` is now the figure at twenty-five miles and the other three are
// fractions of it. The distances between the steps are unchanged — every scale
// is the old one over 1.45 — so the control moves exactly as it did and only
// its ceiling is new.
export const radii = [
  { miles: 2, scale: 0.24 },
  { miles: 5, scale: 0.41 },
  { miles: 10, scale: 0.69 },
  { miles: 25, scale: 1 },
] as const;

/** The default step: close enough that the count means a neighbourhood rather
 *  than a state, and the reading the map opens on. */
export const DEFAULT_RADIUS = 0;

/** One metro's in-person tutors inside a radius. Rounded here rather than at
 *  the point it is printed, so a sum of these is the sum of what is drawn —
 *  the same rule the booking receipt is built on. */
export const within = (metro: Metro, scale: number) =>
  Math.round(metro.inPerson * scale);
