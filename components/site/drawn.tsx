"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

// The page's drawn vocabulary, and it is two things rather than a library. The
// metaphor is the tutor's desk: a ring round the words that matter, an arrow to
// the thing being pointed at. Both are an SVG scaled to the word it sits on, so
// each takes the type's own size at every breakpoint and no component carries a
// responsive class for it. Both are stroked in `--primary-soft`, which is the
// pen — there is one hand on this site, and it writes in the brand hue.
//
// Discipline, because a page with a scribble on every heading is a page with no
// scribbles. Three rules, and the third is the one that had to be learned:
//
//   1. One mark per section, and the kinds rotate — a section that highlights
//      does not also ring.
//   2. One marked heading per page below the hero. The hero is allowed its own,
//      because it is the frame a visitor decides on; everything under it shares
//      a budget of one.
//   3. Two marks may not land on the same claim. The home page ringed *nothing*
//      in {02} and highlighted *nothing* in {04} — one sentence's worth of
//      argument, marked twice, in two different hands two sections apart, which
//      reads as the marks being decoration rather than emphasis. The mark stays
//      with the statement and comes off the restatement.
//
// Which leaves the site two kinds and three marks: the ring round *thirty
// minutes* in the hero, the ring round *nothing* in {02}, and the arrow that
// curls out of {04} into the panel it points at. The highlighter that used to
// open the page is gone — it was the only mark in a colour outside the brand,
// and yellow on the front door read as a note stuck to the design rather than
// as part of it.
//
// Two rings on one page, and it is meant. Rule 1 asks the kinds to rotate and
// this is the exception written into it rather than a lapse against it: the two
// claims the ring lands on are the same promise said twice — *thirty minutes*
// at the top and *nothing* in {02} — and one hand round both is what says so.
// Rule 3 still holds, because they are two different sentences four sections
// apart rather than one argument marked twice. A third ring would break it.

/** The stroked marks draw themselves when they scroll into view, pen on paper.
 *  The state lives on the svg as a data attribute that only this hook ever
 *  sets, so with no JavaScript the stroke is simply there, and reduced motion
 *  never enters the branch at all.
 *
 *  Only a mark **below** the fold is armed, and the *only* is the whole of it.
 *  The guard used to read `top < innerHeight && bottom > 0` — on screen — which
 *  left a third case running: a mark the visitor has already scrolled past. It
 *  matters after a reload, because the browser restores the scroll position and
 *  every effect on the page then runs at that position. Reload anywhere below
 *  the hero and the hero's own ring armed itself at `pending`, which is
 *  invisible; scroll back up and the heading arrived with the mark missing
 *  until 80% of it was in view, and if the reader stopped short of that it
 *  stayed missing. Nothing arrives when you return to the top of a page you
 *  have already loaded — a mark up there has been seen, and it should simply
 *  be there. */
function useDraw() {
  const ref = useRef<SVGSVGElement>(null);
  const [state, setState] = useState<"pending" | "on">();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) return;
    setState("pending");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("on");
          io.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, state };
}

/** A hand-drawn ring round a word. Stroked in `--primary-soft`, the pen colour,
 *  and it overshoots its own start the way a real one does. */
export function Ring({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, state } = useDraw();
  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="relative">{children}</span>
      <svg
        ref={ref}
        data-draw={state}
        aria-hidden
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[0.3em] -inset-y-[0.18em] h-[calc(100%+0.36em)] w-[calc(100%+0.6em)] overflow-visible text-primary-soft"
      >
        <path
          d="M36 14 C 90 2, 192 8, 194 40 C 196 70, 118 80, 58 74 C 10 68, 2 42, 16 26 C 30 10, 100 4, 160 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          className="draw-stroke"
        />
      </svg>
    </span>
  );
}

/** The arrow's curl and head, read by the drawn svg as one path and by the
 *  looping arrow as the two masks it is cut from, so the two can never draw
 *  different arrows. */
const arrowCurl = "M6 10 C 10 44, 30 66, 66 70";
const arrowHead = "M54 60 L 67 70 L 56 78";

function strokeMask(d: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return {
    maskImage: url,
    WebkitMaskImage: url,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
  };
}

const curlMask = strokeMask(arrowCurl);
const headMask = strokeMask(arrowHead);

/** A curved arrow, drawn, for pointing a line of copy at the panel it is about.
 *  Sized by the caller; the head is part of the path so it draws last.
 *
 *  `loop` keeps it drawing: the same stroke drawn, held, faded and drawn
 *  again for as long as the page is open, with the clock in
 *  `--animate-arrow-curve` and `--animate-arrow-head`. It is a different
 *  build rather than the draw repeated, because the draw moves a dash offset
 *  and a loop of that repaints every frame. The curl and the head become two
 *  masks. Under the curl is a half-plane turning about (66, 10), the point the
 *  curl is a quarter circle round — 82.5% across, 12.5% down, where a
 *  rectangle four boxes wide and two tall puts the middle of its bottom edge,
 *  and `origin-bottom` turns it there. Under the head is a square centred on
 *  the tip, 83.75% across and 87.5% down, growing out of it. Where motion is
 *  reduced, and on paper, the half-plane holds at a turn that covers the whole
 *  curl and the square at its full size. */
export function Arrow({
  className,
  flip = false,
  loop = false,
}: {
  className?: string;
  /** Mirror it, for an arrow that curls the other way. */
  flip?: boolean;
  /** Draw it again and again rather than once on arrival. */
  loop?: boolean;
}) {
  const { ref, state } = useDraw();
  if (loop) {
    return (
      <span
        aria-hidden
        className={cn("relative block", flip && "-scale-x-100", className)}
      >
        <span className="absolute inset-0 overflow-hidden" style={curlMask}>
          <span className="absolute top-[-187.5%] left-[-117.5%] h-[200%] w-[400%] origin-bottom animate-arrow-curve bg-primary-soft motion-reduce:-rotate-135 motion-reduce:animate-none print:-rotate-135 print:animate-none" />
        </span>
        <span className="absolute inset-0 overflow-hidden" style={headMask}>
          <span className="absolute top-[65%] left-[61.25%] size-[45%] animate-arrow-head bg-primary-soft motion-reduce:animate-none print:animate-none" />
        </span>
      </span>
    );
  }
  return (
    <svg
      ref={ref}
      data-draw={state}
      aria-hidden
      viewBox="0 0 80 80"
      className={cn(
        "overflow-visible text-primary-soft",
        flip && "-scale-x-100",
        className,
      )}
    >
      <path
        d={`${arrowCurl} ${arrowHead}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className="draw-stroke"
      />
    </svg>
  );
}
