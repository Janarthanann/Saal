import Link from "next/link";

import { ArrowCta } from "@/components/site/arrow-cta";
import { container } from "@/components/site/container";
import { Money } from "@/components/site/currency";
import { FaceFill } from "@/components/site/face";
import { Stars } from "@/components/site/stars";
import type { Tutor } from "@/lib/data";

export function AuthorPanel({
  tutor,
  guides,
}: {
  tutor: Tutor;
  /** How many guides this tutor has on the shelf, counted rather than typed. */
  guides: number;
}) {
  return (
    <section className={container}>
      {/* One rounded slab holding both halves, with `p-2` of the dark ground
          showing round the photograph. The reference bleeds its picture to the
          block's edge; eight pixels of rim make the slab an object with
          something set inside it instead, which is the frame the FAQ tray is
          built on and the reason the two halves read as one thing. The copy
          half needs no rim of its own — it has no fill, so its own padding is
          already 32 of dark on every side. */}
      <div className="grid grid-cols-1 slab rounded-lg bg-foreground p-2 text-background lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center p-8 sm:p-12 lg:order-1">
          {/* No muted ink on an inverted band — `--muted-foreground` is mixed
              for a light ground and goes to mud on this one. Alpha on the
              background token instead, which is the ladder the rest of the
              site's dark blocks already use. */}
          <p className="text-xs font-medium tracking-widest text-background/60 uppercase">
            Who wrote this
          </p>
          <h2 className="mt-4 text-2xl tracking-tight text-balance sm:text-3xl">
            {tutor.name}
          </h2>
          <p className="mt-2 text-base text-background/70">{tutor.headline}</p>

          <p className="mt-6 max-w-[46ch] text-base text-pretty text-background/80">
            {tutor.about}
          </p>

          {/* The three readings a profile card carries, on one row: what an
              hour costs, what students said, and how much of this shelf is
              theirs. The rate goes first because it is the one this page has
              spent four sections promising. */}
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
            <div>
              <dt className="text-xs text-background/60">
                A fifty-minute lesson
              </dt>
              <dd className="mt-1 text-xl tracking-tight tabular-nums">
                <Money amount={tutor.rate} />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-background/60">
                Rated by {tutor.reviews.toLocaleString("en-US")} students
              </dt>
              <dd className="mt-1 flex items-center gap-2 text-xl tracking-tight tabular-nums">
                {/* The same brand hue a rung up, for the same reason the
                    ink on this half is not `--muted-foreground`: `--primary`
                    is mixed to be read on a near-white page and lands at 2.9
                    against this one, so five stars in it are five dark shapes
                    on a dark slab. `--primary-soft` is that hue drawn light —
                    7.9 here — and it is an override at the call site because
                    this is the only rating on the site that stands on ink. */}
                <Stars
                  value={tutor.rating}
                  size="size-4"
                  className="text-primary-soft"
                />
                {tutor.rating.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-background/60">On this shelf</dt>
              <dd className="mt-1 text-xl tracking-tight tabular-nums">
                {guides} {guides === 1 ? "guide" : "guides"}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ArrowCta
              href={`/tutors/${tutor.slug}`}
              label="See the full profile"
              tone="inverted"
            />
            {/* The site's checkout, on this tutor. A text link rather than a
                second pill: two pills side by side is a page that has not
                decided which one it wants pressed. */}
            <Link
              href={`/book/${tutor.slug}`}
              className="press rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-background/40"
            >
              {tutor.firstFree
                ? "Book — first half hour free"
                : "Book a lesson"}
            </Link>
          </div>
        </div>

        {/* Square source, and a half that is never square — `cover` takes the
            top and the foot on a tall viewport and the sides on a wide one.
            Whatever it takes, the frame is not re-aimed inside it.

            `rounded-md` is 19.2, the step on the scale nearest a corner 4
            inside the slab's 24. The clip lives here rather than on the slab
            now, because the slab has stopped clipping anything. */}
        <div className="relative order-1 min-h-72 overflow-hidden rounded-md lg:order-2 lg:min-h-[30rem]">
          <FaceFill
            hash={tutor.face}
            alt={`${tutor.name}, ${tutor.headline.toLowerCase()}`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            w={1200}
          />
        </div>
      </div>
    </section>
  );
}
