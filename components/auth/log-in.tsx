"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import {
  Book02Icon,
  Calendar03Icon,
  Coins01Icon,
  FavouriteIcon,
  Mail01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { reach } from "@/components/reach";
import { ArrowCta } from "@/components/site/arrow-cta";
import { Face } from "@/components/site/face";
import { TextField } from "@/components/site/fields";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  account,
  inWords,
  lessonState,
  roomOpens,
  say,
  subjectBySlug,
  tutorBySlug,
  unreadCount,
  upcoming,
  whenLabel,
} from "@/lib/data";
import { useShortlist } from "@/lib/use-shortlist";
import { cn } from "@/lib/utils";
import { AuthCard, AuthEyebrow, AuthShell } from "./auth-shell";
import { PasswordField } from "./password-field";
import {
  defaultLogIn,
  linkMinutes,
  validateLogIn,
  type Entry,
  type LogIn as Credentials,
  type LogInErrors,
} from "./auth-state";

// What an account is for, said without saying whose. This is the half of the
// panel a visitor sees before anything has been accepted, and it names
// capabilities rather than counts on purpose — a login screen that prints
// *four lessons booked* over an empty password field has answered the question
// the password was there to ask.
//
// One line each, and the width to write them against is 282px — the column at
// `lg`, where the panel is at its narrowest, not the 298 it opens out to on a
// wide screen. At `text-xs` that is about forty-eight characters. The longest
// of the four measures 262, so there are four or five characters spare, which
// is what lets the constraint survive a buyer swapping the typeface. Two-line
// rows turned the panel into a wall of small print facing an empty form: the
// title carries the claim, the line under it says how, and whatever a second
// line wanted to add belongs on the page that actually does the thing.
//
// Four rows, one per section of the dashboard this door opens onto — the week,
// the messages, the notes, the record. The fifth section is the shortlist, and
// it is deliberately not here: the chip above this panel counts it and the lede
// on the other half promises it comes with you, so a row would be the third
// telling on one screen.
//
// The glyphs are picked on silhouette as much as on sense, because at 18px in a
// 36px circle a reader sorts them by outline before reading anything. Money
// wanted `Invoice01Icon` on meaning and could not have it: against `Book02Icon`
// directly above it, the two are the same portrait rectangle with the same two
// rules inside, separated only by a torn lower edge nobody sees at this size.
// Coins are round, which no other row is.
//
// The cancellation window came off the first row rather than being squeezed in,
// and it was the wrong number to quote anyway — moving a lesson costs nothing at
// any notice, which is what the dashboard tells somebody standing inside the
// window; the hours are what separate a free cancellation from a charged one.
// The shorter line is also the truer one.
const holds = [
  {
    icon: Calendar03Icon,
    title: "The week ahead",
    line: "Join from the card, or move a lesson free.",
  },
  {
    icon: Mail01Icon,
    title: "One thread per tutor",
    line: "Every message between you, lessons at the top.",
  },
  {
    icon: Book02Icon,
    title: "What the lessons did",
    line: "The note your tutor writes after each lesson.",
  },
  {
    icon: Coins01Icon,
    title: "The whole record",
    line: "What each one cost, saved as a spreadsheet.",
  },
];

// The lesson the panel draws once somebody is through. First in the array is
// first in the diary — the file orders them — and everything about it is read
// off the roster rather than written here.
const next = upcoming[0];
const nextTutor = tutorBySlug(next.tutor);
const nextSubject = subjectBySlug(next.subject);

