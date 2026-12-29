import { tutors, type Metro, type Tutor } from "@/lib/data";

// One city's share of the roster, and the link out of it. Both sections on
// /near-you ask the same two questions of the same twenty-four tutors, and a
// second copy of either would be the copy that drifts.

/** Rating first, review count as the tie-break — eleven of the roster sit at
 *  4.9, and without the second term the rows reshuffle on a re-render. */
const byRating = (a: Tutor, b: Tutor) =>
  b.rating - a.rating || b.reviews - a.reviews;

/** Who will cross town in this city. The city stays a *filter* here, where
 *  every other thin facet on this site is a rank: "In Denver" holding somebody
 *  from Boston is the heading lying about the only thing it claims. */
export const travellingIn = (slug: string) =>
  tutors.filter((t) => t.metro === slug && t.mode !== "online").sort(byRating);

/** The same city, taught from a screen. Two of the twelve have only these. */
export const onlineIn = (slug: string) =>
  tutors.filter((t) => t.metro === slug && t.mode === "online").sort(byRating);

/** Where a "see them all" link may point without landing on nothing.
 *
 *  Denver and Seattle are cast online-only, so `?mode=in-person&metro=denver`
 *  is a filtered listing with zero rows in it — a live link into an empty
 *  state, which is the dead button this build is written against wearing a
 *  different hat. Where nobody travels, the mode comes off the query and the
 *  link lands on the city's tutors instead. The label has to move with it,
 *  which is why both are returned together. */
export const listingLink = (metro: Metro) =>
  travellingIn(metro.slug).length
    ? {
        href: `/tutors?mode=in-person&metro=${metro.slug}`,
        cta: `Browse ${metro.name} tutors`,
        all: `All ${metro.inPerson} in ${metro.name}`,
      }
    : {
        href: `/tutors?metro=${metro.slug}`,
        cta: `Browse ${metro.name} tutors`,
        all: `Every tutor in ${metro.name}`,
      };
