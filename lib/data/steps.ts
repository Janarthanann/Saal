// The three steps between landing on the page and holding a weekly slot,
// written once. Every version of the "How it works" section reads this array,
// so the free half-hour cannot be thirty minutes in one of them and forty in
// another, and the cancellation window cannot be 12 hours here and 24 there.
//
// Text only. The icon beside a step is presentation and belongs to whichever
// section is drawing it — three versions want three different glyph sets for
// the same three steps.
//
// Each step is written at three lengths because three column widths draw it,
// and no one string serves them: `lede` is the section's paragraph, `card` is
// two lines in the home page's 262px tab, and `short` is one line in the 298px
// row the auth panel draws. Shortening `card` to fit that row would leave the
// home page's tabs with a one-word second line; lengthening `short` to reuse
// `card` puts two lines where the panel opposite has one.
//
// They are three lengths of **one claim**, not three claims. A fact that
// appears in only the long one is a fact the short one is free to contradict
// later, so `short` says less rather than something else.
export const steps = [
  {
    id: "shortlist",
    title: "Shortlist a few tutors",
    card: "Read the profile, the check record and the video intro. No card asked for.",
    short: "Everything a profile holds, and no card asked for.",
    lede: "Filter by subject, level, rate and the hours you can actually meet. Save the ones worth a look and put up to three side by side.",
    link: { href: "/tutors", label: "Browse tutors" },
    rows: [
      {
        title: "Everything on a profile is free to read",
        line: "Credentials, what each check proved, every review.",
      },
      {
        title: "Three tutors, one table",
        line: "Rate, rating, next free slot, first-lesson terms.",
      },
      {
        title: "The shortlist survives a closed tab",
        line: "Saved in your browser, not an account.",
      },
    ],
  },
  {
    id: "meet",
    title: "Meet for thirty minutes",
    card: "A free first session with each tutor on your list, on video or at your table.",
    short: "A free half hour with each, online or at your table.",
    lede: "Half an hour with the tutor, and you pay for none of it. Most families meet two or three before they choose, which costs the same as meeting one.",
    link: { href: "/how-it-works", label: "What the session covers" },
    rows: [
      {
        title: "What the thirty minutes covers",
        line: "Your last graded test, one problem worked.",
      },
      {
        title: "Your card is charged after the first paid lesson",
        line: "Taken the morning after that lesson ends.",
      },
      {
        title: "Nothing is held until you book",
        line: "Walk away, or pick a weekly slot.",
      },
    ],
  },
  {
    id: "book",
    title: "Book and keep the slot",
    card: "Pick a weekly time and the tutor holds it for as long as you keep it.",
    short: "Pick a weekly slot and the tutor holds it for you.",
    lede: "Lessons run 30, 60 or 90 minutes. A slot booked weekly stays yours until you release it, which is what stops a good tutor filling up around you.",
    link: { href: "/how-it-works", label: "Rescheduling rules" },
    rows: [
      {
        title: "Cancel or move up to 12 hours ahead",
        line: "Free twice running, then half the rate.",
      },
      {
        title: "Exam weeks are flagged in the grid",
        line: "AP and SAT dates, so nothing clashes.",
      },
      {
        title: "Ten lessons for the price of nine",
        line: "One lesson free, shown as you book.",
      },
    ],
  },
] as const;
