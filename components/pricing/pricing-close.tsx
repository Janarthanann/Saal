import { CheckIcon } from "@heroicons/react/24/solid";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { Face, FaceFill } from "@/components/site/face";
import { closeTerms } from "@/components/pricing/close-terms";
import { tutors } from "@/lib/data";

const cluster = tutors.slice(0, 4);

export function PricingClose() {
  return (
    <section className={container}>
      {/* The head is drawn on the grid the two boxes under it are drawn on —
          same `lg:grid-cols-2`, same `gap-5` — so the heading starts where the
          photograph starts and the promise starts where the card does. Centred,
          it was a stack floating over a two-column composition with nothing
          below it agreeing about where a column begins.

          The gap does the vertical spacing too. Under `lg` the pair stacks and
          the row gap is the twenty the paragraph used to carry as `mt-5`. */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Fifth in the page's run, ahead of the FAQ. The eyebrow and the heading
            share a cell so the numeral sits on the heading rather than in the
            grid beside it — the same pair `rate-bands` puts in its left cell,
            at the `mt-3` every eyebrowed section on this page uses. */}
        <div>
          <Eyebrow index={5}>Where to start</Eyebrow>
          <h2 className="mt-3 max-w-[20ch] text-3xl tracking-tighter text-balance sm:text-4xl">
            Nothing to pay until you have met somebody.
          </h2>
        </div>
        {/* Set to the foot of its cell, so the promise sits on the heading's
            last line rather than beside its first. Hung from the top, a 16px
            paragraph against a 36px heading starts high and reads as a caption
            the heading has not finished making room for. */}
        <p className="max-w-[52ch] self-end text-base text-muted-foreground">
          The first half hour is free and takes no card. Everything after it is
          yours to move, cancel or ask for back.
        </p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden rounded-lg bg-accent lg:min-h-96">
          <FaceFill
            hash="QmXUnfePPPZdHdqU4D7Z6nHJwEVUoruRRHbGF7JXSraS3i"
            alt="A woman working at a laptop in a bright home office"
            sizes="(min-width: 1024px) 46vw, 92vw"
            w={1200}
            className="object-[50%_38%]"
          />
        </div>

        <div className="flex flex-col rounded-lg bg-accent p-6 sm:p-8">
          <p className="text-sm font-medium">What that actually buys you</p>

          <ul className="mt-6 flex flex-col gap-3.5 sm:mt-8">
            {closeTerms.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  <CheckIcon className="size-3" />
                </span>
                <span className="text-sm">{t}</span>
              </li>
            ))}
          </ul>

          {/* The reference pins its pill and its faces to the card's foot on
              one line: the action at the left, the people it leads to at the
              right. */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10">
            <ArrowCta href="/tutors" label="Find a tutor" />

            <div className="flex items-center -space-x-3">
              {cluster.map((t) => (
                <Face
                  key={t.slug}
                  hash={t.face}
                  alt={t.name}
                  size={36}
                  className="ring-2 ring-accent"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
