"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The site's one scroll animation: a 20px rise and a fade, once, as a section
// arrives. Everything else that moves on this site answers the pointer, which
// is the split the style asks for — the reveal is the whole scroll budget, and
// a second observer written inside a section is the thing to go looking for
// when the page starts to feel busy.
//
// **Nothing is hidden until a callback says so.** `pending` is written from
// inside the observer and nowhere else, so a callback that never arrives leaves
// every section exactly as the server drew it. Writing it up front and letting
// the observer undo it looks equivalent and is not: it makes the whole page
// below the fold invisible the moment the callback does not land, and it does
// it silently. This file did it the wrong way round for a while, and the
// paragraph below is what that cost.
//
// **Nothing arms while the document is hidden.** An IntersectionObserver in a
// tab that is not being rendered reports every target as not intersecting,
// because there is no viewport to intersect — so the callback writes `pending`
// on a lie and the sections stay at opacity 0. Measured, not assumed: a home
// page opened with `background: true` latched all fourteen, and **switching to
// the tab did not release them** — the visitor got the hero and then a blank
// page until they scrolled. Cmd-clicking a link, restoring a session and the
// browser's own prerender all open a document in exactly that state.
//
// It is not `animation-timeline: view()`, which needs no JavaScript at all and
// is genuinely the better technique. Its hidden state is CSS, so a browser that
// supports the property but resolves the timeline differently renders a blank
// section — the same failure, arrived at from the other direction.
//
// Two more guards, and both are about not making the page worse than the one
// without it:
//
//   1. A section already on screen when this arms is left alone — not observed,
//      not marked. The fold is read inside `arm`, which on a tab that opened in
//      the background is the moment the visitor first looks at it rather than
//      the moment it loaded.
//   2. Reduced motion returns before the DOM is touched, and a `change`
//      listener catches the setting being turned on mid-visit: switching it on
//      should not leave a section sitting at opacity 0.
//
// A printer is the third case and it is answered in `globals.css` rather than
// here, because there is nothing to observe: paper is one long viewport and
// every section on it has already arrived. Without that rule a reader who hits
// Ctrl+P on landing prints the hero and then fourteen blank sections.

// Where it goes is a page decision, not this component's. Every route whose
// `<main>` is a run of sections wraps all of them but the first: a page head is
// above the fold on every screen this ships to, so a wrapper there is one the
// arm-time guard would always skip. `Divider` stays bare for the reason it is
// not a section.
//
// One exception, and it is about the gap rather than the reveal: a component
// that hands the page several sections at once takes its wrappers inside
// itself, one per section, because a single one at the call site flattens them
// into a plain div and `<main>`'s gap stops reaching them — a run of sections
// with nothing between them. `PriceBrowser` is the only one on the site.
//
// Four kinds of page take none of it, and the list is here so that a page
// without a Reveal cannot be told from a page that was forgotten:
//
//   · `/sign-in` and `/sign-up` are one screen with no header and no footer.
//     Nothing is below the fold, so nothing arrives.
//   · `/compare`, `/book/[slug]` and `/tutors/[slug]` are one component each
//     rather than a run of sections, and each holds something `sticky` — the
//     comparison table's frozen column, the checkout summary, the profile
//     rail. **A transform on an ancestor stops a sticky element sticking**,
//     measured in a browser rather than read off the spec, and that is the
//     hard limit on where this wrapper may go.
//   · `/blog/[slug]` reveals the two blocks after the article and not the
//     article itself, whose own comment says why: head, contents and prose are
//     a single continuous read, and a read that fades in has been cut into
//     sections after all. Its contents rail is `lg:sticky` besides.
//   · The 404 is one section.

// One observer for the page, not one per section. Every Reveal asks the same
// question with the same margins, and an IntersectionObserver with identical
// options watches any number of targets — the home page was running fourteen
// of them for one behaviour. Built on the first arm and torn down when the last
// target leaves, so a route with no reveal on it carries no observer.
//
// Every entry is handed on, intersecting or not. This filtered for
// `isIntersecting` while the hiding was done outside the callback; now that a
// section is hidden by its own first delivery, the negative one is the half
// that does the work.
const arrivals = new Map<Element, (intersecting: boolean) => void>();
let io: IntersectionObserver | null = null;

