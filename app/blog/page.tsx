import type { Metadata } from "next";

import { BlogHead } from "@/components/blog/blog-head";
import { EveryGuide } from "@/components/blog/every-guide";
import { StartHere } from "@/components/blog/start-here";
import { WhatArrives } from "@/components/blog/what-arrives";
import { WhoWrites } from "@/components/blog/who-writes";
import { Reveal } from "@/components/site/reveal";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { postAuthors, posts } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Resources",
  description: `${posts.length} guides on choosing a tutor, test prep, math, science and what an hour should cost, every one written by one of ${postAuthors.length} tutors on the roster.`,
  path: "/blog",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="flex flex-col gap-32 pt-12 sm:gap-40 sm:pt-16">
        {/* The site's inner-page head, seventh use. No rule under it: it ends
            on a photograph with an edge of its own, and a hairline there is
            the page marking a boundary that is already marked. */}
        <BlogHead />

        <Reveal>
          <StartHere />
        </Reveal>

        <Reveal>
          <EveryGuide />
        </Reveal>

        <Reveal>
          <WhoWrites />
        </Reveal>
        <Reveal>
          <WhatArrives />
        </Reveal>
      </main>
      {/* Unruled here. {04} ends on a four-column strip with hairlines top,
          bottom and between, and the footer's link grid is that construction
          again a hundred pixels under it. The strip's closing rule is this
          page's *page ends here*; the footer keeps only the line above its
          baseline row. */}
      <SiteFooter ruled={false} />
    </>
  );
}
