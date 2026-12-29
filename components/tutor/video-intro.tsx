"use client";

import { type ReactNode, useEffect, useState } from "react";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/solid";
import {
  Cancel01Icon,
  VolumeHighIcon,
  VolumeOffIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FaceFill } from "@/components/site/face";
import { SceneFill } from "@/components/site/scene";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

// The tutor's intro film, as far as a template can carry one: the poster is the
// tutor's own portrait and the chrome around it is state. A buyer swaps the
// frame for a <video> and the interval below for its timeupdate event, and
// everything else here already does what it looks like it does.
//
// The alternative was a play triangle that opens nothing, which is the dead
// button this whole build is written against.
const DURATION = 96;

const chapters = [
  { at: 0, label: "How the first thirty minutes run" },
  { at: 26, label: "What to bring to lesson one" },
  { at: 61, label: "What happens between lessons" },
];

const clock = (t: number) =>
  `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export function VideoIntro({
  tutor,
  className,
  /** The frame is a 4:3 tile in one version of the profile head and a band
   *  running both page edges in another, so the delivered width and the crop
   *  cannot be fixed in here. */
  posterSizes = "(min-width: 1024px) 40rem, 92vw",
  posterClassName,
  children,
}: {
  tutor: Tutor;
  className?: string;
  posterSizes?: string;
  posterClassName?: string;
  /** Cards laid over the poster by the section mounting it. */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  // A film still is a room and a portrait is a person, so the poster is only
  // "the desk they teach from" when the roll actually holds one. Falling back
  // to the portrait, the honest alt is the portrait's.
  const posterAlt = tutor.film
    ? ""
    : `${tutor.name} at the desk they teach from`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* The frame clips, so every overlay the caller hands in is clipped with
          it. Anything meant to break the edge belongs on the caller's wrapper,
          not in here. */}
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-accent",
          className,
        )}
      >
        <Still
          tutor={tutor}
          alt={posterAlt}
          w={1600}
          sizes={posterSizes}
          className={posterClassName}
          priority
        />
        <DialogTrigger
          className="group absolute inset-0 grid place-items-center outline-none"
          aria-label={`Play ${tutor.name.split(" ")[0]}'s intro, one minute thirty-six`}
        >
          <span className="grid size-16 place-items-center rounded-full bg-card/90 text-foreground shadow-soft-lg backdrop-blur transition-transform group-hover:scale-105 group-focus-visible:ring-3 group-focus-visible:ring-ring/50 motion-reduce:transition-none">
            <PlayIcon className="size-6 translate-x-0.5" />
          </span>
        </DialogTrigger>
        {children}
      </div>

      <DialogContent
        // Its own close, in a header row rather than floating in the corner:
        // the default one is a ghost button and the first thing under it here
        // is a photograph, where a ghost has nothing to be legible against.
        showCloseButton={false}
        className="max-w-[calc(100%-2rem)] gap-0 rounded-lg p-4 sm:max-w-2xl sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <DialogTitle>{tutor.name}&rsquo;s intro</DialogTitle>
          <DialogClose
            render={<Button variant="ghost" size="icon-sm" />}
            aria-label="Close"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.5} />
          </DialogClose>
        </div>
        <Player tutor={tutor} open={open} />
      </DialogContent>
    </Dialog>
  );
}

/** The frame this tutor's film opens on: their own room where the roll holds
 *  one, and their portrait where it does not. One component, so the poster and
 *  the player inside the dialog cannot come to show two different things. */
function Still({
  tutor,
  alt,
  sizes,
  w,
  priority,
  className,
}: {
  tutor: Tutor;
  alt: string;
  sizes: string;
  w: number;
  priority?: boolean;
  className?: string;
}) {
  const frame = { alt, sizes, w, priority, className };

  // The roll is no longer one CDN. An Unsplash id reads `photo-…` and a Lummi
  // content hash is base58 and reads `Qm…`, so the id itself says which of the
  // two hotlinks draws it and no second field has to be kept in step with it.
  // Both are hotlinked and neither file travels inside the download a buyer
  // receives — the same licence position every portrait here is already in.
  if (!tutor.film) return <FaceFill hash={tutor.face} {...frame} />;

  return tutor.film.startsWith("photo-") ? (
    <SceneFill id={tutor.film} {...frame} />
  ) : (
    <FaceFill hash={tutor.film} {...frame} />
  );
}

function Player({ tutor, open }: { tutor: Tutor; open: boolean }) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);

  // A quarter of a second a tick: fine enough that the time code moves the way
  // a player's does, coarse enough that the bar is not re-rendering sixty
  // times a second behind a still image.
  useEffect(() => {
    if (!playing || !open) return;
    const id = setInterval(() => {
      setT((v) => {
        if (v + 0.25 >= DURATION) {
          setPlaying(false);
          return DURATION;
        }
        return v + 0.25;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, open]);

  const toggle = () => {
    if (t >= DURATION) setT(0);
    setPlaying(!playing);
  };

  const current = chapters.reduce((n, c, i) => (t >= c.at ? i : n), 0);

  return (
    <div className="flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-[calc(var(--radius)-0.5rem)] bg-fixed-dark">
        <Still
          tutor={tutor}
          alt=""
          w={1200}
          sizes="(min-width: 640px) 40rem, 92vw"
          className="opacity-90"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
          className="absolute inset-0 grid place-items-center outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
        >
          <span
            className={cn(
              "grid size-14 place-items-center rounded-full bg-card/90 shadow-soft-lg backdrop-blur transition-opacity motion-reduce:transition-none",
              playing && "opacity-0 hover:opacity-100",
            )}
          >
            {playing ? (
              <PauseIcon className="size-5" />
            ) : (
              <PlayIcon className="size-5 translate-x-0.5" />
            )}
          </span>
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
          className="relative grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors outline-none hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {playing ? (
            <PauseIcon className="size-4" />
          ) : (
            <PlayIcon className="size-4 translate-x-0.5" />
          )}
        </button>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {clock(t)} / {clock(DURATION)}
        </span>
        <Slider
          thumbLabel="Seek"
          className="flex-1"
          min={0}
          max={DURATION}
          step={1}
          value={[t]}
          onValueChange={(v) => setT((v as number[])[0])}
        />
        <button
          type="button"
          onClick={() => setMuted(!muted)}
          aria-label={muted ? "Unmute" : "Mute"}
          aria-pressed={muted}
          className="relative grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <HugeiconsIcon
            icon={muted ? VolumeOffIcon : VolumeHighIcon}
            size={18}
            strokeWidth={1.5}
          />
        </button>
      </div>

      <ul className="mt-4 flex flex-col gap-0.5 border-t border-border pt-4">
        {chapters.map((c, i) => (
          <li key={c.at}>
            <button
              type="button"
              onClick={() => {
                setT(c.at);
                setPlaying(true);
              }}
              aria-current={i === current}
              className={cn(
                "flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm transition-colors outline-none hover:bg-accent active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
                i === current && "bg-accent font-medium",
              )}
            >
              <span className="text-xs tabular-nums text-muted-foreground">
                {clock(c.at)}
              </span>
              {c.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
