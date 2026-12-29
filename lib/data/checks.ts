// The five checks, written once. The badge popover on a tutor card, the "What
// verified means" section and /trust-and-safety all read this array, so the
// claim cannot say five things in one place and four in another.
//
// `tab` is the name worn by the selector that opens the check, where five of
// them share one rail in equal parts and `Criminal background check` is a
// third of it on its own. Equal parts is what sets the length: the rail is as
// wide as five of its longest name, so one long tab costs the other four. The
// full name still heads the panel the selector opens, so nothing is lost —
// only deferred to where there is room for it.
//
// `sendUs` is one line, and it is one line because five of them are read down a
// column against each other: a row that wraps where the four around it do not
// reads as the important one, and which row that is would then be decided by
// how long a sentence happened to run.
//
// `proves` is one line too, and for a narrower reason than `sendUs`: the "What
// verified means" rows set it at 12px in a column about 450px wide beside a
// glyph, a chip and a chevron, which is roughly sixty characters. Written
// longer, two of the five wrapped and those two read as the checks that
// mattered. Fifty to fifty-five, and the sentence still has to survive being
// read on its own — /trust-and-safety and a tutor's profile print it too.
//
// `sendUs` is the applicant's column, and it exists because /become-a-tutor is
// the first page here written to the person being checked rather than to the
// parent reading the result. `proves`, `detail` and `who` all answer *what did
// this establish about them*; none of the four answers *what do I have to do*,
// which is the only question somebody applying has. It is a field rather than a
// paragraph in that page's own copy for the same reason `takes` is: a fifth
// reader of this array would otherwise be free to contradict it.
//
// `takes` is turnaround, and it exists because /trust-and-safety is the page
// that had to answer *how* a check is run rather than what it proves. The other
// three readers of this array print `proves`, `detail` and `who`; none of them
// has room for a fourth line, and a figure written into that one page's copy
// would be a figure the badge popover could contradict.
//
// `remaining` is how many of a hundred applicants are still standing after
// that check. The acceptance rate below is the last one rather than a number
// of its own, because a figure written in copy and the same figure derived
// from data drift the first time either is edited.
export const checks = [
  {
    id: "id",
    name: "Photo ID",
    tab: "Photo ID",
    proves: "The person on the call is the person on the profile.",
    detail: "We match a government photo ID to the legal name on file.",
    who: "Persona, at application",
    takes: "Under an hour",
    sendUs: "A government photo ID, held up to your phone.",
    remaining: 82,
  },
  {
    id: "degree",
    name: "Degree or transcript",
    tab: "Degree",
    proves: "They hold a degree in the subject they charge to teach.",
    detail: "The awarding institution confirms it to us in writing.",
    who: "National Student Clearinghouse",
    takes: "Three to ten days",
    sendUs: "Your school, your degree and the year. We ask them.",
    remaining: 61,
  },
  {
    id: "background",
    name: "Criminal background check",
    tab: "Background",
    proves: "No county, state or federal record bars this work.",
    detail: "A national search, re-run every twelve months.",
    who: "Checkr, yearly",
    takes: "Two to five days",
    sendUs: "Legal name, date of birth and SSN, on Checkr's form.",
    remaining: 54,
  },
  {
    id: "subject",
    name: "Subject test",
    tab: "Subject test",
    proves: "They can work the problems a student will bring them.",
    detail: "A timed test in the subject, scored by a senior tutor.",
    who: "Saal senior tutors",
    takes: "Ninety minutes, timed",
    // Trimmed of its closing *for them* to sit on one line in the narrowest
    // column that draws it — the auth panel's 300px row — where it was the one
    // of the five that wrapped, and to two words. The widest reader,
    // /become-a-tutor's own column at 501px, held it on one line either way.
    sendUs: "Ninety minutes, timed, whenever you are ready.",
    remaining: 23,
  },
  {
    id: "lessons",
    name: "First three lessons",
    tab: "Lessons",
    proves: "The teaching holds up with a real student in the room.",
    detail: "We record them, watch them and sign them off before it goes live.",
    who: "Saal review team",
    takes: "Three weeks",
    sendUs: "Three lessons with real students, recorded and paid.",
    remaining: 11,
  },
] as const;

/** Applicants who clear all five: the last gate's survivors. */
export const acceptanceRate: number = checks[checks.length - 1].remaining;

// The hundred, split by the gate that stopped them. `entering` is the hundred
// for the first check and the previous check's survivors for the rest, so the
// six blocks — five stopped and the eleven through — sum to a hundred by
// construction. Written here rather than in the section that draws it, because
// the moment a second reader differences this array by hand there are two
// implementations of one subtraction and neither screen looks wrong.
export const applicants = 100;

export const gates = checks.map((c, i) => {
  const entering = i === 0 ? applicants : checks[i - 1].remaining;
  return { ...c, entering, stopped: entering - c.remaining };
});
