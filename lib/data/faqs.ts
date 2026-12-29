import type { Faq } from "./types";

// The six the home page answers, in the order the studied US sites surface
// them. Eight stood here for a long time and the argument for eight was real —
// hiding a question behind a link is what this section exists to stop — but
// eight rows beside a contact panel is a column of questions rather than a
// section that answers some, and the two that came off are the two a parent
// asks *after* they have picked somebody rather than before.
//
// Every answer opens on the answer. That is the change that matters more than
// the count: *Five of them*, *Then it costs you nothing*, *Never for the free
// half hour* — the verdict in the first three words and the detail behind it,
// which is how the six on /pricing read and why they scan faster than these
// did. Under forty words each.
export const homeFaqs: Faq[] = [
  {
    group: "Safety",
    q: "How do you check a tutor before they can teach?",
    a: "Five of them: photo ID, the degree confirmed with the university, a national background check re-run every year, a subject test marked by a senior tutor, and the first three lessons watched. One applicant in nine clears all five.",
  },
  {
    group: "Scheduling",
    q: "When does the first session happen?",
    a: "Usually inside 48 hours, and about a third of tutors have something open today. You pick the slot off their own week grid — nobody waits for us to assign a match.",
  },
  {
    group: "Money",
    q: "What if the tutor is wrong for my child?",
    a: "Then it costs you nothing. The first thirty minutes are free, and if a paid lesson misses, tell us within 24 hours of it ending and we refund it.",
  },
  {
    group: "Lessons",
    q: "Is online as good as sitting at the same table?",
    a: "For most students, yes — our own grade outcomes track within a point either way. Online suits test prep and essays; a table suits early reading and anyone who drifts on a screen.",
  },
  {
    group: "Safety",
    q: "Who else is in the room for an in-person lesson?",
    a: "An adult, in earshot, for every lesson with a student under 18. Tutors teach in a shared room and never behind a closed door. A library counts.",
  },
  {
    group: "Money",
    q: "When is my card charged?",
    a: "Never for the free half hour. After that, the morning after each lesson — or once up front for a ten-lesson pack. No service fee on top of the tutor's rate.",
  },
];

// The two that came off the home page. They are not deleted, because the page
// was the only thing that got smaller: /contact's index is every answer this
// site has in one list, and a question a parent genuinely asks does not stop
// being answered because one section stopped being the place to ask it.
const laterFaqs: Faq[] = [
  {
    group: "Scheduling",
    q: "How do cancelling and rescheduling work?",
    a: "Free up to 12 hours ahead. Inside 12 hours the tutor keeps half the rate, because they held the slot. Rescheduling twice in a row is free either way.",
  },
  {
    group: "Lessons",
    q: "Do lessons follow my school's curriculum?",
    a: "They follow yours, not a standard course. Bring the syllabus, the textbook and the last graded test; Common Core and state standards are on file for all fifty states.",
  },
];

/** Everything a parent asks before a first lesson — the home page's six and the
 *  two that came off it. One array so `/contact` keeps answering all eight, and
 *  so a question moved off a page cannot fall out of the site with it. */
export const firstLessonFaqs: Faq[] = [...homeFaqs, ...laterFaqs];

// The six that follow a price rather than the six that follow a search. None
// of them repeats an answer above: the home page's Money pair covers the free
// half hour and when the card is charged, so these six start where those two
// stop — the pack that has not been used up, the tutor who puts their rate up
// mid-term, and the mileage nobody mentions until the first in-person lesson.
export const pricingFaqs: Faq[] = [
  {
    group: "Money",
    q: "Is the rate on a profile really all I pay?",
    a: "Yes. There is no booking fee, no membership and no minimum. We are paid by the tutor, out of what they earn, after a lesson has happened — so the figure on their card is the figure on your receipt.",
  },
  {
    group: "Money",
    q: "What happens to a pack I have not finished?",
    a: "Nothing expires. Lessons in a ten-lesson pack sit on the account until they are used, and they move with you if you change tutor. Ask for the unused half back at any point and it is refunded at the single-lesson rate.",
  },
  {
    group: "Money",
    q: "Can a tutor raise their rate while we are booked in?",
    a: "Not on a lesson you have already booked, and not on a pack you have already paid for. A new rate applies from your next booking, and we email you the week it changes rather than letting you find it at the checkout.",
  },
  {
    group: "Money",
    q: "Who pays for a tutor's travel to my house?",
    a: "Nobody. Tutors set one rate and choose how far they will travel for it, so a lesson at your table costs what the same lesson costs on a screen. What varies by street is who is willing to come, which is what the map on Tutors near you is for.",
  },
  {
    group: "Money",
    q: "Do you charge for the first thirty minutes?",
    a: "No, and we do not ask for a card to book them. A first lesson longer than half an hour is charged for the minutes past it — thirty free, the rest at the usual rate — and the receipt shows the subtraction rather than a rounded figure.",
  },
  {
    group: "Money",
    q: "What if a lesson is bad?",
    a: "Tell us inside 24 hours of it ending. We refund that lesson, no argument and no form, and open the search again with your subject and level already filled in. It runs at about one lesson in two hundred.",
  },
];

