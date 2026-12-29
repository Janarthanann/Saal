import { posts } from "./posts";

// The sixteen articles themselves, kept out of `posts.ts` so the index does not
// have to load four thousand words to draw a card.
//
// Written as four sections apiece rather than as one blob of prose, because
// `/blog/[slug]` draws a table of contents and a table of contents built from a
// regular expression over HTML is the thing that breaks the first time a buyer
// writes a paragraph containing the word *Step*. The headings are the data; the
// contents list and the anchors are read off them.
//
// Every one is written in its author's own subject and register — a chemistry
// tutor counting the three steps that take the marks, a reading tutor arguing
// against a speed-reading course. Stand-in prose that could be moved between
// bylines would give the whole page away.

export type PostBody = {
  /** The `Post` slug this is the body of. */
  slug: string;
  /** Under the h1, and doing a different job from the card's excerpt: the
   *  excerpt sells the click, this one says what the piece will settle. */
  standfirst: string;
  /** Short enough to read as a contents line. Four apiece — a list of eight is
   *  a second navigation, and a list of two is not worth the column. */
  sections: { heading: string; body: string[] }[];
};

export const postBodies: PostBody[] = [
  {
    slug: "the-college-essay-draft-nobody-wants-to-write",
    standfirst:
      "Most essays that get rewritten six times were wrong from the first line. This is the draft that finds the right one, and it is the one nobody wants to write.",
    sections: [
      {
        heading: "Write the boring version first",
        body: [
          "Take the thing you actually want to say and write it flat. No scene, no hook, no last line that turns. Four hundred words a stranger could not tell apart from anybody else's. That draft is not the essay — it is the only reliable way to find out whether there is a subject underneath it at all.",
          "Students resist this because the flat version looks like failure. It is the opposite. An essay that survives being written badly has something in it; one that only works with the scene and the turn was carrying nothing but the scene and the turn.",
        ],
      },
      {
        heading: "Cut to what only you know",
        body: [
          "Read the flat draft and mark every sentence a hundred other applicants could have written. Most of them go. What is left is usually three or four lines, and those lines are the essay. Everything else gets built back around them, in that order.",
        ],
      },
      {
        heading: "The reader has seven minutes",
        body: [
          "An admissions reader is on their fortieth file of the day. They are not looking for beautiful — they are looking for a person they can describe to a committee in one sentence. Write the sentence you want said about you, then check whether the essay earns it.",
        ],
      },
      {
        heading: "When to stop",
        body: [
          "The draft is finished when cutting anything else takes out something true. Not when it is polished. Polish is the last afternoon and it is worth roughly a tenth of what the fourth draft was worth.",
        ],
      },
    ],
  },
  {
    slug: "sat-or-act-pick-with-a-timer",
    standfirst:
      "Every college that takes one takes the other, so the only thing left to decide is which one you personally lose fewer points on. That is a measurement, and it takes an afternoon.",
    sections: [
      {
        heading: "The tests are not equivalent",
        body: [
          "Same content, different clocks. The ACT gives about forty-nine seconds a question in maths; the SAT gives roughly twice that. The ACT has a science section that is really a reading-a-graph section under time. The SAT's passages are longer and its maths leans harder on algebra.",
        ],
      },
      {
        heading: "Sit one section of each, timed",
        body: [
          "Not a full test — one maths section from each, under a real clock, on the same morning while the student is equally fresh. Score both and convert to percentiles. If the gap is more than about three points, that is your test and there is nothing further to think about.",
        ],
      },
      {
        heading: "What a tie means",
        body: [
          "Under three points, take the ACT if the student reads quickly and the SAT if they do not. Speed is the ACT's entire personality, and a slow careful reader gives away more there than anywhere else.",
        ],
      },
      {
        heading: "Then stop shopping",
        body: [
          "The most expensive mistake in test prep is preparing for both for two months. Everything after the measurement should be one test, one book and one set of question types.",
        ],
      },
    ],
  },
  {
    slug: "the-calculus-gap-is-a-pre-calculus-gap",
    standfirst:
      "Students who fail a first calculus course almost never fail at the new part. They fail at the year-old part the new part quietly assumes.",
    sections: [
      {
        heading: "Limits are not the problem",
        body: [
          "In ten years of teaching this I have had two students who could not understand what a limit is. I have had dozens who could not simplify the expression inside one.",
        ],
      },
      {
        heading: "The three that come back",
        body: [
          "Trig identities, log rules, and factoring by grouping. Every one of them was taught a year or two earlier and passed with a C, which is exactly the grade that lets a gap through without anybody noticing.",
        ],
      },
      {
        heading: "Diagnose backwards",
        body: [
          "When a student misses a derivative question, read the last line of their work before the first. The calculus is usually right the whole way down to a piece of algebra from three courses ago. Marking the question wrong teaches nothing; marking the line does.",
        ],
      },
      {
        heading: "Going back is cheaper than a retake",
        body: [
          "Six weeks of pre-calculus alongside the course, not instead of it. Retaking calculus costs a semester and most transcripts keep both grades.",
        ],
      },
    ],
  },
  {
    slug: "stoichiometry-breaks-at-three-steps",
    standfirst:
      "Ten years of first-year chemistry, and the same three steps take the marks every year, in the same order.",
    sections: [
      {
        heading: "One: the mole ratio",
        body: [
          "Students read the coefficients in a balanced equation as amounts rather than as a ratio. Write the ratio out as a fraction with its units on it, every single time, until it stops being a decision and becomes something the hand does.",
        ],
      },
      {
        heading: "Two: the limiting reagent",
        body: [
          "The instinct is to work out which reactant there is less of. That is not the question. Convert both to moles of product and take the smaller answer — the reactant with the smaller mass is often the one in excess, which is why guessing fails here more than anywhere else.",
        ],
      },
      {
        heading: "Three: the unit that vanishes",
        body: [
          "Grams to moles to moles to grams is four conversions, and most lost marks are one of them written upside down. Carry the units through the arithmetic and a flipped step cancels into something that is visibly not grams.",
        ],
      },
      {
        heading: "After that it is long division",
        body: [
          "Once those three are automatic the rest is arithmetic. Students who believe they are bad at chemistry are usually bad at one of the three above, and that is a fortnight of work rather than a subject.",
        ],
      },
    ],
  },
  {
    slug: "what-a-first-tutoring-session-should-cover",
    standfirst:
      "Half an hour is enough to tell whether somebody can teach your child. Here is what a good one does with it, and what to listen for from the next room.",
    sections: [
      {
        heading: "It opens on the last graded thing",
        body: [
          "A good first session starts with the most recent test or homework that came back marked. Not a syllabus, and not a placement test the tutor wrote — the paper the school already graded is the only evidence in the room that nobody has an interest in.",
        ],
      },
      {
        heading: "Listen for questions, not explaining",
        body: [
          "A tutor who spends twenty-five of thirty minutes explaining has not found out anything. The half hour is a diagnosis, and a diagnosis is made of questions. You can hear the difference through a door.",
        ],
      },
      {
        heading: "Two questions worth asking out loud",
        body: [
          "Ask what they think the actual problem is, and ask what the first four weeks would look like. Both answers should be specific enough that they could turn out to be wrong. *We will build confidence* is not one of those answers.",
        ],
      },
      {
        heading: "What it is not",
        body: [
          "It is not a lesson and it is not a sales call. Nobody should come out of a first half hour holding a package to buy — on this site the first thirty minutes are free and nothing is sold inside them.",
        ],
      },
    ],
  },
  {
    slug: "what-an-hour-should-cost",
    standfirst:
      "An hour of tutoring in the US runs from about twenty dollars to about seventy, and nearly all of that spread is one variable.",
    sections: [
      {
        heading: "The level sets the rate",
        body: [
          "A tutor teaching middle-school algebra and one teaching first-year college calculus are not selling the same product. The gap between those two hours is wider than the gap between a tutor in their first year and one in their fifteenth.",
        ],
      },
      {
        heading: "What the top of the band buys",
        body: [
          "Usually scarcity rather than skill. There are far fewer people who can teach BC calculus on a Tuesday evening than there are who can teach fractions, and a rate is a market before it is a judgement.",
        ],
      },
      {
        heading: "Ask what the tutor keeps",
        body: [
          "The number worth asking about is the share. A platform taking a third of the rate is a platform whose tutors have to charge half again to earn the same hour. Ours takes a tenth and the family pays no service fee on top of the price shown.",
        ],
      },
      {
        heading: "Judge it against the hours",
        body: [
          "Four lessons at fifty-five that fix the thing beat twelve at thirty that do not. The rate is only half a price; the other half is how many of them you end up buying.",
        ],
      },
    ],
  },
  {
    slug: "reading-the-sat-score-report",
    standfirst:
      "The two big numbers on a score report are the least useful thing on it. Everything a study plan needs is in the part nobody reads.",
    sections: [
      {
        heading: "Section scores tell you nothing new",
        body: [
          "A 610 in maths tells you maths is the problem. You knew maths was the problem. It is a summary of a thing you already had, printed in the largest type on the page.",
        ],
      },
      {
        heading: "The subscores are the plan",
        body: [
          "Heart of Algebra, Problem Solving and Data Analysis, Passport to Advanced Math. Three numbers, and between them they say which of three courses the missing marks came out of. That is the difference between *do more maths* and *do these twelve question types*.",
        ],
      },
      {
        heading: "Cross-test scores are noise",
        body: [
          "Ignore them. They are assembled from questions already counted somewhere else and they do not point at anything you can practise.",
        ],
      },
      {
        heading: "Turn it into four weeks",
        body: [
          "Take the lowest subscore, find the question types underneath it, and work only those until a timed section moves. Then take the next one. Four weeks a subscore is a term, and a term is what most students actually have.",
        ],
      },
    ],
  },
  {
    slug: "when-to-start-algebra-tutoring",
    standfirst:
      "The signal is not a grade. It is what is happening at the kitchen table on a Wednesday night.",
    sections: [
      {
        heading: "One bad test is not a signal",
        body: [
          "Everybody has a bad test. A single low score after a run of fine ones is almost always the week rather than the subject, and reacting to it teaches a student that one paper can decide something.",
        ],
      },
      {
        heading: "Three chapters is",
        body: [
          "Algebra compounds in a way most subjects do not, because chapter four assumes chapter three cold rather than roughly. Three chapters of not quite following is the point where the next one stops being learnable at all.",
        ],
      },
      {
        heading: "Watch the clock, not the grade book",
        body: [
          "The earliest tell is time. A student who used to finish homework in forty minutes and now takes ninety has already lost something; the grade follows about a month later, which is a month you did not have to spend.",
        ],
      },
      {
        heading: "When to wait",
        body: [
          "If it started with a teacher change, a move or a bad term at home, give it three weeks. Some of it is not the maths, and tutoring a student through something that is not the maths does not work.",
        ],
      },
    ],
  },
  {
    slug: "online-or-in-person",
    standfirst:
      "The outcome data here is far less interesting than people expect it to be. The attention data is not.",
    sections: [
      {
        heading: "Grades land in the same place",
        body: [
          "Across the studies worth reading, online and in-person tutoring produce results within about a point of each other for the same number of hours. Anybody selling you one over the other on results is selling you a preference.",
        ],
      },
      {
        heading: "Attention does not",
        body: [
          "Under about thirteen, in person wins and it is not close. Over about sixteen, online wins on consistency — the lesson that survives a wet Thursday is the one nobody has to drive to.",
        ],
      },
      {
        heading: "The middle is about the room",
        body: [
          "Between thirteen and sixteen it comes down to whether the house has somewhere quiet with a door. That is a more honest question than which mode is better, and it is the one worth asking yourself.",
        ],
      },
      {
        heading: "You do not have to pick once",
        body: [
          "Most tutors here do both and the family chooses when the slot is booked. Committing a whole term to one mode because the first lesson happened that way is the actual mistake.",
        ],
      },
    ],
  },
  {
    slug: "what-a-background-check-does-not-cover",
    standfirst:
      "The criminal record search is the check parents ask about and the least informative of the five. Here is what the other four are for.",
    sections: [
      {
        heading: "What it reads",
        body: [
          "A national search returns convictions and pending charges against a verified identity. That is the whole of it, and it is worth having — but it is a record, not a person.",
        ],
      },
      {
        heading: "What it cannot see",
        body: [
          "Anything never charged, anything in another country, and anything at all about whether somebody can teach. A clear search is a floor rather than a recommendation.",
        ],
      },
      {
        heading: "The four that answer the rest",
        body: [
          "Photo ID ties the person in front of you to the record. The degree check says they know the subject. The subject test says they can do it under a clock, marked by a senior tutor. Three reviewed first lessons say somebody watched them teach before your child was in the room.",
        ],
      },
      {
        heading: "The one worth asking about",
        body: [
          "Ask when the background check was last re-run. A check from four years ago is a check about a person who existed four years ago. Ours re-runs yearly and the badge comes off the day it lapses.",
        ],
      },
    ],
  },
  {
    slug: "why-geometry-proofs-break-students",
    standfirst:
      "A student who has been fine at maths for six years can hit proofs in October and lose the year. It is not a maths problem.",
    sections: [
      {
        heading: "Algebra rewards a procedure",
        body: [
          "Six years of school maths teaches that there is a correct sequence of steps and the job is to find it. That is a true description of almost everything a student meets before geometry, which is why it is such a hard habit to see from inside.",
        ],
      },
      {
        heading: "A proof asks for an argument",
        body: [
          "There is no sequence to find. There is a claim, and you build a case for it out of things already agreed. Most students have never been asked to do that in any subject, let alone in the one where they thought the answers were in the back.",
        ],
      },
      {
        heading: "Start away from geometry",
        body: [
          "I start with proofs about numbers — why two odd numbers always add to an even one. The geometry gets in the way of learning what a proof is, and a diagram gives a student somewhere to point instead of somewhere to argue.",
        ],
      },
      {
        heading: "Sentences before the two columns",
        body: [
          "Have them argue it out loud, in English, until it convinces somebody. The two-column form is a transcription of an argument, not a method for finding one, and students taught it as a method write beautiful columns that prove nothing.",
        ],
      },
    ],
  },
  {
    slug: "comprehension-is-not-a-speed-problem",
    standfirst:
      "Reading faster is the most commonly bought and least useful intervention in the whole subject.",
    sections: [
      {
        heading: "The correlation is not there",
        body: [
          "Across the research, reading rate and comprehension separate almost immediately once vocabulary is controlled for. Slow readers score the same as quick ones. Everybody has met the child who reads a page in ninety seconds and cannot say what was on it.",
        ],
      },
      {
        heading: "The test that works",
        body: [
          "Stop a student at the end of a paragraph and ask what it *did* — not what it said. *It gave an example.* *It changed its mind.* *It set up the objection it is about to answer.* Students who cannot answer that are the ones losing marks, at any speed.",
        ],
      },
      {
        heading: "Teach the moves",
        body: [
          "There are maybe eight things a paragraph can do in an argumentative text. Name them, then go and find them in something two pages long. It is a fortnight of work and it moves scores that a year of reading practice did not.",
        ],
      },
      {
        heading: "What speed is actually for",
        body: [
          "Rate matters when a test is running out of time, and then it is a timing problem rather than a reading one — a different fix, on a different section of the report.",
        ],
      },
    ],
  },
  {
    slug: "how-many-lessons-a-week",
    standfirst:
      "Progress tracks hours until quite suddenly it does not, and the ceiling is not the tutor's diary.",
    sections: [
      {
        heading: "Two is the usual answer",
        body: [
          "For most students between eight and sixteen, two lessons a week is where the curve is steepest, and it stays steepest there for about a term. That is the default and it is the default for nearly everybody.",
        ],
      },
      {
        heading: "Three is where it flattens",
        body: [
          "Not because the third lesson is wasted, but because it eats the hours the student needed in order to try things alone and get them wrong. Getting things wrong unsupervised is most of how the learning happens.",
        ],
      },
      {
        heading: "The exception is a deadline",
        body: [
          "Six weeks out from a test, three or four a week is fine, because the work has changed from learning to rehearsing and rehearsal does not need the same recovery time.",
        ],
      },
      {
        heading: "The tell to watch for",
        body: [
          "If a student arrives having done nothing since the last lesson, the answer is fewer lessons rather than more. Adding a fourth to a student who is not working between the first three buys nothing at all.",
        ],
      },
    ],
  },
  {
    slug: "the-last-six-weeks-before-a-test",
    standfirst:
      "Six weeks is not enough to learn anything new, and trying is the most reliable way to lose points you already had.",
    sections: [
      {
        heading: "Stop teaching content",
        body: [
          "Whatever has not been learned by six weeks out is not going to be learned in a form that survives a timed section. New material this late competes with the material that was already solid, and the solid material is what loses.",
        ],
      },
      {
        heading: "Buy timing instead",
        body: [
          "Most of the recoverable points in the last six weeks are pacing. Two full timed sections a week will find more marks than twenty hours of content review, and they find them in the first fortnight.",
        ],
      },
      {
        heading: "Three question types, no more",
        body: [
          "Pick the three costing the most marks and work only those. A student who fixes three types moves further than one who reviewed everything, because reviewing everything is how you spend six weeks confirming what you already knew.",
        ],
      },
      {
        heading: "One whole Saturday morning",
        body: [
          "At least one full sitting at the real start time, in a room that is not their bedroom. Stamina is a skill, and it is the only one on this list that cannot be practised in an hour.",
        ],
      },
    ],
  },
  {
    slug: "what-an-ap-lab-report-is-graded-on",
    standfirst:
      "Students spend the lab worrying about the result. The result is worth almost nothing.",
    sections: [
      {
        heading: "The number is not the mark",
        body: [
          "A lab that produced 8.2 where the book says 9.8 loses nothing at all, provided the report says why. A lab that produced 9.8 and cannot account for itself loses more than people expect.",
        ],
      },
      {
        heading: "Error analysis carries it",
        body: [
          "Named sources, the direction of the effect, and a rough magnitude. *We probably lost mass to the filter paper, which pushes the yield down* is worth more than three decimal places and takes a sentence.",
        ],
      },
      {
        heading: "The reasoning between the numbers",
        body: [
          "Every table needs a sentence saying what it shows. Graders mark the sentence. A report that is a set of tables with captions is a report that has left its marks on the bench.",
        ],
      },
      {
        heading: "Written after, not during",
        body: [
          "The report is not a transcript of the afternoon. Do the lab, work out what happened, then write — in that order, and preferably not the same evening.",
        ],
      },
    ],
  },
  {
    slug: "where-a-first-in-person-lesson-should-happen",
    standfirst:
      "The rule is not about whether you trust the tutor. It is about who else can see the room.",
    sections: [
      {
        heading: "Three places that work",
        body: [
          "A library study room with a glass door. A kitchen table with somebody else in the house. A café with a queue in it. All three are quiet enough to work in and none of them is private.",
        ],
      },
      {
        heading: "One that does not",
        body: [
          "A closed bedroom, and any closed room in an empty house. Not because anything is likely, but because nothing about it is observable, and observability is the entire mechanism.",
        ],
      },
      {
        heading: "It is our rule, not the family's",
        body: [
          "Where an in-person lesson may happen is set by the site rather than agreed between two people. That means no parent has to be the one who asks, and no tutor has to be the one who is asked.",
        ],
      },
      {
        heading: "The first three are the ones",
        body: [
          "After a term everybody knows each other and this reads as fussy. It is written for the first three lessons, which is exactly when nobody knows anybody.",
        ],
      },
    ],
  },
];

export const postBodyOf = (slug: string) =>
  postBodies.find((b) => b.slug === slug);

/** An `id` for a heading, so the contents list and the section it points at
 *  cannot disagree — both call this rather than each writing a slug. */
export const headingId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Every post has a body, and this is the assertion rather than a comment about
 *  it. Thrown at module load in development, where a buyer who adds a row to
 *  `posts` and forgets the body finds out immediately instead of on the route
 *  that 404s three clicks later.
 *
 *  Not thrown in production: a live site losing a page is better than a live
 *  site losing every page, and `/blog/[slug]` already calls `notFound()` for a
 *  slug it cannot resolve. */
if (process.env.NODE_ENV === "development") {
  const missing = posts.filter((p) => !postBodyOf(p.slug)).map((p) => p.slug);
  if (missing.length) {
    throw new Error(
      `lib/data/post-bodies.ts is missing a body for: ${missing.join(", ")}`,
    );
  }
}
