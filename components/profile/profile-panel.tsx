import type { ReactNode } from "react";

import { panelFrame } from "@/components/profile/frame";
import { ProfileAbout } from "@/components/profile/profile-about";
import { ProfileBooking } from "@/components/profile/profile-booking";
import { ProfileChecks } from "@/components/profile/profile-checks";
import { ProfileCrumb } from "@/components/profile/profile-crumb";
import { ProfileLessons } from "@/components/profile/profile-lessons";
import { ProfileRail } from "@/components/profile/profile-rail";
import { ProfileReviews } from "@/components/profile/profile-reviews";
import { ProfileSimilar } from "@/components/profile/profile-similar";
import { ProfileTeaches } from "@/components/profile/profile-teaches";
import { similarGroups } from "@/components/profile/similar";
import { container } from "@/components/site/container";
import type { Tutor } from "@/lib/data";

/** One block of the column: the hairline the reference divides its blocks
 *  with, and the air either side of it.
 *
 *  The first block has no rule above it, so the column opens level with the top
 *  of the rail; the last has no padding under it, so the gap down to the footer
 *  is the footer's own and not two of them. */
function Block({ children }: { children: ReactNode }) {
  return (
    <div className="border-t border-border py-14 first:border-t-0 first:pt-0 last:pb-0 sm:py-16">
      {children}
    </div>
  );
}

/** The second reading of the profile: everything that identifies the tutor held
 *  still in a narrow rail, and everything that argues for them running past it
 *  in one column.
 *
 *  Sticky rather than fixed. A fixed rail is measured against the viewport, so
 *  it would sit under the header on the way down and outlive the column it
 *  belongs to at the foot of the page; sticky is measured against this row, and
 *  the row ends where the sections do. It engages at lg, which is the first
 *  width where the column beside it is wide enough to be worth reading — under
 *  that the rail is simply the first thing on the page, as it is in the stack
 *  reading. */
export function ProfilePanel({ tutor }: { tutor: Tutor }) {
  return (
    <main id="content" className="pt-8 sm:pt-12">
      <div className={container}>
        <ProfileCrumb tutor={tutor} />

        <div className="mt-8 flex flex-col gap-14 lg:mt-10 lg:flex-row lg:items-start lg:gap-14">
          {/* A share of the row rather than a fixed 26rem, which is the number
              it comes to at 1440 and the wrong number everywhere else: a rail
              pinned at 26rem is *wider* than the column beside it at 1024, and
              the whole composition is a narrow thing against a wide one. As a
              percentage the two columns land at 40/60 at every width, which is
              the proportion the reference is drawn at. */}
          <ProfileRail
            tutor={tutor}
            className="lg:sticky lg:top-24 lg:w-[38%] lg:shrink-0"
          />

          {/* min-w-0 is load-bearing, not tidiness: a flex item's automatic
              minimum is its min-content, and this column holds a seven-day
              week and a subject row that truncates. Without it the widest
              untruncated line sizes the column and takes the page with it. */}
          <div className="flex min-w-0 flex-1 flex-col">
            <Block>
              {/* The reference opens its column with the cards and no heading
                  above them — the four prices say what they are. The heading is
                  still owed to anything reading the page as an outline, so it
                  is here and unseen. */}
              <h2 className="sr-only">Ways to book {tutor.name}</h2>
              <ProfileLessons tutor={tutor} />
            </Block>

            <Block>
              <ProfileAbout tutor={tutor} frame={panelFrame} />
            </Block>
            <Block>
              <ProfileChecks tutor={tutor} frame={panelFrame} />
            </Block>
            <Block>
              <ProfileTeaches tutor={tutor} frame={panelFrame} />
            </Block>
            <Block>
              <ProfileReviews tutor={tutor} frame={panelFrame} />
            </Block>
            <Block>
              <ProfileBooking tutor={tutor} frame={panelFrame} />
            </Block>
            <Block>
              <ProfileSimilar
                first={tutor.name.split(" ")[0]}
                groups={similarGroups(tutor)}
                frame={panelFrame}
              />
            </Block>
          </div>
        </div>
      </div>
    </main>
  );
}
