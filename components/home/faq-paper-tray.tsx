"use client";

import { type ReactNode, useState } from "react";
import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { LifebuoyIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { homeFaqs, supportReplyHours, say, type Faq } from "@/lib/data";
import { cn } from "@/lib/utils";

// Four props and every one of them defaults to what the home page was already
// passing implicitly, because the second page to want this section is the point
// at which it stops being the home page's and starts being the site's. Four
// routes mount it now. The contact panel is not among the props: *talk to a
// person* is true wherever the section lands, and a prop for it would be a prop
// with one value.
//
// The home page carried this in two readings behind the switch for a while —
// a tinted panel standing on the page, and this tray on ruled paper. The tray
// won and the panel went with the row, so the reasoning that was worth keeping
// came across rather than being deleted with it.
export function FaqPaperTray({
  faqs = homeFaqs,
  /** The section's place in the run of eyebrowed sections on *its* page. */
  eyebrow = 6,
  heading = <>Everything a parent asks before the first lesson</>,
}: {
  faqs?: Faq[];
  eyebrow?: number;
  heading?: ReactNode;
} = {}) {
  // Every route opens closed. There was an `openFirst` prop for the other
  // reading — one row already answered, so the section shows the answers are
  // written out rather than deflected — and it went when the last caller did:
  // six rows closed clear the fold on every page that mounts this, and a list
  // of six questions reads as six questions rather than as one answer with
  // five prompts under it. Opening row one again is `useState(0)`.
  const [open, setOpen] = useState(-1);

  return (
    <section>
      {/* The heading stands on the page, and the sheet starts under it — the
          same order the results block is built in. Ruling the heading too would
          put the section's title inside the object it is the title of. */}
      <div className={container}>
        <div className="flex flex-col items-center text-center">
          <Eyebrow index={eyebrow}>FAQ</Eyebrow>
          {/* `sm:text-4xl` and no step above it, which is where `SectionHead`
              stops and therefore where every other section on the site stops.
              This one had a third step and was the only h2 on a page setting at
              48px, so the section that answers questions was announcing itself
              louder than the sections making claims. The 20ch cap is in `ch`, so
              it narrows with the type and the lines break where they did. */}
          <h2 className="mt-6 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            {heading}
          </h2>
        </div>
      </div>

      {/* Full-bleed, so the ruling reaches both edges of the screen and the
          container moves inside it. Same sheet, same width and same reason as
          the results block: a ruled ground is a sheet rather than a card, and it
          is what says *this block is one object*. */}
      <div className="paper-grid mt-14 py-10 sm:mt-16 sm:py-12">
        <div className={container}>
          {/* The tray. `p-2` is the whole of it — eight pixels of tint showing
              round the two things inside, which is a frame rather than a
              surface with contents on it. The gap between the columns is the
              same eight, so the rim reads as one even edge all the way round
              rather than as a card floating in a panel. */}
          <div className="rounded-lg bg-accent p-2">
            <div className="grid gap-2 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]">
              {/* No fill of its own: the tray is the fill, and a tinted card on
                  a tinted tray is one rung asked to do two jobs. Which is what
                  let the min-height go with it — the panel was 480 tall so a
                  block of colour would not resize when a row opened opposite,
                  and there is no block of colour here to resize. `self-start`
                  stays: without it the copy would stretch to the accordion and
                  ride down the page every time somebody opened an answer. */}
              <div className="flex flex-col self-start p-6 sm:p-8">
                {/* One glyph and no branch under it. Two others stood here: a
                    portrait plate filling the card's upper half, and a
                    photograph running the whole panel with the copy set on its
                    clean lower band — both went with their props when the last
                    caller did. The buoy is drawn at 80 and the block is sized
                    to it rather than to a frame; the stroke stays at 1.25,
                    which is a hairline at 48 and a drawn line at 80. */}
                <HugeiconsIcon
                  icon={LifebuoyIcon}
                  size={80}
                  strokeWidth={1.25}
                  className="shrink-0 self-start text-muted-foreground/60"
                />

                {/* `mt-10` where the tinted reading had `mt-auto pt-16`: that
                    pair pinned the copy to the floor of a panel with a floor,
                    and with the height gone `mt-auto` resolves to nothing while
                    64px of it stays. 40 is the gap after an 80px glyph. */}
                <div className="mt-10">
                  <h3 className="text-2xl tracking-tight">Talk to a person</h3>
                  {/* `supportReplyHours` rather than the words that used to be
                      here. Four routes mount this and /contact prints the same
                      promise as a figure at the head of the page, so a sentence
                      with *two hours* typed into it was the fifth place on this
                      site where a claim lived in copy with no source.

                      Two lines rather than four: *Write to us and someone on
                      the review team answers* spent eight words getting to the
                      one that matters, and the heading above already says talk
                      to a person. The 34ch cap holds the measure inside a
                      column 375 wide. */}
                  <p className="mt-3 max-w-[34ch] text-base text-muted-foreground">
                    Nothing here is a chatbot. We usually answer inside{" "}
                    {say(supportReplyHours)} hours.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex h-10 w-fit items-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground press outline-none hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    Ask us anything
                  </Link>
                </div>
              </div>

              {/* The questions get the card, because they are the half a reader
                  works in. `rounded-sm` against the tray's `rounded-lg`: 24 of
                  radius less the 8 of rim is 16, and 14.4 is the step on the
                  scale nearest to it — nested boxes are concentric or the two
                  edges fight.

                  Base UI's accordion rather than the six buttons and a boolean
                  this was: a row that appears at its full height is the one
                  thing a template may not do with an answer, and no amount of
                  `transition` on a mounted-or-not paragraph animates a height
                  that starts at auto. The primitive measures the panel,
                  publishes `--accordion-panel-height`, and the two keyframes
                  `tw-animate-css` already ships run against it — the same pair
                  `components/ui/accordion.tsx` sets, which is what makes this
                  the house animation rather than one written here.

                  Everything visible is still this section's: 16px questions,
                  the plus and minus rather than a chevron, and the hairlines
                  drawn by `divide-y` on the root. `multiple={false}` keeps one
                  row open at a time, which is what the boolean did. The state
                  stays in this file because the icons read it, and the array
                  Base UI speaks is bridged at the two ends rather than kept as
                  a second copy. */}
              <div className="rounded-sm bg-card p-6 sm:p-8">
                <Accordion.Root
                  value={open === -1 ? [] : [open]}
                  onValueChange={(next) =>
                    setOpen(next.length ? Number(next[next.length - 1]) : -1)
                  }
                  multiple={false}
                  className="divide-y divide-border"
                >
                  {faqs.map((f, i) => {
                    const on = open === i;
                    const last = i === faqs.length - 1;
                    return (
                      <Accordion.Item key={f.q} value={i}>
                        <Accordion.Header>
                          {/* No rule above the first question and no top
                              padding on it either: the card's own padding is
                              the list's top margin, and a row that paid for
                              both started lower than the buoy opposite it. */}
                          <Accordion.Trigger
                            className={cn(
                              "flex w-full items-start gap-6 text-left transition-colors outline-none hover:text-primary-ink active:text-primary-ink/70 focus-visible:ring-3 focus-visible:ring-ring/50",
                              i === 0 ? "pb-5" : "py-5",
                              // And the card's padding is the last row's bottom
                              // margin. Closed, the trigger's 20 sat on top of
                              // it and the block ended 52 from the edge against
                              // 32 at the top; open, the trigger keeps its 20,
                              // because that is the gap before the answer
                              // rather than padding under the list.
                              last && !on && "pb-0",
                            )}
                          >
                            <span className="flex-1 text-base font-medium">
                              {f.q}
                            </span>
                            {on ? (
                              <MinusIcon className="mt-1 size-5 shrink-0" />
                            ) : (
                              <PlusIcon className="mt-1 size-5 shrink-0 text-muted-foreground" />
                            )}
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Panel className="overflow-hidden data-closed:animate-accordion-up data-open:animate-accordion-down">
                          <div className="h-(--accordion-panel-height) data-ending-style:h-0 data-starting-style:h-0">
                            {/* 58ch, and the cap is the component's rather than
                                a page's: the accordion is 65 of a two-column
                                grid and runs to about 76 characters unchecked,
                                which is past the measure prose stays readable
                                at. A page passing its own questions in has no
                                say in how wide an answer sets. */}
                            <p
                              className={cn(
                                "max-w-[58ch] text-base text-muted-foreground",
                                last ? "pb-0" : "pb-6",
                              )}
                            >
                              {f.a}
                            </p>
                          </div>
                        </Accordion.Panel>
                      </Accordion.Item>
                    );
                  })}
                </Accordion.Root>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
