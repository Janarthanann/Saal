"use client";

import { useId, useState } from "react";
import {
  Analytics01Icon,
  BoardMathIcon,
  Calendar04Icon,
  CheckListIcon,
  Message01Icon,
  Package01Icon,
  SentIcon,
  StickyNote01Icon,
  Target01Icon,
  TaskDone01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Mark } from "@/components/site/mark";
import { tone, type Tone } from "@/components/site/tone";
import {
  freeMoves,
  joinOpens,
  packLessons,
  packPaidLessons,
  siteName,
  siteUrl,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// What goes into the write-up — the three things the lede names, standing in
// the sheet's circles where its app marks were. A template that shipped
// somebody's logo would be handing its buyer a trademark problem, and the three
// things this product actually captures say more than marks a reader already
// knows. Each glyph keeps a colour of its own, as the sheet's marks do, and the
// three are inks the section already draws with. `at` is the circle's centre
// across the cell, read off the sheet: its first, third and fifth circles.
const sources = [
  {
    icon: BoardMathIcon,
    label: "Board",
    ink: "text-sky-ink",
    at: "left-[23.42%]",
  },
  {
    icon: TaskDone01Icon,
    label: "Marked work",
    ink: "text-sage-ink",
    at: "left-1/2",
  },
  {
    icon: StickyNote01Icon,
    label: "Notes",
    ink: "text-peach-ink",
    at: "left-[76.66%]",
  },
] as const;

// The six the write-up sets going, and the sentence each one is worth.
//
// Each `line` is written to three lines with the last one past half the
// measure, checked at 1440 in the 19rem column the readout is set in — which
// is the last-line floor the style already runs on the ledes, applied here
// because this block is the one paragraph on the page that swaps under a
// click. A short last line is a ragged edge you can look away from in a static
// lede; six of them arriving in the same box, one after another, is the edge
// moving. Measured at 55, 60, 61, 81, 83 and 90 per cent.
//
// It is a desktop check by the style's own rule — a phone re-wraps every block
// regardless — so a copy edit to any of the six is a re-measure at 1440 and
// nowhere else.
//
// The tint is picked here rather than read off `tone.ts`'s maps, and that is
// the exception the maps allow rather than a hole in them: these are not
// subjects and not review tags, so no map owns them. The order is the whole of
// the choice — the fan puts three on each side, and it is written so no two of
// one tint land side by side or across from each other.
const spokes = [
  {
    id: "practice",
    icon: CheckListIcon,
    label: "Practice set",
    tone: "sage",
    line: "Six questions the same shape as the ones that went wrong, and nothing else in the set — no revision sheet, no filler.",
  },
  {
    id: "progress",
    icon: Analytics01Icon,
    label: "Progress line",
    tone: "sky",
    line: "Every write-up puts one more point on the chart, measured against the grade you started at, not the class.",
  },
  {
    id: "message",
    icon: Message01Icon,
    label: "Message the tutor",
    tone: "peach",
    line: "Ask what a note meant. The thread sits under the lesson it came from rather than in your email.",
  },
  {
    id: "slot",
    icon: Calendar04Icon,
    label: "Next slot held",
    tone: "butter",
    line: `The same hour next week stays yours until you say otherwise, and the first ${freeMoves} moves cost nothing.`,
  },
  {
    id: "pack",
    icon: Package01Icon,
    label: "Ten for nine",
    tone: "peach",
    line: `Once the match is working, ${packLessons} lessons are billed as ${packPaidLessons}. Never before the first one, and nothing in the pack expires.`,
  },
  {
    id: "exam",
    icon: Target01Icon,
    label: "Exam-week slots",
    tone: "sky",
    line: "The two weeks before a test date are flagged on the calendar, so the run-up gets booked while it is still loose.",
  },
] as const satisfies readonly { tone: Tone; [k: string]: unknown }[];

// Where each spoke sits at lg, and where its hairline meets the hub. The two
// are written next to each other because they have to agree: a node moved
// without its path moved is a line ending in the air.
//
// **The anchors are solved, not chosen, and the thing being solved for is the
// outer edge.** A node is placed by the edge that faces the hub, because that
// is the edge its own elbow has to meet — so the label's width comes out of
// the *other* side, and six labels of six widths gave a ragged silhouette with
// the two longest walking out of the panel. Written the other way round, the
// three on a side hold one line and the middle one steps in from it by a fixed
// amount, which is the shape the composition wanted all along.
//
// Solved at the 656 the box measures from 1200 up, against the six rendered
// label widths — 156, 161, 196 on the left and 167, 153, 189 on the right —
// with the top pair keeping its 72 and the other four falling out of it:
//
//   outer edge = 28 − width%   ·   4.22 on the left, 97.46 on the right
//   step in    = 5 points for the middle pair, both sides
//
// Below 1200 the box narrows and a fixed percentage cannot hold two things
// that scale differently, so the alignment drifts — about 11px at 1024, down
// from the 16 it drifted before. **Any copy edit to a label is a re-solve**:
// the numbers are its width, not a taste.
//
// Percentages, and the path is drawn in a 100×100 viewBox stretched to the
// box — so the nodes and the lines are reading one coordinate system and stay
// joined at every width the fan is drawn at. The cost is that the elbows go
// slightly elliptical as the panel widens, which at a 1px hairline is not a
// thing an eye can find.
//
// The outer rows sit at the node centres in the 240 box: 28 of 240 is 11.67
// from either end. They were 9.5 and 90.5 until the box came down, which is
// what 28 of 300 had been, and at 268 they met each outer node 2.5px off its
// middle.
const fan = [
  {
    at: "lg:top-0 lg:right-[72%]",
    d: "M 28 11.67 H 33 C 38 11.67 38 50 43.7 50",
  },
  {
    at: "lg:top-1/2 lg:right-[66.2%] lg:-translate-y-1/2",
    d: "M 33.8 50 H 43.7",
  },
  {
    at: "lg:bottom-0 lg:right-[65.9%]",
    d: "M 34.1 88.33 H 36.5 C 40.5 88.33 40.5 50 43.7 50",
  },
  {
    at: "lg:top-0 lg:left-[72%]",
    d: "M 56.3 50 C 62 50 62 11.67 67 11.67 H 72",
  },
  {
    at: "lg:top-1/2 lg:left-[69.1%] lg:-translate-y-1/2",
    d: "M 56.3 50 H 69.1",
  },
  {
    at: "lg:bottom-0 lg:left-[68.6%]",
    d: "M 56.3 50 C 59.5 50 59.5 88.33 63.5 88.33 H 68.6",
  },
] as const;

// No corner arc on a node, and the reference's is the one thing in this panel
// that was taken without being read. It hangs a stroked quarter-turn off each
// node's top-right corner, concentric with the card's radius and set outside
// it — and on this palette, in the node's own tint, at the size a pill draws
// it, a coloured arc floating a few pixels clear of a rounded corner is not
// read as decoration. It is read as a stroke that failed to clip: six nodes,
// six stray marks, and nothing else in the section detached from the thing it
// belongs to. Decoration that reads as a defect costs more than the decoration
// is worth, and the tint is already said once inside the node, on the glyph's
// own well.

// The room's address, off the one value a buyer changes first, so the drawing
// follows the domain rather than advertising the demo's.
const roomAddress = `${new URL(siteUrl).host}/room`;

/** The sheet's annotation: a dashed leader in the brand ink, a dot at its free
 *  end and a 14px label set left of the dot. Five on and two and a half off,
 *  as measured. `length` is the dashed run, and `dot` names the end the dot
 *  sits at. */
function Leader({
  label,
  length,
  dot,
}: {
  label: string;
  length: number;
  dot: "top" | "bottom";
}) {
  return (
    <span
      className={cn(
        "flex items-center",
        dot === "top" ? "flex-col" : "flex-col-reverse",
      )}
    >
      <span className="relative size-2 rounded-full bg-primary">
        <span className="absolute top-1/2 right-full mr-[5px] -translate-y-1/2 text-sm whitespace-nowrap text-muted-foreground">
          {label}
        </span>
      </span>
      <svg
        width="2"
        height={length}
        viewBox={`0 0 2 ${length}`}
        fill="none"
        className="text-primary-ink"
      >
        <path
          d={`M1 0V${length}`}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="5 2.5"
        />
      </svg>
    </span>
  );
}

/** Card five of the sheet, drawn for the room. The sheet labels a portal: its
 *  domain in a browser bar, its brand on a nav bar, the brand's initial blown
 *  up behind both. Here the same object labels the lesson room, and the parts
 *  say what the lede says — an address you can go back to, a room that opens
 *  before the hour, a board that is still there after it.
 *
 *  Every x is a fraction of the cell and every y a pixel at the cell's 1440
 *  size, so the bars hold their height and their edges hold their places as
 *  the cell narrows. The two bars run off opposite edges exactly as the
 *  sheet's do, and the cell's own `overflow-hidden` is what cuts them. */
function RoomDrawing() {
  return (
    <div aria-hidden className="pointer-events-none relative h-[312px]">
      {/* The letterform. The sheet's is its brand's initial, a grey one step
          under its panel; this is Saal's mark — a room with two people in it,
          which is this cell's heading drawn — at the same 229px height and the
          same step under its ground, which on sky is the sky's own ink at 7%.
          The svg is larger than the glyph because the mark sits in a 24-unit
          box with air round it: 333 is what puts the two arches at 229. */}
      <Mark className="absolute top-[-9px] left-1/2 size-[333px] -translate-x-1/2 text-sky-ink/7" />

      {/* The browser bar. Three flat colours in the sheet's dots, so three of
          ours: the warm mid-tone, the highlighter and the brand's light step,
          which read as the three lights without a red this palette does not
          have. It starts at 39% of the cell as the sheet's does, and at 22%
          below `sm`, where 39% of a 342px cell leaves the address no room
          between the lights and the edge. */}
      <div className="absolute top-[85px] right-[-24px] left-[22%] flex h-[43px] items-center rounded-[10px] bg-card pl-[11px] shadow-soft sm:left-[39.2%]">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-peach-deep" />
          <span className="size-2.5 rounded-full bg-marker" />
          <span className="size-2.5 rounded-full bg-primary-soft" />
        </span>
        <span className="flex-1 pr-6 text-center text-sm whitespace-nowrap text-muted-foreground">
          {roomAddress}
        </span>
      </div>

      {/* The nav bar, then what sits on it — drawn after it so they land on
          top. The pills are placed on the cell like the bar's left edge, the
          chip from the bar's right end like the sheet's. */}
      <div className="absolute top-[173px] right-[45.1%] left-[-24px] h-[42px] rounded-[10px] bg-card shadow-soft" />
      <span className="absolute top-[187px] left-[-4.3%] h-3.5 w-[9.2%] rounded-full bg-accent" />
      <span className="absolute top-[187px] left-[6.8%] h-3.5 w-[6.7%] rounded-full bg-accent" />
      <span className="absolute top-[187px] left-[15.3%] h-3.5 w-[8.8%] rounded-full bg-accent" />
      <span className="absolute top-[173px] right-[calc(45.1%+12px)] flex h-[42px] items-center gap-[7px]">
        <span className="grid size-[25px] place-items-center rounded-[6px] bg-primary bg-linear-to-b from-transparent via-white/10 to-transparent ring-2 ring-primary-ink/15">
          <Mark className="size-4 text-primary-foreground" />
        </span>
        <span className="relative text-base text-foreground">
          {siteName}
          {/* Hung off the name, as the sheet hangs its leader off the brand's
              name, and dropped the 9px from the name's foot to the bar's. */}
          <span className="absolute top-[calc(100%+9px)] left-1/2 -translate-x-1/2">
            <Leader label="Stays after the call" length={83} dot="bottom" />
          </span>
        </span>
      </span>

      <span className="absolute top-[10px] left-[76.5%] -translate-x-1/2">
        <Leader label={`Opens ${joinOpens} min early`} length={67} dot="top" />
      </span>
    </div>
  );
}

// The write-up as the sheet draws its report: a header row, then three rows
// with a checkbox and a colour dot at the head of each and grey bars where the
// text would be. Three flat colours in the sheet's dots, so three of ours — the
// same three the room's browser bar lights up with, which makes the two
// drawings one decision rather than two. A blue was tried first: this palette
// has none at a mid step, and the sky's ink thinned to one came out slate. The
// first bar of every row is the same width and is written once below.
const writeUpRows = [
  {
    dot: "bg-primary-soft",
    bars: ["left-[43.2%] w-[22.3%]", "left-[69.5%] w-[10.9%]"],
  },
  {
    dot: "bg-marker",
    bars: ["left-[43.2%] w-[16%]", "left-[69.5%] w-[18.7%]"],
  },
  {
    dot: "bg-peach-deep",
    bars: ["left-[43.2%] w-[19%]", "left-[69.5%] w-[13.8%]"],
  },
] as const;

const bar = "absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-muted";
// The head of a row is set in pixels and the rest in fractions. The sheet's
// checkbox, dot and first bar start at 21, 40 and 62 in a 416px table, and
// fractions of a phone's 256px one put the checkbox on the dot.
const checkbox =
  "absolute top-1/2 left-[21px] size-3 -translate-y-1/2 rounded-[3px] border border-input bg-card";

// The tree's seven lines in the 556×364 box the drawing is authored in: the
// pill's stem, the three branches, the three drops into the table. Written
// once, because the flow below is masked to exactly these strokes.
const writeUpLines = [
  "M 278 48 V 69",
  "M 278 73 C 265 103 130 85 130 130",
  "M 278 73 V 130",
  "M 278 73 C 291 103 426 85 426 130",
  "M 130 176 V 197",
  "M 278 176 V 197",
  "M 426 176 V 197",
];

// The same lines as a mask, stretched like the svg they are drawn in and
// stroked 2px — the width the sheet's pulses run at over its 1.5px lines.
const flowMask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 556 364" preserveAspectRatio="none">${writeUpLines
    .map(
      (d) =>
        `<path d="${d}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`,
    )
    .join("")}</svg>`,
)}")`;