function watch(el: Element, tick: (intersecting: boolean) => void) {
  arrivals.set(el, tick);
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) arrivals.get(e.target)?.(e.isIntersecting);
    },
    {
      // The bottom margin is the effect: fires once the top edge has come an
      // eighth of the window above the fold, so a section announces itself on
      // the way in rather than after the reader is reading it.
      //
      // The top margin is the correctness half, and it was found the hard way.
      // An observer reports *changes* in intersection, and a section jumped
      // clean over — an in-page anchor, the skip link, a restored scroll
      // position, one hard flick on a trackpad — goes from below the root to
      // above it without ever being inside it. No threshold is crossed, so no
      // callback runs, and the section stays at `pending` for the rest of the
      // visit: invisible content, which is the one failure this whole design is
      // arranged against. Extending the root upwards past any page this
      // template will ever render means *above the fold* is inside the root, so
      // the jump is a change like any other and the section arrives already
      // shown.
      rootMargin: "100000px 0px -12% 0px",
    },
  );
  io.observe(el);
}

function unwatch(el: Element) {
  arrivals.delete(el);
  io?.unobserve(el);
  if (io && arrivals.size === 0) {
    io.disconnect();
    io = null;
  }
}

// The threshold is a `rootMargin` rather than a ratio. A ratio is a fraction of
// the *target*, and a section taller than the viewport can never reach a high
// one — 0.8 on a 1200px section in a 900px window is a section that never
// arrives. The margin asks the question the effect actually means: has the top
// of this come far enough in to be worth animating.
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  /** For the wrapper, not the section. Rarely needed — the box is transparent
   *  and full-width, and the section inside keeps its own container. */
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    // Two ways out, and they are not the same arrival.
    //
    // The observer is a reader scrolling, and the rise is the section
    // announcing itself. `focusin` is a keyboard tabbing straight to a control
    // inside a section nobody has scrolled to: nothing arrived, so there is
    // nothing to announce, and 900ms of fade under a focus ring is 900ms of a
    // control the user has already reached and cannot see. Tabbing does scroll
    // the target into view, so the observer catches it a frame later either
    // way — this is what stops that frame from being a focus ring on nothing.
    //
    // Deleting the attribute is the instant version and needs no second rule:
    // with no attribute neither rule in `globals.css` applies, which is exactly
    // the state this section would have been in had the reveal never armed it.
    const settle = (how: "rise" | "jump") => {
      if (how === "rise") el.dataset.reveal = "shown";
      else delete el.dataset.reveal;
      unwatch(el);
      el.removeEventListener("focusin", onFocus);
    };
    function onFocus() {
      settle("jump");
    }

    const arm = () => {
      // Only a section wholly below the fold is observed. Anything at or above
      // it keeps the exact DOM the server sent: no attribute, no hidden state,
      // and no 900ms transition left on a section that never animated.
      if (el.getBoundingClientRect().top < window.innerHeight) return;

      el.addEventListener("focusin", onFocus);
      watch(el, (intersecting) => {
        if (el.dataset.reveal === undefined) {
          // First delivery, which the spec guarantees for every target and
          // which is the whole reason the DOM is untouched until now. If the
          // reader scrolled in the frame between arming and this, the section
          // has arrived without ever having been hidden — leave it alone rather
          // than give it a transition from opacity 1 to opacity 1.
          if (intersecting) return settle("jump");
          el.dataset.reveal = "pending";
          return;
        }
        if (intersecting) settle("rise");
      });
    };

    // An observer built on a document that is not being rendered answers for a
    // viewport that does not exist, so arming waits for one.
    const armWhenVisible = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", armWhenVisible);
      arm();
    };
    if (document.visibilityState === "visible") arm();
    else document.addEventListener("visibilitychange", armWhenVisible);

    // The OS setting turned on mid-visit. The blanket rule in `globals.css`
    // takes the transition down to nothing on its own, so what is left to undo
    // is the hidden state itself — and an arming that has not happened yet.
    const release = () => {
      if (!reduced.matches) return;
      document.removeEventListener("visibilitychange", armWhenVisible);
      unwatch(el);
      el.removeEventListener("focusin", onFocus);
      delete el.dataset.reveal;
    };
    reduced.addEventListener("change", release);

    return () => {
      document.removeEventListener("visibilitychange", armWhenVisible);
      reduced.removeEventListener("change", release);
      unwatch(el);
      el.removeEventListener("focusin", onFocus);
    };
  }, []);

  // The transform is transient by design: `shown` sets it back to `none`, so
  // the wrapper stops being a containing block the moment it has finished. It
  // is one for those 900ms, though, and that is not only a `fixed` problem: a
  // sticky element inside a transformed ancestor stops sticking outright, which
  // is why the list above rules three routes out rather than warning about
  // them.
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
