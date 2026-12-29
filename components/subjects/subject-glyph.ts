import {
  Atom01Icon,
  BookOpen01Icon,
  Certificate01Icon,
  ChartLineData01Icon,
  ConversationIcon,
  Dna01Icon,
  FunctionIcon,
  MathIcon,
  PenTool03Icon,
  PiIcon,
  Quiz01Icon,
  Shapes01Icon,
  Target01Icon,
  TestTube01Icon,
  Timer01Icon,
  TranslateIcon,
} from "@hugeicons/core-free-icons";

// One glyph per subject, keyed by slug. Every version of the subjects section
// draws the same sixteen, and a second copy of this map is how Algebra ends
// up under a different mark depending on which layout is on screen.
export const subjectGlyph = {
  algebra: MathIcon,
  geometry: Shapes01Icon,
  "pre-calculus": PiIcon,
  calculus: FunctionIcon,
  statistics: ChartLineData01Icon,
  biology: Dna01Icon,
  chemistry: TestTube01Icon,
  physics: Atom01Icon,
  "english-writing": PenTool03Icon,
  reading: BookOpen01Icon,
  spanish: TranslateIcon,
  french: ConversationIcon,
  sat: Quiz01Icon,
  act: Timer01Icon,
  "ap-exams": Certificate01Icon,
  "isee-ssat": Target01Icon,
} as const;

export type SubjectSlug = keyof typeof subjectGlyph;

// The level filter every version of the section offers, with its own
// "everything" option at the head.
export const subjectLevels = [
  "All levels",
  "Elementary",
  "Middle",
  "High",
  "AP & Honors",
  "College",
  "Adult",
] as const;

/** One of those seven. Named for the rail that draws them on the home page and
 *  the listing, but it belongs to the list rather than to the control — the
 *  subjects hub reads it and draws no rail at all. */
export type RailLevel = (typeof subjectLevels)[number];
