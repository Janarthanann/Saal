"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Cancel01Icon,
  Facebook01Icon,
  FavouriteIcon,
  Linkedin01Icon,
  Link01Icon,
  Mail01Icon,
  Mortarboard02Icon,
  NewTwitterIcon,
  Share03Icon,
  Tick02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Money } from "@/components/site/currency";
import { Face } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import { VerifiedBadge } from "@/components/tutor/verified-badge";
import { VideoIntro } from "@/components/tutor/video-intro";
import { useShortlist } from "@/lib/use-shortlist";
import { levelPhrase } from "@/lib/data";
import type { Tutor } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Where a profile can be sent, and the intent URL that sends it there.
 *
 *  Every one of these is a real endpoint that works with no backend behind it —
 *  the network builds the post from the query string — so the menu is a working
 *  share sheet rather than five icons that open nothing. A buyer swaps the
 *  domain in `profileUrl` and the row keeps working. */
function shareTargets(url: string, text: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);

  return [
    {
      id: "facebook",
      label: "Facebook",
      icon: Facebook01Icon,
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      id: "x",
      label: "X",
      icon: NewTwitterIcon,
      href: `https://x.com/intent/post?url=${u}&text=${t}`,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: WhatsappIcon,
      href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: Linkedin01Icon,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    {
      id: "email",
      label: "Email",
      icon: Mail01Icon,
      // The one row that is not a new tab: a mailto handed to _blank opens a
      // blank window beside the mail client on every browser that honours it.
      href: `mailto:?subject=${t}&body=${encodeURIComponent(`${text}\n\n${url}`)}`,
      sameTab: true,
    },
  ];
}

/** The address a share carries. One function, so the menu and the copy row
 *  cannot come to disagree about what this page's URL is. */
const profileUrl = (slug: string) => `https://saal.com/tutors/${slug}`;

const modeLine = {
  online: "Online lessons",
  "in-person": "At your table",
  both: "Online or at your table",
} as const;

/** Who this profile is, as one narrow column: everything a parent needs to
 *  recognise the tutor and nothing they have to scroll for.
 *
 *  It is handed its own position rather than choosing one. The stack reading
 *  sets it as an ordinary grid column; the panel reading makes it sticky, and
 *  the column runs short on purpose so it can stay on screen while everything
 *  that argues for the tutor goes past it. */
export function ProfileRail({
  tutor,
  className,
}: {
  tutor: Tutor;
  className?: string;
}) {
  const where = `${modeLine[tutor.mode]}, from ${tutor.city}`;

  return (
    <div className={cn("flex flex-col", className)}>
      {/* The card clips its photograph and the portrait breaking its foot
          has to not be clipped, so the circle is a sibling of the frame
          rather than a child of it. */}
      <div className="relative">
        <VideoIntro
          tutor={tutor}
          className="aspect-16/10"
          posterSizes="(min-width: 1024px) 28rem, 92vw"
          // The bias only applies to the fallback. It exists because a portrait
          // behind the play control and a face crop in the circle under it are
          // two crops of one frame, and pushing the poster down keeps the two
          // faces from sitting on top of each other. A film still is a room,
          // composed to its own centre, and biasing it down crops the subject
          // out — it was a clock and a lamp on one of these, and at 42% the
          // card was a blank wall.
          posterClassName={tutor.film ? undefined : "object-[50%_42%]"}
        />
        <Face
          hash={tutor.face}
          alt=""
          size={80}
          className="absolute -bottom-10 left-1/2 size-20 -translate-x-1/2 ring-4 ring-background"
        />
      </div>

      <h1 className="mt-14 text-center text-3xl tracking-tighter text-balance">
        {tutor.name}
      </h1>
      <p className="mx-auto mt-3 max-w-[34ch] text-center text-base text-muted-foreground">
        {tutor.headline}
      </p>

      {/* The levels line, and the one thing on this rail that is not the
          tutor's own words. It used to be `tutor.levels` joined on a middot,
          which reads at four of them and collapses at one: the three tutors
          who take only high school got the word `High` — a filter token, not a
          word a parent says — alone in a column of prose. So it is
          written as a sentence, and the cap gives the shortest of those
          sentences something to stand against. The chips under *Subjects and
          levels* still carry the exact list, each a link into the filtered
          roster; this is the reading of it. */}
      <p className="mt-5 flex items-center justify-center gap-1.5 text-sm text-balance text-muted-foreground">
        <HugeiconsIcon
          icon={Mortarboard02Icon}
          size={15}
          strokeWidth={1.5}
          className="shrink-0"
        />
        <span>Teaches {levelPhrase(tutor.levels)}</span>
      </p>
      <p className="mt-1 text-center text-sm text-muted-foreground">{where}</p>

      {/* The chip leads the row. It is the gate a parent is looking for, and it
          is the one thing here the tutor cannot influence — the score is theirs,
          the badge is ours, so the badge goes first and the score answers it. */}
      <div className="mt-5 flex items-center justify-center gap-3">
        {tutor.verified ? (
          <VerifiedBadge />
        ) : (
          <span className="rounded-lg bg-amber-400/15 px-2 py-1 text-xs font-medium text-amber-700">
            Re-run open
          </span>
        )}
        <span className="flex items-center gap-1.5 text-sm">
          <Stars value={tutor.rating} size="size-3.5" />
          <span className="font-medium tabular-nums">
            {tutor.rating.toFixed(1)}
          </span>
          <Link
            href="#reviews"
            className="press rounded-sm text-muted-foreground underline-offset-4 outline-none tabular-nums hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            ({tutor.reviews})
          </Link>
        </span>
      </div>

      <SaveShare
        tutor={tutor}
        className="mt-5 flex items-center justify-center gap-2"
      />

      {/* The price card floats clear of the rail above it, which is the
          reference's own move: the transaction is not part of the profile,
          it is the thing sitting under it. */}
      <div className="mt-10 flex items-center justify-between gap-4 rounded-lg bg-card p-4 shadow-soft-lg sm:p-5">
        <div className="min-w-0">
          <p className="text-xl font-medium tabular-nums">
            From <Money amount={tutor.rate} per="hr" />
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            A fifty-minute lesson
          </p>
          <p className="mt-1 text-xs font-medium text-primary-ink">
            First thirty minutes free
          </p>
        </div>
        {/* The page's one buy button, so it is drawn at the size that says so:
            44px rather than the default 40, and its label a step up from the
            13px every other control on the page is set at.

            And it leaves the page. It used to scroll to the panel below, which
            books the free half hour and nothing else — so the one control on a
            profile that says Book was the one control here that could not sell
            a lesson, and the checkout it should have opened was reachable only
            from a text link further down. The panel is still there and still
            the quick way to the free half hour; this is the way to the rest. */}
        <Button
          size="lg"
          className="shrink-0 text-base"
          render={<Link href={`/book/${tutor.slug}`} />}
        >
          Book
        </Button>
      </div>
    </div>
  );
}

