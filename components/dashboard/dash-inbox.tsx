"use client";

import { useState } from "react";
import Link from "next/link";
import { Sent02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face } from "@/components/site/face";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  inbox,
  say,
  sentWords,
  threadTutor,
  unread,
  type Message,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// Four threads, and nobody in them is a stranger: three tutors this family has
// a lesson booked with, and one they shortlisted and wrote to. An inbox full of
// strangers is an inbox invented so that the page could have one — the rule the
// roster is cast under, one surface out.
//
// The fourth is deliberately the odd one. Three threads are all the same kind
// of conversation — somebody you already pay, about a lesson — and a section
// about *the half of a lesson that happens between lessons* that only ever
// shows that half is missing the half before it. The enquiry is the step
// between {03} and a booking, and it is the only thread here with nothing
// booked at either end of it.
//
// The reply is real: it appends, it clears the box, it lands at the foot of the
// thread with the timestamp every other message is drawn with, and the thread's
// unread mark goes the moment it is opened. Nothing is sent anywhere, and
// nothing pretends to be.

export function DashInbox() {
  const [open, setOpen] = useState(0);
  // Which threads the visitor has looked at. Read is a state a person creates,
  // so it is held here; *unread* itself is derived from who spoke last, which
  // is a fact the messages already carry.
  const [seen, setSeen] = useState<string[]>([]);
  const [sent, setSent] = useState<Record<string, Message[]>>({});
  const [draft, setDraft] = useState("");

  const thread = inbox[open];
  const tutor = threadTutor(thread);
  const messages = [...thread.messages, ...(sent[thread.tutor] ?? [])];

  const waiting = inbox.filter(
    (t) => unread(t) && !seen.includes(t.tutor) && !sent[t.tutor],
  ).length;

  const send = () => {
    const body = draft.trim();
    if (!body) return;
    setSent({
      ...sent,
      [thread.tutor]: [
        ...(sent[thread.tutor] ?? []),
        { from: "you", body, minutesAgo: 0 },
      ],
    });
    setDraft("");
  };

  return (
    <section className={container}>
      <div className="max-w-[52ch]">
        <Eyebrow index={4}>Messages</Eyebrow>
        <h2 className="mt-6 text-3xl tracking-tighter text-balance sm:text-4xl">
          The half of a lesson that happens between lessons
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          {waiting === 0
            ? "Nothing is waiting on you. Every tutor here answers inside the hours their own profile quotes."
            : `${say(waiting, true)} ${waiting === 1 ? "tutor is" : "tutors are"} waiting on you. Nobody can write to you here who you have not booked or written to first.`}
        </p>
      </div>

      <div className="mt-10 grid overflow-hidden rounded-lg border border-border bg-card lg:grid-cols-[19rem_minmax(0,1fr)]">
        {/* The list. A rule down its right on wide screens and along its foot
            on narrow ones, because a border-r on a stacked grid is a line down
            the middle of nothing. */}
        <ul className="border-b border-border lg:border-r lg:border-b-0">
          {inbox.map((t, i) => {
            const who = threadTutor(t);
            const last = [...t.messages, ...(sent[t.tutor] ?? [])].at(-1);
            const mine = sent[t.tutor]?.length;
            const isUnread = unread(t) && !seen.includes(t.tutor) && !mine;

            return (
              <li key={t.tutor}>
                <button
                  type="button"
                  aria-current={i === open ? "true" : undefined}
                  onClick={() => {
                    setOpen(i);
                    setSeen([...seen, t.tutor]);
                    setDraft("");
                  }}
                  className={cn(
                    "flex w-full items-start gap-3 border-b border-border p-4 text-left transition-colors outline-none last:border-b-0 active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                    i === open ? "bg-accent" : "hover:bg-accent",
                  )}
                >
                  <Face
                    hash={who?.face ?? ""}
                    alt=""
                    size={36}
                    className="shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p
                        className={cn(
                          "truncate text-sm",
                          isUnread ? "font-medium" : "font-normal",
                        )}
                      >
                        {who?.name}
                      </p>
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                        {sentWords(last?.minutesAgo ?? 0)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {t.about}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {last?.from === "you" && "You: "}
                      {last?.body}
                    </p>
                  </div>
                  {/* A dot rather than a count. One thread holds one
                      conversation, and a badge reading 1 on every row is a
                      number nobody is counting. */}
                  {isUnread && (
                    <span
                      aria-label="Unread"
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-3 border-b border-border p-4 sm:px-5">
            <Face
              hash={tutor?.face ?? ""}
              alt=""
              size={36}
              className="shrink-0"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                <Link
                  href={`/tutors/${thread.tutor}`}
                  className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {tutor?.name}
                </Link>
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {/* Off the roster, so the promise a thread makes is the one the
                    profile makes. */}
                {tutor && tutor.replyHours <= 2
                  ? "Usually answers within the hour"
                  : `Usually answers within ${tutor?.replyHours} hours`}
              </p>
            </div>
          </div>

          {/* justify-end, so a two-message thread sits on the composer rather
              than floating at the top of the panel with the air below it. */}
          <ol className="flex flex-1 flex-col justify-end gap-4 p-4 sm:p-5">
            {messages.map((m, i) => (
              <li
                key={i}
                className={cn(
                  "flex flex-col gap-1",
                  m.from === "you" ? "items-end" : "items-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[46ch] rounded-lg px-4 py-3 text-sm",
                    m.from === "you"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent",
                  )}
                >
                  {m.body}
                </div>
                <p className="text-xs text-muted-foreground">
                  {m.from === "you" ? "You" : tutor?.name.split(" ")[0]} ·{" "}
                  {sentWords(m.minutesAgo)}
                </p>
              </li>
            ))}
          </ol>

          {/* Not a `TextField`. That composes a label, a hint and an invalid
              state onto an `Input`, and a composer has none of the three — the
              placeholder is the label, the only failure is an empty box, and
              the control refuses by staying disabled rather than by turning
              red. Named here as the exception the field file asks for. */}
          <div className="border-t border-border p-4 sm:p-5">
            <label htmlFor="reply" className="sr-only">
              Reply to {tutor?.name}
            </label>
            <Textarea
              id="reply"
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Write to ${tutor?.name.split(" ")[0]}…`}
              className="resize-none"
            />
            {/* Stacked under `sm`. The note and the button shared a row, and
                the button does not shrink — so at 320 the note was left 140px
                of a 320 screen and set itself sixteen characters to a line,
                which is a column of words rather than a sentence. Stacked it
                takes the box's full width and the button keeps the right edge
                it had, on its own line. */}
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                Nothing here is a booking. Lessons are moved in the week above.
              </p>
              <Button
                size="sm"
                className="self-end sm:self-auto"
                disabled={!draft.trim()}
                onClick={send}
              >
                <HugeiconsIcon icon={Sent02Icon} size={14} strokeWidth={2} />
                Send
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
