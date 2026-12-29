import Image from "next/image";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import type { Subject, SubjectPage } from "@/lib/data";
import { cn } from "@/lib/utils";

const card = "rounded-lg border border-border bg-card p-6 sm:p-8";

function Ordinal({ n }: { n: number }) {
  return (
    <p className="text-xs font-medium tracking-widest text-muted-foreground tabular-nums">
      {String(n).padStart(2, "0")}
    </p>
  );
}

export function SubjectFirstLesson({
  subject,
  page,
}: {
  subject: Subject;
  page: SubjectPage;
}) {
  const [one, two, three] = page.firstLesson;

  return (
    <section className={container}>
      {/* The reference's centred head, and it stops at the heading: there is no
          lede slot in the image and the three cards under it are the
          explanation, so a paragraph here would answer the heading before the
          block does. */}
      <div className="flex flex-col items-center text-center">
        <Eyebrow index={4}>Your first thirty minutes</Eyebrow>
        <h2 className="mt-3 max-w-[16ch] text-3xl tracking-tighter text-balance sm:text-4xl">
          Thirty free minutes, and this is what they are for.
        </h2>
      </div>

      <div className="mt-12 flex flex-col gap-5 sm:mt-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className={cn(card, "flex flex-col")}>
            <Ordinal n={1} />
            <h3 className="mt-4 text-xl tracking-tight text-balance">
              {one.title}
            </h3>
            <p className="mt-3 max-w-[46ch] text-sm text-muted-foreground">
              {one.note}
            </p>
            {/* The reference's tinted mockup panel, holding the terms rather
                than a screen. These three are the whole offer and they are the
                three a parent checks before booking anything. Labelled the way
                the card opposite is: the two panels are the same object doing
                the same job, and one of them wearing a heading made this half
                of the row read as the unfinished one. */}
            <div className="mt-auto pt-8">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                The terms, in full
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {["Free", "30 minutes", "No card asked for"].map((t) => (
                  <li
                    key={t}
                    className="inline-flex h-8 items-center rounded-control bg-accent px-3.5 text-sm"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={cn(card, "flex flex-col")}>
            <Ordinal n={2} />
            <h3 className="mt-4 text-xl tracking-tight text-balance">
              {two.title}
            </h3>
            <p className="mt-3 max-w-[46ch] text-sm text-muted-foreground">
              {two.note}
            </p>
            <div className="mt-auto pt-8">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                It will be one of these five
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {page.topics.map((t) => (
                  <li
                    key={t.title}
                    className="inline-flex h-8 items-center rounded-control bg-accent px-3.5 text-sm"
                  >
                    {t.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={cn(card, "grid gap-8 md:grid-cols-2 md:items-stretch")}>
          {/* The reference leaves a long void between the heading and the pair
              at the foot, which is what makes the wide card read as the end of
              the block rather than as a third card. */}
          <div className="flex flex-col">
            <Ordinal n={3} />
            <h3 className="mt-4 max-w-[16ch] text-2xl tracking-tight text-balance sm:text-3xl">
              {three.title}
            </h3>
            <div className="mt-8 md:mt-auto md:pt-16">
              <p className="max-w-[46ch] text-sm text-muted-foreground">
                {three.note}
              </p>
              <div className="mt-6">
                <ArrowCta
                  href={`/tutors?subject=${subject.slug}`}
                  label="Book a free half hour"
                />
              </div>
            </div>
          </div>

          <div className="relative min-h-64 overflow-hidden rounded-lg bg-accent">
            <Image
              src="/photos/laptop-desk.jpg"
              alt="An open laptop on a pale wood desk, beside a plant, a mug and a stack of books"
              fill
              sizes="(min-width: 768px) 45vw, 90vw"
              // Centred. The source is 3:2 and this frame is wider than that,
              // so the crop comes off the top and the bottom — the whiteboard
              // above and the desk edge below — and leaves the laptop, which
              // sits on the middle of both axes, whole.
              className="object-cover"
            />
            {/* One overlay, and it is a figure rather than the headline said
                again — the three chips two cards up have already said free, and
                what a parent does not yet know is how soon. The number is the
                one the FAQ prints, so the two cannot come apart. Its own opaque
                plate with a hand-written cast: neither shadow token is warm or
                wide enough to sit on a photograph.

                `rounded-md` rather than the 24px containers take. A plate
                overlapping a frame is a row inside a card rather than a card of
                its own, and at 24 its corners were rounder than the frame's own
                — a small box cannot out-curve the big one it sits on without
                reading as a sticker. */}
            <p className="absolute bottom-4 left-4 rounded-md bg-card px-4 py-3 text-sm shadow-[0_4px_16px_-4px_hsl(215_28%_10%/0.18)]">
              <span className="font-medium tabular-nums">Inside 48 hours</span>
              <span className="mt-0.5 block text-muted-foreground">
                is when most tutors have their next open slot
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
