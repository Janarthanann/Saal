import type { Metadata } from "next";

import { AboutClose } from "@/components/about/about-close";
import { AboutHead } from "@/components/about/about-head";
import { FourDecisions } from "@/components/about/four-decisions";
import { MeasuredAgainst } from "@/components/about/measured-against";
import { ThePeople } from "@/components/about/the-people";
import { WhyWeStarted } from "@/components/about/why-we-started";
import { WrittenAbout } from "@/components/about/written-about";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { founded, rosterSize, staff, thisYear } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "How the marketplace is run",
  description: `${staff} people, ${thisYear - founded} years, ${rosterSize.toLocaleString("en-US")} tutors cleared. The four decisions the product is made of, what each one costs us, and who picks up when a lesson goes wrong.`,
  path: "/about",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        {/* The site's inner-page head, fourth use. No rule under it: it ends on
            a photograph with an edge of its own, and a hairline there is the
            page marking a boundary that is already marked. */}
        <AboutHead />

        <Reveal>
          <WhyWeStarted />
        </Reveal>
        <Reveal>
          <FourDecisions />
        </Reveal>
        <Reveal>
          <MeasuredAgainst />
        </Reveal>
        <Reveal>
          <ThePeople />
        </Reveal>
        <Reveal>
          <WrittenAbout />
        </Reveal>
        <Reveal>
          <AboutClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
