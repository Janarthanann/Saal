import { tutorBySlug } from "./tutors";

// The inbox behind `/dashboard`. Four threads, and nobody in them is a stranger:
// three are with tutors this family has a lesson booked with, and the fourth is
// an enquiry to somebody they shortlisted and have not met. A message from a
// tutor with no connection either way is an inbox invented for the sake of
// having one.
//
// The tutor is a slug, not a name. Same rule as the lessons array beside it:
// the face and the reply time come off the roster, so a thread cannot show a
// tutor the profile it links to disagrees with.

export type Message = {
  /** `them` is the tutor. There is no third party in a lesson. */
  from: "them" | "you";
  body: string;
  /** Minutes ago, so one number carries both the label and the order. */
  minutesAgo: number;
};

export type Thread = {
  tutor: string;
  /** What the thread is about, in the family's own words rather than a subject
   *  slug — a subject line is the one thing an inbox row is scanned for. */
  about: string;
  messages: Message[];
};

export const threads: Thread[] = [
  {
    tutor: "marisol-reyes",
    about: "Tuesday's lesson",
    messages: [
      {
        from: "you",
        minutesAgo: 3 * 24 * 60,
        body: "Thank you for the note on Tuesday. The sign-checking drill is the first thing this year that has stuck.",
      },
      {
        from: "them",
        minutesAgo: 2 * 60,
        body: "Good — that one usually does. He asked at the end whether the quadratic formula can be proved rather than memorised. It can, and it takes about ten minutes. Worth spending the first quarter of Tuesday on it if you are happy for me to.",
      },
    ],
  },
  {
    tutor: "nadine-brooks",
    about: "The Gatsby draft",
    messages: [
      {
        from: "them",
        minutesAgo: 20 * 60,
        body: "Marked up and sent back. Two things worth looking at before Thursday: the second paragraph is doing the first one's job, and the last line summarises where it wants to argue.",
      },
    ],
  },
  {
    // The fourth kind of thread, and the reason the roster rule above says
    // *a tutor this family has a lesson with* rather than *a tutor they have
    // taken a lesson from*. This one is an enquiry: nothing is booked, nobody
    // has met, and the shortlist is where it came from — which is the funnel
    // the site actually sells, one step before {03}. It costs the record
    // nothing, so no figure anywhere else on the page moves for it.
    tutor: "june-hollis",
    about: "Biology next term",
    messages: [
      {
        from: "you",
        minutesAgo: 5 * 24 * 60,
        body: "Miles starts biology in the fall and I would rather not do what we did with algebra, which was wait until it had already gone wrong. Do you take students before there is a problem?",
      },
      {
        from: "them",
        minutesAgo: 3 * 24 * 60,
        body: "That is most of what I do, and it is the easier half of the job. Half an hour in August would tell us whether he wants a weekly slot or four lessons before the first test. It costs nothing to find out which.",
      },
    ],
  },
  {
    tutor: "rosa-ibarra",
    about: "Tonight, 8:00",
    messages: [
      {
        from: "them",
        minutesAgo: 2 * 24 * 60,
        body: "Looking forward to tonight. Nothing to prepare — bring whatever you were last stuck on, or bring nothing at all. Half an hour is enough to find out where you are.",
      },
      {
        from: "you",
        minutesAgo: 2 * 24 * 60 - 40,
        body: "Nothing to bring, then. I have not spoken it since school, so be warned.",
      },
    ],
  },
];

/** A thread is unread when the tutor spoke last, which is derived rather than
 *  stored. A boolean beside the array is a second opinion about a fact the
 *  messages already carry, and it is the one that goes stale when a demo
 *  appends a reply. */
export const unread = (t: Thread) => t.messages[t.messages.length - 1].from === "them";

export const unreadCount = threads.filter(unread).length;

/** The threads, newest last message first — the order an inbox is read in. */
export const inbox = [...threads].sort(
  (a, b) =>
    a.messages[a.messages.length - 1].minutesAgo -
    b.messages[b.messages.length - 1].minutesAgo,
);

/** A gap in minutes, as a timestamp on a message. Shorter than the lesson
 *  page's `inWords` and deliberately not shared with it: one says *in 3 days*
 *  about something coming and this says *3d* in a column 40px wide, and a
 *  component serving both would be a prop for every difference between them. */
export function sentWords(minutesAgo: number) {
  if (minutesAgo < 1) return "Just now";
  if (minutesAgo < 60) return `${minutesAgo}m`;
  if (minutesAgo < 24 * 60) return `${Math.floor(minutesAgo / 60)}h`;
  return `${Math.floor(minutesAgo / (24 * 60))}d`;
}

/** The tutor behind a thread, resolved once so three surfaces cannot resolve it
 *  three ways. */
export const threadTutor = (t: Thread) => tutorBySlug(t.tutor);
