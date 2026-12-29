"use client";

import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Crumbs } from "@/components/site/crumbs";
import { steps } from "@/components/book/book-state";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

/** One node of the rail. A step already answered is a button back to it; the
 *  current one and everything ahead are not — jumping forward past a question
 *  is how a stepper ends up on a payment screen with no slot behind it. */
function Node({
  index,
  label,
  state,
  onGo,
}: {
  index: number;
  label: string;
  state: "done" | "now" | "ahead";
  onGo?: () => void;
}) {
  const dot = (
    <>
      <span
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-full text-xs font-medium tabular-nums transition-colors",
          state === "done" && "bg-primary text-primary-foreground",
          state === "now" && "border border-primary-ink bg-primary/5 text-primary-ink",
          state === "ahead" && "border border-border text-muted-foreground",
        )}
      >
        {state === "done" ? (
          <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.5} />
        ) : (
          index + 1
        )}
      </span>
      <span
        className={cn(
          "hidden text-sm whitespace-nowrap sm:inline",
          state === "now"
            ? "font-medium text-foreground"
            : "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </>
  );

  if (!onGo) {
    return (
      <span
        aria-current={state === "now" ? "step" : undefined}
        className="flex items-center gap-2"
      >
        {dot}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onGo}
      // The name is written rather than taken from the contents, because the
      // contents are a numeral and a label that is hidden under sm — so read
      // off the page this control is called "2" on a phone and "2 Lesson" on a
      // laptop, and neither of those says what pressing it does.
      aria-label={`Go back to ${label}`}
      // The hit area is the circle at base, where the label is hidden — 28px
      // drawn wants 44 reachable on both axes, which is the icon-only shape of
      // `reach` rather than the pill one.
      className="relative flex items-center gap-2 rounded-full outline-none transition-opacity after:absolute after:-inset-2 after:content-[''] hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {dot}
    </button>
  );
}

/** Whose time is being booked, and how far through it you are. */
export function BookHead({
  tutor,
  step,
  goTo,
}: {
  tutor: Tutor;
  step: number;
  goTo: (i: number) => void;
}) {
  const first = tutor.name.split(" ")[0];
  const done = step === steps.length - 1;

  return (
    <section className={container}>
      <Crumbs
        trail={[
          { label: "Tutors", href: "/tutors" },
          { label: tutor.name, href: `/tutors/${tutor.slug}` },
          { label: "Book" },
        ]}
      />

      <h1 className="mt-6 max-w-[20ch] text-4xl tracking-tighter text-balance sm:text-5xl">
        {done ? `You are booked in with ${first}` : `Book ${first}`}
      </h1>
      <p className="mt-5 max-w-xl text-base text-muted-foreground">
        {done
          ? `Everything below is what ${first} sees, and a copy of it is already in your inbox.`
          : `Four questions, and the last one is the only one about money. ${tutor.replyHours <= 2 ? `${first} usually replies within the hour` : `${first} replies within ${tutor.replyHours} hours`}, and the slot is held while they do.`}
      </p>

      {/* The spine. mt-10 rather than the usual header gap: the rail finishes
          the sentence the lede started — *four questions*, and here they are —
          so the two are one order of information rather than two. */}
      <ol className="mt-10 flex items-center gap-2 sm:gap-3">
        {steps.map((s, i) => (
          <li
            key={s.id}
            className={cn(
              "flex items-center gap-2 sm:gap-3",
              i < steps.length - 1 && "flex-1",
            )}
          >
            <Node
              index={i}
              label={s.label}
              // The last node is a destination rather than a question, so
              // arriving on it is finishing it — a numeral 5 sitting after
              // four ticks would be the rail saying there is a step left.
              state={
                i < step || (done && i === step)
                  ? "done"
                  : i === step
                    ? "now"
                    : "ahead"
              }
              onGo={i < step && !done ? () => goTo(i) : undefined}
            />
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "h-px min-w-4 flex-1 transition-colors",
                  i < step ? "bg-primary/30" : "bg-border",
                )}
              />
            )}
          </li>
        ))}
      </ol>

      {/* The labels are hidden under sm, so the current one is said in words
          instead. Not a duplicate of the rail — it is the half of the rail that
          does not fit. */}
      {!done && (
        <p className="mt-4 text-sm text-muted-foreground sm:hidden">
          <span className="font-medium text-foreground tabular-nums">
            Step {step + 1} of {steps.length - 1}
          </span>
          {" · "}
          {steps[step].label}
        </p>
      )}
    </section>
  );
}
