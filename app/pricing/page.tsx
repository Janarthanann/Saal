import type { Metadata } from "next";

import { PriceBrowser } from "@/components/pricing/price-browser";
import { PricingClose } from "@/components/pricing/pricing-close";
import { PricingHead } from "@/components/pricing/pricing-head";
import { FaqPaperTray } from "@/components/home/faq-paper-tray";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { lessonMinutes, pricingFaqs, rateCeiling, rateFloor } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "What tutoring costs",
  description: `Tutors set their own rate, ₹${rateFloor} to ₹${rateCeiling} for a ${lessonMinutes}-minute lesson, and nothing is added on top. The six bands, the four ways to pay, and what a year of it costs.`,
  path: "/pricing",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main
        id="content"
        className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16"
      >
        {/* No rule under it any more. The head that won ends on a photograph
            running the full height of its column, and a hairline drawn under a
            block with an edge of its own is the page marking a boundary that
            was already marked. */}
        <PricingHead />
        {/* Four sections sharing one picked band — see price-browser.tsx. It
            is the one child of this run that is not wrapped here, because it is
            four children rather than one: the reveal is inside it, on each
            section, and a wrapper at this line would collapse the four into a
            single div and take `gap-32` between them down to nothing. */}
        <PriceBrowser />
        {/* The close comes before the questions, not after them. Its heading is
            the page's answer — nothing is owed until somebody has been met —
            and an answer read after six pieces of small print is an answer
            nobody got to. The FAQ is where a reader goes when the offer has
            already landed and something about it still nags. */}
        <Reveal>
          <PricingClose />
        </Reveal>
        {/* The home page's FAQ, with this page's six questions in it. The
            second page to want the section is where it stopped belonging to
            the home page and started belonging to the site. */}
        <Reveal>
          <FaqPaperTray
            faqs={pricingFaqs}
            eyebrow={6}
            heading={
              <>Six that only come up once there is a price on the table</>
            }
          />
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
