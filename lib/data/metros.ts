import type { Metro } from "./types";

// Twelve metros with in-person tutors. x and y are percentages on the static
// map in components/near/coverage-map.tsx, which draws a simplified outline of
// the lower forty-eight rather than loading a map tile service.
//
// `inPerson` is the count at the *widest* travel radius — see radii in
// components/near/radius.ts, whose scales stop at 1 rather than running past
// it. Under the old scales the twenty-five-mile reading multiplied these up by
// 1.45, so the control could print more in-person tutors than the site has.
//
// The twelve add up to 1,612, and that figure is solved rather than chosen.
// Two numbers are already written in copy across five components — 2,180
// tutors and 1,840 of them online — so they are the fixed points, and the
// roster's own mode split does the rest: fourteen of twenty-four teach both
// ways, which puts the overlap at 1,272 and therefore in-person at
// 1,840 + 1,272 - 2,180 + 340 = 1,612. The column used to sum to 2,467 against
// a marketplace claiming 2,180, which no page had noticed because no page had
// ever added it up.
export const metros: Metro[] = [
  { slug: "new-york", name: "New York", state: "NY", inPerson: 318, topSubjects: ["Algebra", "SAT", "English & Writing"], zip: "10011", x: 90.7, y: 36.9 },
  { slug: "boston", name: "Boston", state: "MA", inPerson: 140, topSubjects: ["Calculus", "Biology", "ISEE & SSAT"], zip: "02116", x: 94.8, y: 29.7 },
  { slug: "philadelphia", name: "Philadelphia", state: "PA", inPerson: 110, topSubjects: ["Reading", "Algebra", "Chemistry"], zip: "19103", x: 89.0, y: 39.8 },
  { slug: "atlanta", name: "Atlanta", state: "GA", inPerson: 99, topSubjects: ["Algebra", "ACT", "Biology"], zip: "30308", x: 74.0, y: 66.5 },
  { slug: "miami", name: "Miami", state: "FL", inPerson: 86, topSubjects: ["Spanish", "Geometry", "SAT"], zip: "33130", x: 84.9, y: 96.5 },
  { slug: "chicago", name: "Chicago", state: "IL", inPerson: 194, topSubjects: ["Chemistry", "Algebra", "ACT"], zip: "60614", x: 65.9, y: 31.8 },
  { slug: "dallas", name: "Dallas", state: "TX", inPerson: 122, topSubjects: ["Geometry", "SAT", "Physics"], zip: "75204", x: 49.5, y: 70.3 },
  { slug: "austin", name: "Austin", state: "TX", inPerson: 81, topSubjects: ["Algebra", "Calculus", "SAT"], zip: "78704", x: 47.6, y: 80.9 },
  { slug: "denver", name: "Denver", state: "CO", inPerson: 71, topSubjects: ["Physics", "AP Exams", "Statistics"], zip: "80206", x: 34.6, y: 41.1 },
  { slug: "phoenix", name: "Phoenix", state: "AZ", inPerson: 76, topSubjects: ["Algebra", "Reading", "ACT"], zip: "85004", x: 19.1, y: 67.8 },
  { slug: "los-angeles", name: "Los Angeles", state: "CA", inPerson: 223, topSubjects: ["SAT", "Spanish", "Calculus"], zip: "90026", x: 7.3, y: 65.0 },
  { slug: "seattle", name: "Seattle", state: "WA", inPerson: 92, topSubjects: ["Statistics", "Physics", "English & Writing"], zip: "98103", x: 8.9, y: 7.6 },
];

export const metroBySlug = (slug: string) => metros.find((m) => m.slug === slug);

/** What the twelve add up to. Derived rather than written, so the sentence on
 *  /near-you that quotes it cannot come apart from the rows above it. */
export const inPersonTotal = metros.reduce((n, m) => n + m.inPerson, 0);

/** States with at least one metro on the map. Eleven — Texas holds two — which
 *  is what the closing band counts the other thirty-nine against. */
export const coveredStates = new Set(metros.map((m) => m.state)).size;
