"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar03Icon,
  FavouriteIcon,
  Tick02Icon,
  Timer01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { reach } from "@/components/reach";
import { FilterSelect } from "@/components/search/filter-controls";
import { ArrowCta } from "@/components/site/arrow-cta";
import { Money } from "@/components/site/currency";
import {
  Field,
  OptionTile,
  TextField,
  TileGroup,
} from "@/components/site/fields";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { checkGlyphs } from "@/components/tutor/check-glyphs";
import { acceptanceRate, checks, steps, subjectBySlug } from "@/lib/data";
import { cn } from "@/lib/utils";
import { AuthCard, AuthEyebrow, AuthShell } from "./auth-shell";
import { PasswordField } from "./password-field";
import {
  branches,
  defaultJoin,
  subjectOptions,
  validateJoin,
  type Branch,
  type Join as Registration,
  type JoinErrors,
} from "./auth-state";

// One glyph per step, in the order `steps` is written. The array itself is text
// only and says why: the mark beside a step is presentation, and three sections
// drawing the same three steps want three different sets. These are this
// panel's — the heart the whole site already uses for a saved tutor, the timer
// for the half hour, the calendar for the slot that gets kept.
//
// The five checks opposite do *not* get a set of their own: `checkGlyphs` is
// shared, because a check has to wear the same mark on a tutor's profile, on
// the safety page and here, or a reader meets a different sign for the same
// search two clicks later.
const stepGlyphs = [FavouriteIcon, Timer01Icon, Calendar03Icon];

