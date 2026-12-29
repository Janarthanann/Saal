import type { SubjectPage } from "./types";

// The copy /subjects/[slug] is built out of, one entry per subject slug. Written
// per subject rather than pooled by faculty, because the whole reason a visitor
// lands on one of these pages is that "Math" was not what they searched for.
//
// The one thing that is not written here is the arithmetic. Tutor counts, rates
// and levels all come from `subjects.ts`, so a page cannot quote a figure the
// index above it disagrees with.
export const subjectPages: SubjectPage[] = [
  {
    slug: "algebra",
    lede:
      "The first course that grades the method rather than the answer, and the first place a good math student can lose a grade in a single unit.",
    topics: [
      {
        title: "Letters standing for numbers",
        note: "Reading an expression as a sentence, substituting, and simplifying without losing a sign. Almost every later mistake is a sign error that started here.",
        tell: "Answers are right when the numbers are small and wrong when they are negative.",
      },
      {
        title: "Solving linear equations",
        note: "Variables on both sides, fractions, and the habit of checking the answer against the original sentence rather than against the back of the book.",
        tell: "The work stops at the answer and never goes back to see if it fits.",
      },
      {
        title: "Lines, slopes and intercepts",
        note: "The same line read three ways — as a graph, an equation and a table — until moving between them takes no thought.",
        tell: "A table can be filled in but the graph it draws is a guess.",
      },
      {
        title: "Systems of equations",
        note: "Substitution and elimination, and knowing on sight which one is shorter. The method a student picks says more about their grade than their arithmetic does.",
        tell: "Every system gets solved the same way, whatever it looks like.",
      },
      {
        title: "Quadratics",
        note: "Factoring, completing the square and the formula, plus the word problems that hide a parabola inside a story about a ball.",
        tell: "Factoring works on homework and falls apart on a timed test.",
      },
    ],
    atBand: {
      "Middle school":
        "Pre-algebra and first-year algebra, where negative numbers and fractions still cost the marks.",
      "High school":
        "Algebra I and II on your state's sequence, worked against your teacher's own tests.",
      "College & adult":
        "A placement test, a required course, or the algebra a statistics class assumes you have.",
    },
    firstLesson: [
      {
        title: "Bring the graded test",
        note: "The tutor works two or three of the questions you lost points on, out loud, with you.",
      },
      {
        title: "Find the step that breaks",
        note: "Algebra is rarely lost at the topic. It is lost at one step inside it, and that step has a name.",
      },
      {
        title: "Leave with four weeks",
        note: "What to practise, in what order, and what the next unit test is going to ask for.",
      },
    ],
    faqs: [
      {
        q: "My child was fine at math until this year. What changed?",
        a: "Algebra is the first course that grades the steps rather than the answer. Students who could do arithmetic in their head lose points for the first time, and it reads as a subject problem when it is a habit one. That is a fixable thing, and it is most of what a first term of tutoring does.",
      },
      {
        q: "How many lessons before a grade moves?",
        a: "Over one unit — about six weeks at a lesson a week — most families see the next test come back higher. A test in ten days is a different job: two or three sessions on exactly what is on it. A tutor should tell you which of the two you are buying.",
      },
      {
        q: "Will the tutor work from our textbook?",
        a: "Bring the book, the syllabus and the last graded test. Tutors plan against your teacher's sequence rather than a standard course, so the words used in the lesson are the words that will be on the test.",
      },
    ],
  },
  {
    slug: "geometry",
    lede:
      "The one math course that asks for an argument. Students who can compute fine often stall the week proofs start, and that is a writing problem wearing a math hat.",
    topics: [
      {
        title: "Angles and parallel lines",
        note: "The named angle pairs, and the habit of marking a diagram before writing anything. Most geometry errors are things that were never drawn.",
        tell: "The diagram in the margin stays empty while the work runs down the page.",
      },
      {
        title: "Triangles and congruence",
        note: "The congruence and similarity shortcuts, what each one actually needs, and why two of them look identical and are not.",
        tell: "Every pair of triangles gets the same reason written under it.",
      },
      {
        title: "Writing a proof",
        note: "Two columns, a reason for every line, and the trick of working backwards from the thing you were asked to show.",
        tell: "The statements are right and the reasons column says because.",
      },
      {
        title: "Circles",
        note: "Arcs, chords, tangents and the inscribed-angle rules, which are four theorems that look like twelve until they are sorted.",
        tell: "Circle problems get skipped and come back to at the end.",
      },
      {
        title: "Coordinate geometry",
        note: "Distance, midpoint and slope used as evidence — proving a shape is what it claims to be rather than measuring it.",
        tell: "The graph gets drawn but the proof still argues from the picture.",
      },
    ],
    atBand: {
      "Middle school":
        "Area, volume and the angle rules, before proofs arrive and change what the subject is.",
      "High school":
        "The full proof-based course, on your state's sequence, with the diagrams marked as you go.",
    },
    firstLesson: [
      {
        title: "Draw the last problem again",
        note: "The tutor watches you mark up one diagram, which is where the fault usually shows.",
      },
      {
        title: "Say the proof out loud",
        note: "Most students can argue it and cannot write it. Those need different fixes, so the tutor finds out which.",
      },
      {
        title: "Leave with a reasons list",
        note: "The theorems your course actually uses, on one page, in the words your teacher writes them in.",
      },
    ],
    faqs: [
      {
        q: "My child is good at algebra and lost in geometry. Is that normal?",
        a: "It is the most common split we see. Algebra rewards a procedure and geometry asks you to justify one, so a student who has never had to write down why can be a term behind before anyone notices. The gap closes quickly once proof-writing is taught as writing.",
      },
      {
        q: "Does this help with the geometry on the SAT?",
        a: "Some of it. The SAT tests coordinate geometry, circles and triangle rules and never asks for a proof, so a student prepping for the test is better served by SAT tutoring, and a student who needs the course grade is better served here.",
      },
      {
        q: "Can this be done online?",
        a: "Yes, and it is the subject where the shared whiteboard earns its keep — you and the tutor draw on the same diagram, which is closer to sitting side by side than most subjects get.",
      },
    ],
  },
  {
    slug: "pre-calculus",
    lede:
      "The year that decides how calculus goes. Nothing in it is famous, all of it is assumed later, and a shaky unit circle costs points for two more years.",
    topics: [
      {
        title: "Functions as objects",
        note: "Domain, range, composition and inverses, treated as things you can do arithmetic to rather than as machines that eat numbers.",
        tell: "f(x + 2) and f(x) + 2 get treated as the same thing.",
      },
      {
        title: "The unit circle",
        note: "Built once from thirty-sixty-ninety triangles, then known cold — because calculus never asks for it and always expects it.",
        tell: "Every trig value is a phone calculation, even the famous ones.",
      },
      {
        title: "Trigonometric identities",
        note: "Which ones are worth memorising, which follow in one line, and how to tell a provable identity from an equation to solve.",
        tell: "Both sides of an identity get worked at once until they meet in the middle.",
      },
      {
        title: "Exponentials and logs",
        note: "Logs as the question exponentials answer, the rules that follow from that, and the growth and decay problems that carry them.",
        tell: "Log rules are recited correctly and applied to the wrong term.",
      },
      {
        title: "Sequences and limits",
        note: "The first sight of a limit, which is the idea the whole of calculus is written in and the one that most rewards early time.",
        tell: "A limit is read as a value the function reaches rather than approaches.",
      },
    ],
    atBand: {
      "High school":
        "The standard pre-calculus year, taught against whichever calculus course comes next.",
      "AP & Honors":
        "Honors pre-calculus, paced for AP Calculus AB or BC the following fall.",
      "College & adult":
        "A college algebra or pre-calc requirement, often taken years after the last math class.",
    },
    firstLesson: [
      {
        title: "Sketch the unit circle",
        note: "From memory, on paper. It takes ninety seconds and it tells the tutor most of what they need.",
      },
      {
        title: "Work one function question",
        note: "Composition or inverses, because that is where a student either has the idea or has a rule.",
      },
      {
        title: "Leave with the gap named",
        note: "Which of the four blocks is actually thin, so the term is spent on that instead of on all four.",
      },
    ],
    faqs: [
      {
        q: "Is pre-calculus really worth tutoring if the grade is a B?",
        a: "This is the one course where we would say yes to a B. Calculus assumes every piece of pre-calc silently, so a B here usually means two or three specific gaps, and those gaps become the reason calculus is hard next year. Naming them now is cheaper than repairing them later.",
      },
      {
        q: "My child takes AP Calculus next year. Should we start over the summer?",
        a: "Six sessions over the summer, spent on the unit circle, identities and limits, is the highest-value thing we sell. It is not a course — it is closing the specific gaps a pre-calc grade hides, so September starts level.",
      },
      {
        q: "What is the difference between this and college algebra?",
        a: "College algebra stops before trigonometry; pre-calculus is that plus trig plus a first look at limits. If your syllabus has a unit circle on it, you are in the right place. If it does not, book an algebra tutor instead and say so when you message.",
      },
    ],
  },
  {
    slug: "calculus",
    lede:
      "Two ideas — the rate of change and the area under a curve — and a year of notation that hides how few they are. Most students who struggle understand the ideas and lose the algebra.",
    topics: [
      {
        title: "Limits and continuity",
        note: "What a limit claims, why it is not the value at the point, and the three ways a function stops being continuous.",
        tell: "Limits get evaluated by substitution and then abandoned when that fails.",
      },
      {
        title: "Derivatives by rule",
        note: "Product, quotient and chain, drilled until the chain rule stops being the one that gets forgotten inside the other two.",
        tell: "The chain rule works alone and disappears inside a quotient.",
      },
      {
        title: "Applying derivatives",
        note: "Optimisation, related rates and curve sketching — the questions that are really algebra and reading comprehension in a calculus costume.",
        tell: "The calculus is right and the equation set up at the start was wrong.",
      },
      {
        title: "Integration",
        note: "Antiderivatives, substitution, and the fundamental theorem read as the sentence it actually is rather than as a formula.",
        tell: "Plus C goes missing on about a third of the answers.",
      },
      {
        title: "Applications of the integral",
        note: "Area, volume and accumulation, with the setup — which strip, which axis — treated as the hard part, because it is.",
        tell: "The integral is computed perfectly between the wrong two bounds.",
      },
    ],
    atBand: {
      "High school":
        "A first calculus course outside the AP sequence, at your teacher's pace.",
      "AP & Honors":
        "AB or BC, worked against the released free-response questions and scored on the real rubric.",
      "College & adult":
        "Calculus I and II, including the engineering and economics sequences that move faster.",
    },
    firstLesson: [
      {
        title: "Differentiate one ugly function",
        note: "A quotient with a chain inside it. It takes two minutes and it separates a notation problem from a concept one.",
      },
      {
        title: "Set up a word problem",
        note: "Only the setup, not the calculus. This is where most lost points actually live.",
      },
      {
        title: "Leave with the honest diagnosis",
        note: "Whether this is calculus or the algebra underneath it, said plainly, because the two need different terms.",
      },
    ],
    faqs: [
      {
        q: "My child understands the lectures and still fails the tests. Why?",
        a: "Almost always algebra speed. Calculus tests are long, and a student who can do the calculus but takes ninety seconds on each simplification runs out of time and makes tired mistakes. Tutors test for this in the first session because the fix is drills, not more theory.",
      },
      {
        q: "Can a tutor prepare for the AP exam and the class grade at once?",
        a: "Up to a point. The class is graded on your teacher's tests and the AP on a national rubric, and they diverge in the spring. Most students do both until March and then spend the last six weeks on released free-response questions.",
      },
      {
        q: "Is BC much harder than AB?",
        a: "It is the same difficulty at a faster pace, plus series and parametrics at the end. Students who fall behind in BC almost always fell behind in the shared first half, so tutoring usually starts there rather than at the topic that triggered the call.",
      },
    ],
  },
  {
    slug: "statistics",
    lede:
      "The math course that reads like an essay. Half the marks are for saying what a number means in the context of the question, and that is a skill nobody teaches directly.",
    topics: [
      {
        title: "Describing data",
        note: "Centre, spread and shape, and the reflex of asking what the units are before saying anything about the number.",
        tell: "The mean gets reported for data with an obvious outlier in it.",
      },
      {
        title: "Probability rules",
        note: "Independence, conditional probability and the tree diagrams that make both obvious, plus the two rules students reliably swap.",
        tell: "And and or get the same formula.",
      },
      {
        title: "Sampling distributions",
        note: "The idea that a statistic has a distribution of its own, which is the hinge the whole second half of the course turns on.",
        tell: "The standard deviation of a sample and of a sample mean are used interchangeably.",
      },
      {
        title: "Confidence intervals",
        note: "Building one, and then writing the sentence that interprets it — which is where the marks are and where they are lost.",
        tell: "The interval is right and the conclusion says there is a 95% chance.",
      },
      {
        title: "Hypothesis testing",
        note: "Choosing the test, checking the conditions, and writing a conclusion in the words of the original question rather than in symbols.",
        tell: "The p-value is correct and the conclusion never mentions the context.",
      },
    ],
    atBand: {
      "High school":
        "A first statistics course, with the calculator work taught alongside the reasoning.",
      "AP & Honors":
        "AP Statistics, scored against the exam's four-point rubrics rather than as right or wrong.",
      "College & adult":
        "Intro stats for psychology, business or nursing, including the R, SPSS or Excel your course grades on.",
    },
    firstLesson: [
      {
        title: "Interpret one interval",
        note: "You write the sentence, the tutor scores it on the real rubric. It is the fastest diagnostic in this subject.",
      },
      {
        title: "Name the software",
        note: "R, SPSS, Excel, a TI-84 — the tutor matches the one your course grades on, so the lesson is not a translation exercise.",
      },
      {
        title: "Leave with a conclusion template",
        note: "The four things every conclusion has to say, in a shape you can reuse on every question for the rest of the term.",
      },
    ],
    faqs: [
      {
        q: "Is statistics easier than calculus?",
        a: "It is less abstract and more writing. Students who find math hard because of algebra often do better here; students who like clean right answers often do worse, because half the marks are for a paragraph. It is a genuinely different subject, not an easier one.",
      },
      {
        q: "Do tutors know our software?",
        a: "Say which one when you message — R, SPSS, Stata, Excel or a graphing calculator — and the filter will show you the tutors who use it daily. It matters: the reasoning is the same everywhere and the marks are lost in the software.",
      },
      {
        q: "My course is for a psychology degree. Is that the same statistics?",
        a: "The first two thirds are identical. After that a psych sequence goes further into ANOVA and regression and skips some of the probability. Tell your tutor the department and bring the syllabus, and they will plan against it rather than against a generic course.",
      },
    ],
  },
  {
    slug: "biology",
    lede:
      "The subject with the most to remember and the least to work out, which is exactly why the usual study method fails. Reading it again is not learning it.",
    topics: [
      {
        title: "Cells and transport",
        note: "Structure tied to function, and the diffusion and osmosis questions that come back every year in a new costume.",
        tell: "Organelles can be named and not connected to anything they do.",
      },
      {
        title: "Genetics",
        note: "Punnett squares, pedigrees and the probability underneath both, which is where genetics quietly becomes a math topic.",
        tell: "Monohybrid crosses are fine and anything with two traits is not.",
      },
      {
        title: "Energy in cells",
        note: "Photosynthesis and respiration as one story about energy moving, rather than two diagrams to memorise separately.",
        tell: "The two processes get revised as unrelated flowcharts.",
      },
      {
        title: "Evolution and ecology",
        note: "Natural selection stated precisely, plus the population questions that ask you to apply it rather than define it.",
        tell: "Explanations say the organism adapted rather than the population changed.",
      },
      {
        title: "Answering a labelled diagram",
        note: "The exam skill: reading a figure you have never seen and writing an answer that scores, in the number of words asked for.",
        tell: "Long correct answers still lose marks on short questions.",
      },
    ],
    atBand: {
      "Middle school":
        "Life science, with the vocabulary load handled as vocabulary rather than as reading.",
      "High school":
        "A first biology course, worked against the diagrams and question styles your teacher sets.",
      "AP & Honors":
        "AP Biology, with the free-response and experimental-design questions practised on the rubric.",
      "College & adult":
        "General biology, including the pre-med and nursing sequences with their own lab reports.",
    },
    firstLesson: [
      {
        title: "Label one unseen diagram",
        note: "Something not from your book. It shows immediately whether the knowledge is connected or listed.",
      },
      {
        title: "Look at the study method",
        note: "How you are actually revising. In biology this is more often the problem than the content is.",
      },
      {
        title: "Leave with a recall routine",
        note: "One method that fits the amount of material, tested on the topic you are on right now.",
      },
    ],
    faqs: [
      {
        q: "My child revises for hours and the grade does not move. What now?",
        a: "Almost always the method. Re-reading and highlighting feel productive and barely work for a subject this size. A tutor who switches a student to retrieval practice and spaced review usually moves a biology grade faster than one who re-teaches content.",
      },
      {
        q: "Is AP Biology mostly memorisation?",
        a: "Less than the course it replaced. The exam now leans on experimental design, data interpretation and writing, which is why students with a good memory can still score a three. Tutoring for AP Bio spends most of its time on free-response practice.",
      },
      {
        q: "Can a tutor help with the lab report?",
        a: "Yes, and it is a common reason to book. Bring the rubric. Most lost marks in a lab report are structural — a hypothesis that is not testable, or a conclusion that restates results — and those are quick to fix once someone points at them.",
      },
    ],
  },
  {
    slug: "chemistry",
    lede:
      "Where a student's math shows up wearing a lab coat. The concepts are usually fine; the unit conversions and the mole are what quietly take the grade.",
    topics: [
      {
        title: "Moles and stoichiometry",
        note: "One idea used four ways, drilled until the conversions stop being a decision and become a reflex.",
        tell: "Every problem starts with a long pause about which number to divide.",
      },
      {
        title: "Atomic structure and bonding",
        note: "Electron configuration through to why a molecule has the shape it does, with the periodic table read rather than recited.",
        tell: "Bond types are memorised per compound instead of predicted.",
      },
      {
        title: "Reactions and equations",
        note: "Balancing, reaction types, and predicting products — the part that rewards pattern recognition more than arithmetic.",
        tell: "Equations balance correctly only when the answer is already known.",
      },
      {
        title: "Gases, solutions and equilibrium",
        note: "The gas laws as one relationship, then concentration, then Le Chatelier read as a prediction rather than a phrase.",
        tell: "Le Chatelier can be stated and not applied to an unfamiliar system.",
      },
      {
        title: "Acids, bases and titration",
        note: "pH, strong against weak, and the titration curve that shows up on every exam and confuses most students the first three times.",
        tell: "pH calculations work for strong acids and stop for weak ones.",
      },
    ],
    atBand: {
      "High school":
        "A first chemistry course, with the math support built in rather than assumed.",
      "AP & Honors":
        "AP Chemistry, worked on released free-response questions and scored the way the exam scores.",
      "College & adult":
        "General chemistry, including the pre-med sequence and its lab reports.",
    },
    firstLesson: [
      {
        title: "One stoichiometry problem",
        note: "Worked out loud, so the tutor can hear where the pause is. It is almost always the same place.",
      },
      {
        title: "Check the math underneath",
        note: "Scientific notation, ratios, rearranging a formula. Two minutes, and it explains a lot of chemistry grades.",
      },
      {
        title: "Leave with a conversion sheet",
        note: "Your course's own units and constants on one page, laid out so the path through a problem is visible.",
      },
    ],
    faqs: [
      {
        q: "Is a bad chemistry grade really a math problem?",
        a: "Often, and it is worth testing early. A student who is slow at rearranging a formula or shaky on scientific notation will lose points in chemistry that look like chemistry mistakes. A first lesson usually settles which of the two you are dealing with.",
      },
      {
        q: "How much does AP Chemistry differ from the honors course?",
        a: "The content overlaps heavily and the exam does not. AP grades experimental design and written explanation, so a student who is scoring well in class can still be underprepared. Most AP tutoring here is free-response practice on the real rubric.",
      },
      {
        q: "We need help before a test on Thursday. Is that worth booking?",
        a: "If the test is on one or two topics, yes — two sessions on exactly what is on it is a reasonable thing to buy, and the free first thirty minutes will tell you whether it is realistic. If the whole term is shaky, a tutor should say so rather than sell you the sprint.",
      },
    ],
  },
  {
    slug: "physics",
    lede:
      "The subject where reading the question is half the work. Students who know every formula still lose marks because they never drew the situation before they started.",
    topics: [
      {
        title: "Motion in one and two dimensions",
        note: "The kinematic equations as four statements about the same situation, plus projectiles handled as two independent problems.",
        tell: "Horizontal and vertical motion get mixed into one calculation.",
      },
      {
        title: "Forces and free-body diagrams",
        note: "Drawing the diagram first, every time. This single habit is the difference between a C and an A more often than anything else here.",
        tell: "The work starts with an equation instead of a picture.",
      },
      {
        title: "Energy and momentum",
        note: "When to use conservation instead of forces, which is a choice that makes hard problems short and is rarely taught explicitly.",
        tell: "Every collision problem gets attacked with kinematics.",
      },
      {
        title: "Circuits",
        note: "Series and parallel read off a redrawn diagram, then Ohm's law and power, with the redrawing treated as the actual skill.",
        tell: "Resistors are combined in the order they appear on the page.",
      },
      {
        title: "Waves and optics",
        note: "Wave behaviour, ray diagrams and the sign conventions that lose a quarter of the marks on the optics unit.",
        tell: "Ray diagrams come out right only when the answer is already known.",
      },
    ],
    atBand: {
      "High school":
        "Algebra-based physics, with the diagram habit built in from the first lesson.",
      "AP & Honors":
        "AP Physics 1, 2 or C, worked on released questions and scored on the real rubric.",
      "College & adult":
        "Calculus-based introductory physics, including the engineering sequence.",
    },
    firstLesson: [
      {
        title: "Draw one situation",
        note: "You read a problem aloud and draw it. No numbers. Most physics grades are decided in this step.",
      },
      {
        title: "Pick the approach",
        note: "Forces or energy — the tutor asks you to choose and say why, which is the skill that separates the top band.",
      },
      {
        title: "Leave with a first-move rule",
        note: "A short checklist for the opening thirty seconds of any problem, tested on your own homework.",
      },
    ],
    faqs: [
      {
        q: "Should we take the algebra-based or calculus-based course?",
        a: "If your student is comfortable in calculus and heading for engineering or physical science, the calculus-based course is the honest choice and the one colleges read that way. If calculus is itself the struggle, doing both at once is how students end up behind in two subjects instead of one.",
      },
      {
        q: "My child says they understand it in class and freeze on tests.",
        a: "That is usually a starting-move problem rather than a knowledge one. Class problems arrive labelled by topic and test problems do not, so a student who has never practised choosing an approach has nothing to do in the first minute. It is drillable, and it is what the first term goes on.",
      },
      {
        q: "Does the tutor need to know our specific AP Physics course?",
        a: "Yes, and say which one when you message — 1, 2, C Mechanics or C E&M are four different exams. The subject filter will show you tutors who prep the one you are sitting rather than physics in general.",
      },
    ],
  },
  {
    slug: "english-writing",
    lede:
      "Nobody is graded on how well they write. They are graded on whether the argument holds, and those are different problems with different fixes.",
    topics: [
      {
        title: "Building an argument",
        note: "A thesis that could be disagreed with, and a structure that earns it. Most weak essays are well-written answers to a question nobody asked.",
        tell: "The thesis is a summary of the text rather than a claim about it.",
      },
      {
        title: "Using evidence",
        note: "Choosing the quotation, introducing it, and then doing the analysis — which is the sentence most students skip and most rubrics weight heaviest.",
        tell: "Quotations are followed by a restatement of the quotation.",
      },
      {
        title: "Close reading",
        note: "Reading for how a passage is made rather than what it says, so there is something to write about beyond the plot.",
        tell: "Essays about a novel end up being about the characters' choices.",
      },
      {
        title: "Sentences and paragraphs",
        note: "Varying the sentence, cutting the padding, and making a paragraph do one job. Grammar is taught here, in your own writing, not as a worksheet.",
        tell: "Feedback keeps saying wordy and nobody has said which words.",
      },
      {
        title: "The college essay",
        note: "Finding the story only you can tell, then drafting it enough times that it sounds like you on a good day.",
        tell: "The draft is honest and reads like a resume in paragraphs.",
      },
    ],
    atBand: {
      Elementary:
        "Sentence and paragraph writing, spelling and the habit of reading back what was written.",
      "Middle school":
        "Five-paragraph structure, evidence, and the first essays that get a rubric attached.",
      "High school":
        "Literary analysis, argument and research writing, marked against your teacher's rubric.",
      "College & adult":
        "Composition courses, dissertation chapters, personal statements and professional writing.",
    },
    firstLesson: [
      {
        title: "Send one marked essay",
        note: "Whatever you have, with the teacher's comments on it. The tutor reads it before the session starts.",
      },
      {
        title: "Find the real fault",
        note: "Structure, evidence or sentences — these need different terms, and one marked essay usually says which.",
      },
      {
        title: "Rewrite one paragraph",
        note: "Together, out loud, in the session. You leave with a model of what the tutor is asking for.",
      },
    ],
    faqs: [
      {
        q: "How do you tutor writing without writing it for them?",
        a: "Tutors work on the draft the student brought, out loud, and the student holds the keyboard. The test is whether the next essay written alone is better, which is why tutors here ask for the following essay unedited.",
      },
      {
        q: "Can a tutor help with college application essays?",
        a: "Yes, and it is one of our busiest requests between August and November. The work is brainstorming, structure and honest feedback on draft after draft. Tutors do not write or rewrite the essay; every admissions office asks the same thing, and so do we.",
      },
      {
        q: "My child's grammar is the problem, not their ideas.",
        a: "Then say so when you message. Grammar taught inside the student's own sentences sticks; grammar taught as worksheets mostly does not, and a tutor should be building it into the editing rather than running a separate unit.",
      },
    ],
  },
  {
    slug: "reading",
    lede:
      "Two very different problems wear the same label. A child who cannot decode the words and a child who reads them all and remembers none need opposite lessons.",
    topics: [
      {
        title: "Phonics and decoding",
        note: "Letter sounds, blends and syllable patterns, taught systematically for the readers who need it and skipped entirely for the ones who do not.",
        tell: "Reading aloud is slow and full of guesses that start with the right letter.",
      },
      {
        title: "Fluency",
        note: "Reading at a pace that leaves attention over for meaning, built by repeated reading rather than by reading more books.",
        tell: "Every word is correct and nothing is remembered at the end of the page.",
      },
      {
        title: "Vocabulary",
        note: "Words learned in context and in families, so a new word is a guess with evidence rather than a stop.",
        tell: "Unfamiliar words get skipped without the reader noticing.",
      },
      {
        title: "Comprehension strategies",
        note: "Predicting, questioning and summarising, practised out loud until they happen without being asked for.",
        tell: "The what happened question is easy and the why is blank.",
      },
      {
        title: "Reading to answer a question",
        note: "The test skill: finding evidence, ruling out the almost-right option, and writing an answer the length the question wanted.",
        tell: "The book is understood and the worksheet still comes back half wrong.",
      },
    ],
    atBand: {
      Elementary:
        "Grades 2 through 5, with decoding and fluency assessed before anything else is taught.",
      "Middle school":
        "Grades 6 through 8, where comprehension and vocabulary carry the whole grade.",
    },
    firstLesson: [
      {
        title: "Read a page aloud",
        note: "Two minutes at grade level. It separates a decoding problem from a comprehension one on the spot.",
      },
      {
        title: "Retell it",
        note: "In their own words. What comes back tells the tutor where the attention is going.",
      },
      {
        title: "Leave with a reading level",
        note: "An honest one, plus the two things to work on and what to read at home this month.",
      },
    ],
    faqs: [
      {
        q: "How do I know whether it is decoding or comprehension?",
        a: "The first thirty minutes answers this, and it is the main reason to book them. Broadly: if reading aloud is slow and effortful, it is decoding; if it is smooth and nothing is retained, it is comprehension. They need different tutors and different lessons.",
      },
      {
        q: "My child has been assessed as dyslexic. Can you help?",
        a: "Some of our tutors are trained in structured literacy approaches — say so when you message and the filter will show you them. We are tutoring, not an intervention program, so a tutor should be honest with you about which of the two your child needs.",
      },
      {
        q: "Should lessons be online at this age?",
        a: "In person tends to suit early readers, who drift on a screen and benefit from sitting beside someone. From about grade five online works as well as anything. Filter by in person and your ZIP if that is what you want.",
      },
    ],
  },
  {
    slug: "spanish",
    lede:
      "Two goals that pull in opposite directions: passing the class, and being able to say something. Good tutoring gets both, and it starts by asking which one you came for.",
    topics: [
      {
        title: "Speaking from the first lesson",
        note: "Talking before it is comfortable, because the alternative is three years of grammar and a student who cannot order lunch.",
        tell: "Written work is strong and speaking out loud is a full stop.",
      },
      {
        title: "The tense system",
        note: "Preterite against imperfect, and then the subjunctive — the two places where every Spanish student's grade is decided.",
        tell: "Past tenses are chosen by which one was taught most recently.",
      },
      {
        title: "Vocabulary that stays",
        note: "Words learned in phrases and revisited on a schedule, rather than lists learned for Friday and gone by Monday.",
        tell: "The quiz score is fine and none of it comes back a month later.",
      },
      {
        title: "Listening",
        note: "Real speech at real speed, which is the skill the classroom has least time for and the exam tests hardest.",
        tell: "The teacher is easy to follow and a native speaker is not.",
      },
      {
        title: "Writing and the oral exam",
        note: "The formats your course actually grades — the presentational essay, the interpersonal exchange, the two-minute spoken response.",
        tell: "Preparation is for the content and never for the format.",
      },
    ],
    atBand: {
      "Middle school":
        "First and second year Spanish, with speaking built in before the grammar hardens.",
      "High school":
        "Spanish I through IV and the oral components most of the grade rides on.",
      "College & adult":
        "Requirement courses, conversation for work, and travel Spanish with a date on it.",
    },
    firstLesson: [
      {
        title: "Talk for five minutes",
        note: "In Spanish, badly. The tutor is listening for what you reach for, not for mistakes.",
      },
      {
        title: "Say what it is for",
        note: "A grade, a trip, a job, a conversation with family. It changes the whole plan, and it is asked first.",
      },
      {
        title: "Leave with a weekly routine",
        note: "Twenty minutes a day between lessons, specified — because a language is the one subject the lesson alone cannot carry.",
      },
    ],
    faqs: [
      {
        q: "Are lessons taught in Spanish or in English?",
        a: "Mostly in Spanish, with English used to explain grammar and to unstick a sentence. Tutors adjust the ratio to the level; a first-year student who is spoken to only in Spanish learns to nod rather than to speak.",
      },
      {
        q: "Do I need a native speaker?",
        a: "For accent and idiom, a native speaker is an advantage. For explaining why the subjunctive is doing that, a tutor who learned Spanish as a second language is often better, because they had to learn the rule you are stuck on. Both are on the roster.",
      },
      {
        q: "My course grades an oral exam and that is what we are worried about.",
        a: "Say so when you message. Oral exam prep is a specific job — the format, the timings, and enough rehearsal that the nerves stop being the variable — and it is a reasonable thing to book four or five sessions for.",
      },
    ],
  },
  {
    slug: "french",
    lede:
      "The gap between what a French student can read and what they can say is wider than in any other language we teach. Closing it is most of the work.",
    topics: [
      {
        title: "Pronunciation",
        note: "Nasal vowels, liaison and the letters that are not said, worked early — because a habit formed in year one is expensive to undo in year three.",
        tell: "Reading aloud sounds like English words in French order.",
      },
      {
        title: "Tenses and agreement",
        note: "Passé composé against imparfait, agreement with être and avoir, and the subjunctive, in the order your course meets them.",
        tell: "Agreement rules are known and applied about half the time.",
      },
      {
        title: "Speaking under pressure",
        note: "Answering in a full sentence, at speed, without translating in your head first — practised until the pause shortens.",
        tell: "Every answer starts with a long silence and then a translation.",
      },
      {
        title: "Listening",
        note: "Real French at real speed, from broadcasts and conversation rather than the slow classroom recordings.",
        tell: "Classroom audio is clear and anything else is noise.",
      },
      {
        title: "The oral exam",
        note: "The format your course sets, rehearsed enough times that the nerves stop being the thing that decides the grade.",
        tell: "The vocabulary is there in practice and gone in the exam room.",
      },
    ],
    atBand: {
      "Middle school":
        "First and second year French, with pronunciation taught before it sets.",
      "High school":
        "French I through IV, including the oral component and the AP sequence.",
      "College & adult":
        "Requirement courses, professional French, and conversation for anyone with a trip booked.",
    },
    firstLesson: [
      {
        title: "Read a short passage aloud",
        note: "Ninety seconds. Pronunciation habits are audible immediately and they shape everything after.",
      },
      {
        title: "Have a conversation",
        note: "Simple and real. The tutor is measuring the pause before you answer, not the mistakes inside it.",
      },
      {
        title: "Leave with two sounds to fix",
        note: "The two that will make the biggest difference to being understood, plus how to practise them alone.",
      },
    ],
    faqs: [
      {
        q: "My child reads French well and cannot speak it. Is that fixable?",
        a: "Yes, and quickly, because the vocabulary is already there. What is missing is retrieval under time pressure, and that is trained by talking rather than by studying. Expect the first three or four sessions to feel uncomfortable and then to loosen.",
      },
      {
        q: "Is French harder than Spanish?",
        a: "The grammar is similar; the pronunciation and listening are harder for an English speaker, mostly because of the sounds and the way words run together. Students who put the time into listening early tend not to find it harder at all.",
      },
      {
        q: "We want conversation practice, not a course.",
        a: "That is a normal booking. Say it in your first message so the tutor plans a conversation hour rather than a lesson, and consider two shorter sessions a week instead of one long one — speaking improves with frequency more than with length.",
      },
    ],
  },
  {
    slug: "sat",
    lede:
      "A test of a narrow set of skills under time pressure, which is good news: it is more coachable than school, and the score moves for almost everyone who does the work.",
    topics: [
      {
        title: "A timed diagnostic",
        note: "A full practice test under real conditions before anything is taught, because a plan built on a guess about weaknesses is a wasted month.",
        tell: "Practice has been done question by question and never against a clock.",
      },
      {
        title: "Reading and writing",
        note: "Evidence questions, the grammar rules the test actually repeats, and the pacing that leaves time for the last passage.",
        tell: "The first passages are careful and the last one is guessed.",
      },
      {
        title: "The math module",
        note: "Algebra and data analysis at the test's own pace, plus the calculator decisions that save thirty seconds a question.",
        tell: "Every question gets the calculator, including the ones that are faster by hand.",
      },
      {
        title: "The adaptive second module",
        note: "How the digital test decides what to show you next, and what that means for how the first module is paced.",
        tell: "The two modules are prepared for as if they were the same test.",
      },
      {
        title: "Reviewing a practice test",
        note: "The part that produces the score. Every wrong answer categorised — content, careless, or ran out of time — because those need three different fixes.",
        tell: "Practice tests get scored and never get reviewed.",
      },
    ],
    atBand: {
      "High school":
        "The subject knowledge underneath the test, where a diagnostic shows real gaps rather than test-technique ones.",
      "Test prep":
        "Timed practice, review sessions and the pacing work, priced as test prep rather than as a weekly lesson.",
    },
    firstLesson: [
      {
        title: "Bring a practice score",
        note: "Any full test, even an old one. Without a baseline the first session is a conversation rather than a plan.",
      },
      {
        title: "Review five wrong answers",
        note: "Sorted into content, careless and timing. The proportions decide what the whole program looks like.",
      },
      {
        title: "Leave with a target and a date",
        note: "A realistic score, the sitting to aim at, and how many sessions between here and there.",
      },
    ],
    faqs: [
      {
        q: "How many points can we actually expect to move?",
        a: "For a student who does the assigned practice, 100 to 150 points over about three months is a normal outcome, and more from a low starting score. Anyone promising you 300 points is selling something. Your tutor should give you a number after seeing a diagnostic, not before.",
      },
      {
        q: "When should we start?",
        a: "Most students prep in the spring of junior year and sit it twice. Working back from the date you want: about twelve weeks of one session a week, plus a practice test every other weekend. Starting earlier mostly helps students who need content rather than technique.",
      },
      {
        q: "SAT or ACT?",
        a: "Colleges take both equally. Sit one practice test of each, untimed by preference, and prep whichever came back higher — the difference is usually about pacing and the science section rather than about difficulty. A tutor can score both and tell you.",
      },
    ],
  },
  {
    slug: "act",
    lede:
      "The same college admissions job as the SAT, decided almost entirely by pace. Students who know the content and run out of time are the ones this test punishes hardest.",
    topics: [
      {
        title: "A timed diagnostic",
        note: "A full test under real conditions, because on the ACT the gap between an untimed score and a timed one is the whole plan.",
        tell: "Practice sections are finished comfortably with no clock running.",
      },
      {
        title: "English and reading pace",
        note: "Nine minutes a reading passage, drilled until it is a rhythm rather than a panic, plus the grammar rules the test repeats.",
        tell: "The last passage in every section gets two minutes.",
      },
      {
        title: "The last ten math questions",
        note: "Where the difficulty lives and where the time has usually gone. Worked as a set rather than as part of a section.",
        tell: "Questions 1 to 40 are fine and 51 to 60 are blank.",
      },
      {
        title: "The science section",
        note: "Not a science test — a data-reading test with a clock on it, and the strategy for it is a specific, teachable thing.",
        tell: "The passages are being read before the questions are.",
      },
      {
        title: "Reviewing a practice test",
        note: "Every wrong answer sorted into content, careless, or ran out of time, because those three need entirely different work.",
        tell: "Scores are tracked and the wrong answers are not looked at again.",
      },
    ],
    atBand: {
      "High school":
        "The underlying content, where a diagnostic points at real gaps rather than at pacing.",
      "Test prep":
        "Timed sections, science strategy and full practice tests, priced as test prep.",
    },
    firstLesson: [
      {
        title: "Bring a timed score",
        note: "By section, if you have it. On this test the section breakdown is more useful than the composite.",
      },
      {
        title: "Try one science passage",
        note: "Timed, in the session. It is the section most students have never been taught to approach.",
      },
      {
        title: "Leave with a pacing plan",
        note: "Minutes per passage, what to skip and when, and the target composite for your date.",
      },
    ],
    faqs: [
      {
        q: "Is the ACT easier than the SAT?",
        a: "It is more straightforward and much faster. Students who know their material and work quickly usually score better here; students who need to think about a question tend to do better on the SAT. Sitting one practice test of each is the only reliable way to decide.",
      },
      {
        q: "Do I need to be good at science?",
        a: "No. The science section asks you to read graphs and compare experiments, and almost none of it requires outside knowledge. It rewards a method, which is why it is often the section that moves most in tutoring.",
      },
      {
        q: "How many times should my child sit it?",
        a: "Twice for most students, three times at the outside. Scores usually rise between the first and second sitting and flatten after that, so the effort is better spent on preparation between sittings than on another date.",
      },
    ],
  },
  {
    slug: "ap-exams",
    lede:
      "A different game from the class grade. AP scores come off a national rubric, and a student with an A can still get a three if nobody has shown them how the rubric reads.",
    topics: [
      {
        title: "Reading the rubric",
        note: "What each point is actually awarded for, which turns a vague good answer into a checklist you can hit deliberately.",
        tell: "Answers are thorough and correct and still score half the points.",
      },
      {
        title: "Free-response practice",
        note: "Released questions from real years, written under time and scored the way a reader would score them.",
        tell: "Practice has been multiple choice only.",
      },
      {
        title: "The document and data questions",
        note: "The DBQ, the data analysis, the experimental design — whichever your subject sets, treated as a format to master rather than content to know.",
        tell: "The essay is well argued and never uses the sources.",
      },
      {
        title: "Pacing the exam",
        note: "How long each part is worth, and the decision about what to leave — because an unfinished exam is the most common preventable score loss.",
        tell: "Every practice essay is good and none of them was finished.",
      },
      {
        title: "The May sprint",
        note: "The last six weeks, when the work shifts from learning content to writing answers under time, and the class stops being the guide.",
        tell: "Revision in April looks exactly like revision in November.",
      },
    ],
    atBand: {
      "AP & Honors":
        "Course content through the year, kept level with your teacher's own tests.",
      "Test prep":
        "Rubric work, released free-response questions and the May sprint, priced as test prep.",
    },
    firstLesson: [
      {
        title: "Name the exam",
        note: "There are dozens and they score nothing alike. The tutor filter is by exam, not by AP in general.",
      },
      {
        title: "Write one free response",
        note: "From a released paper, under time. The tutor scores it on the real rubric while you watch.",
      },
      {
        title: "Leave with the rubric",
        note: "Your own answer marked point by point, which is usually the moment the whole thing makes sense.",
      },
    ],
    faqs: [
      {
        q: "My child has an A in the class. Do they need AP tutoring?",
        a: "Possibly, and the free session will tell you. Class grades and AP scores measure different things — one is your teacher's tests, the other a national rubric — and the students who are surprised in July are usually the ones who never wrote a timed free response before May.",
      },
      {
        q: "When should we start?",
        a: "For content support, whenever the class starts hurting. For the exam itself, February is the usual start and six to eight sessions is the usual shape, weighted towards April. Starting in the fall is rarely wasted but it is rarely necessary either.",
      },
      {
        q: "Which AP exams do your tutors cover?",
        a: "Calculus AB and BC, Statistics, Biology, Chemistry, Physics 1 and C, English Language and Literature, US and World History, and Spanish. Name the exam in your first message and the filter will show you the tutors who prep it.",
      },
    ],
  },
  {
    slug: "isee-ssat",
    lede:
      "Admissions tests for private and independent schools, sat by children young enough that how the preparation feels matters as much as what it covers.",
    topics: [
      {
        title: "Which test, which level",
        note: "ISEE and SSAT differ in scoring and in structure, and each has three levels. Getting this wrong costs a month of the wrong practice.",
        tell: "Preparation started before anyone checked what the schools require.",
      },
      {
        title: "Verbal reasoning",
        note: "Synonyms and analogies, built on word roots and families rather than on a list, because the tested vocabulary is wider than any list.",
        tell: "Vocabulary is being learned twenty words at a time from a printout.",
      },
      {
        title: "Quantitative reasoning",
        note: "Including quantitative comparison, which most children have never seen before and which rewards a specific approach.",
        tell: "The arithmetic is right and the comparison questions are guesses.",
      },
      {
        title: "Reading comprehension",
        note: "Passages above grade level, read for evidence, at a pace that leaves time for the questions.",
        tell: "The passages are understood and there is no time left to answer.",
      },
      {
        title: "The essay",
        note: "Unscored, sent to the schools, and read. Structure and handwriting practised until thirty minutes is comfortably enough.",
        tell: "Nobody has mentioned the essay because it does not carry a score.",
      },
    ],
    atBand: {
      Elementary:
        "Lower and Primary levels, kept short and light so a nine-year-old stays in the room.",
      "Middle school":
        "Middle and Upper levels, with the vocabulary and comparison work that carry the score.",
      "Test prep":
        "Timed sections, full practice tests and the essay, priced as test prep.",
    },
    firstLesson: [
      {
        title: "Confirm the test and level",
        note: "Bring the school's admissions page. This takes five minutes and it prevents the most expensive mistake here.",
      },
      {
        title: "Try one section untimed",
        note: "Usually verbal. At this age the tutor is also watching how the child handles being stuck.",
      },
      {
        title: "Leave with a calendar",
        note: "Working back from the application deadline, at a session count that fits a child rather than a candidate.",
      },
    ],
    faqs: [
      {
        q: "How early should we start?",
        a: "Four to six months before the test date, at one session a week, is enough for most children and short enough to stay pleasant. Longer than that and attention usually goes before the test does.",
      },
      {
        q: "ISEE or SSAT — do we choose?",
        a: "The schools do. Check each school's admissions page first, since some accept either and some do not, and prepare for the one they require. If your schools split, the SSAT is usually the safer single test to prepare.",
      },
      {
        q: "My child gets anxious about tests. Should we do this at all?",
        a: "Familiarity is what lowers test anxiety, so preparation usually helps — but the format matters. Ask for shorter, more frequent sessions and tell the tutor in your first message. A tutor who is good with young children will pace it around that.",
      },
    ],
  },
];

export const subjectPageBySlug = (slug: string) =>
  subjectPages.find((p) => p.slug === slug);
