// The container line, once, rather than a copy in every section. Same shape as
// components/reach.ts: a string, not a wrapper component — a full-bleed section
// keeps its own background and puts this on an inner div instead, which a
// wrapper would make awkward.
//
// No vertical padding here on purpose. The page's rhythm is one
// `gap-32 sm:gap-40` on <main>; a section that adds its own py- doubles its own
// boundary against its neighbour's gap.
export const container = "mx-auto w-full max-w-[1200px] px-6 sm:px-8";
