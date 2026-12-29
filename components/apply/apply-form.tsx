"use client";

import { useState } from "react";
import Link from "next/link";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { container } from "@/components/site/container";
import { Money, useCurrency } from "@/components/site/currency";
import { Eyebrow } from "@/components/site/eyebrow";
import {
  Field,
  OptionTile,
  TextField,
  TileGroup,
} from "@/components/site/fields";
import { FilterSelect } from "@/components/search/filter-controls";
import { checks, rateBands, subjects, type Mode } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  bandByLevel,
  defaultApplication,
  modeOptions,
  reference,
  validate,
  yearsOptions,
  type Application,
  type Errors,
  type YearsId,
} from "./apply-state";

// The three waits, in order, and every figure in them read off `checks` rather
// than written here — this page is the fourth to print those turnarounds and
// the first to promise them to the person waiting.
const afterwards = [
  {
    title: "A reply the same working day",
    line: `The ID check is ${checks[0].takes.toLowerCase()}, and it is the one you do from your phone while you read this.`,
  },
  {
    title: "The records run while you sit the test",
    line: `The degree and the criminal search go out together; ${checks[1].takes.toLowerCase()} is the longer of the two, and neither needs anything else from you.`,
  },
  {
    title: "Three lessons, paid, then the profile is live",
    line: `${checks[4].takes} of real students at your own rate, watched and signed off before anybody outside sees the page.`,
  },
];

