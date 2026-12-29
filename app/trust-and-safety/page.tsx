import type { Metadata } from "next";

import { FaqPaperTray } from "@/components/home/faq-paper-tray";
import { AfterBadge } from "@/components/safety/after-badge";
import { ChecksMiss } from "@/components/safety/checks-miss";
import { ReportPath } from "@/components/safety/report-path";
import { SafetyClose } from "@/components/safety/safety-close";
import { SafetyHead } from "@/components/safety/safety-head";
import { TheHundred } from "@/components/safety/the-hundred";
import { WhereLessons } from "@/components/safety/where-lessons";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { acceptanceRate, applicants, checks, safetyFaqs } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Trust & safety",
  description: `${checks.length} checks run in order on every applicant, and ${acceptanceRate} in ${applicants} clear them. What each check reads, who runs it, what it misses, and what happens the day one lapses.`,
  path: "/trust-and-safety",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main
        id="content"
        className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16"
      >
        {/* The site's inner-page head, the one /pricing already draws. No
            rule under it: it ends on a photograph with an edge of its own, and
            a hairline there is the page marking a boundary already marked. */}
        <SafetyHead />

        <Reveal>
          <TheHundred />
        </Reveal>
        <Reveal>
          <ChecksMiss />
        </Reveal>
        <Reveal>
          <AfterBadge />
        </Reveal>
        <Reveal>
          <WhereLessons />
        </Reveal>
        <Reveal>
          <ReportPath />
        </Reveal>
        <Reveal>
          <FaqPaperTray
            faqs={safetyFaqs}
            eyebrow={6}
            heading={<>Six that a safety page usually leaves to the fine print</>}
          />
        </Reveal>
        <Reveal>
          <SafetyClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
