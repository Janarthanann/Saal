import type { Metadata } from "next";

import { AnsweredHere } from "@/components/contact/answered-here";
import { ContactClose } from "@/components/contact/contact-close";
import { ContactHead } from "@/components/contact/contact-head";
import { WhenWeAnswer } from "@/components/contact/when-we-answer";
import { WriteToUs } from "@/components/contact/write-to-us";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import {
  helpQuestions,
  supportHoursAWeek,
  supportReplyHours,
  topics,
} from "@/lib/data";
import { JsonLd } from "@/components/site/json-ld";
import { contactPageLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact and help",
  description: `${topics.length} desks, a median first reply of ${supportReplyHours} hours, and ${supportHoursAWeek} hours a week of somebody at one. Plus all ${helpQuestions.length} answers this site has written down, in a single list.`,
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      {/* The site's one FAQPage, and only here.
 
          Every question this product has written down is on this page already —
          `AnsweredHere` draws all four arrays in a single filtered list — so
          this is the page the markup describes. The four topic pages keep their
          accordions and publish nothing: the same questions marked up on five
          routes is one FAQ claimed five times, which is the duplication Google
          asks you not to do rather than a fifth chance at a rich result.
 
          Worth saying plainly, because a template that ships this is easy to
          oversell: since 2023 Google shows FAQ rich results only for government
          and health sites. This is valid, parsed, and useful for understanding
          what the page is about — it is not a rich result waiting to happen. */}
      <JsonLd schema={[contactPageLd(), faqLd(helpQuestions)]} />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        {/* The site's inner-page head, fifth use. No rule under it: it ends on
            a photograph with an edge of its own, and a hairline there is the
            page marking a boundary that is already marked. */}
        <ContactHead />

        {/* Answers before the form, which is the order this page is read in
            rather than the order a contact page is usually built in. Somebody
            whose question is already written down has been sold a wait they did
            not need, and the form is one scroll further on for everybody
            else. */}
        <Reveal>
          <AnsweredHere />
        </Reveal>
        <Reveal>
          <WriteToUs />
        </Reveal>
        <Reveal>
          <WhenWeAnswer />
        </Reveal>
        <Reveal>
          <ContactClose />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
