import type { Metadata } from "next";

import { DashClose } from "@/components/dashboard/dash-close";
import { DashInbox } from "@/components/dashboard/dash-inbox";
import { DashLessons } from "@/components/dashboard/dash-lessons";
import { DashRecord } from "@/components/dashboard/dash-record";
import { DashSaved } from "@/components/dashboard/dash-saved";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { cancelHours, record, upcoming } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Your lessons",
  description: `${upcoming.length} lessons booked and ${record.lessons} behind you. Join from the card, move or cancel free up to ${cancelHours} hours ahead, read what each tutor wrote, and keep the shortlist.`,
  // One learner's own week, and there is exactly one of them in the data. A
  // search result landing a stranger on somebody's lessons is the wrong page
  // for them and a thin one for the index — /tutors is what ought to rank.
  robots: { index: false, follow: true },
  path: "/dashboard",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        {/* The head and the week arrive together, as one client wrapper holding
            the four bookings both of them read. No rule under the head: it ends
            on a card with an edge of its own, and a hairline there is the page
            marking a boundary that is already marked. */}
        <DashLessons />

        <Reveal>
          <DashRecord />
        </Reveal>
        <Reveal>
          <DashSaved />
        </Reveal>
        <Reveal>
          <DashInbox />
        </Reveal>
        <Reveal>
          <DashClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
