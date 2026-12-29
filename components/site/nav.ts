// The site's routes, in one place, because the header, the footer and the
// mobile menu are three views of the same list and a link added to one of them
// alone is the way a nav goes out of date.
//
// Every href here is a route this template ships. The list was written before
// the pages were, and that is deliberate: a nav grown page by page ends up
// shaped by the build order rather than by the product.

import { tutors } from "@/lib/data";

export type NavLink = { label: string; href: string };

/** Where *Book a lesson* goes.
 *
 *  `/book` exists and redirects here, and for a while the nav pointed at it —
 *  a route rather than somebody's slug, which read better in this file. It
 *  cost a visible stutter. A redirect is a round trip the client router has to
 *  take before it can start the one it wanted, and there is nothing at `/book`
 *  for Next to prefetch, so the link was the only one in the header that paid
 *  full price on click while every other item had already been fetched into
 *  the viewport. Three RSC requests against one, and it is the kind of slowness
 *  a visitor reads as the page having reloaded.
 *
 *  So the href is resolved here instead, at module scope, which keeps the thing
 *  that mattered about `/book`: no slug is typed. The conditions are what makes
 *  a checkout worth opening cold — the free first lesson gives the $0 path and
 *  the step that asks for no card, `both` makes online-or-in-person a question
 *  rather than an answer already given, and a second level means the grade
 *  select has something in it.
 *
 *  `app/book/page.tsx` redirects to this same constant, so the typed URL and
 *  the clicked link cannot drift apart. A live product deletes both: a visitor
 *  who has signed in and chosen somebody is sent to their tutor, not to ours. */
export const bookDemo =
  tutors.find((t) => t.firstFree && t.mode === "both" && t.levels.length > 1) ??
  tutors[0];

export const bookHref = `/book/${bookDemo.slug}`;

// The subjects menu, four columns, as the categories a US learner actually
// searches — math first because it is the category this market is led by, and
// test prep on its own because SAT and ACT are bought as a different thing from
// a weekly lesson.
export const subjectMenu: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Math",
    links: [
      { label: "Algebra", href: "/subjects/algebra" },
      { label: "Geometry", href: "/subjects/geometry" },
      { label: "Pre-calculus", href: "/subjects/pre-calculus" },
      { label: "Calculus", href: "/subjects/calculus" },
      { label: "Statistics", href: "/subjects/statistics" },
    ],
  },
  {
    heading: "Science",
    links: [
      { label: "Biology", href: "/subjects/biology" },
      { label: "Chemistry", href: "/subjects/chemistry" },
      { label: "Physics", href: "/subjects/physics" },
    ],
  },
  {
    heading: "English & languages",
    links: [
      { label: "English & writing", href: "/subjects/english-writing" },
      { label: "Reading", href: "/subjects/reading" },
      { label: "Spanish", href: "/subjects/spanish" },
      { label: "French", href: "/subjects/french" },
    ],
  },
  {
    heading: "Test prep",
    links: [
      { label: "SAT", href: "/subjects/sat" },
      { label: "ACT", href: "/subjects/act" },
      { label: "AP exams", href: "/subjects/ap-exams" },
      { label: "ISEE & SSAT", href: "/subjects/isee-ssat" },
    ],
  },
];

// What the top bar carries beside the two menus, which is now one browse link
// and one action. Near you and Safety were up here as well and both are rows in
// the Explore menu already — *Tutors near you* and *Trust & safety*, each with
// a line saying what is on the page. A top-level link that repeats a mega menu
// row spends a nav slot to say the same word twice, and the bar reads as a
// second copy of the menu beside it rather than as the few things worth
// promoting out of it.
export const primaryNav: NavLink[] = [
  { label: "Pricing", href: "/pricing" },
  // Last, against the actions rather than among the browse links, because it
  // is the one item here that does something. It does not compete with *Find a
  // tutor* beside it — that is a filled pill for somebody who has not chosen
  // yet, this is muted text for somebody who has.
  { label: "Book a lesson", href: bookHref },
];

