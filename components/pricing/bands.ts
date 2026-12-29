import { rateCeiling, rateFloor } from "@/lib/data";

// The band's own name is what a parent calls the year; the filter on /tutors
// takes the shorter word, and College & adult is one price against two of them
// — the same join `bandsFor` makes in lib/data/rates.ts. Test prep is a subject
// rather than a level, so its row carries the four test slugs instead.
//
// Every one of the six was opened before it was written down. A link that
// carries a filter is a control and it can land on nothing, and the thinnest of
// these — Elementary — answers with four tutors rather than with the designed
// empty state.
//
// It lives beside the sections rather than inside one of them because two of
// them link here: the band rows are where a level is chosen and the plan frame
// is where the reader is finally ready to leave.
// The label travels with the href because the band's own name does not survive
// being dropped into a sentence: *Tutors at test prep* and *Tutors at college &
// adult* are both a label built by string-joining a heading to a preposition.
export const bandLink: Record<string, { href: string; label: string }> = {
  Elementary: {
    href: "/tutors?level=Elementary",
    label: "Elementary tutors",
  },
  "Middle school": {
    href: "/tutors?level=Middle",
    label: "Middle school tutors",
  },
  "High school": { href: "/tutors?level=High", label: "High school tutors" },
  "AP & Honors": {
    href: "/tutors?level=AP+%26+Honors",
    label: "AP and Honors tutors",
  },
  "College & adult": {
    href: "/tutors?level=College%2CAdult",
    label: "College and adult tutors",
  },
  "Test prep": {
    href: "/tutors?subject=sat%2Cact%2Cap-exams%2Cisee-ssat",
    label: "Test prep tutors",
  },
};

/** Where a figure sits on the marketplace's whole span, as a percentage. One
 *  function for every mark on the page, so a segment and the tick inside it
 *  cannot be laid out against two different scales. */
export const at = (amount: number) =>
  ((amount - rateFloor) / (rateCeiling - rateFloor)) * 100;
