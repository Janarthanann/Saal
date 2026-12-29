"use client";

import { useState } from "react";
import {
  Mic01Icon,
  MicOff01Icon,
  Video01Icon,
  VideoOffIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Face, FaceFill } from "@/components/site/face";
import {
  learnerById,
  learnerLabel,
  subjectBySlug,
  tutorBySlug,
  whenLabel,
  type UpcomingLesson,
} from "@/lib/data";
import { cn } from "@/lib/utils";

// What the one live button on this page opens.
//
// The alternative was a button that did nothing, or a button that said *this is
// a demo* — and the site's own rule is that a control which does nothing is a
// defect wherever it is found. A lesson room is the thing the whole booking flow
// has been selling, and the half of it that can be built honestly without a
// backend is the part every video product has anyway: the check you do in the
// ten seconds before you go in.
//
// Nothing here pretends to be a video call. Before joining, the plate is the
// self view with the camera off, which is a real state and the one a person is
// actually looking at; after joining it is the tutor's own portrait held still,
// which is what the other end looks like the moment before they move. No
// invented UI is drawn on a screen inside a photograph, and no footage is
// faked — those were the two ways this section could have gone wrong.

function Toggle({
  on,
  onClick,
  label,
  icons,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
  icons: [typeof Mic01Icon, typeof Mic01Icon];
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${label}: ${on ? "on" : "off"}`}
      onClick={onClick}
      className={cn(
        // Icon-only, so the hit area is short on both axes and `reach`'s
        // inset-x-0 would not cover it — `-inset-0.5` is the pair to it.
        "relative grid size-9 place-items-center rounded-full press outline-none after:absolute after:-inset-0.5 after:content-[''] focus-visible:ring-3 focus-visible:ring-ring/50",
        on
          ? "bg-accent text-foreground hover:bg-muted"
          : // Off is the state worth marking, because it is the one that will
            // surprise somebody thirty seconds into a lesson.
            "bg-destructive/10 text-destructive hover:bg-destructive/20",
      )}
    >
      <HugeiconsIcon icon={on ? icons[0] : icons[1]} size={16} strokeWidth={1.5} />
    </button>
  );
}

export function JoinRoom({
  lesson,
  render,
  children,
}: {
  lesson: UpcomingLesson;
  /** The control the trigger *is*. Base UI composes the trigger's behaviour
   *  onto whatever element this holds, so the head can hand in a full-width
   *  pill and a row a small one without either of them wrapping a real button
   *  in a span that only a mouse can press. */
  render: React.ReactElement<Record<string, unknown>>;
  children: React.ReactNode;
}) {
  const [joined, setJoined] = useState(false);
  const [mic, setMic] = useState(true);
  const [camera, setCamera] = useState(false);

  const tutor = tutorBySlug(lesson.tutor);
  const subject = subjectBySlug(lesson.subject);
  const learner = learnerById(lesson.learner);
  if (!tutor) return null;

  const first = tutor.name.split(" ")[0];
  // The learner's own mark, since there is no photograph of somebody who does
  // not exist and a stock face standing in for *you* is the one portrait on
  // this site that would be lying about who it is.
  const initials = learner.self ? "You" : learner.name.slice(0, 2);

  return (
    <Dialog onOpenChange={(open) => !open && setJoined(false)}>
      <DialogTrigger render={render}>{children}</DialogTrigger>

      <DialogContent className="gap-0 p-0 sm:max-w-md">
        <div className="flex items-center gap-3 border-b border-border p-4 pr-12">
          <Face hash={tutor.face} alt="" size={40} className="shrink-0" />
          <div className="min-w-0">
            <DialogTitle className="truncate text-sm font-medium">
              {subject?.name ?? "Lesson"} with {tutor.name}
            </DialogTitle>
            <DialogDescription className="truncate text-xs text-muted-foreground">
              {whenLabel(lesson.date, lesson.time)} · {lesson.minutes} minutes · {learnerLabel(learner)}
            </DialogDescription>
          </div>
        </div>

        <div className="p-4">
          {/* 16:9, because that is the shape of every room a lesson has ever
              been taken in and a square plate here would read as an avatar. */}
          <div className="relative aspect-video overflow-hidden rounded-lg bg-fixed-dark">
            {joined ? (
              <>
                <FaceFill
                  hash={tutor.face}
                  alt={`${tutor.name}, in the lesson room`}
                  sizes="28rem"
                  w={640}
                />
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-md bg-fixed-dark/70 px-2 py-1 text-xs font-medium text-fixed-light backdrop-blur">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  {tutor.name}
                </span>
              </>
            ) : (
              <div className="absolute inset-0 grid place-items-center px-6 text-center">
                <div>
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-fixed-light/10 text-sm font-medium text-fixed-light">
                    {initials}
                  </span>
                  {/* An inverted plate ships one ink level, so the second line
                      steps down in size rather than in opacity. */}
                  <p className="mt-4 text-sm text-fixed-light">
                    {camera ? "Camera on" : "Camera off"}
                  </p>
                  <p className="mt-1 text-xs text-fixed-light">
                    Nothing is recorded, here or afterwards.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Toggle
              on={mic}
              onClick={() => setMic(!mic)}
              label="Microphone"
              icons={[Mic01Icon, MicOff01Icon]}
            />
            <Toggle
              on={camera}
              onClick={() => setCamera(!camera)}
              label="Camera"
              icons={[Video01Icon, VideoOffIcon]}
            />

            <Button
              size="sm"
              variant={joined ? "outline" : "default"}
              onClick={() => setJoined(!joined)}
              className="ml-auto"
            >
              {joined ? "Leave the room" : "Join now"}
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            {joined
              ? `${first} joined two minutes ago. The room stays open for ten minutes after the lesson ends.`
              : `${first} is already in. ${tutor.firstFree && lesson.first ? "The first half hour is free and no card is held." : "You will not be charged for a lesson that does not happen."}`}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