/** Every route in the product, grouped, with one line saying what each page is.
 *
 *  This is the list. The header's second mega menu draws it in four columns,
 *  the footer draws the same four with the notes dropped, and the phone menu
 *  draws it as one scrolling stack — three views, one array, which is what the
 *  block at the top of this file has been promising since the shell landed and
 *  what the footer had quietly stopped doing: it carried *Become a tutor* and
 *  *What tutors earn* pointing at one page, and *Help centre* and *Contact*
 *  pointing at another, so two of its fifteen rows were labels for a
 *  destination already named a column away.
 *
 *  `note` is what makes it a mega menu rather than a long dropdown, and it is
 *  the reason the list is worth drawing twice: a menu that says what a page *is*
 *  is the difference between a visitor guessing at a label and a visitor
 *  choosing. Every one is written to one line at the column's width, which is
 *  about thirty characters and not a round number: a second line turns a menu
 *  into a page, and the row that takes one is read as the important row.
 *
 *  The dynamic routes are not here and cannot be: `/tutors/[slug]`,
 *  `/subjects/[slug]` and `/blog/[slug]` are reached from the indexes above
 *  them, which is the whole reason those indexes are in the set. `/book` is the
 *  exception the rule already made — a route with no index worth building, so
 *  its slug is resolved rather than typed. And `/not-found` is the one page a
 *  nav may never link, since a link to it is a link that works.
 */
export type MapLink = NavLink & { note: string };

export const siteMap: { heading: string; links: MapLink[] }[] = [
  {
    heading: "Find a tutor",
    links: [
      {
        label: "Browse all tutors",
        href: "/tutors",
        note: "Filter by rate, level and hours",
      },
      {
        label: "Subjects",
        href: "/subjects",
        note: "Sixteen, by faculty and price",
      },
      {
        label: "Tutors near you",
        href: "/near-you",
        note: "Twelve metros and a radius",
      },
      {
        label: "Compare tutors",
        href: "/compare",
        note: "Three of them, side by side",
      },
    ],
  },
  {
    heading: "Lessons",
    links: [
      {
        label: "Book a lesson",
        href: bookHref,
        note: "Slot, plan, learner, card",
      },
      {
        label: "What it costs",
        href: "/pricing",
        note: "Bands, packs and a calculator",
      },
      {
        label: "Your lessons",
        href: "/dashboard",
        note: "Upcoming, past and saved",
      },
      {
        label: "Trust & safety",
        href: "/trust-and-safety",
        note: "The five checks, and the limits",
      },
    ],
  },
  {
    heading: "Teach",
    links: [
      {
        label: "Become a tutor",
        href: "/become-a-tutor",
        note: "What you keep, what we ask",
      },
      {
        // The branch in the URL, so the Teach column lands on the teaching half
        // of that form rather than on the learner one with a tile to press.
        label: "Tutor sign-up",
        href: "/sign-up?as=tutor",
        note: "An account, then the application",
      },
    ],
  },
  {
    heading: "Company",
    links: [
      {
        label: "About Saal",
        href: "/about",
        note: "Who runs this, and the vetting",
      },
      {
        label: "Resources",
        href: "/blog",
        note: "Guides for parents and adults",
      },
      {
        label: "Contact",
        href: "/contact",
        note: "Support hours, and a person",
      },
      {
        label: "Log in",
        href: "/sign-in",
        note: "For an account you have",
      },
    ],
  },
];

/** The footer's four columns, on the ruled grid its reference draws — the map
 *  above with the notes taken off, because a footer column is a list of places
 *  and the sentence explaining one belongs where somebody is choosing. */
export const footerColumns: { heading: string; links: NavLink[] }[] =
  siteMap.map((column) => ({
    heading: column.heading,
    links: column.links.map(({ label, href }) => ({ label, href })),
  }));

/** The two legal links, in the baseline row of the footer and under both auth
 *  forms. Written here rather than in the footer, for the reason the columns
 *  above already are: the moment a second surface prints the same two labels it
 *  is free to send them somewhere else, and a Terms link landing on two
 *  different pages is the fault nobody notices because both of them work.
 *
 *  Both point at `/contact` on purpose. This set has no `/terms` and no
 *  `/privacy` — a template ships the buyer's own — and a link to a route that
 *  does not exist is the dead control the house rules are written against.
 *  Support is where a real question about either would be answered anyway. */
export const legal: NavLink[] = [
  { label: "Terms", href: "/contact" },
  { label: "Privacy", href: "/contact" },
];