const glow =
  "absolute top-0 left-0 size-11 rounded-full bg-[radial-gradient(closest-side,var(--color-primary),transparent)]";

/** Card two of the sheet, drawn for the write-up: a branded pill at the root,
 *  a tree down to the sources, the report they feed, and a send button on its
 *  foot — the page sent home by the evening.
 *
 *  The lines are one svg over the whole cell, drawn in a viewBox the size of
 *  the cell at 1440 and stretched across it, so a branch lands on its circle
 *  at any width: the circles and the table are placed in fractions of the same
 *  box. The heights are fixed, so the stretch is only ever sideways. Each
 *  branch was fitted to the sheet's own curve — steep off the dot, nearly flat
 *  across, upright into the circle — to within a pixel.
 *
 *  The sheet's violet pulses sit still; here they run. A glow travels down
 *  the middle and one down each branch, on a loop, seen only through a mask
 *  cut to the lines — so the tree reads as the three sources flowing into
 *  the page rather than as a picture of pipes. Where motion is reduced the
 *  glows go and the sheet's still pulses come back, which is the drawing as
 *  it was before it moved. */
function WriteUpDrawing() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  // The still pulses, where the sheet puts its violet: a short run a little
  // way out along each branch, on the stem below the dot and on the middle
  // circle's drop into the table. Drawn where motion is reduced, and on paper.
  const pulses = [
    {
      d: "M 248.6 88.8 C 238.1 91 225.8 92.6 213.1 94.3",
      from: [248.6, 88.8],
      to: [213.1, 94.3],
    },
    {
      d: "M 307.4 88.8 C 317.9 91 330.2 92.6 342.9 94.3",
      from: [307.4, 88.8],
      to: [342.9, 94.3],
    },
    { d: "M 278 96 V 117", from: [278, 96], to: [278, 117] },
    { d: "M 278 181 V 195", from: [278, 181], to: [278, 195] },
  ];
  return (
    <div aria-hidden className="pointer-events-none relative h-[364px]">
      <svg
        viewBox="0 0 556 364"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 size-full text-input"
      >
        {writeUpLines.map((d) => (
          <path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* The gradients sit inside the brand's group so their stops read its
            colour: a stop takes `currentColor` from where the gradient is
            written, not from the path that uses it. */}
        <g className="text-primary-ink motion-safe:hidden print:inline">
          <defs>
            {pulses.map((p, i) => (
              <linearGradient
                key={p.d}
                id={`${id}pulse${i}`}
                gradientUnits="userSpaceOnUse"
                x1={p.from[0]}
                y1={p.from[1]}
                x2={p.to[0]}
                y2={p.to[1]}
              >
                <stop offset="0" stopColor="currentColor" stopOpacity="0" />
                <stop offset="0.5" stopColor="currentColor" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {pulses.map((p, i) => (
            <path
              key={p.d}
              d={p.d}
              stroke={`url(#${id}pulse${i})`}
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      </svg>

      {/* The flow. Drawn over the lines and under everything that stands on
          them, so a glow passing the dot, a circle or the table's edge goes
          behind it. The right branch's glow runs the left one's keyframe
          through a mirror. */}
      <div
        className="absolute inset-0 @container motion-reduce:hidden print:hidden"
        style={{
          maskImage: flowMask,
          WebkitMaskImage: flowMask,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      >
        <span className={cn(glow, "animate-flow-trunk")} />
        <span className={cn(glow, "animate-flow-branch")} />
        <div className="absolute inset-0 -scale-x-100">
          <span className={cn(glow, "animate-flow-branch")} />
        </div>
      </div>

      {/* The root. A sheen across the middle rather than the reference's
          lighter violet, because white type has to clear 4.5 on the lightest
          band of it: white at 10% over the brand still does, and the brand's
          own lighter step behind 20px type would not. */}
      <span className="absolute top-0 left-1/2 flex h-12 -translate-x-1/2 items-center gap-2 rounded-control bg-primary bg-linear-to-b from-transparent via-white/10 to-transparent px-6 text-xl whitespace-nowrap text-primary-foreground shadow-soft ring-[3px] ring-primary-ink/15">
        <Mark className="size-5" />
        Write-up
      </span>
      <span className="absolute top-[68px] left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-primary" />

      {sources.map((s) => (
        <span
          key={s.label}
          className={cn(
            "absolute top-[130px] grid size-[46px] -translate-x-1/2 place-items-center rounded-full bg-card shadow-soft",
            s.at,
            s.ink,
          )}
        >
          <HugeiconsIcon icon={s.icon} size={20} strokeWidth={1.5} />
        </span>
      ))}

      {/* The ring behind the send button, drawn before the table so the
          table covers its top and only the arc under the foot shows. */}
      <span className="absolute top-[272px] left-1/2 size-23 -translate-x-1/2 rounded-full border border-input" />

      <div className="absolute inset-x-[12.6%] top-[196px] rounded-[10px] border border-border bg-card">
        <div className="relative h-7">
          <span className={checkbox} />
          <span className={cn(bar, "left-[44px] w-[calc(39.7%-44px)]")} />
          <span className={cn(bar, "left-[43.2%] w-[17.2%]")} />
          <span className={cn(bar, "left-[69.3%] w-[20.1%]")} />
        </div>
        {writeUpRows.map((row) => (
          <div key={row.dot} className="relative h-8 border-t border-border">
            <span className={checkbox} />
            <span
              className={cn(
                "absolute top-1/2 left-[40px] size-4 -translate-y-1/2 rounded-full",
                row.dot,
              )}
            />
            <span className={cn(bar, "left-[62px] w-[calc(39.4%-62px)]")} />
            {row.bars.map((b) => (
              <span key={b} className={cn(bar, b)} />
            ))}
          </div>
        ))}
      </div>

      <span className="absolute top-[290px] left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-foreground text-card shadow-soft">
        <HugeiconsIcon icon={SentIcon} size={18} strokeWidth={1.5} />
      </span>
    </div>
  );
}

export function LessonRoomBento() {
  const [active, setActive] = useState(0);
  /** The node under the pointer or the focus ring, which is a different thing
   *  from the node that is pressed — and lives here rather than in `:hover`
   *  only because the line it lights is in a sibling element. Focus is in it
   *  too: a keyboard has no pointer, and the rehearsal is worth as much to it. */
  const [preview, setPreview] = useState<number | null>(null);
  const spoke = spokes[active];

  return (
    <section className={container}>
      <div className="mx-auto max-w-[42rem] text-center">
        <Eyebrow index={7}>In the lesson</Eyebrow>
        <h2 className="mt-3 text-3xl tracking-tighter text-balance sm:text-4xl">
          An hour on the board, and everything it sends home
        </h2>
      </div>

      <div className="mt-12 grid gap-4 sm:gap-6 lg:grid-cols-2">
        {/* The one cell carrying colour, which is what makes the block a bento
            rather than three tiles — the reference's focal cell is a saturated
            blue and this is that cell translated down the ladder, tint and ink
            of one hue rather than white type on a block of it. */}
        <div className="flex flex-col overflow-hidden rounded-lg bg-sky p-8 sm:p-10">
          <h3 className="text-center text-2xl tracking-tight text-sky-ink sm:text-3xl">
            A board you both write on
          </h3>
          <p className="mx-auto mt-4 max-w-[42ch] text-center text-sm text-muted-foreground">
            The room opens {joinOpens} minutes early, and whatever either of you
            puts on the board stays on it. A lesson here is a page you can go
            back to, not a call that ends.
          </p>

          {/* Full bleed, because the sheet's two bars run off the cell's
              edges, and `grow` with the drawing centred in it: the cell beside
              this one holds the taller drawing and sets the row. */}
          <div className="-mx-8 mt-10 flex grow flex-col justify-center sm:-mx-10">
            <RoomDrawing />
          </div>
        </div>

        {/* Many things in, one thing out: the three things the hour produced,
            gathered under the brand's own root into one page and sent. */}
        <div className="flex flex-col overflow-hidden rounded-lg bg-accent p-8 sm:p-10">
          <h3 className="text-center text-2xl tracking-tight sm:text-3xl">
            A write-up by the evening
          </h3>
          <p className="mx-auto mt-4 max-w-[42ch] text-center text-sm text-muted-foreground">
            Nobody takes minutes. The board, the marked work and the
            tutor&rsquo;s notes come back as one page — what you covered, what
            went wrong, what to practise.
          </p>

          <div className="-mx-8 mt-10 flex grow flex-col justify-center sm:-mx-10">
            <WriteUpDrawing />
          </div>
        </div>

        {/* One thing out, six things in motion — the mirror of the write-up
            above it, which gathers three things into one. */}
        <div className="rounded-lg bg-accent p-8 sm:p-10 lg:col-span-2 lg:p-12">
          {/* The column gap buys less than it says, and it is only affordable
              at one end of the range. Both facts come off the same geometry:
              widening the gap narrows the diagram beside it, and every node in
              there is placed on a percentage of that box, so the box's own
              contents follow the gap back as it grows.

              What it buys, at 1440: the copy column ends at 304 and the widest
              left node began at 355 — 51px, not the 56 the gap read, because
              that node overhangs its own box by five. At 20 the node starts at
              372, so the real distance is 68 rather than the 80 written.

              What it costs is why this is not one number. The outer nodes carry
              `whitespace-nowrap` labels, so their width is fixed while the box
              they are placed in is not, and the right-hand pair leaves the
              panel when the box drops under about 884. Solved for the gap at
              the 864 the grid measures at 1024: anything over 60 hangs a node
              outside the panel, and 56 was already fitting by a single pixel.
              There is no room to spend there at all — so the wider gap starts
              at `xl`, where the container has hit its 1200 cap and the grid is
              1040 whatever the window does.

              One `gap` rather than an axis pair. The row gap is inert — the
              diagram spans both rows at a fixed 240 and sets the height, so
              heading + gap + readout keeps 24px of slack at `xl` and 48 at
              `lg` — and `gap-x` beside a `gap` shorthand is two utilities
              painting one property at equal specificity, settled by the order
              of the generated sheet rather than by the class list. */}
          <div className="grid gap-10 lg:grid-cols-[minmax(0,19rem)_1fr] lg:grid-rows-[auto_1fr] lg:gap-14 xl:gap-20">
            <h3 className="text-2xl tracking-tight sm:text-3xl lg:col-start-1 lg:row-start-1">
              Then the week does the rest
            </h3>

            {/* 240, down from 268 and from 300 before that, and each cut comes
                  off the *reach* of every elbow rather than off any one thing.
                  The three nodes on a side are pinned to the top, the middle
                  and the foot of this box, so its height is the vertical
                  distance each line has to travel to the hub — and at 300 the
                  two outer ones travelled far enough that the six read as six
                  things near a mark rather than as six things joined to it. At
                  268 the rows still stood 50px apart; at 240 they stand 36,
                  and a side reads as one column of three. Nothing collides at
                  the shorter height: the hub keeps 20px of clear air above and
                  below it, and the middle node passes it 62px out to the side. */}
            <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[240px] lg:self-center">
              <svg
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 hidden h-full w-full lg:block"
              >
                {fan.map((f, i) => {
                  // Three states on one line, and the third is the whole of
                  // the hover: the pen colour at half strength, at the pressed
                  // line's own weight. A hover here is a rehearsal of the
                  // click, so it draws what the click draws and draws it
                  // lighter — the pen above the paper rather than on it.
                  //
                  // An alpha rather than a fifth token, which is what the
                  // style allows a mark lying flat on a ground: the line is on
                  // the panel, not raised off it.
                  const on = i === active;
                  const lit = i === preview && !on;
                  return (
                    <path
                      key={f.d}
                      d={f.d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={on || lit ? 1.5 : 1}
                      vectorEffect="non-scaling-stroke"
                      className={cn(
                        "transition-colors duration-answer motion-reduce:transition-none",
                        on
                          ? "text-primary-soft"
                          : lit
                            ? "text-primary-soft/50"
                            : "text-input",
                      )}
                    />
                  );
                })}
              </svg>

              {/* `rounded-lg` — 24 on an 88 box, up from the 14.4 of
                  `rounded-sm` and back a step from the 33.6 that was tried
                  above it. This is the thing six lines converge on and the only
                  object in the panel that is not a pill, so the radius has one
                  job: keep it in the same family as the nodes without letting
                  it become one. At 14.4 it read as a different kit; at 33.6 it
                  had rounded far enough to read as a large node. 24 is the
                  page's own `--radius`, which is where it should have started. */}
              <span className="absolute top-1/2 left-1/2 hidden size-22 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-lg bg-card shadow-soft-lg lg:grid">
                <Mark className="size-8 text-primary-ink" />
              </span>

              <ul className="grid gap-3 sm:grid-cols-2 lg:block">
                {spokes.map((s, i) => {
                  // A hover here is the click rehearsed, so it takes the
                  // pressed node's own look rather than a look of its own: up
                  // to `shadow-soft-lg`, the label to full ink, and the line
                  // out to the hub lit in the pen colour. What it does not take
                  // is the weight — `font-medium` is wider than the regular
                  // face, and a node that re-sets its own width under the
                  // pointer is a marker moving the thing it marks. That, and
                  // the half-strength line, are the whole of what still
                  // separates *about to* from *is*.
                  //
                  // The pressed node has no hover of its own, which is the
                  // second of the two the style asks for rather than a missing
                  // one: pressing it again changes nothing, so it offers
                  // nothing. The chip rail's selected chip is written the same
                  // way.
                  const on = i === active;
                  return (
                    <li key={s.id} className={cn("lg:absolute", fan[i].at)}>
                      {/* The pointer is held in state as well as in `:hover`,
                          and only because of the line. The paths are drawn in a
                          *sibling* svg — one shared coordinate system is what
                          keeps a node joined to its own elbow — and CSS hands a
                          hovered element its ancestors and its descendants,
                          never its sibling's children. `:has()` would reach it
                          at the cost of six arbitrary selectors keyed to six
                          indices, which is a worse thing to read and a worse
                          thing to move. The node's own two changes stay in CSS,
                          where they belong. */}
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setActive(i)}
                        onMouseEnter={() => setPreview(i)}
                        onMouseLeave={() =>
                          setPreview((p) => (p === i ? null : p))
                        }
                        onFocus={() => setPreview(i)}
                        onBlur={() => setPreview((p) => (p === i ? null : p))}
                        className={cn(
                          "group flex w-full items-center gap-3 rounded-lg bg-card py-2.5 pr-5 pl-2.5 text-left press outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:shadow-none lg:w-auto",
                          on
                            ? "shadow-soft-lg"
                            : "shadow-soft hover:shadow-soft-lg",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-9 shrink-0 place-items-center rounded-sm",
                            tone[s.tone],
                          )}
                        >
                          <HugeiconsIcon
                            icon={s.icon}
                            size={17}
                            strokeWidth={1.5}
                          />
                        </span>
                        <span
                          className={cn(
                            "text-sm transition-colors duration-answer motion-reduce:transition-none lg:whitespace-nowrap",
                            on
                              ? "font-medium text-foreground"
                              : "text-muted-foreground group-hover:text-foreground",
                          )}
                        >
                          {s.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* The panel's lede is the readout, which is the whole of what the
                fan is a control over.

                The floor that used to be here is gone from `lg` and kept below
                it, and the two halves are answering different things. A floor
                stops the block moving when a node writes a new sentence into
                it — and at `lg` nothing moves any more, because the column is a
                fixed 19rem at every width from 1024 up and all six lines are
                written to three lines in it. Copy is the stronger guarantee: a
                floor only hides a jump, and three lines means there is none.

                It was also costing the thing it was meant to protect. The
                block is `self-end` in its row, so a 96px box holding 60px of
                text pins its *bottom* to the row and leaves the 36 above the
                text — which put a hole under the last line and took the
                readout off the foot of the panel it is supposed to sit on.

                `mb-1` because flush is not level: the box ends at the last
                line's descender depth and the eye reads the baseline, so four
                pixels under it is what makes the two columns look aligned. */}
            <p
              aria-live="polite"
              className="min-h-24 max-w-[40ch] text-sm text-muted-foreground lg:col-start-1 lg:row-start-2 lg:mb-1 lg:min-h-0 lg:self-end"
            >
              <span className="font-medium text-foreground">{spoke.label}</span>{" "}
              — {spoke.line}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