export function ApplyForm() {
  const { currency } = useCurrency();
  const [form, setForm] = useState<Application>(defaultApplication);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  const band = bandByLevel(form.band);
  const set = <K extends keyof Application>(key: K, value: Application[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    // Cleared as the field is answered rather than only on the next press: an
    // error that stays under a field somebody has just fixed is the form
    // arguing with what it can see.
    setErrors((e) => (key in e ? { ...e, [key]: undefined } : e));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(form, currency.rate);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      return;
    }
    setSent(reference(form.email));
  };

  return (
    // `scroll-mt` because the head's own button points here and the header is
    // fixed over the top of the document — without it the anchor lands with the
    // heading of this section under the bar.
    <section id="apply" className={cn(container, "scroll-mt-28")}>
      <div className="flex flex-col items-center text-center">
        <Eyebrow index={7}>Apply</Eyebrow>
        <h2 className="mt-6 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          Eight questions, and then it is our turn
        </h2>
      </div>

      {/* One slab, as the reference draws it. A hairline rather than a cast:
          a card resting on the page is outlined here, and a shadow would be the
          page saying this block has left the surface when it has not. */}
      <div className="mt-12 rounded-lg border border-border bg-card p-6 sm:p-10">
        {sent ? (
          <Received
            code={sent}
            email={form.email}
            onAgain={() => {
              setSent(null);
              setForm(defaultApplication);
              setErrors({});
            }}
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_1px_17rem] lg:gap-12">
            <form onSubmit={submit} noValidate className="min-w-0">
              <div className="grid gap-5 sm:grid-cols-2">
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
                <TextField
                  label="Phone"
                  type="tel"
                  hint="Optional. Only used if an email bounces."
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  autoComplete="tel"
                />
                <Field label="Years teaching or tutoring" error={errors.years}>
                  {(a) => (
                    <FilterSelect
                      {...a}
                      invalid={a["aria-invalid"]}
                      describedBy={a["aria-describedby"]}
                      label="Years teaching or tutoring"
                      trigger={
                        yearsOptions.find((y) => y.value === form.years)?.label
                      }
                      options={yearsOptions}
                      value={form.years}
                      onValueChange={(v) => set("years", v as YearsId)}
                      className="w-full"
                    />
                  )}
                </Field>

                <Field label="Subject you want to teach">
                  {(a) => (
                    <FilterSelect
                      {...a}
                      invalid={a["aria-invalid"]}
                      describedBy={a["aria-describedby"]}
                      label="Subject"
                      trigger={
                        subjects.find((s) => s.slug === form.subject)?.name
                      }
                      options={subjects.map((s) => ({
                        value: s.slug,
                        label: s.name,
                        hint: s.faculty,
                      }))}
                      value={form.subject}
                      onValueChange={(v) => set("subject", v as string)}
                      className="w-full"
                      width="min-w-[max(var(--anchor-width),18rem)]"
                    />
                  )}
                </Field>
                <Field label="The level you mostly teach">
                  {(a) => (
                    <FilterSelect
                      {...a}
                      invalid={a["aria-invalid"]}
                      describedBy={a["aria-describedby"]}
                      label="Level"
                      trigger={form.band}
                      options={rateBands.map((b) => ({
                        value: b.level,
                        label: b.level,
                      }))}
                      value={form.band}
                      onValueChange={(v) => set("band", v as string)}
                      className="w-full"
                    />
                  )}
                </Field>

                {/* The one field on the site money is typed into rather than
                    printed, so it wears the footer control's symbol and the
                    number in it is read in that currency — see `validate`. */}
                <TextField
                  label="Your rate"
                  inputMode="numeric"
                  prefix={currency.symbol}
                  value={form.rate}
                  error={errors.rate}
                  hint="Per fifty-minute lesson. Yours to change whenever."
                  onChange={(e) => set("rate", e.target.value)}
                />
                {/* The band the rate beside it is judged against, live. A rule
                    a form only states once it has refused you is a rule you had
                    no way of following. */}
                <div className="flex flex-col justify-center rounded-sm bg-accent px-4 py-3 sm:mt-7">
                  <p className="text-xs text-muted-foreground">
                    {band.level} tutors set between
                  </p>
                  <p className="mt-1 text-sm tabular-nums">
                    <Money amount={band.low} /> and <Money amount={band.high} />
                    <span className="text-muted-foreground">
                      {" "}
                      · median <Money amount={band.median} />
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <TileGroup legend="Where you can teach" error={errors.mode}>
                  {modeOptions.map((m) => (
                    <OptionTile
                      key={m.value}
                      checked={form.mode === m.value}
                      onCheck={() => set("mode", m.value as Mode)}
                      title={m.label}
                      line={m.line}
                    />
                  ))}
                </TileGroup>
              </div>

              <div className="mt-8">
                <Field
                  label="What you are best at teaching"
                  error={errors.about}
                  hint="A senior tutor reads this one before anything else."
                >
                  {(a) => (
                    <Textarea
                      {...a}
                      rows={4}
                      value={form.about}
                      onChange={(e) => set("about", e.target.value)}
                    />
                  )}
                </Field>
              </div>

              <div className="mt-8">
                <label className="flex cursor-pointer items-start gap-3 text-sm select-none">
                  <Checkbox
                    checked={form.rightToWork}
                    onCheckedChange={(v) => set("rightToWork", Boolean(v))}
                    aria-invalid={Boolean(errors.rightToWork) || undefined}
                    className="mt-0.5"
                  />
                  <span>
                    I can work in the United States and will complete a W-9.
                  </span>
                </label>
                {errors.rightToWork && (
                  <p
                    role="alert"
                    className="mt-2 text-xs font-medium text-destructive"
                  >
                    {errors.rightToWork}
                  </p>
                )}
              </div>

              {/* 44 rather than 40: this is the one thing the page has been
                  asking for since the head, and the style keeps that height for
                  exactly one control per page. */}
              <Button type="submit" className="mt-10 h-11 w-full sm:w-auto">
                Send the application
              </Button>
            </form>

            <div aria-hidden className="hidden bg-border lg:block" />

            <aside className="min-w-0">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                After you press send
              </p>
              <ol className="mt-6 space-y-6">
                {afterwards.map((a, i) => (
                  <li key={a.title}>
                    <p className="text-sm font-medium">
                      <span className="text-muted-foreground tabular-nums">
                        {i + 1}.{" "}
                      </span>
                      {a.title}
                    </p>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {a.line}
                    </p>
                  </li>
                ))}
              </ol>
              <Link
                href="/trust-and-safety"
                className="press mt-8 inline-flex text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
              >
                What each check actually reads
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

function Received({
  code,
  email,
  onAgain,
}: {
  code: string;
  email: string;
  onAgain: () => void;
}) {
  return (
    <div className="mx-auto max-w-[46rem] py-8 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary/10 text-primary-ink">
        <HugeiconsIcon
          icon={Tick02Icon}
          size={22}
          strokeWidth={2}
          aria-hidden
        />
      </span>
      {/* Live, because the panel it replaces is the thing that had focus: a
          visitor who pressed a button and got a screen swapped in behind them
          is told nothing otherwise. */}
      <div role="status">
        <h3 className="mt-6 text-2xl tracking-tight">Application received</h3>
        <p className="mt-3 text-base text-balance text-muted-foreground">
          A copy is on its way to{" "}
          <span className="font-medium text-foreground">{email}</span>, with the
          link to book your subject test. Quote{" "}
          <span className="font-medium text-foreground tabular-nums">
            {code}
          </span>{" "}
          if you write to us before it arrives.
        </p>
      </div>

      <ol className="mx-auto mt-10 max-w-[34rem] divide-y divide-border text-left">
        {afterwards.map((a) => (
          <li key={a.title} className="py-4 first:pt-0 last:pb-0">
            <p className="text-sm font-medium">{a.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{a.line}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <Link
          href="/trust-and-safety"
          className="text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          What each check actually reads
        </Link>
        {/* A demo has to be re-runnable, or the first person to press the
            button has seen the form once and cannot get back to it. */}
        <button
          type="button"
          onClick={onAgain}
          className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Fill it in again
        </button>
      </div>
    </div>
  );
}
