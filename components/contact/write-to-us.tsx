"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { FilterSelect } from "@/components/search/filter-controls";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Field, TextField } from "@/components/site/fields";
import {
  deskFor,
  initialsOf,
  supportHoursAWeek,
  supportReplyHours,
  say,
  topics,
  tutors,
  type Person,
  type Topic,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  defaultMessage,
  reference,
  tutorOptions,
  validate,
  type Errors,
  type Message,
} from "./contact-state";

const topicById = (id: string) => topics.find((t) => t.id === id) ?? topics[0];

export function WriteToUs() {
  const [form, setForm] = useState<Message>(defaultMessage);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  const topic = topicById(form.topic);
  const desk = deskFor(topic);
  const firstName = desk.name.split(" ")[0];

  const set = <K extends keyof Message>(key: K, value: Message[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    // Cleared as the field is answered rather than only on the next press: an
    // error left under a field somebody has just fixed is the form arguing with
    // what it can see.
    setErrors((e) => (key in e ? { ...e, [key]: undefined } : e));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(form);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      return;
    }
    setSent(reference(form.email));
  };

  return (
    // `scroll-mt` because the head's own button points here and the header is
    // fixed over the top of the document — without it the anchor lands with
    // this heading under the bar.
    <section id="write" className={cn(container, "scroll-mt-28")}>
      <div className="max-w-[46rem]">
        <Eyebrow index={2}>Write to us</Eyebrow>
        <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
          Say what it is about first. The rest of the form already knows where
          it is going.
        </h2>
        {/* Not *the panel opposite*, which was the first draft: opposite is
            true of two columns and false of the stack they become under lg,
            where the panel is below the send button. A sentence built around a
            layout has to read at every width that layout has. */}
        <p className="mt-5 max-w-xl text-base text-muted-foreground">
          Six desks, and the panel that answers is not a decoration — it is the
          person your message lands on, and it changes as you change the first
          answer.
        </p>
      </div>

      {/* One panel, split. `overflow-hidden` so the tinted half takes the
          panel's own corners rather than sitting square inside them, and no
          padding on the panel itself — each half pays its own, which is what
          lets the tint run to the edge. */}
      <div className="mt-12 overflow-hidden rounded-lg border border-border bg-card">
        {sent ? (
          <Sent
            code={sent}
            form={form}
            desk={desk}
            topic={topic}
            onAgain={() => {
              setSent(null);
              setForm(defaultMessage);
              setErrors({});
            }}
          />
        ) : (
          <div className="grid lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)]">
            {/* @container rather than `sm:`, because this column is 58% of the
                container above lg and the whole of it below — two widths a
                viewport query cannot tell apart. */}
            <form
              onSubmit={submit}
              noValidate
              className="@container min-w-0 p-6 sm:p-8 lg:p-10"
            >
              <Field label="What it is about" className="mb-5">
                {(a) => (
                  <FilterSelect
                    {...a}
                    invalid={a["aria-invalid"]}
                    describedBy={a["aria-describedby"]}
                    label="What it is about"
                    trigger={topic.label}
                    options={topics.map((t) => ({
                      value: t.id,
                      label: t.label,
                    }))}
                    value={form.topic}
                    onValueChange={(v) => set("topic", v as string)}
                    className="w-full"
                    width="min-w-[max(var(--anchor-width),20rem)]"
                  />
                )}
              </Field>

              <div className="grid gap-5 @md:grid-cols-2">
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
                  hint="Optional. Only if you would rather we called."
                  value={form.phone}
                  error={errors.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  autoComplete="tel"
                />
                {/* Twenty-four names behind one optional field, and it is the
                    one question a marketplace's contact form asks that a
                    generic one cannot. */}
                <Field label="Which tutor, if it is one">
                  {(a) => (
                    <FilterSelect
                      {...a}
                      invalid={a["aria-invalid"]}
                      describedBy={a["aria-describedby"]}
                      label="Which tutor"
                      trigger={
                        tutorOptions.find((o) => o.value === form.tutor)?.label
                      }
                      options={tutorOptions}
                      value={form.tutor}
                      onValueChange={(v) => set("tutor", v as string)}
                      className="w-full"
                      width="min-w-[max(var(--anchor-width),18rem)]"
                    />
                  )}
                </Field>
              </div>

              <div className="mt-5">
                <Field
                  label="Your message"
                  error={errors.body}
                  hint={`Dates, amounts and names all shorten the reply. It opens on ${firstName}'s desk — there is no first line of triage above it.`}
                >
                  {(a) => (
                    <Textarea
                      {...a}
                      rows={5}
                      value={form.body}
                      onChange={(e) => set("body", e.target.value)}
                    />
                  )}
                </Field>
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm select-none">
                <Checkbox
                  checked={form.copyMe}
                  onCheckedChange={(v) => set("copyMe", Boolean(v))}
                  className="mt-0.5"
                />
                <span>Send me a copy of this message.</span>
              </label>

              {/* 44 rather than 40: the style keeps that height for exactly one
                  control per page, and on this page it is the send. The desk's
                  name is on it because a button that says *Submit* under a
                  panel naming a person is the page forgetting its own idea one
                  inch from the end. */}
              {/* One span around the whole phrase: anything dropped inside a
                  Button becomes a flex child, and `Send to ` beside {firstName}
                  is two of them with the button's own gap between. */}
              <Button type="submit" className="mt-8 h-11 w-full @md:w-auto">
                <span>Send to {firstName}</span>
              </Button>
            </form>

            {/* The reference's preview half: its own ground, one floating card,
                and a caption pinned at the foot with a long void between them.
                A tint inside a card is measured against the card, so this is
                `accent` on `card` rather than anything read off the page. */}
            <aside className="flex min-w-0 flex-col bg-accent p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Who reads this
              </p>

              {/* Live, because the whole point of the panel is that it answers
                  a control on the other side of the page. Without it the one
                  reader who cannot see the card is the one the change was made
                  for. */}
              <div aria-live="polite" className="mt-6">
                <DeskCard desk={desk} topic={topic} />
              </div>

              <p className="mt-auto pt-10 text-sm text-muted-foreground">
                Every message here lands in an inbox a person opens.{" "}
                <Link
                  href="#hours"
                  className="rounded-sm font-medium text-primary-ink underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Open <span className="tabular-nums">{supportHoursAWeek}</span>{" "}
                  hours a week
                </Link>{" "}
                — outside them a message waits, and the safety desk is the one
                that never does.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

/** The person, the sentence and the wait. Drawn in two places — the panel
 *  before a message is sent and the receipt after it — which is exactly the
 *  count at which two drawings start to disagree about what a desk is. */
function DeskCard({ desk, topic }: { desk: Person; topic: Topic }) {
  return (
    <div className="rounded-sm bg-card p-5 shadow-soft sm:p-6">
      <div className="flex items-center gap-4">
        {/* Where a portrait would go, and it is initials on purpose. Every
            photographed person on this site is a tutor who cleared five checks;
            a staff headshot in the same rounded frame would read as roster, and
            this page is the one that most wanted to break that. */}
        <span
          aria-hidden
          className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-medium text-primary-ink"
        >
          {initialsOf(desk.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium">{desk.name}</p>
          <p className="truncate text-sm text-muted-foreground">
            {desk.role} · {desk.city}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground">{topic.reads}</p>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border pt-4">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          First reply
        </p>
        <p className="text-sm font-medium">{topic.wait}</p>
      </div>
    </div>
  );
}

function Sent({
  code,
  form,
  desk,
  topic,
  onAgain,
}: {
  code: string;
  form: Message;
  desk: Person;
  topic: Topic;
  onAgain: () => void;
}) {
  const about = tutors.find((t) => t.slug === form.tutor);

  return (
    <div className="mx-auto max-w-[44rem] px-6 py-12 text-center sm:px-8 sm:py-16">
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
        <h3 className="mt-6 text-2xl tracking-tight">
          It is with {desk.name.split(" ")[0]}
        </h3>
        {/* Two sentences, and both of them branch on what was actually filled
            in. A receipt that promises a copy to somebody who unticked the box,
            or names a tutor on a message that named none, is the page telling a
            reader something they can see is untrue. */}
        <p className="mt-3 text-base text-balance text-muted-foreground">
          {form.copyMe ? (
            <>
              A copy is on its way to{" "}
              <span className="font-medium text-foreground">{form.email}</span>,
              quoting{" "}
            </>
          ) : (
            <>No copy was sent, as you asked. The reference is </>
          )}
          <span className="font-medium text-foreground tabular-nums">
            {code}
          </span>
          {about ? (
            <>
              , and it is filed against{" "}
              <span className="font-medium text-foreground">{about.name}</span>
              &rsquo;s record.
            </>
          ) : (
            <>.</>
          )}
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-[26rem] text-left">
        <DeskCard desk={desk} topic={topic} />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <Link
          href="/dashboard"
          className="group press inline-flex items-center gap-1 text-sm font-medium text-primary-ink underline-offset-4 hover:underline"
        >
          Your lessons and their threads
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
        {/* A demo has to be re-runnable, or the first person to press the button
            has seen the form once and cannot get back to it. */}
        <button
          type="button"
          onClick={onAgain}
          className="rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Write another
        </button>
      </div>

      <p className="mt-10 text-xs text-muted-foreground">
        Median first reply across every desk is {say(supportReplyHours)} hours.
      </p>
    </div>
  );
}