export function LogIn() {
  const [form, setForm] = useState<Credentials>(defaultLogIn);
  const [errors, setErrors] = useState<LogInErrors>({});
  const [entry, setEntry] = useState<Entry>("password");
  /** Failed attempts, and the only reason to count them: after the second one
   *  the refusal stops repeating itself and offers the way round instead. */
  const [misses, setMisses] = useState(0);
  const [done, setDone] = useState<"in" | "sent" | null>(null);
  const { count } = useShortlist();

  const set = <K extends keyof Credentials>(key: K, value: Credentials[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    // Cleared as the field is answered rather than on the next press: an error
    // left under a field somebody has just fixed is the form arguing with what
    // it can see.
    setErrors((e) => (key in e ? { ...e, [key]: undefined } : e));
  };

  const askForLink = () => {
    setEntry("link");
    setErrors((e) => ({ ...e, password: undefined }));
  };

  const usePassword = () => {
    setEntry("password");
    setDone(null);
  };

  const logOut = () => {
    setForm(defaultLogIn);
    setErrors({});
    setEntry("password");
    setMisses(0);
    setDone(null);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validateLogIn(form, entry);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      if (found.password) setMisses((m) => m + 1);
      return;
    }
    setDone(entry === "password" ? "in" : "sent");
  };

  const state = lessonState(next);

  // Four headings for four states, because the h1 is the fastest thing on the
  // screen to read and a page whose heading does not move has not obviously
  // done anything.
  const head =
    done === "in"
      ? {
          heading: <>You are in, {account.first}.</>,
          lede: "Nothing moved while you were away.",
        }
      : done === "sent"
        ? {
            heading: "Check your inbox",
            // The address in the sentence rather than on a chip under it. Set
            // out as its own block it read as a second button stacked over the
            // real one — and a split-weight line is the site's own way of
            // holding one word out of a sentence anyway.
            lede: (
              <>
                A link is on its way to{" "}
                <span className="font-medium text-foreground">
                  {form.email.trim()}
                </span>
                . It lasts {say(linkMinutes)} minutes and works once.
              </>
            ),
          }
        : entry === "link"
          ? {
              heading: "No password, then",
              // Says why somebody would want this. What it costs — how long the
              // link lives, how many times it opens — is under the field, said
              // once, where a person deciding whether to press the button is
              // actually looking.
              lede: "The other door into the same account, and it opens on nothing you have to remember.",
            }
          : {
              heading: "Back to your lessons",
              lede: "Join, move or rebook from one page. Whatever you saved on this device comes with you.",
            };

  return (
    <AuthShell
      heading={head.heading}
      lede={head.lede}
      foot={
        done === "in" ? null : (
          <p className="text-sm text-muted-foreground">
            New here?{" "}
            <Link
              href="/sign-up"
              className={cn(
                reach,
                "font-medium text-foreground underline-offset-4 hover:underline",
              )}
            >
              Create an account
            </Link>
          </p>
        )
      }
      caption={
        done === "in"
          ? roomOpens
          : // Two lists either side of a pivot: what a profile shows anybody,
            // then what the door keeps. The second list names the panel's four
            // rows in the panel's own order, in different words — *receipts*
            // rather than the row's *record*, because a caption that repeats
            // the thing sitting 100px above it is the screen reading itself
            // aloud.
            //
            // The pivot moved to carry the weight the list used to. It was
            // "the other half — … and the notes that are yours", and a fourth
            // item pushed *that are yours* onto a line of its own: 91px under
            // a 387px block, a quarter of the measure, the orphan the floor
            // rule exists to catch. Saying *the half that is yours* up front
            // makes the list a plain list.
            //
            // The space before the dash is `\u00A0` rather than a space, and
            // not for the last-line rule: a break there left the em dash
            // opening the final line, which is the one place a dash may not
            // stand. Tying it to the word before moves the break a word
            // earlier, and the block closes fuller for it — 387, 351, 385
            // against 387, 390, 346. It is written as the escape because this
            // is a string rather than JSX, so the `&nbsp;` the subject cards
            // use would print its own five characters here.
            "A profile is open to anyone: the credentials, what each check proved, every review. Behind this door is the half that is yours\u00A0— the lessons, the threads, the notes and the receipts."
      }
      aside={
        done === "in" ? (
          <AuthCard
            chip={
              <>
                <HugeiconsIcon
                  icon={Tick02Icon}
                  size={14}
                  strokeWidth={2}
                  className="text-primary-ink"
                />
                Logged in as {account.first}
              </>
            }
          >
            <AuthEyebrow>Your next lesson</AuthEyebrow>

            <div className="mt-8 flex items-center gap-4">
              {nextTutor && (
                <Face
                  hash={nextTutor.face}
                  alt={nextTutor.name}
                  size={44}
                  className="shrink-0"
                />
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium">{nextTutor?.name}</p>
                {/* One size down, like every other supporting line in this
                    panel: on the inverted half there is one ink level, so the
                    step has to be a size. */}
                <p className="mt-1 text-xs text-muted-foreground">
                  {nextSubject?.name} · {whenLabel(next.date, next.time)}
                </p>
              </div>
            </div>

            {/* The state that makes the panel worth drawing at all. The demo's
                clock sits twelve minutes before this lesson, so the room is
                open on first paint — and it is read off the same helper the
                dashboard's own row reads, not written here. */}
            <p className="mt-8 flex items-center gap-2.5 rounded-sm bg-accent px-4 py-3.5 text-sm">
              <span
                aria-hidden
                className={cn(
                  "size-2 shrink-0 rounded-full",
                  state.joinable ? "bg-primary" : "bg-muted-foreground",
                )}
              />
              {state.joinable
                ? "The room is open."
                : `Starts ${inWords(state.until)}.`}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-8">
              <div>
                <dt className="text-xs text-muted-foreground">Lessons booked</dt>
                <dd className="mt-1.5 text-2xl tracking-tight tabular-nums">
                  {upcoming.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Unread</dt>
                <dd className="mt-1.5 text-2xl tracking-tight tabular-nums">
                  {unreadCount}
                </dd>
              </div>
            </dl>
          </AuthCard>
        ) : (
          <AuthCard
            // The shortlist is genuinely the visitor's before there is an
            // account: it lives in this browser, and it is the one true thing
            // this panel can say about *them* rather than about the product.
            // Absent at zero, like the counter in the header.
            chip={
              count > 0 ? (
                <>
                  <HugeiconsIcon
                    icon={FavouriteIcon}
                    size={14}
                    strokeWidth={1.5}
                    className="text-primary-ink"
                  />
                  {count} saved on this device
                </>
              ) : undefined
            }
          >
            <AuthEyebrow>What is behind it</AuthEyebrow>
            <ul className="mt-8 flex flex-col gap-7">
              {holds.map((row) => (
                <li key={row.title} className="flex gap-4">
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-muted-foreground"
                  >
                    <HugeiconsIcon icon={row.icon} size={18} strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{row.title}</p>
                    {/* A step down in size rather than in ink. On the
                        inverted half there is no second ink level to step to —
                        the panel ships one, and `text-background/70` is the
                        thing the house rule names outright — so the pair
                        separates by size and by weight instead. */}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {row.line}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </AuthCard>
        )
      }
    >
      {done === "in" ? (
        <div className="flex flex-col items-center gap-5">
          <ArrowCta href="/dashboard" label="Go to your lessons" />
          <button
            type="button"
            onClick={logOut}
            className={cn(
              reach,
              "text-sm text-muted-foreground underline-offset-4 press hover:text-foreground hover:underline",
            )}
          >
            Not you? Log out
          </button>
        </div>
      ) : done === "sent" ? (
        <div className="flex flex-col items-center">
          <Button variant="outline" size="lg" onClick={usePassword}>
            Use a password instead
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <TextField
            label="Email"
            type="email"
            value={form.email}
            error={errors.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
          />

          {entry === "password" ? (
            <>
              <PasswordField
                label="Password"
                value={form.password}
                onChange={(v) => set("password", v)}
                autoComplete="current-password"
                error={
                  errors.password ? (
                    <>
                      {errors.password}
                      {/* Twice wrong is where a person stops trying to
                          remember, so that is where the sentence stops
                          repeating itself and hands over the other door. */}
                      {misses >= 2 && (
                        <>
                          {" "}
                          <button
                            type="button"
                            onClick={askForLink}
                            className="underline underline-offset-4 hover:no-underline"
                          >
                            Email me a link instead
                          </button>
                          .
                        </>
                      )}
                    </>
                  ) : undefined
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-3 text-sm select-none">
                  <Checkbox
                    checked={form.remember}
                    onCheckedChange={(v) => set("remember", Boolean(v))}
                  />
                  <span>Keep me logged in</span>
                </label>
                {/* The forgotten-password link and the passwordless option are
                    the same control, because they are the same request: open
                    this account without the thing I cannot produce. A separate
                    /forgot route would be a third screen doing what this one
                    already does — and, in a template with no backend, a screen
                    with nothing on the far side of it. */}
                <button
                  type="button"
                  onClick={askForLink}
                  className={cn(
                    reach,
                    "text-sm text-muted-foreground underline-offset-4 press hover:text-foreground hover:underline",
                  )}
                >
                  Forgot it?
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              We email a link to that address. It lasts {say(linkMinutes)}{" "}
              minutes, opens the account once, and leaves the password you
              already have exactly where it was.
            </p>
          )}

          {/* The reference sets a round back button beside its wide primary,
              and here that row only exists when it has somewhere to go back
              to. In the password state there is one button and it is the one
              thing this screen is for. */}
          <div className="mt-3 flex items-center gap-3">
            {entry === "link" && (
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                onClick={usePassword}
                aria-label="Back to the password"
              >
                <ArrowLeftIcon className="size-4" />
              </Button>
            )}
            {/* 44 rather than 40: the style keeps that height for one control
                per page, and on this page there is only ever one. */}
            <Button type="submit" size="lg" className="flex-1">
              {entry === "password" ? "Log in" : "Email me a link"}
            </Button>
          </div>
        </form>
      )}
    </AuthShell>
  );
}