export function Join({ start = "learn" }: { start?: Branch }) {
  const [form, setForm] = useState<Registration>({
    ...defaultJoin,
    branch: start,
  });
  const [errors, setErrors] = useState<JoinErrors>({});
  const [made, setMade] = useState(false);

  const set = <K extends keyof Registration>(
    key: K,
    value: Registration[K],
  ) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => (key in e ? { ...e, [key]: undefined } : e));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validateJoin(form);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      return;
    }
    setMade(true);
  };

  const teaching = form.branch === "teach";
  const subject = subjectBySlug(form.subject);
  // The name as typed, trimmed, and only its first word — a heading reading
  // *You are in, Tess Moreau.* is a form reading its own field back rather than
  // greeting anybody. Surgery on a value somebody typed a moment ago is a
  // different thing from surgery on stored data: there is no second field here
  // that could have held it.
  const first = form.name.trim().split(/\s+/)[0];

  const head = made
    ? {
        heading: <>You are in, {first}.</>,
        lede: teaching
          ? "The account exists. What decides whether you teach here is the next page."
          : "That is the account. The half hour that comes next is free, and nothing is on file to charge.",
      }
    : {
        heading: (
          <>
            Two ways in.{" "}
            <span className="text-muted-foreground">Only one ends here.</span>
          </>
        ),
        // Two sentences shorter than it was, and most of what came off was
        // said twice: the free half hour and the missing card are the caption
        // under the panel, and the five checks are the panel itself. What is
        // left is the one thing the heading promises and nothing else on the
        // screen says — which of the two ways in keeps going.
        lede: "A learner is finished at the button. Teaching carries on into an application.",
      };

  return (
    <AuthShell
      heading={head.heading}
      lede={head.lede}
      foot={
        made ? null : (
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className={cn(
                reach,
                "font-medium text-foreground underline-offset-4 hover:underline",
              )}
            >
              Log in
            </Link>
          </p>
        )
      }
      caption={
        teaching
          ? "Making the account is not the application. That is the next page, and the name and address above go into it with you."
          : "Nothing is charged to find out. The half hour is free with every tutor on the list, and no card is asked for until you book a lesson that costs something."
      }
      aside={
        teaching ? (
          <AuthCard
            // One line rather than two nodes side by side. As a pair of flex
            // children the gap that separates a glyph from its label was
            // separating two halves of a sentence, so the subject read as
            // detached from the figure it belongs to. It is a split-weight
            // line instead — the style's own way of holding one word out of a
            // phrase — and the middot is the separator the rest of the site
            // already joins two facts with.
            chip={
              subject && (
                <span>
                  <span className="font-medium">{subject.name}</span>
                  <span className="text-muted-foreground">
                    {" · "}from <Money amount={subject.fromRate} /> an hour
                  </span>
                </span>
              )
            }
          >
            <AuthEyebrow>Then five checks</AuthEyebrow>
            {/* Read off `checks` rather than listed here: the badge popover,
                the safety page and the recruitment page all draw this array,
                and a fourth copy of five names is the fourth chance for one of
                them to say something the others do not. */}
            {/* The same row the other branch draws: a glyph in a circle, a
                title, and one line under it. It was a ruled table — name at the
                left, turnaround held out at the right — and two panels behind
                one switch that answer the same question in two different
                shapes are two panels, not one product. The rules go with the
                table, which also settles what was making them look coarse.

                `sendUs` rather than `takes` for the line, and that is the whole
                reason the field exists: `proves`, `detail` and `who` all answer
                *what did this establish about them*, written for the parent
                reading a badge. This panel is read by the person being checked,
                and the only question they have is what they will be asked for.
                Two of the five carry their own duration inside it anyway —
                *ninety minutes, timed*, *three lessons, recorded and paid* —
                and the page that owes an applicant the full turnaround is the
                one the button goes to. */}
            <ol className="mt-8 flex flex-col gap-7">
              {checks.map((check, i) => (
                <li key={check.id} className="flex gap-4">
                  {/* One glyph per check, shared with the profile and the
                      safety page. It replaces the ordinal the row used to
                      carry: a number and a mark in a 352px row are two signs
                      for one thing, and five rows read down a column are in
                      order without being counted. */}
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-muted-foreground"
                  >
                    <HugeiconsIcon
                      icon={checkGlyphs[i]}
                      size={18}
                      strokeWidth={1.5}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{check.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {check.sendUs}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            {/* Word for word what the home page's verified tiles and the
                profile's check panel already say. Three surfaces, one sentence:
                a fourth phrasing of one figure is how a rate written in copy
                starts disagreeing with the array it came from.

                No glyph beside this one, and not for taste — a flex row hands
                the sentence less width than the box it sits in, which was
                exactly enough to push its last two words onto a line of their
                own. */}
            <p className="mt-8 rounded-sm bg-accent px-4 py-3.5 text-sm">
              About {acceptanceRate} applicants in a hundred clear all five.
            </p>
          </AuthCard>
        ) : (
          <AuthCard
            chip={
              subject && (
                <span>
                  <span className="font-medium">{subject.name}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {" · "}
                    {subject.tutors.toLocaleString("en-US")} tutors
                  </span>
                </span>
              )
            }
          >
            <AuthEyebrow>Then three things</AuthEyebrow>
            {/* The same three steps the home page draws, from the same array.
                A sign-up that describes the product in its own words is a
                fourth version of a promise written in one place. */}
            <ol className="mt-8 flex flex-col gap-7">
              {steps.map((step, i) => (
                <li key={step.id} className="flex gap-4">
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-muted-foreground"
                  >
                    <HugeiconsIcon
                      icon={stepGlyphs[i]}
                      size={18}
                      strokeWidth={1.5}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{step.title}</p>
                    {/* `short` rather than `card`, and the array carries both
                        on purpose: `card` is written for the home page's 262px
                        tab, where two full lines is right, and it wraps to two
                        here where the checks opposite fit on one. Same step
                        down in size as the login panel's rows, for the same
                        reason — the inverted half has one ink level. */}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {step.short}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </AuthCard>
        )
      }
    >
      {made ? (
        <div className="flex flex-col items-center gap-5">
          {teaching ? (
            <ArrowCta href="/become-a-tutor#apply" label="Start the application" />
          ) : (
            <ArrowCta
              // The subject the form asked for, carried into the listing as a
              // filter rather than dropped at the door. Every subject in the
              // index has tutors on this roster, so the link cannot land on the
              // empty state.
              href={`/tutors?subject=${form.subject}`}
              label={`Browse ${subject?.name} tutors`}
            />
          )}
          <button
            type="button"
            onClick={() => {
              setMade(false);
              setForm({ ...defaultJoin, branch: form.branch });
              setErrors({});
            }}
            className={cn(
              reach,
              "text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline",
            )}
          >
            Start again
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-6">
          {/* The reference's two full-width pills, and they are the first
              question rather than the whole screen. The site's own tile — the
              control the checkout asks its five either/or questions with — so
              a choice looks the same here as it does there. */}
          <TileGroup legend="What brings you here">
            {branches.map((option) => (
              <OptionTile
                key={option.value}
                checked={form.branch === option.value}
                onCheck={() => set("branch", option.value)}
                title={option.title}
                line={option.line}
              />
            ))}
          </TileGroup>

          <div className="flex flex-col gap-5">
            <TextField
              label="Your name"
              value={form.name}
              error={errors.name}
              onChange={(e) => set("name", e.target.value)}
              autoComplete="name"
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={(e) => set("email", e.target.value)}
              autoComplete="email"
            />
            <PasswordField
              label="Password"
              value={form.password}
              onChange={(v) => set("password", v)}
              autoComplete="new-password"
              error={errors.password}
              meter
            />

            {/* One field, two questions, and the branch decides which. The
                answer is the only thing on this form the panel opposite can do
                anything with — a sign-up that asks and shows nothing back has
                asked for the sake of asking. */}
            <Field
              label={teaching ? "What would you teach?" : "What do you need?"}
            >
              {(a) => (
                <FilterSelect
                  {...a}
                  invalid={a["aria-invalid"]}
                  describedBy={a["aria-describedby"]}
                  label={teaching ? "Subject you teach" : "Subject you need"}
                  trigger={subject?.name}
                  options={subjectOptions}
                  value={form.subject}
                  onValueChange={(v) => set("subject", v as string)}
                  className="w-full justify-between"
                />
              )}
            </Field>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm select-none">
              <Checkbox
                checked={form.agreed}
                onCheckedChange={(v) => set("agreed", Boolean(v))}
                aria-invalid={Boolean(errors.agreed) || undefined}
                className="mt-0.5"
              />
              {/* One line at this measure, and one claim. It carried an age
                  declaration too, which wrapped to a single word on a second
                  line and — worse — made one box stand for two different
                  agreements. */}
              <span>I agree to the terms and the privacy policy.</span>
            </label>
            {errors.agreed && (
              <p
                role="alert"
                className="mt-2 text-xs font-medium text-destructive"
              >
                {errors.agreed}
              </p>
            )}
          </div>

          {/* 44, and the label says which of the two doors it is. A button
              reading *Create account* on both branches would be the one control
              on the page that does not know which form it is at the foot of. */}
          <Button type="submit" size="lg" className="w-full">
            <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2} />
            {teaching ? "Create account and apply" : "Create account"}
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
