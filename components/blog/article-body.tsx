"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { container } from "@/components/site/container";
import { headingId, type PostBody } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Where a heading counts as *the one being read*: just under the fixed header,
 *  so the section whose title has left the top of the window is the one lit. */
const MARK = 140;

export function ArticleBody({ body }: { body: PostBody }) {
  const ids = body.sections.map((s) => headingId(s.heading));
  const [here, setHere] = useState(ids[0]);
  // The last id passed to `setHere`, kept out of state: the scroll handler runs
  // on every frame the page moves and calling a setter with the value it
  // already holds is a render React has to talk itself out of, sixty times a
  // second.
  const last = useRef(ids[0]);

  useEffect(() => {
    // Measured on every call rather than inferred from an observer entry: an
    // IntersectionObserver reports *changes*, and the heading a reader is under
    // is usually one that has not changed for two screens.
    //
    // Four `getBoundingClientRect()` calls, and no `requestAnimationFrame`
    // batching around them. Batching looks like the careful version and is the
    // one that breaks: rAF is paused while a document is hidden, so a rail
    // scheduled through it sits on section one until the tab is looked at.
    // Four rects on a scroll event costs nothing worth protecting.
    const read = () => {
      let found = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= MARK) found = id;
      }
      if (found !== last.current) {
        last.current = found;
        setHere(found);
      }
    };

    read();

    // Two triggers. `scroll` is the obvious one; the observer is what covers
    // the page moving without one — a fragment landing, an image finally
    // loading above the fold, a font swapping and reflowing four headings.
    const spy = new IntersectionObserver(read, {
      rootMargin: `-${MARK}px 0px 0px 0px`,
      threshold: [0, 1],
    });
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    }

    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      spy.disconnect();
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
    // `ids` is derived from the body and the body does not change under a
    // mounted page — joined rather than spread so the dependency is a value
    // rather than a new array on every render.
  }, [ids.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={container}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        {/* Above `lg` the contents list is a rule-topped block at the head of
            the article rather than a rail beside it — a table of contents under
            a phone's viewport is four links nobody scrolls back up to. */}
        <nav
          aria-label="On this page"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            On this page
          </p>
          <ol className="mt-4 flex flex-col gap-1 border-l border-border">
            {body.sections.map((s) => {
              const id = headingId(s.heading);
              const on = here === id;
              return (
                <li key={id}>
                  <Link
                    href={`#${id}`}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "-ml-px block border-l py-1.5 pl-4 text-sm transition-colors outline-none active:text-foreground/70 focus-visible:ring-3 focus-visible:ring-ring/50",
                      on
                        ? "border-primary-ink font-medium text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {s.heading}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <article className="min-w-0">
          {body.sections.map((s, i) => {
            const id = headingId(s.heading);
            return (
              <section
                key={id}
                // `scroll-mt` for the same reason every anchor on this site has
                // it: the header is fixed and an untreated anchor lands with
                // its heading behind the bar.
                className={cn("scroll-mt-28", i > 0 && "mt-12")}
              >
                <h2
                  id={id}
                  className="max-w-[30ch] text-xl tracking-tight text-balance sm:text-2xl"
                >
                  {s.heading}
                </h2>
                {s.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    // The one place on this site set above 16px, and the one
                    // place that should be: everything else here is a card, a
                    // label or a lede read in a glance, and this is nine
                    // minutes of continuous prose. The measure caps the
                    // paragraph rather than the column — a cap on the block
                    // would take the heading and the rule with it.
                    //
                    // No `leading-` of its own. It carried `leading-relaxed`,
                    // which applies at every width and therefore threw away
                    // the leading `sm:text-lg` brings with it — the step's own
                    // pairing is 1.56 here, which is what long-form wants
                    // anyway.
                    className="mt-5 max-w-[68ch] text-base text-pretty text-muted-foreground sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            );
          })}

          {/* The way back into the listing, at the point a reader has finished
              rather than in a bar that followed them down. */}
          <div className="mt-14 border-t border-border pt-6">
            <Link
              href="/blog#guides"
              className="group/all press inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Every guide on the shelf
              <ChevronRightIcon aria-hidden className="size-4 transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
