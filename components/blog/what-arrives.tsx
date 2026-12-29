"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import {
  LockPasswordIcon,
  Logout03Icon,
  Mail01Icon,
  Megaphone01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";

// What is actually in it, and three of the four are things it does *not* do.
// A list of benefits under an email field is the part of a newsletter block
// nobody reads, because everybody already knows what it is going to say; the
// objections are what is unanswered, and answering them is cheap.
//
// **Four, and the fifth was cut for what it was about rather than for space.**
// It read *A tutor wrote it — the same eight bylines as the shelf above*, and
// it was the only one of the five that was not about the email. The page has
// already said it four times by the time a reader reaches this field: in the
// h1, in {01}'s lede, on the byline under every card in {02}, and in the whole
// of {03}. The house rule is that a term said six times stops being believed,
// and this was the sixth saying — spent at the one moment the reader has a
// different question, which is what happens to the address they are about to
// type. Every row left answers that question.
const promises = [
  {
    title: "One a week",
    icon: Mail01Icon,
    note: "Monday morning. Nothing else is ever sent from this list.",
  },
  {
    title: "No profiles in it",
    icon: Megaphone01Icon,
    note: "We do not put a tutor, a rate or an offer inside the email.",
  },
  {
    // Back to the full line. It was cut to *Never shared* because in uppercase
    // at 12px it wrapped to two and dropped one column's glyph out of a row of
    // five — and a row of five is only a row because they line up. In sentence
    // case at 14px it fits, and the glyph has moved to the head of the column
    // anyway, so nothing downstream depends on the title's depth any more.
    title: "The address stays here",
    icon: LockPasswordIcon,
    // `shared` came back when the title stopped being *Never shared* and
    // stopped colliding with it. Six characters shorter than *passed on …
    // against*, which is the difference between three lines and the two every
    // other column runs — the strip is meant to be even.
    note: "Not sold, not shared, not matched to anything you booked.",
  },
  {
    title: "One click out",
    icon: Logout03Icon,
    note: "Unsubscribe sits in the header of every one, not the footer.",
  },
];

export function WhatArrives() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const address = email.trim();

    // The same two rules the application form refuses on, and the same order:
    // nothing typed is a different failure from something typed that is not an
    // address, and one message covering both tells the second person nothing.
    if (!address) {
      setError("An address, or there is nowhere to send it.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(address)) {
      setError("That address is missing an @ or a domain.");
      return;
    }

    setError(null);
    setSent(address);
  };

  return (
    <section className={container}>
      {/* `items-end`: the field sits on the foot of the heading rather than on
          its top line. Against a three-line headline the top reading left the
          pill floating beside the first line with two lines of nothing under
          it; on the baseline the two halves close together and the block reads
          as one row. */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div className="min-w-0">
          <Eyebrow index={4}>The list</Eyebrow>
          <h2 className="mt-5 max-w-[18ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            One email on Monday. The week&rsquo;s guide, and nothing else in it.
          </h2>
        </div>

        <div className="min-w-0">
          {sent ? (
            // `role="status"`, because the control that had focus is the one
            // being replaced: somebody who pressed the button and got a panel
            // swapped in behind them is told nothing otherwise.
            <div role="status">
              <p className="flex items-start gap-3 text-base text-pretty">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary-ink">
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={14}
                    strokeWidth={2.5}
                    aria-hidden
                  />
                </span>
                <span>
                  Confirmed. The next one goes out Monday morning to{" "}
                  <span className="font-medium">{sent}</span>.
                </span>
              </p>
              {/* A demo has to be re-runnable, or the first person to press
                  the button has seen the field once and cannot get back. */}
              <button
                type="button"
                onClick={() => {
                  setSent(null);
                  setEmail("");
                }}
                className="mt-4 ml-9 rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Use a different address
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              {/* One pill holding the field and the stamp, as the reference
                  draws it: the ring is drawn on the wrapper by
                  `focus-within`, so the input itself carries no border of its
                  own and the two halves cannot fall out of alignment. */}
              <div className="flex items-center gap-2 rounded-control border border-input bg-background p-1.5 pl-5 transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20">
                <label htmlFor="newsletter-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Cleared as it is typed rather than only on the next
                    // press: an error left under a field somebody has already
                    // fixed is the form arguing with what it can see.
                    if (error) setError(null);
                  }}
                  aria-invalid={Boolean(error) || undefined}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
                />
                <button
                  type="submit"
                  aria-label="Sign up for the weekly guide"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground press outline-none hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <ArrowUpRightIcon aria-hidden className="size-4" />
                </button>
              </div>

              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-3 text-sm font-medium text-destructive"
                >
                  {error}
                </p>
              )}

              {/* The reference sets this in caps and it is a sentence here,
                  at the size the rest of the site writes a hint under a field.
                  It also points at the page that answers it rather than at a
                  policy nobody opens. */}
              <p className="mt-3 text-sm text-muted-foreground">
                We never sell a list.{" "}
                <Link
                  href="/trust-and-safety"
                  className="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  How we handle data
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>

      {/* The reference's strip: a full-width hairline, four columns divided by
          vertical rules, and **a second hairline closing it underneath** —
          which was the part left out, and the omission showed. `divide-x`
          draws its rules the full height of the row including the padding under
          the last line, so with nothing at the foot to meet, four verticals ran
          on into white for 32px and read as unfinished rather than as
          breathing room. Bounded top and bottom the same padding is what makes
          it a block. `border-y` rather than `border-t`. Below `lg` the rules turn horizontal — five
          columns at 390px is four columns of one word, and a vertical rule
          between things that are stacked is a rule pointing the wrong way.

          **Rebuilt out of caps rather than un-capitalised.** The reference sets
          the title and the note in uppercase, and caps at 12px is not a
          treatment on this strip — it *is* the structure: it makes a title look
          like a title at the same size as its note, and it makes a row of small
          grey columns read as a ruled index. Take it off and leave
          everything else and the column becomes two indistinguishable
          paragraphs.

          So three things move. The type goes up to 14px, which sentence case
          can carry at this width and caps could not. Weight separates the title
          from the note instead of case — medium ink against muted. And the
          column opens on the glyph alone.

          **The bracketed index went with the caps, and it should have gone at
          the same time.** `(1)`…`(5)` is the reference's device and it is doing
          one job there: giving five columns of identically-set uppercase a way
          to be told apart and read in order. Sentence case already does both —
          the titles are five different shapes now — so the numeral was a
          counter for a list nobody was counting, and a second small grey mark
          competing with the glyph beside it. One mark at the head of the
          column, and it is the one that means something.

          The glyph goes to 24px with it. At 18 it was sized to sit beside a
          12px numeral without swamping it; alone above a 14px title it is the
          column's only ornament and can carry the weight. And the gap under it
          opens to 32px — the reference's own void, which the first rebuild had
          cut to 20 because there were two marks up there sharing the space. */}
      <ol className="mt-16 grid grid-cols-1 divide-y divide-border border-y border-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {promises.map((p) => (
          <li
            key={p.title}
            className="flex flex-col py-6 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0"
          >
            <HugeiconsIcon
              icon={p.icon}
              size={24}
              strokeWidth={1.5}
              aria-hidden
              className="text-primary-ink"
            />

            <p className="mt-8 text-sm font-medium">{p.title}</p>
            <p className="mt-2 text-sm text-pretty text-muted-foreground">
              {p.note}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
