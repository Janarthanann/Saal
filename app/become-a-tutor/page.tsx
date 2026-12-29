import type { Metadata } from "next";

import { ApplyForm } from "@/components/apply/apply-form";
import { ApplyHead } from "@/components/apply/apply-head";
import { CheckByCheck } from "@/components/apply/check-by-check";
import { TakeHome } from "@/components/apply/take-home";
import { TheBar } from "@/components/apply/the-bar";
import { TutorVoices } from "@/components/apply/tutor-voices";
import { WhileYouTeach } from "@/components/apply/while-you-teach";
import { FaqPaperTray } from "@/components/home/faq-paper-tray";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { checks, saalTake, tutorFaqs } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Become a tutor",
  description: `Set your own rate and keep ${Math.round((1 - saalTake) * 100)}% of it. What we ask for, what we do not, what each of the ${checks.length} checks wants from you, and the application itself.`,
  path: "/become-a-tutor",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main
        id="content"
        className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16"
      >
        {/* The site's inner-page head, third call site. No rule under it: it
            ends on a photograph with an edge of its own, and a hairline there
            is the page marking a boundary that is already marked. */}
        <ApplyHead />

        <Reveal>
          <TakeHome />
        </Reveal>
        <Reveal>
          <TheBar />
        </Reveal>
        <Reveal>
          <CheckByCheck />
        </Reveal>
        <Reveal>
          <WhileYouTeach />
        </Reveal>
        <Reveal>
          <TutorVoices />
        </Reveal>
        <Reveal>
          <FaqPaperTray
            faqs={tutorFaqs}
            eyebrow={6}
            heading={
              <>
                Six a tutor asks, and not one of them is a question a parent has
              </>
            }
          />
        </Reveal>
        {/* The page ends on the form rather than on a closing band. Every other
            route here closes by handing the reader somewhere else to go, and
            there is nowhere better to send somebody who has read this far than
            the thing the page has been asking for since the head. */}
        <Reveal>
          <ApplyForm />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
