// The pastel register as classes, and the two meanings it carries on this
// site. A tint is never picked at a call site: a subject is coloured by its
// faculty and a review by its tag, so the same thing is the same colour on
// every page that draws it — the well on a subject tile, the chip on a tutor
// card and the tag under a review all read one map.
import type { Faculty, ReviewTag } from "@/lib/data";

export const tone = {
  sage: "bg-sage text-sage-ink",
  sky: "bg-sky text-sky-ink",
  butter: "bg-butter text-butter-ink",
  peach: "bg-peach text-peach-ink",
} as const;

export type Tone = keyof typeof tone;

// Test prep is butter because it is the row a parent pays most for, and the
// warmest tint is the one that reads as a price.
export const facultyTone: Record<Faculty, Tone> = {
  Math: "sage",
  Science: "sky",
  "English & languages": "peach",
  "Test prep": "butter",
};

export const reviewTagTone: Record<ReviewTag, Tone> = {
  patient: "sage",
  "explains clearly": "sky",
  "on time": "butter",
  "exam-focused": "peach",
};