/** The shortlist toggle, the copy-link and the way out. They sit up with the
 *  name here rather than beside a call to action, because this rail's call to
 *  action is in a card of its own below them. */
function SaveShare({ tutor, className }: { tutor: Tutor; className?: string }) {
  const { has, toggle } = useShortlist();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const saved = has(tutor.slug);
  const first = tutor.name.split(" ")[0];

  // Back, where there is a back — a profile is nearly always opened out of the
  // listing, and returning to it keeps the filters and the scroll position the
  // parent set. A link shared into a fresh tab has no such entry, and calling
  // back() there walks them off the site, so that case is sent to the listing
  // instead. `history.length` is 1 only on the tab's first page.
  const leave = () => {
    if (window.history.length > 1) router.back();
    else router.push("/tutors");
  };

  const url = profileUrl(tutor.slug);
  const text = `${tutor.name} on Saal — ${tutor.headline}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard refused. Nothing else on the page depends on it.
    }
    setCopied(true);
  };

  const row =
    "flex w-full items-center gap-3 rounded-sm px-2.5 py-2 text-left text-sm transition-colors outline-none hover:bg-accent active:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50";

  return (
    <div className={className}>
      <Button
        variant="outline"
        size="icon"
        aria-label={saved ? `Remove ${first} from saved` : `Save ${first}`}
        aria-pressed={saved}
        onClick={() => toggle(tutor.slug)}
        className={saved ? "text-rose-600" : undefined}
      >
        <HugeiconsIcon
          icon={FavouriteIcon}
          size={18}
          strokeWidth={1.5}
          className={saved ? "fill-current" : undefined}
        />
      </Button>
      {/* A share sheet rather than a straight copy. Copying was the only thing
          the button did and it was the one thing a parent is least likely to
          want: the link is going to a partner, and it goes over whatever they
          already talk on. The copy stays, at the foot of the list, for the
          cases none of the five cover. */}
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              aria-label={`Share ${first}'s profile`}
            />
          }
        >
          <HugeiconsIcon icon={Share03Icon} size={18} strokeWidth={1.5} />
        </PopoverTrigger>

        <PopoverContent align="center" className="w-60 gap-0 p-2">
          {shareTargets(url, text).map((s) => (
            <a
              key={s.id}
              href={s.href}
              {...(s.sameTab
                ? {}
                : { target: "_blank", rel: "noreferrer noopener" })}
              className={row}
            >
              <HugeiconsIcon
                icon={s.icon}
                size={16}
                strokeWidth={1.5}
                className="shrink-0 text-muted-foreground"
              />
              {s.label}
            </a>
          ))}

          {/* The rule separates sending it somewhere from taking it yourself. */}
          <div className="-mx-2 my-1.5 h-px bg-border" aria-hidden />

          <button type="button" onClick={copy} className={row}>
            <HugeiconsIcon
              icon={copied ? Tick02Icon : Link01Icon}
              size={16}
              strokeWidth={1.5}
              className={cn(
                "shrink-0",
                copied ? "text-primary-ink" : "text-muted-foreground",
              )}
            />
            {copied ? "Link copied" : "Copy link"}
          </button>
          <span role="status" className="sr-only">
            {copied ? "Link copied" : ""}
          </span>
        </PopoverContent>
      </Popover>

      <Button
        variant="outline"
        size="icon"
        aria-label={`Leave ${first}'s profile`}
        onClick={leave}
      >
        <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.5} />
      </Button>
    </div>
  );
}