// The six that follow a safety promise. The home page already answers the two
// obvious ones — how a tutor is checked, and who else is in the room for an
// in-person lesson — so these six start after both: what the background search
// actually reads, who can see an address, who is allowed to write a review, and
// what becomes of the eighty-nine applicants who never got in.
export const safetyFaqs: Faq[] = [
  {
    group: "Safety",
    q: "What does a background check actually search?",
    a: "County records for every county the tutor has lived in over the past seven years, a state search in each of those states, the federal district courts, and the national sex offender registry. Checkr runs it, and runs it again every twelve months.",
  },
  {
    group: "Safety",
    q: "Does a tutor get my home address?",
    a: "After you book an in-person lesson, and not before. Browsing, messaging and the free first thirty minutes all run on a metro and a ZIP. Cancel the lesson and the address comes off their view that day.",
  },
  {
    group: "Safety",
    q: "Can a tutor message my child directly?",
    a: "Messages run through Saal and the thread belongs to the account holder, who has to be over 18. Tutors never see a phone number or an email address. A tutor who asks for one is a report we act on the same day.",
  },
  {
    group: "Safety",
    q: "Who is allowed to leave a review?",
    a: "Somebody who paid for a lesson that happened. We do not take a review down for being unflattering. We take it down for naming a child, quoting a price nobody was charged, or coming from an account with no booking behind it.",
  },
  {
    group: "Safety",
    q: "What happens to the applicants who do not get in?",
    a: "They can apply again after six months, and the check they failed runs first. About one in five who come back clear it. Anyone who fails the background search is not invited back at all.",
  },
  {
    group: "Safety",
    q: "Are lessons recorded?",
    a: "The first three of every tutor's lessons are, and our review team watches them before the profile goes live. After that recording stays off unless you and the tutor both turn it on, and the file sits in your dashboard for thirty days.",
  },
];

// The six a tutor asks, which are not the six a parent asks. Every other array
// in this file answers somebody deciding whether to buy; these answer somebody
// deciding whether to apply, and the two sets share no question — a parent
// never wonders who pays for the free half hour, and an applicant already knows
// what the checks are by the time they reach the foot of that page.
//
// The sharp one is last on purpose. A recruitment page that never says out loud
// that the free first lesson is unpaid work is a page an applicant stops
// trusting on their first Saturday morning.
export const tutorFaqs: Faq[] = [
  {
    group: "Money",
    q: "When am I actually paid?",
    a: "Every Friday, for the lessons that finished by the Wednesday before it, straight to a bank account. There is no invoice to raise, no minimum to reach before the first payout, and nothing is held back against a refund window.",
  },
  {
    group: "Money",
    q: "Do I set my own rate, and can I move it later?",
    a: "You set it, inside the band for the levels you teach, and you can change it whenever you like. Anyone already holding a weekly slot with you keeps the rate they booked at until they give the slot up.",
  },
  {
    group: "Scheduling",
    q: "Is there a minimum number of hours?",
    a: "None, and no exclusivity either. Two hours on a Tuesday evening is a real listing here. Teach on other platforms, in a school, or with students you found yourself — we ask nothing about any of it.",
  },
  {
    group: "Lessons",
    q: "Do I have to teach in person?",
    a: "No. Your profile says online, in person, or both, and you change it whenever. If you do teach in person, the rules for where a lesson happens are set by us rather than by you, and they are written out on our trust and safety page.",
  },
  {
    group: "Safety",
    q: "What happens if I fail the subject test?",
    a: "The application stops there and we tell you which sections went wrong. You can sit it once more after ninety days, in the same subject or a different one. Nothing else on the application has to be redone.",
  },
  {
    group: "Money",
    q: "Who pays for the free first half hour?",
    a: "You do. Nobody is paid for it — we take nothing and you charge nothing. What you get for it is thirty minutes with somebody who has already read your profile, your reviews and your check record, and you can cap how many of them you take in a week.",
  },
];
